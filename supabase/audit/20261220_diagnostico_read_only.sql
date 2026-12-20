-- Diagnóstico somente leitura — Lima Virtual Tecnologia
-- Execute em homologação ou no SQL Editor com permissão de leitura.
-- Não contém INSERT, UPDATE, DELETE, DDL, GRANT ou REVOKE.

-- 1. Tabelas de cursos e Network e estado RLS.
select n.nspname as schema_name, c.relname as table_name,
       c.relrowsecurity as rls_enabled, c.relforcerowsecurity as force_rls
from pg_class c
join pg_namespace n on n.oid=c.relnamespace
where c.relkind='r'
  and (c.relname like 'lvc_%' or c.relname like 'lv_network_%')
order by 1,2;

-- 2. Policies efetivas registradas no catálogo.
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where tablename like 'lvc_%' or tablename like 'lv_network_%'
order by schemaname, tablename, policyname;

-- 3. Grants diretos; interpretar em conjunto com RLS e privilégios de coluna.
select table_schema, table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema='public'
  and (table_name like 'lvc_%' or table_name like 'lv_network_%')
  and grantee in ('anon','authenticated')
order by table_name, grantee, privilege_type;

-- 4. Funções relacionadas a cursos e Network.
select n.nspname as schema_name, p.proname,
       pg_get_function_identity_arguments(p.oid) as arguments,
       p.prosecdef as security_definer, p.proconfig as function_config
from pg_proc p
join pg_namespace n on n.oid=p.pronamespace
where n.nspname in ('public','lvc_private')
  and (p.proname like 'lvc_%' or p.proname like 'lv_network_%' or p.proname like 'iae_%')
order by 1,2;

-- 5. Triggers das tabelas de cursos e Network.
select n.nspname as schema_name, c.relname as table_name,
       t.tgname, pg_get_triggerdef(t.oid) as trigger_definition
from pg_trigger t
join pg_class c on c.oid=t.tgrelid
join pg_namespace n on n.oid=c.relnamespace
where not t.tgisinternal
  and (c.relname like 'lvc_%' or c.relname like 'lv_network_%')
order by 1,2,3;

-- 6. Histórico de migrations Supabase.
select version, name
from supabase_migrations.schema_migrations
order by version;
