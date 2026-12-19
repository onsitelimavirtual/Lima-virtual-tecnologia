# Auditoria integrada de prontidão — Lima Virtual Tecnologia

**Data-base:** 19/12/2026  
**Portal informado:** https://tecnologia.limavirtual.com.br/  
**Repositório institucional:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch de produção examinada:** `portfoliolimavirtual`  
**Branch desta auditoria:** `audit/auditoria-integral-lima-virtual-tecnologia-2026-12-19`  
**Classificação:** auditoria integrada documental e estática, com revalidação de evidências de QA disponíveis. Não é pentest, certificação independente nem homologação completa em navegador.

> **Conclusão executiva:** PRONTIDÃO GLOBAL CONDICIONADA — NÃO APROVAR O ECOSSISTEMA INTEIRO PARA COMERCIALIZAÇÃO IRRESTRITA. Há ativos com entregas técnicas e QA positivos, mas existem bloqueios transversais e pendências específicas por produto. A liberação deve ser individual, após evidência ponta a ponta.

## 1. Escopo e método

Foram examinados:
- Código-fonte do portal institucional, links, catálogo, scripts de autenticação e configuração pública.
- Dossiê técnico mestre, manual operacional, FAQ e auditoria comercial anteriores.
- Documentação de release/QA disponível para LMS, SecPulse, SWIRI, Alcance Studio e Dataservice.
- Repositórios e READMEs disponíveis para TwoSix English e Write and Back.
- Documentos legais ligados ao portal e seus textos visíveis.

Foram classificados os itens como:
- **Comprovado documentalmente/estaticamente:** há artefato ou resultado específico consultado.
- **Parcial:** há implementação ou teste limitado, mas faltam cenários relevantes.
- **Pendente:** não foi encontrada evidência suficiente de execução/aceite.
- **Não verificável nesta rodada:** depende de navegador real, painel de provedor, conta operacional ou ambiente externo não acessível.

O acesso automatizado direto ao domínio informado não retornou conteúdo verificável pelo canal de consulta utilizado. Isso **não comprova indisponibilidade**. A análise do portal foi feita pelo código versionado e não substitui teste real do domínio, TLS, DNS, cache e rotas em navegador.

## 2. Parecer global

**Status: CONDICIONADO / NÃO HOMOLOGADO COMO ECOSSISTEMA INTEGRAL.**

A infraestrutura e os produtos demonstram trabalho técnico real, documentação e alguns pipelines de QA aprovados. Contudo:
1. A documentação legal institucional ainda contém identificação de fornecedor/controlador por completar e declara caráter pré-comercial.
2. Não há evidência de fluxo de venda, pagamento, provisionamento, expiração, reembolso e suporte homologado para todos os produtos.
3. Os produtos usam arquiteturas e identidades separadas; SSO, licenciamento centralizado e telemetria unificada não estão comprovados.
4. A prontidão de segurança e operação varia por produto.
5. Diversos ativos relacionados estão no inventário, mas não têm evidência recente suficiente para uma decisão comercial positiva.
6. Não foi executado teste independente de navegador para o conjunto de rotas e produtos.

**Decisão recomendada:** manter o portal como catálogo institucional com estados comerciais explícitos. Não apresentar todo o portfólio como operação comercial plenamente homologada. Liberar apenas produtos que fechem seus gates próprios.

## 3. Portal institucional — análise estática

### Evidências observadas
- Repositório: `onsitelimavirtual/Lima-virtual-tecnologia`.
- Branch: `portfoliolimavirtual`.
- Arquivo principal: `index.html`, blob `6ea4c28cb29cea4c71551f7d4f41ca794a85ab06`.
- Título e identidade: “Lima Virtual — Tecnologia e Educação”.
- Catálogo visível: SecPulse Studio, Programação Assistida por IA, Inteligência Artificial Estendida, Desenvolvimento Web com IA, IA Aplicada aos Negócios, SWIRI Academy e Laboratórios.
- Links de contato institucional e de proposta empresarial.
- A página carrega `lvc-config.js`, `lvc-platform.js` e `lvc-portal-auth.js`.
- A configuração do cliente usa chave Supabase publishable/anon, apropriada para uso público quando protegida por RLS e privilégios mínimos. Não foi encontrado motivo para tratar essa chave pública, por si só, como segredo comprometido.
- Verificação estática simples encontrou texto alternativo nas duas imagens principais e nenhum link externo com `target=_blank` sem `rel=noopener` no HTML examinado.

### Achados
**PORT-01 — Catálogo institucional incompleto em relação ao inventário tecnológico (prioridade média).**  
O portal apresenta SecPulse e cursos, mas não oferece uma visão clara e atualizada dos demais ativos identificados no ecossistema, como Alcance Studio, SWIRI plataforma, Dataservice e TwoSix English. O SWIRI Academy educacional não deve ser confundido com a plataforma SWIRI.  
**Ação:** decidir quais ativos integram a oferta institucional e publicar catálogo com estado verificável (disponível, piloto, demonstração, em homologação ou não comercializado).

**PORT-02 — Domínio publicado não validado em navegador nesta auditoria (prioridade alta para release).**  
O domínio informado não retornou conteúdo verificável pelo canal automatizado. O código-fonte não prova DNS, TLS, cache, roteamento ou equivalência do conteúdo servido.  
**Ação:** executar teste real desktop/mobile, confirmar certificado, headers, redirecionamentos, rotas, versão e commit efetivamente servido. Não classificar como indisponível apenas pela falha da ferramenta de consulta.

**PORT-03 — Página institucional e documentos legais sem governança transversal suficiente (prioridade crítica comercial).**  
Os links do rodapé apontam para documentos intitulados “Termos de Uso — IA Estendida” e “Política de Privacidade — IA Estendida”, embora o portal apresente vários produtos e cursos. Os próprios documentos dizem “pré-comercial” e pedem revisão final/preenchimento de dados do fornecedor. A política deixa o controlador como “[nome ou razão social, documento e contato a preencher]”.  
**Ação:** publicar documentos institucionais e anexos específicos por produto, com fornecedor/controlador, dados de contato, oferta, preço, validade, cancelamento, reembolso, suporte, finalidades, bases legais, operadores, retenção, transferências internacionais e canais de titulares preenchidos e revisados.

**PORT-04 — Não há prova de status comercial/operacional por produto na interface (prioridade média).**  
O catálogo não deve sugerir disponibilidade comercial uniforme se o inventário registra pilotos, drafts e integrações pendentes.  
**Ação:** diferenciar claramente demonstração, piloto, homologação e venda ativa, evitando chamadas de compra para produto sem gate concluído.

## 4. Autenticação, autorização e LMS

### Evidências observadas
- Supabase LMS identificado como projeto `piagfpnjiwpngbikkkfp`.
- `lvc-config.js` usa chave publishable/anon e define `requireEnrollment: true`.
- `lvc-platform.js` usa Supabase Auth com PKCE, sessão persistente e refresh automático.
- A autorização administrativa consulta RPC server-side `lvc_is_admin`; o código não usa e-mail informado pelo navegador como autorização.
- O acesso a cursos considera matrícula/validade e exceção administrativa server-side.
- O dossiê anterior registra RLS nas tabelas examinadas e rotinas server-side para progresso, avaliações e certificados.

### Achados
**LMS-01 — Fluxos de matrícula e pagamento não homologados de forma uniforme (prioridade crítica comercial).**  
O dossiê registra webhook específico da IA Estendida, mas não comprova webhook genérico para todos os cursos. Programação Assistida por IA, Desenvolvimento Web com IA e IA Aplicada aos Negócios ainda exigem validação do checkout/webhook/provisionamento.  
**Ação:** por curso, testar compra aprovada, evento repetido, pagamento pendente, cancelamento, reembolso, chargeback, expiração, renovação e bloqueio após revogação.

**LMS-02 — Guarda de matrícula identificada como pré-release no código (prioridade alta).**  
A configuração comenta expressamente que o guard foi habilitado antes da liberação e que o deploy deve ser feito somente após teste de matrícula ativa e ativação administrativa. A proteção de página estática não é DRM e não impede que o HTML público seja baixado.  
**Ação:** confirmar fluxo real em navegador com conta administrativa e duas contas de aluno (uma autorizada e outra sem acesso), incluindo refresh, logout, expiração e tentativa direta de abrir a URL do conteúdo.

**LMS-03 — Certificado e avaliação exigem E2E por produto (prioridade alta).**  
Rotinas descritas no banco não comprovam o fluxo real de conclusão, emissão, validação pública e revogação em cada curso.  
**Ação:** executar testes controlados sem emitir certificados reais; guardar IDs de execução e resultados.

**LMS-04 — Versões e dependências educacionais precisam de reconciliação (prioridade média).**  
Write and Back aparece como 5.2.0 integrado ao LMS e 5.0.3 no repositório autônomo.  
**Ação:** declarar versão integrada, versão independente, matriz de compatibilidade e changelog.

### Curso Desenvolvimento Web com IA
A auditoria pedagógica v3.0 registrou 10 módulos/100h, 50 flashcards, 30 questões únicas e avaliação final balanceada. A migração foi aplicada e os testes estruturais passaram. Permanecem piloto, revisão independente, navegação autenticada e aferição empírica da carga horária. O PR #13 continua aberto e não foi incorporado à branch de publicação no momento desta auditoria.

## 5. SecPulse Studio

### Evidências observadas
- Repositório `Lima-Virtual-Pro/sec-pulse`; README consultado identifica release 4.5.5 e limitações do scanner.
- A documentação de publicação 4.5.4 registra QA de repositório aprovado, mas não confirma que a versão servida em Pages corresponda ao commit aprovado.
- O scanner é estático/parcial e o score é heurístico.
- Workspaces e papéis locais não constituem autorização de servidor.
- Auditoria anterior do backend identificou ausência de evidência suficiente sobre schema remoto, policies, grants, triggers e isolamento; também descreveu risco de sincronização em múltiplas chamadas e duplicidade em retries.
- O registro complementar confirma que o responsável informou sucesso do retorno OAuth após ajuste; isso não equivale a teste independente de todos os fluxos.

### Parecer
**SEC-PULSE: QA estático favorável; prontidão multiusuário/comercial condicional.**  
Não anunciar como SaaS empresarial multiusuário até comprovar autorização server-side, RLS/grants, isolamento entre contas, consistência/idempotência da sincronização, equivalência do deploy e backup/restore.

**Ações prioritárias:** validar domínio e versão servida; testar login/refresh/logout; testar duas contas e workspaces com leituras/escritas cruzadas; revisar interpolação em `innerHTML`; validar backups JSON e restauração; documentar limites do scanner e não apresentar score heurístico como certificação de segurança.

## 6. SWIRI — plataforma de operações de segurança

### Evidências observadas
- Repositório principal identificado: `onsitelimavirtual/swiri`.
- README declara 3.10.1 como versão em branch de evolução; 3.11 aparece como documentação candidata.
- Auditoria 3.10.1 registra workflows de contrato, frontend, collector, telemetria e security scanner como SUCCESS no commit indicado.
- Edge Function `swiri-api` v9 aparece ativa com JWT obrigatório; RLS e regras de acesso a workspace estão documentadas.
- A auditoria de release registra QA operacional 18/28 aprovados, zero falhas e dez bloqueios por evidência insuficiente em uma execução consultada; outros workspaces tinham dados, mas não comprovavam todos os critérios.
- Permanecem sessões reais JWT para três contas/workspaces, amostras reais de telemetria e detecções, pentest independente, MFA/credenciais comprometidas e backup/restore com RPO/RTO.
- A documentação não declara homologação operacional ou prontidão comercial aprovada.

### Parecer
**SWIRI: engenharia e automações documentadas; homologação operacional pendente.**  
Os bloqueios do QA devem continuar como “evidência insuficiente”, não ser convertidos artificialmente em aprovação. Matrículas de teste suspensas intencionalmente não são indicador de atividade ou de falha do SWIRI.

**Ações prioritárias:** teste E2E com JWT real e isolamento multi-workspace; ingestão real Windows/Linux; validação de baseline UEBA e detecções; backup/restore; pentest; definição de release canônica entre repositórios e versões.

## 7. Alcance Studio Intelligence

### Evidências observadas
- Repositório `Lima-Virtual-Pro/Alcance-Studio-Inteligence`; README identifica 5.4.3.
- API FastAPI em Render; endpoints de análise, tracking, métricas e webhook de conversão.
- A análise V5.4.3 é baseada em extração/classificação e sinais, não em modelo generativo externo; resultados são assistivos e requerem revisão humana.
- O README informa que a persistência de tracking usa SQLite no disco do serviço; sem disco persistente, eventos podem se perder em reinicializações.
- Segredo de webhook deve ficar apenas nas variáveis de ambiente do Render e no remetente.
- Configuração do Blueprint, variáveis Render, OAuth, persistência e eventos reais ainda precisam de confirmação operacional.

### Parecer
**ALCANCE: versão de código documentada; prontidão comercial condicionada à persistência e E2E.**

**Ações prioritárias:** confirmar persistent disk ou migrar para banco gerenciado; testar restart/redeploy sem perda; autenticar webhook e testar replay/duplicidade; testar OAuth e tracking em ambiente publicado; confirmar CORS e domínio canônico; revisar termos e privacidade próprios; manter distinção entre análise heurística e validação independente.

## 8. Dataservice Condutor Enterprise

### Evidências observadas
- Repositório `Lima-Virtual-Pro/dataservice`; README identifica 6.1.0.
- Supabase identificado como `xacuawtdrdqjoyxmkykg`, região `ca-central-1` (Canadá).
- Seis tabelas com RLS, schema privado e bucket dedicado; funções e RPCs de gestão/compartilhamento documentadas.
- Testes SQL transacionais de autorização e gestão de membros aprovados; usuário reportou teste de recuperação da lixeira, download por link e limites.
- A QA e o checklist de produção mantêm pendentes E2E com duas contas reais, convites reais e e-mails, recuperação de senha, compartilhamento com e-mail correto/incorreto, backup/restauração do banco e objetos Storage.
- A própria documentação classifica o produto como homologação parcial, não produção comercial plenamente validada.

### Parecer
**DATASERVICE: funcionalidade e controles SQL parciais; não liberar para documentos reais/comercialização ampla antes dos E2E e recuperação.**

**Ações prioritárias:** testar convite/aceitação e recuperação em navegador; testar isolamento owner/admin/editor/viewer com duas organizações; testar upload, download, limite, expiração e revogação; restaurar banco e Storage em ambiente isolado; avaliar transferência internacional para Canadá, operadores, contratos e bases legais antes de tratar dados pessoais reais.

## 9. TwoSix English

### Evidências observadas
- Repositório institucional `onsitelimavirtual/TwoSix-English` contém README extremamente sucinto, sem arquitetura, runbook ou critérios de homologação suficientes no arquivo consultado.
- O histórico de projeto registra migração para Cloudflare Workers e fluxos de login/licença Kiwify, mas esta rodada não encontrou documentação técnica atual suficiente no repositório canônico para revalidar versão, autenticação, cobrança, renovação, expiração, suporte e privacidade.

### Parecer
**TWO SIX: não verificável suficientemente nesta rodada.**  
Não significa que o serviço não funcione; significa que faltam evidências técnicas atuais para uma decisão de prontidão.

**Ação:** consolidar repositório canônico, domínio, worker, versão, configuração de Auth, licença, webhook, logs, testes de renovação/expiração e documentação legal; executar E2E real de aluno e administrador.

## 10. Write and Back, AVI/EDI e ativos relacionados

### Write and Back
O repositório autônomo apresenta 5.0.3, enquanto a integração LMS foi identificada como 5.2.0. Reconciliar versões, limites, permissões, telemetria e responsabilidade de suporte. Tratar como componente integrado e evitar dupla contagem econômica.

### AVI + EDI / Dataservice / TI Suporte / San Financer / Imob Velocity
Estes ativos constam do inventário histórico, mas não houve evidência atual suficiente nesta rodada para aprovar sua prontidão individual. Exigir repositório canônico, versão, arquitetura, titularidade, dependências, dados tratados, documentação, QA, E2E e suporte. Não atribuir estado de “pronto” por mera inclusão no portfólio.

### NAVI
Permanece projeto independente e fora do perímetro da arquitetura e da avaliação principal do portal Lima Virtual Tecnologia. Não consolidar nem valorar em conjunto sem solicitação expressa.

## 11. Governança, LGPD, direitos e continuidade

**GOV-01 — Identificação do fornecedor/controlador e documentos legais incompletos (crítico).**  
Os documentos consultados são pré-comerciais e não podem sustentar uma oferta ampla enquanto mantiverem placeholders.  
**Ação:** preencher dados do fornecedor e do controlador, escopo por produto, termos de contratação, política de privacidade, canal de direitos, retenção, subprocessadores e incidentes; revisão jurídica antes da cobrança.

**GOV-02 — Transferência internacional e provedores (alto).**  
Dataservice registra armazenamento no Canadá. Cada produto deve mapear região, operadores, transferências, salvaguardas e contratos.  
**Ação:** elaborar inventário de tratamento e matriz de transferências por produto, sem presumir que a política genérica cubra todos os serviços.

**GOV-03 — Cadeia de direitos e licenças (crítico comercial).**  
A declaração de titularidade informada não substitui documentos de autoria, cessões/licenças de colaboradores, dependências open source, conteúdos, marcas, domínios e direito de distribuição.  
**Ação:** montar matriz por ativo e comprovar direitos de exploração e transferência.

**GOV-04 — Backup/restore e continuidade sem evidência transversal (alto).**  
Há runbooks e requisitos documentados, mas não existe evidência de restauração testada para todos os produtos.  
**Ação:** definir RPO/RTO, retenção, responsáveis, criptografia, cópias externas e ensaios de restauração por banco, arquivos e objetos.

**GOV-05 — Operação e suporte (alto).**  
Não há SLA operacional, escala de suporte, canal/ticket, tempos de resposta, severidade, escalonamento e status page consolidados para todo o portfólio.  
**Ação:** estabelecer modelo mínimo de suporte por produto e política de incidentes.

## 12. Matriz consolidada de prontidão

| Componente | Estado da evidência | Decisão de prontidão |
|---|---|---|
| Portal institucional | Código estático analisado; domínio/produção não testado em navegador | Condicionado |
| Documentos legais transversais | Pré-comerciais; placeholders e escopo específico de IA Estendida | Bloqueador comercial |
| LMS / cursos | Auth e rotinas documentadas; E2E comercial não uniforme | Condicionado |
| Desenvolvimento Web com IA 100h | QA estrutural pedagógico aprovado; piloto e E2E pendentes; PR #13 aberto | Aprovado no escopo pedagógico, não homologado integralmente |
| SecPulse Studio | QA estático favorável; backend/produção/multi-conta pendentes | Condicionado |
| SWIRI plataforma | Workflows e componentes documentados; QA operacional bloqueado por evidência | Não homologado operacionalmente |
| Alcance Studio | API e versão documentadas; persistência durável e E2E pendentes | Condicionado |
| Dataservice | SQL e alguns testes funcionais positivos; E2E/backup/transferência pendentes | Homologação parcial |
| TwoSix English | Documentação atual insuficiente nesta rodada | Não verificável |
| Write and Back | Divergência de versão integrada/autônoma | Condicionado |
| AVI/EDI, San Financer, TI Suporte, Imob Velocity | Sem evidência atual suficiente nesta rodada | Não verificáveis |

## 13. Plano de fechamento — ordem recomendada

### P0 — Antes de qualquer expansão comercial
1. Corrigir e finalizar documentos legais institucionais e específicos por produto.
2. Fechar cadeia de direitos, licenças e titularidade de cada ativo comercializado.
3. Definir quais produtos estão efetivamente à venda e seus status no portal.
4. Testar pagamento, provisionamento, expiração, cancelamento e reembolso por produto.
5. Validar autorização server-side, RLS e isolamento dos produtos multiusuário.

### P1 — Antes de operação com dados reais ou escala
6. Executar E2E de navegador desktop/mobile e testes negativos.
7. Confirmar persistência durável de Alcance e demais backends.
8. Realizar backup/restore ensaiado e definir RPO/RTO.
9. Fechar testes de convite, e-mail, Storage e isolamento do Dataservice.
10. Fechar homologação operacional SWIRI, incluindo telemetria e workspaces reais.
11. Confirmar versão servida e publicação do SecPulse.

### P2 — Governança contínua
12. Unificar versões e changelogs.
13. Criar inventário de dados, operadores e transferências internacionais.
14. Criar runbooks, suporte, SLA e gestão de incidentes por produto.
15. Instituir painel de release/readiness com evidência, data, responsável e validade.

## 14. Limites desta auditoria

Esta rodada não executou:
- login real em todos os produtos;
- navegação autenticada e compra em browser controlado;
- DAST, pentest ou exploração de vulnerabilidades;
- validação de todos os projetos Supabase, Render e Cloudflare nos respectivos painéis;
- restauração real de backups de todos os sistemas;
- auditoria jurídica independente;
- comprovação documental de direitos autorais/licenças.

Portanto, o documento é um parecer integrado de prontidão baseado em código e evidências acessíveis, não um certificado de segurança ou homologação integral. Os itens pendentes devem ser fechados antes de alterar o status global.

## 15. Referências internas consultadas

- Portal: `index.html`, `secpulse.html`, `lvc-config.js`, `lvc-platform.js`, `lvc-portal-auth.js`, branch `portfoliolimavirtual`.
- Dossiê técnico mestre, manual operacional, FAQ e auditoria de prontidão comercial, PR #12 (merged).
- Auditoria pedagógica Desenvolvimento Web com IA v3.0 e PR #13 (aberto, não merged).
- SecPulse: `README.md`, `docs/PUBLICATION_AUDIT_4.5.4_2026-12-19.md`, `BACKEND_AUDIT_4.5.1.md`.
- SWIRI: `README.md`, `docs/SWIRI-3.10.1-RELEASE-AUDIT.md`.
- Alcance Studio: `README.md` 5.4.3.
- Dataservice: `README.md`, `QA_RESULTADOS.md`, `CHECKLIST_PRODUCAO.md`.
- TwoSix English: `README.md`.
- Write and Back: `README.md` 5.0.3.
- Documentos legais: `cursos/termos.html` e `cursos/privacidade.html`.

**Parecer final:** a Lima Virtual Tecnologia possui um portfólio real e tecnicamente significativo, mas a prontidão é heterogênea. O portal pode continuar apresentando o ecossistema com transparência; a comercialização deve ser autorizada por produto, nunca presumida para todo o conjunto.