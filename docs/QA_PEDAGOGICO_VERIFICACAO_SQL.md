# Verificação SQL — Baseline Pedagógica 2.0

Execute no projeto Supabase Painel-Lima-Virtual com perfil de leitura. As consultas são somente leitura.

## 1. Cobertura de mapas e flashcards

```sql
select
  course_slug,
  count(*) as modules,
  count(*) filter (
    where jsonb_typeof(content_json->'mindMap') = 'array'
      and jsonb_array_length(content_json->'mindMap') >= 4
  ) as modules_with_mind_map,
  count(*) filter (
    where jsonb_typeof(content_json->'flashcards') = 'array'
      and jsonb_array_length(content_json->'flashcards') >= 2
  ) as modules_with_flashcards
from lvc_private.course_modules
where course_slug in ('ia-aplicada-aos-negocios','desenvolvimento-web-com-ia')
group by course_slug
order by course_slug;
```

## 2. Qualidade estrutural do banco de questões

```sql
select
  cm.course_slug,
  count(q.id) as questions,
  count(q.id) filter (
    where jsonb_typeof(q.options) = 'array'
      and jsonb_array_length(q.options) = 4
      and q.correct_index between 0 and 3
      and length(coalesce(q.explanation,'')) > 40
  ) as structurally_valid_questions,
  count(distinct q.prompt) as unique_prompts
from lvc_private.course_modules cm
join lvc_private.module_questions q on q.module_id = cm.id
where cm.course_slug in ('ia-aplicada-aos-negocios','desenvolvimento-web-com-ia')
group by cm.course_slug
order by cm.course_slug;
```

## 3. Separação da SWIRI Academy

```sql
select
  c.slug,
  c.status,
  c.workload_hours,
  count(cm.id) as total_modules,
  count(cm.id) filter (where cm.published) as published_modules
from public.lvc_courses c
left join lvc_private.course_modules cm on cm.course_slug = c.slug
where c.slug = 'swiri-academy'
group by c.slug,c.status,c.workload_hours;
```

## 4. Critérios de interpretação
- IA Aplicada aos Negócios: 8 módulos, 8 mapas, 8 módulos com flashcards, 24 questões.
- Desenvolvimento Web com IA: 10 módulos, 10 mapas, 10 módulos com flashcards, 30 questões.
- SWIRI Academy: status draft no LMS compartilhado e zero módulos publicados; dados preservados para migração ao ambiente independente.
- Resultado estrutural positivo não substitui teste de autenticação real, execução de avaliações, revisão por especialista, acessibilidade, piloto ou homologação de carga horária.


## 5. Proteção dos flashcards da IA Estendida

```sql
select
  count(*) as cards,
  count(distinct module_no) as modules
from public.iae_course_flashcards
where is_active = true;

select
  has_table_privilege('anon','public.iae_course_flashcards','select') as anon_can_read_table,
  has_table_privilege('authenticated','public.iae_course_flashcards','select') as authenticated_can_read_table,
  has_function_privilege('anon','public.iae_get_flashcards()','execute') as anon_can_call_rpc,
  has_function_privilege('authenticated','public.iae_get_flashcards()','execute') as authenticated_can_call_rpc;
```

Resultado esperado: 24 cartões em 8 módulos; sem SELECT direto para anon/authenticated; RPC não executável por anon e executável por authenticated, com validação interna de licença ativa.


## 6. Executar o relatório no painel administrativo

Após autenticar em `lvc-admin.html` com uma conta autorizada, use **Executar QA estrutural**. A tela chama a RPC `lvc_admin_course_qa()` e apresenta o status de cada formação, quantidade de módulos, questões, recursos didáticos e matrículas ativas.

A RPC é somente leitura e não suspende, apaga ou altera matrícula. Os estados significam:
- `PASS`: estrutura atende aos critérios automáticos daquele curso.
- `REVIEW`: há dependência que exige análise humana ou infraestrutura ainda não homologada.
- `BLOCK`: uma ou mais condições estruturais críticas não foram atendidas.

O relatório sempre mantém `human_review_required=true`. A aprovação automática nunca substitui a revisão acadêmica, teste real de aluno ou gate de certificação.


## 7. Interpretação dos gates separados

O relatório retorna dois estados:
- `structural_gate`: verifica integridade de módulos, conteúdo, mapas/flashcards e questões.
- `release_gate`: permanece `REVIEW` até autenticação real, acessibilidade, revisão pedagógica, piloto, certificação e conciliação comercial.

Um `PASS` estrutural nunca é, sozinho, autorização para vender, certificar ou declarar prontidão profissional. A matrícula ativa em curso draft é sempre sinalizada para revisão e preservação do direito do cursista.
