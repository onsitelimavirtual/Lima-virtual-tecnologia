-- Auditoria somente leitura: integridade do progresso e certificados.
-- Projeto compartilhado: executar apenas SELECT; não alterar funções/tabelas nesta etapa.

-- 1) Catálogo e cobertura dos módulos publicados.
select c.slug,c.title,c.status,c.module_count,c.workload_hours,
       count(cm.id) filter(where cm.published) as published_modules
from public.lvc_courses c
left join lvc_private.course_modules cm on cm.course_slug=c.slug
group by c.slug,c.title,c.status,c.module_count,c.workload_hours
order by c.slug;

-- 2) Cursos cujo progresso ainda aceita percentual fornecido pelo cliente.
-- A lista é extraída da definição instalada, não inferida pelo catálogo.
select p.proname,pg_get_functiondef(p.oid) as definition
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public' and p.proname in
 ('lvc_save_progress','lvc_request_certificate','lvc_admin_issue_certificate',
  'save_student_state','request_course_certificate');

-- 3) Fluxos legados com estado JSON controlado pelo cliente.
-- A consulta não revela conteúdo pessoal de alunos.
select 'iae_student_state' as source,count(*) as records,
       max(updated_at) as last_update
from public.iae_student_state;

-- 4) Comparar progresso armazenado com evidência do motor modular.
-- Resultado agregado por curso, sem expor nomes ou e-mails.
select p.course_slug,count(*) as progress_rows,
       count(*) filter(where p.completion_percent=100) as rows_at_100,
       count(*) filter(where p.completion_percent<100) as rows_below_100
from public.lvc_progress p
group by p.course_slug order by p.course_slug;

-- 5) Tentativas finais e módulos concluídos, agregados por curso.
select c.slug,
       count(distinct mp.user_id) filter(where mp.completed_at is not null) as learners_with_module_completion,
       count(distinct fa.user_id) filter(where fa.passed) as learners_with_passed_final
from public.lvc_courses c
left join lvc_private.course_modules cm on cm.course_slug=c.slug and cm.published
left join lvc_private.module_progress mp on mp.module_id=cm.id
left join lvc_private.final_attempts fa on fa.course_slug=c.slug
group by c.slug order by c.slug;

-- 6) Certificados emitidos por curso e situação, sem dados pessoais.
select course_slug,count(*) as issued,
       count(*) filter(where revoked_at is not null) as revoked
from public.lvc_certificates
group by course_slug order by course_slug;

-- 7) Não executar UPDATE/DELETE nem aplicar mudanças a partir deste diagnóstico.
-- A correção do legado exige plano de migração de evidências, preservação de progresso
-- histórico e testes de compatibilidade com as páginas efetivamente publicadas.
