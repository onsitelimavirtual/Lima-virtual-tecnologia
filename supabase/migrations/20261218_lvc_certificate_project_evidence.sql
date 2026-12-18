-- Requer evidência mínima do projeto da Programação Assistida antes de aceitar pedido de certificado.
-- Expõe a evidência somente a administradores, para revisão antes da emissão.

create or replace function public.lvc_request_certificate(p_course_slug text,p_full_name text)
returns public.lvc_certificate_requests
language plpgsql security definer
set search_path = public, lvc_private, pg_temp
as $function$
declare v_user uuid:=auth.uid();v_progress public.lvc_progress;v_req public.lvc_certificate_requests;v_count integer;v_required integer;
begin
 if v_user is null then raise exception 'authentication_required'; end if;
 if length(trim(p_full_name))<2 or length(trim(p_full_name))>120 then raise exception 'full_name_invalid'; end if;
 if p_course_slug='inteligencia-artificial-estendida' then raise exception 'use_course_specific_certificate_flow'; end if;
 if not exists(select 1 from public.lvc_courses c where c.slug=p_course_slug and c.status='published') then raise exception 'course_not_available'; end if;
 if not public.lvc_is_admin() and not exists(select 1 from public.lvc_enrollments e where e.user_id=v_user and e.course_slug=p_course_slug and e.status in ('active','completed') and (e.expires_at is null or e.expires_at>now())) then raise exception 'active_enrollment_required'; end if;
 if p_course_slug in ('desenvolvimento-web-com-ia','ia-aplicada-aos-negocios','swiri-academy','programacao-assistida-ia') then
  select count(*) into v_count from lvc_private.module_progress mp join lvc_private.course_modules cm on cm.id=mp.module_id where mp.user_id=v_user and cm.course_slug=p_course_slug and mp.completed_at is not null;
  select module_count into v_required from public.lvc_courses where slug=p_course_slug;
  if v_count<v_required or not exists(select 1 from lvc_private.final_attempts fa where fa.user_id=v_user and fa.course_slug=p_course_slug and fa.passed) then raise exception 'course_assessments_incomplete'; end if;
 end if;
 select * into v_progress from public.lvc_progress where user_id=v_user and course_slug=p_course_slug;
 if v_progress.user_id is null or v_progress.completion_percent<100 then raise exception 'course_progress_incomplete'; end if;
 if p_course_slug='programacao-assistida-ia' then
  if length(trim(coalesce(v_progress.state #>> '{project,projectName}','')))<3
   or length(trim(coalesce(v_progress.state #>> '{project,projectProblem}','')))<10
   or length(trim(coalesce(v_progress.state #>> '{project,projectFeatures}','')))<10
   or length(trim(coalesce(v_progress.state #>> '{project,projectTech}','')))<3
   or length(trim(coalesce(v_progress.state #>> '{project,projectTests}','')))<20
  then raise exception 'project_evidence_incomplete'; end if;
 end if;
 insert into public.lvc_certificate_requests(user_id,course_slug,full_name,status) values(v_user,p_course_slug,trim(p_full_name),'pending')
 on conflict(user_id,course_slug) do update set full_name=excluded.full_name,status=case when public.lvc_certificate_requests.status='rejected' then 'pending' else public.lvc_certificate_requests.status end
 returning * into v_req;
 return v_req;
end;
$function$;

create or replace function public.lvc_admin_get_certificate_evidence(p_request_id uuid)
returns jsonb language plpgsql stable security definer set search_path = ''
as $function$
declare v_result jsonb;
begin
 if auth.uid() is null or not exists(select 1 from public.lvc_admins a where a.user_id=auth.uid()) then raise exception 'admin_required' using errcode='42501'; end if;
 select jsonb_build_object(
  'request_id',r.id,'course_slug',r.course_slug,'full_name',r.full_name,'status',r.status,
  'completion_percent',p.completion_percent,
  'project',case when r.course_slug='programacao-assistida-ia' then coalesce(p.state->'project','{}'::jsonb) else null end,
  'qa_evidence',case when r.course_slug='programacao-assistida-ia' then p.state->>'qaEvidence' else null end,
  'progress_updated_at',p.updated_at
 ) into v_result
 from public.lvc_certificate_requests r left join public.lvc_progress p on p.user_id=r.user_id and p.course_slug=r.course_slug
 where r.id=p_request_id;
 if v_result is null then raise exception 'certificate_request_not_found'; end if;
 return v_result;
end;
$function$;
revoke all on function public.lvc_request_certificate(text,text) from public,anon;
grant execute on function public.lvc_request_certificate(text,text) to authenticated;
revoke all on function public.lvc_admin_get_certificate_evidence(uuid) from public,anon;
grant execute on function public.lvc_admin_get_certificate_evidence(uuid) to authenticated;
