# QA técnico e auditoria de prontidão comercial
## Lima Virtual Cursos — pacote completo atualizado
**Data da auditoria:** 29/11/2026  
**Escopo:** `Lima_Virtual_Cursos_Completo_Atualizado.zip` (37 itens no pacote-base), portal, curso Programação Assistida por IA (100h), scripts, camada Supabase e documentação de uso/comercialização.

## Veredito executivo

**STATUS DE LANÇAMENTO: NÃO APROVADO PARA COMERCIALIZAÇÃO COMO PLATAFORMA COM ACESSO PAGO, MATRÍCULA AUTOMÁTICA E CERTIFICAÇÃO OFICIAL.**

A entrega é tecnicamente consistente como **protótipo educacional / pacote de demonstração** e possui conteúdo de curso substancial. Contudo, o pacote e o backend não demonstram ainda um fluxo comercial ponta a ponta. Há bloqueadores que devem ser resolvidos antes de cobrar e prometer acesso protegido, suporte formal ou certificado oficial.

Esta auditoria é técnica e de prontidão de produto; não substitui parecer jurídico, teste de segurança independente nem certificação de conformidade.

## 1. Testes executados e resultados

| Verificação | Resultado | Evidência / observação |
|---|---|---|
| Integridade do ZIP | PASS | `ZipFile.testzip()` não encontrou erro CRC |
| Manifesto SHA-256 | PASS | 36 entradas do manifesto conferidas; nenhum hash divergente |
| Inventário | PASS | 37 arquivos no pacote recebido |
| JavaScript externo | PASS | 5 arquivos `.js` passaram em `node --check` |
| JavaScript inline | PASS | 17 blocos de script HTML passaram em `node --check` |
| Links locais estáticos | PASS COM OBSERVAÇÃO | Nenhum destino local ausente confirmado; referências dinâmicas e `./` foram tratadas como falsos positivos |
| Curso Programação Assistida por IA | PASS PARCIAL | Arquivo incluído; apresenta 100h (80h curriculares + 20h de laboratório); página contém fluxo de progresso |
| Registro de curso no Supabase | PASS | `programacao-assistida-ia` publicado com carga de 100h |
| RLS nas tabelas `lvc_*` | PASS PARCIAL | 6 tabelas verificadas com RLS habilitada e pelo menos 1 política cada |
| Teste visual real em navegador | NOT TESTED | Playwright disponível, mas navegador Chromium não instalado no ambiente de QA; não foi possível executar smoke test visual |
| Teste ponta a ponta de compra, matrícula e aluno | NOT TESTED / BLOQUEADO | Não há checkout integrado e o banco apresenta zero matrículas no momento da consulta |

## 2. Bloqueadores comerciais

### B1 — Controle de acesso está desativado no frontend (CRÍTICO)
`lvc-config.js` contém `requireEnrollment: false`. O curso chama `LVCPlatform.showCourseGuard()`, mas a configuração desativa o bloqueio. O conteúdo estático pode ser aberto diretamente e o HTML pode ser baixado por qualquer visitante.

**Impacto:** não é adequado vender como curso com acesso exclusivo/privado enquanto essa configuração e a arquitetura de entrega não forem ajustadas. Ativar a flag sem preparar e testar as matrículas pode bloquear todos os estudantes legítimos; por isso, não foi alterada automaticamente nesta auditoria.

### B2 — Checkout e ativação comercial não estão completos (CRÍTICO)
O pacote não apresenta um checkout ativo e verificado para Programação Assistida por IA, ID de produto validado, webhook de pagamento testado ou provisionamento automático pós-pagamento. A documentação de QA anterior identifica ativação administrativa como etapa provisória.

Na consulta ao banco, o curso está publicado, há 1 administrador cadastrado e **0 matrículas**. A venda não foi testada em ambiente real.

**Impacto:** não há evidência de que uma compra resulte automaticamente em acesso, nem de que cancelamento/reembolso suspenda a licença quando aplicável.

### B3 — Documentos legais estão explicitamente em minuta/demonstração (CRÍTICO)
`cursos/termos.html`, `cursos/privacidade.html` e `cursos/contrato.html` contêm avisos de minuta ou demonstração e campos a preencher, incluindo identificação do controlador/operador, contato de privacidade e condições comerciais.

**Impacto:** não devem ser apresentados como documentos finais de uma operação comercial. Antes da venda, completar dados reais do fornecedor, contato, finalidades, dados coletados, bases legais, retenção, terceiros/subprocessadores, exercício de direitos, preço, vigência, suporte, cancelamento e reembolso.

### B4 — Certificado é prévia demonstrativa, não certificação oficial (CRÍTICO)
O curso descreve certificado demonstrativo gerado localmente; a emissão oficial depende de validação da instituição ofertante e de critérios formais. O material de QA também registra que emissor/assinatura institucional e critérios devem ser confirmados.

**Impacto:** não anunciar “certificação oficial”, reconhecimento pelo MEC ou certificação institucional antes de definir e comprovar emissor, critérios, avaliação, frequência, assinatura e processo de emissão.

### B5 — Oferta comercial não está descrita no portal (ALTO)
A página principal funciona como portal de navegação, mas não apresenta uma oferta completa para o curso: preço final, o que está incluído, duração de acesso, formato, requisitos, política de suporte, condições de pagamento, prazo de entrega/liberação e canal de cancelamento.

## 3. Auditoria Supabase — leitura somente

### Achados positivos
- As 6 tabelas `lvc_*` verificadas estão com RLS habilitada e políticas configuradas.
- Funções administrativas LVC verificadas usam `SECURITY DEFINER` com `search_path` fixado em `public, pg_temp` e checagem de `auth.uid()`/admin nas funções administrativas examinadas.
- A chave encontrada no frontend é do tipo **publishable** (`sb_publishable_...`), não uma `service_role` ou segredo de webhook. Não reproduzida neste relatório.
- A função pública de verificação de certificado foi identificada como intencionalmente acessível anonimamente; revisar e manter apenas os campos mínimos retornados.

### Alertas a tratar
- O Security Advisor retornou alertas de funções `SECURITY DEFINER` executáveis por `authenticated` e funções de verificação pública. A revisão das funções LVC consultadas mostrou verificações de autorização nas rotinas administrativas, mas os alertas devem ser reavaliados com teste de abuso/IDOR e escopo mínimo de privilégios.
- O Advisor também reportou 32 ocorrências de tabelas com RLS sem política em diferentes schemas do projeto Supabase, incluindo objetos de outros sistemas. Isso não prova, por si só, exposição: tabelas privadas sem política podem estar intencionalmente inacessíveis. Exige triagem por schema/uso antes de uma declaração global de segurança.
- Foi reportado alerta de proteção contra senhas vazadas no Auth. Verificar e habilitar a proteção disponível no projeto antes de abrir cadastro comercial.
- O projeto contém mais sistemas além do Lima Virtual Cursos; os alertas gerais não devem ser atribuídos automaticamente apenas ao LVC.

**Não foram feitas alterações no banco de produção durante esta auditoria.** As consultas executadas foram de leitura.

## 4. Proteção de crianças e adolescentes

O pacote inclui referências a ambiente Kids/uso por crianças. Se o produto for direcionado a menores ou tiver acesso provável por esse público, a análise de lançamento deve considerar a LGPD (melhor interesse e regras do art. 14) e o ECA Digital (Lei nº 15.211/2025, em vigor desde 17/03/2026, e regulamentação de 2026).

Antes de comercializar ou disponibilizar a área infantil, executar revisão específica de:
- dados realmente coletados e armazenamento local/remoto;
- consentimento e verificação do responsável quando aplicáveis;
- minimização, retenção, exclusão e canal de direitos;
- segurança, supervisão parental, conteúdo, publicidade e exposição a terceiros;
- avaliação de riscos e documentação apropriada.

## 5. Plano de correção — ordem recomendada

### Gate 1 — Oferta e fornecedor
1. Definir a pessoa/empresa fornecedora e os dados legais que devem aparecer na oferta.
2. Definir preço, escopo, carga horária, formato, duração de acesso, requisitos, suporte, atualização e limites do produto.
3. Publicar canal de atendimento funcional e processo de cancelamento/reembolso.

### Gate 2 — Pagamento e acesso
4. Configurar checkout real para o curso e validar ID do produto.
5. Implementar e testar webhook com validação de assinatura, idempotência e tratamento de eventos duplicados/estorno.
6. Provisionar matrícula após confirmação de pagamento; suspender/revogar conforme regras contratuais.
7. Migrar conteúdo que precisa ser privado para backend/Storage protegido. HTML estático não oferece sigilo do código-fonte.
8. Ativar controle de matrícula somente depois de testar contas pagas, pendentes, expiradas e sem matrícula.

### Gate 3 — Documentação e certificação
9. Substituir as minutas por termos, contrato e política de privacidade finalizados e revisados.
10. Definir se o certificado é **de conclusão emitido pelo próprio ofertante** ou apenas uma prévia demonstrativa; documentar critérios e validação humana.
11. Remover qualquer promessa de reconhecimento oficial que não esteja comprovada.

### Gate 4 — QA de release
12. Testar em Android e desktop: cadastro, login, recuperação, logout, inscrição, pagamento, acesso, progresso, expiração, certificado, verificação e reembolso.
13. Executar testes de segurança de autorização (aluno A não acessa progresso/matrícula/certificado do aluno B; não-admin não chama funções administrativas).
14. Corrigir/triagem os alertas Supabase, habilitar proteção contra senhas vazadas e reexecutar Advisor.
15. Fazer revisão de acessibilidade, desempenho, textos, links externos, consentimento de cookies/analytics se forem adicionados e instalação PWA se prometida.

## 6. Parecer final

**Apropriado para:** demonstração, piloto controlado, revisão pedagógica e apresentação do protótipo com avisos explícitos.

**Não apropriado ainda para:** venda pública como plataforma de cursos com acesso pago automatizado, privacidade/contrato finalizados e certificação oficial.

Uma venda como **material digital de demonstração** ainda exigiria oferta clara, fornecedor identificado, checkout, suporte, cancelamento e documentação de consumidor concluídos. A recomendação é manter o lançamento comercial bloqueado até fechar os Gates 1–3 e concluir os testes de release.

## Referências oficiais consultadas
- Decreto nº 7.962/2013 — comércio eletrônico, informações claras do fornecedor, atendimento e direito de arrependimento: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm
- Código de Defesa do Consumidor, art. 49 — direito de arrependimento em contratação fora do estabelecimento: https://planalto.gov.br/ccivil_03/leis/l8078compilado.htm
- LGPD, art. 14 — tratamento de dados de crianças e adolescentes: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- Lei nº 15.211/2025 — ECA Digital: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm
- Decreto nº 12.880/2026 — regulamentação do ECA Digital: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12880.htm
