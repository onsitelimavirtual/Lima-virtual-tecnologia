# Dossiê Técnico Mestre — Portal Lima Virtual Tecnologia e Ecossistema

**Autor titular declarado:** Nailson Rodrigues de Lima  
**Contato institucional:** onsite.limavirtual@gmail.com  
**Data-base:** 19 de dezembro de 2026  
**Versão documental:** 1.0  
**Escopo:** portal institucional e sistemas relacionados ao ecossistema Lima Virtual. O NAVI permanece independente e fora da arquitetura integrada e da avaliação principal do portal.

> **Natureza e limite deste documento.** Este dossiê consolida evidências e registros técnicos disponíveis na data-base. Não é certificação, pentest, parecer jurídico, prova de titularidade, nem declaração de que todos os produtos estejam homologados ou prontos para comercialização. Itens sem teste ponta a ponta (E2E) são identificados como pendentes. Configurações e versões podem mudar. Não incluir tokens, senhas, chaves privadas, service-role keys ou segredos de webhook neste repositório.

## 1. Objetivo e leitura das evidências

O Portal Lima Virtual Tecnologia é a camada institucional de apresentação e encaminhamento do portfólio. O ecossistema é federado: produtos podem possuir frontends, backends, bancos, autenticação, licenciamento e ciclos de release independentes. Não há evidência suficiente para afirmar SSO, cobrança unificada, telemetria centralizada ou identidade única entre todos os sistemas.

Para interpretar os registros:
- **Evidência positiva:** teste, workflow, configuração ou estado técnico identificado e registrado.
- **Documentado, mas não E2E:** arquitetura ou componente descrito, sem validação integral do fluxo real.
- **Pendente de revalidação:** sistema relacionado inventariado, mas não submetido a auditoria integral nesta rodada.

## 2. Princípios arquiteturais

1. Separar portal institucional e aplicações de produto.
2. Manter autonomia de autenticação, dados, licenciamento e releases, salvo integração comprovada.
3. Aplicar menor privilégio a usuários, serviços, funções e credenciais.
4. Guardar segredos somente em variáveis de ambiente/secret managers.
5. Rastrear versão, commit, ambiente, execução de QA e responsável.
6. Adotar falha segura: indisponibilidade de serviço externo não pode conceder licença ou acesso.
7. Aplicar privacidade por padrão, minimização e retenção limitada.
8. Liberar comercialmente cada produto de forma individual, após evidências de prontidão.

## 3. Arquitetura lógica de referência

```text
USUÁRIO
  |
  v
PORTAL INSTITUCIONAL LIMA VIRTUAL TECNOLOGIA
  |--------------------|-------------------|------------------|
  v                    v                   v                  v
LMS / CURSOS       ALCANCE STUDIO      SECPULSE STUDIO      SWIRI
  |                    |                   |                  |
Supabase Auth/DB   Backend/Render      Supabase + app      Serviços/API
  |                    |                   |                  |
Cursos, progresso, Workspaces,         Inventário,         Workspaces,
avaliações e        métricas e          scanner e           telemetria,
certificados        conversões          relatórios          resposta
```

O diagrama é conceitual: representa separação lógica conhecida, não integração direta comprovada entre todos os blocos.

### 3.1 Limites de confiança

- **Navegador:** ambiente não confiável; a autorização deve ser validada no servidor.
- **Frontend:** não pode conter service-role keys, segredos de webhook ou credenciais administrativas.
- **APIs/Edge Functions:** validar JWT, escopo, origem quando aplicável, esquema do payload e idempotência.
- **Banco:** políticas RLS explícitas; testar operações permitidas e negadas, inclusive entre contas e workspaces.
- **Terceiros:** tratar como dependências externas; aplicar timeouts, retries controlados e logs sem dados sensíveis.

## 4. Inventário dos sistemas

### 4.1 Portal Lima Virtual Tecnologia

- **Repositório:** `onsitelimavirtual/Lima-virtual-tecnologia`.
- **Branch de referência examinada:** `portfoliolimavirtual`.
- **Domínio configurado no repositório:** `tecnologia.limavirtual.com.br`.
- **Evidência:** smoke test institucional #69 SUCCESS, execução `50458954002`, commit `b99bd9f701218079aa4ce2fc68b3dfc4d6223883`.
- **Atenção:** há divergência histórica com o CNAME `portal.limavirtual.com.br` no repositório antigo `lima-virtual-cursos`. Confirmar domínio canônico, DNS, TLS, rotas e autenticação antes de qualquer alteração.
- **Responsabilidade:** identidade institucional, catálogo e navegação. Não presumir que o portal autentique, licencie ou armazene dados de todos os produtos.

### 4.2 Lima Virtual Cursos / LMS

- Backend Supabase identificado no projeto de cursos, documentado como `ACTIVE_HEALTHY`, PostgreSQL 17.
- Schema privado com módulos e questões; RLS habilitado nas tabelas verificadas.
- Progresso e avaliações com rotinas server-side; rotinas de solicitação, emissão, verificação e revogação de certificados descritas.
- Quatro cursos no catálogo na auditoria; cada curso mantém seu próprio status de publicação e homologação.
- Não foi comprovado webhook genérico LVC para todos os cursos.

**Fluxo esperado:** autenticação → matrícula/licença → autorização do conteúdo → progresso/avaliação → conclusão → solicitação/emissão de certificado → verificação/revogação. Cada transição precisa de teste automatizado e trilha auditável.

### 4.3 Cursos e estado conhecido

| Curso | Carga horária | Estado conhecido | Gate principal |
|---|---:|---|---|
| Programação Assistida por IA | 100h | Publicado no catálogo; inscrições em homologação | Webhook, compra/matrícula e E2E |
| Inteligência Artificial Estendida | 80h | Ambiente próprio; Kiwify; Edge Function v17 | Compra real, idempotência, licença, expiração e certificado |
| Desenvolvimento Web com IA | 100h | Currículo publicado; piloto pendente | Piloto, revisão independente e matrícula |
| IA Aplicada aos Negócios | 40h | Estrutura/currículo publicado | Piloto e fluxo comercial |
| SWIRI Academy | 20h | Draft/implantação | Não abrir matrícula ou certificado antes da homologação |

### 4.4 Write and Back

Ferramenta de geração e apoio didático associada ao ambiente de cursos. A versão integrada ao LMS foi identificada como **5.2.0**, enquanto o README do repositório autônomo aponta **5.0.3**. Definir fonte oficial de versão, política de release, dependências e limites de uso. Não contabilizar o recurso duas vezes no inventário econômico quando incluído no LMS.

### 4.5 Alcance Studio Intelligence

- **Repositório:** `Lima-Virtual-Pro/Alcance-Studio-Inteligence`.
- **Versão identificada:** frontend 5.4.3.
- **Evidências anteriores:** QA #103 e empacotamento #65 SUCCESS.
- Backend previsto em Render; persistência SQLite exige disco persistente ou migração para banco gerenciado.
- Dados comerciais/workspace no browser e webhook de conversão exigem teste real de persistência, OAuth, tracking e eventos.
- Documentação antiga ainda cita 5.1.6/5.4.0; padronizar versão e changelog.

### 4.6 SecPulse Studio

- **Repositório:** `Lima-Virtual-Pro/sec-pulse`.
- **Versão identificada:** 4.5.5, marcadores examinados alinhados.
- **Evidências:** QA `50460850309` SUCCESS; deploy GitHub Pages `50460843740` SUCCESS.
- Correções anteriores incluíram escaping HTML e testes de regressão.
- Supabase independente, projeto identificado como `xacuawtdrdqjoyxmkykg`.
- Callback OAuth documentado: `https://xacuawtdrdqjoyxmkykg.supabase.co/auth/v1/callback`. Não alterar o Site URL global do Supabase sem análise de impacto.
- Limites conhecidos de workspaces/roles locais e sincronização manual; não declarar RBAC empresarial server-side sem testes.

**Homologação pendente:** navegador em produção, isolamento multi-conta, permissões negativas, scanner dinâmico, backup/restore, limites, recuperação e pentest independente.

### 4.7 SWIRI — plataforma

- **Repositório principal identificado:** `onsitelimavirtual/swiri`.
- README aponta 3.10.1 como candidata; documentação 3.11 também aparece como candidata.
- Repositório antigo `Lima-Virtual-Pro/swiri` aponta 3.8.4 RC. Resolver repositório canônico e release oficial.
- Workflows de contrato, SBOM e scanner Trivy documentados.
- Homologação requer sessões JWT reais, isolamento entre workspaces, telemetria real Windows/Linux, baseline UEBA, backup/recuperação, carga e pentest.
- **Nota de interpretação:** matrículas de teste anteriormente ativas foram suspensas intencionalmente. Não tratar essa suspensão como falha de acesso, baixa adesão ou evidência negativa de atividade da plataforma. Matrículas não são métrica de validação técnica do SWIRI.
- SWIRI Academy é produto educacional separado da plataforma SWIRI; não confundir matrícula/curso com workspace operacional.

### 4.8 Sistemas relacionados sem revalidação integral

| Sistema | Documentação mínima a completar |
|---|---|
| TwoSix English | Arquitetura Cloudflare Workers, autenticação, licença, Kiwify, domínio, logs, privacidade, fluxo do aluno e testes de renovação. |
| San Financer | Frontend/backend, modelo financeiro, dados pessoais/financeiros, autenticação, assinatura, webhook Kiwify, exportação e recuperação. |
| Dataservice | Finalidade, API, dados, persistência, autenticação, integração e SLA. |
| AVI + EDI | Motores, orquestração, fontes de conhecimento, permissões, observabilidade, versões e critérios de qualidade. |
| TI Suporte Avançado | Escopo de atendimento, chamados, contratos, segurança, suporte e limites de responsabilidade. |
| Imob Velocity | Arquitetura do jogo, dados, monetização, publicação, telemetria e licenças de conteúdo. |

**NAVI:** projeto educacional independente; não integra a arquitetura do portal neste dossiê e não foi incluído na avaliação econômica principal do portal.

## 5. Infraestrutura, ambientes e hospedagem

| Serviço | Uso conhecido | Controles exigidos |
|---|---|---|
| GitHub Pages | Portal e aplicações estáticas selecionadas | Branch de publicação, workflow, domínio, HTTPS, rollback e artefato |
| GitHub Actions | QA, build, empacotamento e deploy | Status por commit, logs, artefatos, proteção de branch e aprovação |
| Supabase | Auth, PostgreSQL, RLS e Edge Functions | Projetos por produto quando necessário, backup, secrets, migrations, RLS e logs |
| Render | Backend Alcance | Persistent Disk ou banco gerenciado, health checks, rollback, secrets e monitoramento |
| Cloudflare Workers/Pages | TwoSix English e migrações associadas | Bindings, secrets, rotas, observabilidade, rollback e limites |
| Kiwify | Checkout e eventos de pagamento/licença | Webhook autenticado, idempotência, conciliação, reembolso e chargeback |
| Domínios/DNS | Endereços institucionais e de produtos | Inventário de zonas, titularidade, DNS, TLS, renovação e plano de mudança |

### 5.1 Separação de ambientes

- **Desenvolvimento:** dados fictícios, chaves próprias e testes rápidos.
- **Homologação:** ambiente separado, pagamentos sandbox ou transações controladas, contas de teste e logs identificáveis.
- **Produção:** segredos exclusivos, backups, monitoramento, mudanças revisadas e rollback testado.

Não reutilizar credenciais entre desenvolvimento e produção nem executar testes destrutivos em dados reais.

## 6. Identidade, autenticação e autorização

A autenticação é federada por produto. A presença de Supabase Auth em um sistema não comprova compartilhamento de sessão com outros produtos.

| Controle | Requisito | Teste de aceite |
|---|---|---|
| Login | Fluxo documentado por produto; OAuth/PKCE quando aplicável | Login válido/inválido, cancelamento, retorno e sessão persistente |
| Logout | Encerrar sessão e limpar estado local seguro | Retorno à rota pública; chamadas protegidas falham |
| Recuperação | E-mail e token com expiração | Token inválido/expirado não redefine senha |
| Autorização | Verificação server-side de usuário, papel, recurso e workspace | Conta A não acessa dados de B; usuário sem papel recebe 403 |
| RLS | Políticas explícitas por tabela e operação | SELECT/INSERT/UPDATE/DELETE positivos e negativos |
| Administração | MFA recomendado, privilégio mínimo e trilha de auditoria | Ações administrativas rastreáveis |
| Segredos | Secrets em ambiente de execução, rotação e acesso restrito | Nenhum segredo em bundle, logs ou repositório público |

## 7. Dados, privacidade e LGPD

Cada sistema deve possuir inventário de dados próprio. A política institucional não deve afirmar controles que não estejam implementados em todos os produtos.

Requisitos:
1. Mapear categorias de dados, titulares, finalidades e bases legais.
2. Identificar controlador, operadores, suboperadores e responsabilidades contratuais.
3. Definir retenção por categoria, exclusão, anonimização e bloqueio legal.
4. Documentar hospedagem, região, transferência internacional e fornecedores.
5. Registrar consentimento quando essa for a base legal; não usar consentimento como base universal.
6. Oferecer canal para direitos dos titulares e processo interno de resposta.
7. Definir resposta a incidentes, avaliação de risco e comunicação conforme legislação aplicável.
8. Aplicar minimização, controle de acesso, criptografia em trânsito e proteção de backups.
9. Separar dados de teste e produção; usar dados sintéticos sempre que possível.

**Kids Creator:** exige avaliação específica de dados de crianças/adolescentes, melhor interesse, transparência adequada, minimização, supervisão e revisão jurídica especializada antes da comercialização.

## 8. Segurança de aplicação e infraestrutura

| Domínio | Controles mínimos |
|---|---|
| Código | Revisão por pull request, proteção de branch, análise de dependências, secret scanning e SBOM |
| Frontend | CSP quando viável, escaping, validação de entrada e proteção contra XSS/CSRF conforme arquitetura |
| API | Autenticação, autorização por recurso, rate limiting, validação de schema e limites de payload |
| Banco | RLS, privilégios mínimos, migrations revisadas, backup e logs de auditoria |
| Webhooks | Verificação de autenticidade/origem, idempotência, replay protection, retries e fila de falhas |
| Infraestrutura | TLS, headers, patching, monitoramento, hardening e gestão de vulnerabilidades |
| Operação | MFA administrativo, rotação de segredos, inventário de acessos e resposta a incidentes |

## 9. Integrações e contratos de interface

### 9.1 Pagamentos e licenciamento

Para cada integração Kiwify, registrar endpoint, segredo de validação, eventos aceitos, mapeamento de produto, regra de licença, validade, cancelamento, reembolso, chargeback, idempotency key e política de repetição. Segredos não devem ser armazenados neste documento ou no frontend.

Fluxo mínimo:
1. Receber o evento de pagamento no backend.
2. Validar autenticidade e integridade do evento.
3. Validar produto, valor, status e identificador da transação.
4. Processar de forma idempotente.
5. Provisionar ou atualizar licença/matrícula.
6. Tratar cancelamento, reembolso e chargeback.
7. Registrar trilha auditável e permitir conciliação.

### 9.2 Contratos de API

Cada integração deve documentar método, rota, autenticação, escopo, payload, resposta, erros, timeout, retry, idempotência, versionamento e política de dados. Nunca registrar credenciais reais ou tokens.

## 10. Fluxos operacionais

| Fluxo | Passos essenciais | Evidência de conclusão |
|---|---|---|
| Acesso ao portal | Abrir domínio → navegar → selecionar produto → carregar destino | Links válidos, TLS e smoke test por rota |
| Compra de curso | Checkout → webhook → validação → matrícula/licença → comunicação | Transação real/sandbox documentada e conciliação |
| Acesso ao curso | Login → verificar matrícula/licença → servir conteúdo | Conta autorizada acessa; não autorizada é bloqueada |
| Progresso/avaliação | Registrar progresso → avaliar → calcular conclusão | Persistência e regras server-side |
| Certificado | Cumprir critérios → emitir → verificar → revogar se necessário | ID verificável e trilha de auditoria |
| Suporte | Abrir solicitação → classificar → responder → resolver → encerrar | Ticket, SLA e registro de resolução |
| Incidente | Detectar → conter → investigar → recuperar → comunicar | Relatório de incidente e ações corretivas |

## 11. QA e homologação

| Sistema | Evidência positiva registrada | Homologação ainda necessária |
|---|---|---|
| Portal | Smoke test #69 SUCCESS | Domínio/TLS externo, rotas, links e dispositivos |
| LMS | Estado saudável documentado, RLS e rotinas server-side | Compra, matrícula, OAuth, progresso, certificado, revogação e recuperação |
| IA Estendida | Webhook v17 ativo | Compra real, duplicidade, cancelamento, expiração e certificado |
| Alcance | QA #103 e package #65 SUCCESS | OAuth, webhook, persistência após redeploy e conversão |
| SecPulse | QA 50460850309 e Pages deploy 50460843740 SUCCESS | E2E real, isolamento multi-conta, backup/restore e pentest |
| SWIRI | Workflows de contrato/SBOM/Trivy documentados | Sessões reais, telemetria, isolamento, carga, recuperação e pentest |

**Regra de aprovação:** sucesso de build, QA estático ou deploy comprova somente o escopo daquele workflow. Não substitui teste de navegador, segurança, persistência, autorização, recuperação ou compra ponta a ponta.

## 12. Observabilidade, suporte e continuidade

| Área | Definição necessária |
|---|---|
| Logs | Formato estruturado, correlation/request ID, retenção, acesso restrito e redaction |
| Métricas | Disponibilidade, latência, erros, filas, webhooks, autenticação, uso e consumo |
| Alertas | Falhas de login, webhook, banco, deploy, backup, uso anômalo e indisponibilidade |
| Backup | Frequência, criptografia, retenção, cópia isolada e responsável |
| Restauração | Teste periódico documentado; RPO/RTO definidos por produto |
| Incidentes | Severidade, responsável, comunicação, contenção, evidências e postmortem |
| Suporte | Canal monitorado, horário, prazo de resposta, escopo e limites |
| Mudanças | PR, revisão, aprovação, janela, rollback e registro |

## 13. Riscos e pendências prioritárias

| Prioridade | Risco/pendência | Ação de fechamento |
|---|---|---|
| Crítica | Direitos e distribuição sem dossiê comprobatório por ativo | Matriz de autoria, contribuições, licenças e cessões assinadas |
| Crítica | Termos, privacidade e contrato ainda em minuta | Completar fornecedor, oferta, preços, prazos, suporte e dados |
| Crítica | Pagamentos e provisionamento não homologados em todos os cursos | Testar eventos positivos/negativos, idempotência e conciliação |
| Alta | Domínio canônico e CNAME histórico divergentes | Validar DNS, TLS, rotas e autenticação antes de alteração |
| Alta | Persistência do Alcance em Render | Confirmar disco persistente ou banco gerenciado e teste após redeploy |
| Alta | SecPulse sem E2E multi-conta/pentest | Testes negativos, isolamento e avaliação independente |
| Alta | SWIRI com divergência de repositório/versão | Definir repositório canônico e release final; homologar telemetria |
| Média | Write and Back com versões divergentes | Unificar release e documentação |
| Média | Produtos relacionados sem revalidação | Executar auditoria individual por sistema |
| Média | Ausência de SLA/continuidade formal | Definir suporte, RPO/RTO, backup e incidentes |

## 14. Plano de trabalho para fechamento

1. **Governança e titularidade:** matriz de ativos, autores, contribuições, licenças e direitos de distribuição; encerrar com documentos revisados e assinados.
2. **Base institucional:** domínio canônico, inventário de links/páginas, TLS e rotas; encerrar com smoke test externo reproduzível.
3. **Documentação legal:** termos, privacidade, contrato, suporte e oferta; encerrar após revisão jurídica e publicação.
4. **LMS e cobrança:** compra, webhook, matrícula, licença e certificado; encerrar com E2E de ciclo de vida.
5. **Aplicações:** QA específico de Alcance, SecPulse e SWIRI; encerrar com testes funcionais, segurança e continuidade.
6. **Produtos relacionados:** dossiês de TwoSix, San Financer, Dataservice, AVI/EDI, TI Suporte e Imob Velocity; encerrar com evidência técnica atual por sistema.
7. **Operação:** monitoramento, suporte, backup/restore e incidentes; encerrar após simulação operacional.
8. **Liberação:** laudo final por produto e matriz de prontidão; liberar somente os produtos com todos os gates aplicáveis aprovados.

## 15. Titularidade declarada e limites

A declaração fornecida para fins documentais é:

> “Nailson Rodrigues de Lima informa ser o autor titular de todas as aplicações do portfólio. Contato institucional: onsite.limavirtual@gmail.com.”

Esta declaração registra a informação do titular, mas não substitui prova documental de autoria, cadeia de direitos, contribuições de terceiros, cessões, licenças de código aberto, direitos sobre conteúdo, marcas, domínios ou contratos de distribuição. Esses itens devem ser verificados por ativo.

## 16. Glossário

- **API:** interface programática para comunicação entre sistemas.
- **CI/CD:** integração e entrega/implantação contínuas.
- **E2E:** teste ponta a ponta de um fluxo completo.
- **JWT:** token que representa claims de autenticação/autorização.
- **LMS:** Learning Management System; plataforma de gestão de aprendizagem.
- **RLS:** Row Level Security; políticas de acesso por linha no banco.
- **SBOM:** inventário de componentes de software e dependências.
- **SLA:** acordo de nível de serviço.
- **RPO:** ponto máximo de perda de dados tolerável.
- **RTO:** tempo máximo objetivo para recuperação.
- **Webhook:** notificação HTTP emitida por um serviço após um evento.

---

**Controle de revisão:** versão 1.0 — consolidado em 19/12/2026. Atualizar este dossiê quando houver alteração relevante de arquitetura, repositório canônico, domínio, versão, provedor, integração, fluxo de dados, controles de segurança ou resultado de homologação.
