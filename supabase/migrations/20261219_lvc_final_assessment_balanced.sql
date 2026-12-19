-- Avaliação final balanceada: um item aleatório por módulo quando há pelo menos dez módulos.
-- Mantém compatibilidade com cursos menores, selecionando dez questões aleatórias nesses casos.
create or replace function public.lvc_get_final_assessment(p_course_slug text)
returns jsonb
language plpgsql
security definer
set search_path to 'public','lvc_private','pg_temp'
as $function$
declare
 v_user uuid:=auth.uid();
 v_module_count integer;
 v_completed integer;
 v_result jsonb;
begin
 if v_user is null then raise exception 'authentication_required'; end if;
 if not exists(select 1 from public.lvc_courses c where c.slug=p_course_slug and c.status='published') then
  raise exception 'course_not_available';
 end if;
 if not public.lvc_is_admin() and not exists(
  select 1 from public.lvc_enrollments e
  where e.user_id=v_user and e.course_slug=p_course_slug
   and e.status in ('active','completed') and (e.expires_at is null or e.expires_at>now())
 ) then raise exception 'active_enrollment_required'; end if;
 select count(*) into v_module_count
 from lvc_private.course_modules where course_slug=p_course_slug and published=true;
 select count(*) into v_completed
 from lvc_private.module_progress mp
 join lvc_private.course_modules cm on cm.id=mp.module_id
 where mp.user_id=v_user and cm.course_slug=p_course_slug and mp.completed_at is not null;
 if v_module_count=0 or v_completed<v_module_count then raise exception 'modules_incomplete'; end if;

 if v_module_count>=10 then
  select jsonb_build_object(
   'course_slug',p_course_slug,
   'questions',coalesce(jsonb_agg(jsonb_build_object('id',x.id,'prompt',x.prompt,'options',x.options) order by x.module_no),'[]'::jsonb)
  ) into v_result
  from (
   select cm.module_no,q.id,q.prompt,q.options
   from (select module_no from lvc_private.course_modules
         where course_slug=p_course_slug and published=true
         order by random() limit 10) chosen
   join lvc_private.course_modules cm
     on cm.course_slug=p_course_slug and cm.module_no=chosen.module_no and cm.published=true
   cross join lateral (
     select mq.id,mq.prompt,mq.options
     from lvc_private.module_questions mq
     where mq.module_id=cm.id
     order by random() limit 1
   ) q
  ) x;
 else
  select jsonb_build_object(
   'course_slug',p_course_slug,
   'questions',coalesce(jsonb_agg(jsonb_build_object('id',x.id,'prompt',x.prompt,'options',x.options)),'[]'::jsonb)
  ) into v_result
  from (
   select q.id,q.prompt,q.options
   from lvc_private.module_questions q
   join lvc_private.course_modules cm on cm.id=q.module_id
   where cm.course_slug=p_course_slug and cm.published=true
   order by random() limit 10
  ) x;
 end if;
 return v_result;
end;
$function$;
