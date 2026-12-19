# Laudo técnico final de entrega — Desenvolvimento Web com IA (100h)

**Data:** 19/12/2026  
**Curso:** `desenvolvimento-web-com-ia`  
**Versão de conteúdo:** 3.0  
**Projeto Supabase:** `piagfpnjiwpngbikkkfp`  
**Repositório:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch de documentação:** `audit/desenvolvimento-web-ia-pedagogia-2026-12-19`  
**PR:** #13 — https://github.com/onsitelimavirtual/Lima-virtual-tecnologia/pull/13

## 1. Parecer executivo

**Resultado:** entrega pedagógica e estrutural aprovada no escopo de conteúdo e QA de banco; homologação integral de campo e prontidão comercial permanecem condicionais.

A intervenção elevou o conteúdo de dez módulos, reescreveu o banco de questões e balanceou a amostragem da avaliação final. A migração foi aplicada ao Supabase e as consultas posteriores confirmaram os critérios estruturais abaixo.

## 2. Escopo entregue

- Dez módulos publicados, 10h por módulo, total de 100h.
- Conteúdo didático ampliado, sequência de estudo e prática.
- Cinco flashcards por módulo (50 no total).
- Mapas mentais estruturados.
- Laboratórios com dados sintéticos e evidências verificáveis.
- Plano de distribuição estimada de dez horas por módulo.
- Trinta questões reescritas, com quatro alternativas e feedback explicativo.
- Seleção balanceada da avaliação final: uma questão aleatória por módulo quando existem dez ou mais módulos publicados.
- Página pública alinhada aos critérios efetivamente implementados.

## 3. Evidências de QA

| Verificação | Resultado registrado |
|---|---|
| Módulos publicados | 10/10 |
| Carga horária | 10h por módulo; 100h total |
| Conteúdo HTML | 4.111–4.866 caracteres por módulo |
| Tópicos por módulo | 5 |
| Itens de mapa mental por módulo | 6 |
| Flashcards | 5 por módulo; 50 total |
| Blocos do plano de horas | 6 por módulo |
| Questões | 30/30; enunciados únicos |
| Alternativas | 4 por questão |
| Feedback | 30 justificativas acima de 40 caracteres |
| Posições corretas | 4 posições distintas |
| Avaliação final | Simulação com 10 questões de 10 módulos distintos |

A migração preservou IDs das questões. Não alterou matrículas, progresso, tentativas ou certificados, nem políticas RLS ou funções de autorização.

## 4. Regras avaliativas alinhadas

- Avaliação por módulo: três questões; aprovação mínima de 67% (2/3).
- Avaliação final: dez questões; aprovação mínima de 70%.
- Projeto integrador: portfólio formativo. Não é uma nota automática nem bloqueio de certificado no fluxo atual.

## 5. Artefatos versionados

- `supabase/migrations/20261219_desenv_web_ia_pedagogia_v3.sql`
- `supabase/migrations/20261219_lvc_final_assessment_balanced.sql`
- `cursos/desenvolvimento-web-com-ia-100h.html`
- `cursos/conteudos/desenvolvimento-web-com-ia-100h.html`
- `docs/AUDITORIA_PEDAGOGICA_DESENVOLVIMENTO_WEB_COM_IA_2026-12-19.md`

As migrações foram aplicadas ao Supabase. A página pública e os documentos no PR #13 dependem do merge para ingressarem na branch de publicação. O PR estava aberto, com mergeability clean no último estado verificado; não declarar publicação do site concluída.

## 6. Pendências para homologação integral

1. Teste autenticado de navegação ponta a ponta como cursista.
2. Execução real de tentativas, feedback, persistência e avaliação final em conta de teste autorizada.
3. Revisão independente por especialista.
4. Piloto com cursista e coleta de evidências de aprendizagem.
5. Aferição empírica da carga horária real.
6. Teste do fluxo comercial completo, caso o curso seja vendido: checkout, webhook, matrícula, expiração, reembolso e certificado.

## 7. Parecer final

A entrega está **aprovada no escopo técnico-pedagógico documentado e nos testes estruturais executados**. Não está certificada como homologação integral de campo, nem como operação comercial plenamente validada. A liberação comercial deve aguardar a conclusão dos gates acima.

Este laudo não substitui avaliação independente, auditoria de segurança, parecer jurídico ou comprovação de titularidade de direitos.
