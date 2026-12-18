# Relatório técnico de auditoria e continuidade — Lima Virtual Tecnologia

**Data de referência:** 18/12/2026  
**Repositório:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch principal:** `portfoliolimavirtual`  
**Portal:** https://onsitelimavirtual.github.io/Lima-virtual-tecnologia/  
**Finalidade:** preservar o histórico técnico, as decisões, as entregas e as pendências para continuidade após o encerramento da conversa anterior.

## 1. Escopo e método

Auditoria documental e estática baseada nos metadados atuais do repositório, histórico recente de commits, PRs, página principal, relatórios de QA e matriz pedagógica. Foram examinados o estado da branch principal, os registros de integração das entregas e as evidências de QA registradas no próprio projeto.

**Limite da auditoria:** esta revisão não executou novo teste autenticado em produção, não acessou diretamente o projeto Supabase nem realizou compra real/Kiwify, disparo real de e-mail, login Google com credenciais de aluno, piloto com estudantes ou teste físico em dispositivos. Resultados históricos são identificados como registros do projeto, não como testes repetidos nesta auditoria.

## 2. Identificação e estado do repositório

- Repositório público: `onsitelimavirtual/Lima-virtual-tecnologia`.
- Branch padrão: `portfoliolimavirtual`.
- Repositório não arquivado; permissões administrativas e de escrita disponíveis na conta conectada.
- Portal publicado sob GitHub Pages no endereço acima.
- Último commit examinado: `0b902e39fa86cffaa8e7b81e50040ebe81ec6425`, que atualiza a matriz para registrar a matrícula suspensa de teste da SWIRI Academy.
- Commits imediatamente anteriores registram a aprovação do CI #59, a separação dos gates estrutural e de liberação, a atualização de prontidão e a retirada da matrícula de teste como pendência.

## 3. Histórico de entregas preservado

| Marco | Registro | Resultado |
|---|---|---|
| PR #1 | Homologação pedagógica documental | Currículos aprovados com ressalvas; não equivalia à homologação operacional. |
| PR #2 | Certificados unificados | Continua aberto como WIP; não mesclar sem resolver as lacunas descritas no próprio PR. |
| PR #3 | Integração SecPulse | Página institucional e card no portfólio; produto mantém autenticação, banco, workspaces e licenciamento próprios. |
| PR #4 | Demonstrações abertas | Cinco demonstrações ligadas ao catálogo; não criam matrícula, progresso oficial, nota ou certificado. |
| PR #5 | Mapas mentais e flashcards | Cinco mapas SVG e 25 flashcards nas demonstrações; QA estático registrado. |
| PR #6 | Acesso administrativo | Autorização baseada em RPC/tabela protegida, com comportamento fail-closed; teste real de sessão ainda requerido. |
| PR #7 | Conteúdos reais e QA | Conteúdo privado, avaliações server-side, progresso e fluxo de certificado integrados para os cursos descritos no relatório de 16/12; PR mesclado. |
| PR #8 | NAVI | Encerrado sem merge porque NAVI deve permanecer em repositório independente: https://onsitelimavirtual.github.io/navi-educacional/. |
| PR #9 | Baseline pedagógica 2.0 | PR mesclado; complementos didáticos e separação da SWIRI Academy do LMS compartilhado. |

Commits de referência:
- SecPulse no portal: `c6ca299a91e2d7110690f20d3dc98c433d1a3208`.
- Conteúdo e QA: PR #7, branch `implantacao-conteudos-reais-qa`.
- Baseline pedagógica 2.0: PR #9, branch `feature/baseline-pedagogica-2-2026`.
- Separação de gates QA: `939bf3ac7362a49c2a68004d60aaf82d867b2d52`.
- Ajustes do CI #59 na matriz: `8ecbd004b6c2b22211728f3a02aee3d9bc036bc1`.
- Registro correto da matrícula SWIRI de teste: `490ca56730e0455de61131ab491833619db4fb3a`, `895d792357ce3dde176005e9ee834fc73a2eb24f` e `0b902e39fa86cffaa8e7b81e50040ebe81ec6425`.

## 4. Arquitetura e portfólio observados

### Portal institucional e LMS

O portal principal reúne portfólio de software, Academia, apresentação empresarial e canais de contato. O frontend utiliza HTML/CSS/JavaScript e integrações Supabase pelos scripts `lvc-config.js`, `lvc-platform.js` e `lvc-portal-auth.js`. A página principal carrega a biblioteca Supabase JS por CDN.

O modelo registrado para as formações integradas mantém conteúdo completo em schema privado `lvc_private`, com acesso por RPC autenticada e regras de matrícula. O progresso e as avaliações oficiais são calculados/registrados no servidor nas formações que já migraram para esse fluxo. A documentação informa que as chaves de resposta não são entregues ao cliente e que conteúdo recebido por usuário autorizado pode ser copiado; não se trata de DRM.

### Produtos e separação de ambientes

- **SecPulse Studio:** integrado institucionalmente por página e card. O PR #3 registra que o produto é independente e não compartilha autenticação, banco, workspaces ou licenciamento com o LMS.
- **SWIRI / SWIRI Academy:** a Academy foi marcada como draft no LMS compartilhado; a prévia didática está separada e o ambiente próprio continua em implantação. Não apresentar o curso como LMS independente já homologado.
- **NAVI:** permanece fora deste repositório, no projeto independente indicado no PR #8.
- **Inteligência Artificial Estendida:** permanece como formação independente, com ambiente, licença e certificação próprios; requer regressão específica.
- **Alcance Studio, TwoSix, San Financer e outros produtos:** não foram auditados em seus repositórios/ambientes nesta execução; não se deve inferir estado técnico a partir deste relatório.

## 5. Formações e situação documentada

O relatório de QA de 16/12 descreve 260 horas nas quatro formações integradas: Desenvolvimento Web com IA (100h/10 módulos), IA Aplicada aos Negócios (40h/8 módulos), SWIRI Academy (20h/4 módulos) e Programação Assistida por IA (100h/10 módulos). A Inteligência Artificial Estendida (80h/8 módulos) permanece independente.

A baseline 2.0 registra mapas mentais, flashcards, avaliações contextualizadas, feedback formativo e projetos finais proporcionais. O PR #9 acrescentou conteúdo complementar para IA Aplicada aos Negócios e Desenvolvimento Web com IA e manteve a SWIRI Academy fora do LMS compartilhado.

### Estado resumido por formação

| Formação | Situação documentada | Próximo gate |
|---|---|---|
| IA Aplicada aos Negócios | 8 módulos publicados; mapas, flashcards e 24 questões com explicações; gate estrutural registrado como PASS. | Revisão pedagógica independente, autenticação real, acessibilidade e piloto. |
| Desenvolvimento Web com IA | 10 módulos publicados; mapas, flashcards e 30 questões com explicações; gate estrutural registrado como PASS. | Revisão pedagógica independente, autenticação real, acessibilidade e piloto. |
| Programação Assistida por IA | Conteúdo e 10 módulos enriquecidos; CI #59 registrado como aprovado. A matriz atual ainda marca progresso/certificação como REVIEW e indica armazenamento local/prévia em parte do fluxo. | Resolver divergência documental/funcional; confirmar backend server-side completo, E2E com aluno, persistência entre dispositivos e certificado verificável antes de reabrir checkout. |
| Inteligência Artificial Estendida | Ambiente próprio e licença independente; 24 flashcards complementares protegidos por RPC/licença segundo a avaliação do portal. | Regressão ponta a ponta com conta licenciada e confirmação de preservação de conteúdo, progresso, licença e certificado. |
| SWIRI Academy | Currículo e prévia didática; curso draft e sem módulos publicados no LMS compartilhado. | Construir/homologar ambiente independente, matrícula, progresso, avaliação e certificação próprios. |

## 6. QA, segurança e evidências

### Evidências registradas no projeto

O relatório de 16/12 documenta testes transacionais com rollback para conteúdo privado, questões, avaliações, prova final, solicitação/emissão de certificado, validação/revogação e fluxos administrativos. Também registra zero dados residuais após rollback e rejeição de tentativa de declarar progresso diretamente pelo cliente.

A matriz registra que o CI #59 passou em 13 rotas e três larguras. Esta auditoria conferiu o registro documental e os commits relacionados, mas não repetiu a execução do workflow nem o teste em navegador.

A função administrativa `lvc_admin_course_qa()` foi evoluída para separar:
- `structural_gate`: integridade estrutural do curso;
- `release_gate`: revisão operacional/comercial e humana.

**Regra de governança:** PASS estrutural não significa autorização automática para vender, publicar ou declarar homologação integral.

### Segurança e privacidade

A documentação do QA registra ausência de achados críticos no Security Advisor na consulta anterior, mas também aponta itens de revisão global: funções SECURITY DEFINER, search_path mutável, políticas RLS de outras áreas e proteção contra senhas comprometidas desativada na configuração Auth consultada. A matriz atual resume 5 funções SECURITY DEFINER para anon, 42 para authenticated e 2 search_path mutáveis no escopo de verificação então realizado.

Esses números são evidência histórica, não resultado de varredura executada novamente em 18/12. É necessário revalidar permissões, search_path, RLS, exposição de segredos e configuração Auth no projeto Supabase antes de uma declaração final de segurança.

## 7. Correção de interpretação: matrículas SWIRI

O responsável confirmou que as matrículas anteriormente ativas da SWIRI eram exclusivamente testes e foram suspensas intencionalmente.

A matriz recebeu o item P28 para registrar que o único registro anteriormente identificado como ativo foi suspenso e confirmado como teste. A avaliação preliminar de valor também foi atualizada para remover a suposta pendência de reconciliação de aluno real.

**Diretriz definitiva:** não tratar a suspensão dessas matrículas como falha, bloqueio, falta de adesão ou pendência de migração. Não reativar registros de teste. Não usar esses registros como evidência de aluno pagante. A SWIRI Academy continua com pendências próprias de ambiente independente, mas não por causa da matrícula de teste.

## 8. Achados e riscos prioritários

| Prioridade | Achado | Ação recomendada |
|---|---|---|
| Alta | Divergência entre a comunicação do portal/relatório de 16/12 e a matriz atual sobre progresso/certificação server-side da Programação Assistida. | Fazer inspeção de código e Supabase, executar E2E autenticado e alinhar portal, matriz, checkout e documentação ao comportamento comprovado. |
| Alta | Webhooks Kiwify para ativação automática não estão comprovadamente conectados; o portal descreve conferência e ativação manual. | Validar IDs de produto, assinatura/segredo, idempotência, reembolso/chargeback e logs; manter ativação manual documentada até homologar. |
| Alta | Testes reais de autenticação ainda não comprovados no relatório de 16/12. | Testar cadastro, confirmação de e-mail, recuperação e atualização de senha, Google OAuth, sessão, logout e bloqueio de conta comum. |
| Alta | SWIRI Academy ainda não possui ambiente próprio homologado. | Manter como draft/prévia e desenvolver backend isolado antes de oferecer matrícula ou certificado. |
| Média | Regressão da Inteligência Artificial Estendida ainda não concluída. | Executar roteiro de regressão sem alterar seu modelo independente de licença e certificação. |
| Média | Revisão pedagógica independente, acessibilidade assistiva e piloto real permanecem pendentes. | Validar conteúdo, mapas, flashcards, questões, rubricas, leitores de tela e experiência mobile com amostra de estudantes. |
| Média | Avisos de segurança e configuração Auth precisam de rechecagem. | Reexecutar Security Advisor, revisar SECURITY DEFINER/search_path/RLS e habilitar proteção de senha comprometida após avaliar impacto. |
| Média | A página institucional exibe versão do SecPulse 4.5.2; a versão operacional deve ser confirmada no produto e sincronizada com a comunicação comercial. | Confirmar versão efetiva antes de divulgar compatibilidade, recursos ou licenciamento. |

## 9. Situação comercial e valorização

A avaliação preliminar existente estima apenas o ativo Lima Virtual Cursos, não a empresa Lima Virtual Tecnologia nem o portfólio completo. O documento registra faixa indicativa de R$ 120 mil–R$ 220 mil no estado com gates pendentes e R$ 180 mil–R$ 300 mil após validação integral, sem receita recorrente comprovada. Essas faixas não devem ser apresentadas como valuation independente da empresa ou preço garantido de venda.

Não foram reconciliados nesta auditoria dados de receita líquida, reembolsos, chargebacks, margem, CAC, LTV, churn, renovação ou EBITDA/SDE. Também não foram avaliados separadamente os ativos SecPulse, SWIRI Studio, Alcance, TwoSix e demais produtos. Evitar dupla contagem entre portal, cursos e produtos independentes.

## 10. Plano de continuidade recomendado

1. Resolver a divergência da Programação Assistida: inspecionar código e backend, confirmar persistência server-side e certificado; manter checkout suspenso até aprovação.
2. Reexecutar testes autenticados com contas reais de aluno e administrador em desktop e Android.
3. Validar integralmente OAuth Google, e-mail, recuperação, sessão e logout.
4. Homologar Kiwify/webhooks com eventos reais ou sandbox, idempotência e cenários de reembolso/chargeback; até lá, manter ativação manual com conciliação.
5. Concluir regressão da Inteligência Artificial Estendida sem fundir seu ambiente.
6. Manter SWIRI Academy como draft/prévia até backend e ambiente independente estarem completos; ignorar as matrículas de teste suspensas.
7. Concluir revisão de segurança Supabase, acessibilidade, revisão pedagógica independente e piloto.
8. Atualizar a matriz QA, o portal e a avaliação de valor somente com evidências reproduzíveis.
9. Registrar cada nova entrega por commit/PR e atualizar este relatório de continuidade em cada marco relevante.

## 11. Conclusão

O repositório demonstra evolução significativa: portal institucional, integração institucional do SecPulse, LMS com conteúdo protegido e fluxos server-side para cursos integrados, mapas/flashcards, avaliação administrativa e QA automatizado documentado. O histórico de PRs e commits permite rastrear as principais decisões e entregas.

O projeto **não deve ser declarado integralmente homologado nem comercialmente liberado em todas as formações** enquanto os gates de autenticação real, Kiwify, regressão da IA Estendida, divergência da Programação Assistida, revisão humana/pedagógica e ambiente independente da SWIRI Academy não forem concluídos.

Este documento passa a ser o ponto de retomada técnica do projeto em 18/12/2026. A continuidade deve partir da branch `portfoliolimavirtual` e das evidências listadas, sem reabrir decisões já resolvidas nem converter testes suspensos em pendências de produção.
