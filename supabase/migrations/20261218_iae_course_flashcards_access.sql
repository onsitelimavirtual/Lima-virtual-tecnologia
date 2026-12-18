-- IA Estendida: flashcards protegidos por autenticação e licença ativa.
-- O conteúdo dos cartões é provisionado fora deste repositório público.

create table if not exists public.iae_course_flashcards (
  module_no smallint not null check (module_no between 1 and 8),
  card_no smallint not null check (card_no between 1 and 10),
  module_title text not null,
  question text not null check (length(question) >= 8),
  answer text not null check (length(answer) >= 12),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (module_no, card_no)
);

alter table public.iae_course_flashcards enable row level security;
revoke all on table public.iae_course_flashcards from public, anon, authenticated;
grant all on table public.iae_course_flashcards to service_role;

create or replace function public.iae_get_flashcards()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_access jsonb;
begin
  if auth.uid() is null then
    raise exception 'login_required' using errcode = '42501';
  end if;

  v_access := public.iae_my_access();
  if coalesce((v_access->>'active')::boolean, false) is not true then
    raise exception 'license_required' using errcode = '42501';
  end if;

  return coalesce((
    select jsonb_agg(
      jsonb_build_object(
        'module_no', module_no,
        'card_no', card_no,
        'module_title', module_title,
        'question', question,
        'answer', answer
      ) order by module_no, card_no
    )
    from public.iae_course_flashcards
    where is_active = true
  ), '[]'::jsonb);
end;
$function$;

revoke all on function public.iae_get_flashcards() from public, anon;
grant execute on function public.iae_get_flashcards() to authenticated;
