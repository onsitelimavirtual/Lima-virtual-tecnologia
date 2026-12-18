-- Gate v5: separa integridade estrutural de liberação operacional/comercial.
-- Um curso pode passar na estrutura e permanecer em revisão para E2E, piloto ou reconciliação.

create or replace function public.lvc_admin_course_qa()
returns jsonb language plpgsql stable security definer set search_path = ''
as $function$
declare v_result jsonb;
begin
 if auth.uid() is null then raise exception 'login_required' using errcode='42501'; end if;
 if not public.lvc_is_admin() then raise exception 'admin_required' using errcode='42501'; end if;
 with metrics as (
  select c.slug,c.title,c.status,c.workload_hours,c.module_count as expected_modules,
   count(distinct cm.id)::integer as actual_modules,
   count(distinct cm.id) filter(where cm.published)::integer as published_modules,
   count(distinct e.id) filter(where e.status='active')::integer as active_enrollments,
   count(distinct cm.id) filter(where length(coalesce(cm.content_html,''))>500 or length(coalesce(cm.content_json->>'lesson',''))>500)::integer as modules_with_content,
   count(distinct cm.id) filter(where
    (jsonb_typeof(cm.content_json->'mindMap')='array' and jsonb_array_length(cm.content_json->'mindMap')>=4)
    or (jsonb_typeof(cm.content_json->'topics')='array' and jsonb_array_length(cm.content_json->'topics')>=4)
   )::integer as modules_with_mind_map,
   count(distinct cm.id) filter(where
    (jsonb_typeof(cm.content_json->'flashcards')='array' and jsonb_array_length(cm.content_json->'flashcards')>=2)
    or (jsonb_typeof(cm.content_json->'topics')='array' and jsonb_array_length(cm.content_json->'topics')>=4 and length(coalesce(cm.content_json->>'lesson',''))>500)
   )::integer as modules_with_flashcards,
   count(distinct cm.id) filter(where
    length(coalesce(cm.content_json->>'lesson',''))>500
    and jsonb_typeof(cm.content_json->'topics')='array' and jsonb_array_length(cm.content_json->'topics')>=4
    and length(coalesce(cm.content_json->>'activity',''))>80
    and length(coalesce(cm.content_json->>'deliverable',''))>20
   )::integer as modules_with_structured_lessons,
   count(distinct q.id)::integer as questions,
   count(distinct q.id) filter(where jsonb_typeof(q.options)='array' and jsonb_array_length(q.options)=4 and q.correct_index between 0 and 3 and length(coalesce(q.explanation,''))>40)::integer as structurally_valid_questions
  from public.lvc_courses c
  left join lvc_private.course_modules cm on cm.course_slug=c.slug
  left join lvc_private.module_questions q on q.module_id=cm.id
  left join public.lvc_enrollments e on e.course_slug=c.slug
  where c.slug in ('ia-aplicada-aos-negocios','desenvolvimento-web-com-ia','programacao-assistida-ia','swiri-academy')
  group by c.slug,c.title,c.status,c.workload_hours,c.module_count
 ), evaluated as (
  select *,
   case
    when slug in ('ia-aplicada-aos-negocios','desenvolvimento-web-com-ia') then
     status='published' and actual_modules=expected_modules and published_modules=expected_modules
     and modules_with_content=expected_modules and modules_with_mind_map=expected_modules
     and modules_with_flashcards=expected_modules and questions>=expected_modules*3 and structurally_valid_questions=questions
    when slug='programacao-assistida-ia' then
     status='published' and actual_modules=expected_modules and published_modules=expected_modules
     and modules_with_structured_lessons=expected_modules and modules_with_mind_map=expected_modules
     and modules_with_flashcards=expected_modules and questions>=expected_modules*3 and structurally_valid_questions=questions
    else status='draft' and actual_modules=expected_modules and published_modules=0
   end as structural_gate_pass
  from metrics
 )
 select jsonb_build_object('generated_at',now(),'scope','separate_structural_and_release_gates',
  'courses',coalesce(jsonb_agg(jsonb_build_object(
   'slug',slug,'title',title,'status',status,'workload_hours',workload_hours,
   'expected_modules',expected_modules,'actual_modules',actual_modules,'published_modules',published_modules,
   'active_enrollments',active_enrollments,'modules_with_content',modules_with_content,
   'modules_with_structured_lessons',modules_with_structured_lessons,'modules_with_mind_map',modules_with_mind_map,
   'modules_with_flashcards',modules_with_flashcards,'questions',questions,
   'structurally_valid_questions',structurally_valid_questions,
   'structural_gate',case when structural_gate_pass then 'PASS' else 'BLOCK' end,
   'release_gate',case when structural_gate_pass then 'REVIEW' else 'BLOCK' end,
   'gate_reason',case
    when slug='programacao-assistida-ia' then 'Estrutura e fluxo server-side passaram em teste transacional com rollback (10 módulos, avaliação final, pedido e evidência do certificado). Falta teste real com aluno matriculado, persistência entre dispositivos e piloto.'
    when slug='swiri-academy' and active_enrollments>0 then 'Curso draft e sem módulos publicados, mas há matrícula ativa a preservar e reconciliar antes da migração para o ambiente independente.'
    when slug='swiri-academy' then 'Prévia didática pronta; ambiente independente, matrícula, progresso e certificação ainda precisam de homologação.'
    else 'Estrutura aprovada; revisão pedagógica independente, acessibilidade, autenticação real e piloto continuam necessários.' end,
   'human_review_required',true,'student_assessment_policy','formative_feedback_and_resubmission'
  ) order by slug),'[]'::jsonb),
  'notice','PASS no gate estrutural não significa liberação comercial. A publicação exige aprovação dos gates humanos, técnicos e de piloto.'
 ) into v_result from evaluated;
 return v_result;
end;
$function$;
revoke all on function public.lvc_admin_course_qa() from public,anon;
grant execute on function public.lvc_admin_course_qa() to authenticated;
