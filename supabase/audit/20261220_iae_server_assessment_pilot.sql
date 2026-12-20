-- PILOTO / NAO APLICAR DIRETAMENTE EM PRODUCAO
-- IAE Estendida: avaliacao server-side do modulo 1.
-- Migração aditiva. Requer homologacao em projeto Supabase isolado.
begin;

create table if not exists public.iae_assessment_questions (
  id uuid primary key default gen_random_uuid(),
  module_index smallint not null check (module_index between 0 and 7),
  version integer not null check (version > 0),
  position smallint not null check (position between 1 and 20),
  prompt text not null check (length(trim(prompt)) between 10 and 1200),
  options jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 6),
  correct_option smallint not null check (correct_option >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (module_index, version, position),
  check (correct_option < jsonb_array_length(options))
);

create table if not exists public.iae_assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  module_index smallint not null check (module_index between 0 and 7),
  assessment_version integer not null,
  answers jsonb not null check (jsonb_typeof(answers) = 'object'),
  score smallint not null check (score between 0 and 100),
  correct_count smallint not null check (correct_count >= 0),
  question_count smallint not null check (question_count > 0),
  passed boolean not null,
  submitted_at timestamptz not null default now()
);

create index if not exists iae_assessment_attempts_user_module_time
  on public.iae_assessment_attempts(user_id, module_index, submitted_at desc);

alter table public.iae_assessment_questions enable row level security;
alter table public.iae_assessment_attempts enable row level security;
alter table public.iae_assessment_questions force row level security;
alter table public.iae_assessment_attempts force row level security;

revoke all on public.iae_assessment_questions from anon, authenticated;
revoke all on public.iae_assessment_attempts from anon, authenticated;

-- Gabarito fica somente na tabela privada; RPC de leitura nunca o retorna.
insert into public.iae_assessment_questions
(module_index, version, position, prompt, options, correct_option)
values
(0,1,1,'Uma aplicação com regras fixas equivale automaticamente a um LLM?',
 '["Sim, sempre","Não; regras não são treinamento generativo","Sim, se tiver chat"]'::jsonb,1),
(0,1,2,'Qual é o primeiro passo de um projeto útil?',
 '["Escolher uma animação","Definir uma necessidade do usuário","Vender antecipadamente"]'::jsonb,1),
(0,1,3,'Como tratar dados sensíveis?',
 '["Enviar para qualquer chatbot","Publicar em exemplos","Minimizar coleta e avaliar proteção"]'::jsonb,2)
on conflict (module_index,version,position) do nothing;

create or replace function public.iae_get_module_assessment(p_module_index smallint)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare v_version integer; v_questions jsonb;
begin
  if auth.uid() is null then raise exception 'Autenticacao obrigatoria'; end if;
  if not public.iae_has_active_access() then raise exception 'Acesso ao curso nao ativo'; end if;
  if p_module_index <> 0 then raise exception 'Modulo fora do piloto'; end if;

  select max(q.version) into v_version
  from public.iae_assessment_questions q
  where q.module_index=p_module_index and q.active=true;
  if v_version is null then raise exception 'Avaliacao indisponivel'; end if;

  select jsonb_agg(jsonb_build_object(
    'id',q.id,'position',q.position,'prompt',q.prompt,'options',q.options
  ) order by q.position)
  into v_questions
  from public.iae_assessment_questions q
  where q.module_index=p_module_index and q.version=v_version and q.active=true;

  return jsonb_build_object('module_index',p_module_index,'version',v_version,'questions',coalesce(v_questions,'[]'::jsonb));
end;
$function$;

create or replace function public.iae_submit_module_assessment(
  p_module_index smallint,
  p_version integer,
  p_answers jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_expected integer;
  v_correct integer := 0;
  v_count integer;
  v_score integer;
  v_attempt uuid;
  v_q record;
  v_answer jsonb;
  v_choice integer;
begin
  if v_user is null then raise exception 'Autenticacao obrigatoria'; end if;
  if not public.iae_has_active_access() then raise exception 'Acesso ao curso nao ativo'; end if;
  if p_module_index <> 0 then raise exception 'Modulo fora do piloto'; end if;
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' then raise exception 'Respostas invalidas'; end if;

  -- Serializa tentativas por usuário/módulo para impedir que submissões concorrentes
  -- ultrapassem o limite de cinco tentativas em quinze minutos.
  perform pg_advisory_xact_lock(hashtextextended(v_user::text || ':' || p_module_index::text, 0));

  if exists (
    select 1 from public.iae_assessment_attempts a
    where a.user_id=v_user and a.module_index=p_module_index
      and a.submitted_at > now() - interval '15 minutes'
    group by a.user_id having count(*) >= 5
  ) then raise exception 'Limite temporario de tentativas. Aguarde alguns minutos.'; end if;

  select max(q.version) into v_expected
  from public.iae_assessment_questions q
  where q.module_index=p_module_index and q.active=true;
  if v_expected is null or v_expected <> p_version then raise exception 'Versao da avaliacao desatualizada'; end if;

  select count(*) into v_count
  from public.iae_assessment_questions q
  where q.module_index=p_module_index and q.version=p_version and q.active=true;
  if v_count < 1 then raise exception 'Avaliacao indisponivel'; end if;
  if jsonb_object_length(p_answers) <> v_count then raise exception 'Quantidade de respostas invalida'; end if;

  for v_q in
    select q.id,q.position,q.correct_option,q.options
    from public.iae_assessment_questions q
    where q.module_index=p_module_index and q.version=p_version and q.active=true
    order by q.position
  loop
    v_answer := p_answers -> v_q.id::text;
    if v_answer is null or jsonb_typeof(v_answer) <> 'number' then raise exception 'Resposta ausente ou invalida'; end if;
    begin
      v_choice := (v_answer #>> '{}')::integer;
    exception when others then
      raise exception 'Opcao invalida';
    end;
    if v_choice < 0 or v_choice >= jsonb_array_length(v_q.options) then raise exception 'Opcao fora do intervalo'; end if;
    if v_choice = v_q.correct_option then v_correct := v_correct + 1; end if;
  end loop;

  v_score := round((v_correct::numeric / v_count::numeric) * 100);
  insert into public.iae_assessment_attempts
    (user_id,module_index,assessment_version,answers,score,correct_count,question_count,passed)
  values (v_user,p_module_index,p_version,p_answers,v_score,v_correct,v_count,v_score >= 67)
  returning id into v_attempt;

  insert into public.iae_audit(actor,action,item,detail)
  values (v_user,'server_assessment_submitted',v_attempt,
    'module='||p_module_index||'; version='||p_version||'; score='||v_score);

  return jsonb_build_object(
    'attempt_id',v_attempt,'module_index',p_module_index,
    'score',v_score,'correct_count',v_correct,'question_count',v_count,
    'passed',v_score >= 67,'submitted_at',now()
  );
end;
$function$;

revoke all on function public.iae_get_module_assessment(smallint) from public, anon;
revoke all on function public.iae_submit_module_assessment(smallint,integer,jsonb) from public, anon;
grant execute on function public.iae_get_module_assessment(smallint) to authenticated;
grant execute on function public.iae_submit_module_assessment(smallint,integer,jsonb) to authenticated;

commit;
