# Manual Técnico de Operação — Portal Lima Virtual Tecnologia e Sistemas Relacionados

**Titular declarado:** Nailson Rodrigues de Lima  
**Contato institucional:** onsite.limavirtual@gmail.com  
**Versão:** 1.0  
**Data-base:** 19/12/2026  
**Repositório de referência:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch de documentação:** `audit/prontidao-comercial-2026-12-19`

> **Importante:** este manual orienta a operação segura com base na arquitetura e nas evidências registradas no Dossiê Técnico Mestre. Ele não substitui runbooks específicos dos provedores nem comprova que todos os sistemas estejam homologados. Onde não há evidência de configuração real, o procedimento está marcado como **confirmar no ambiente**. Não registrar ou compartilhar tokens, senhas, chaves privadas, service-role keys, cookies ou segredos de webhook.

## 1. Finalidade e escopo

Orientar operadores e responsáveis técnicos nas rotinas de:
- abertura e verificação diária dos serviços;
- publicação e rollback;
- gestão de autenticação e acessos;
- operação de cursos, licenças e pagamentos;
- monitoramento, suporte e incidentes;
- backup, restauração e continuidade;
- manutenção da documentação e trilha de auditoria.

O portal é uma camada institucional de navegação. LMS, Alcance Studio, SecPulse, SWIRI e demais produtos possuem componentes e ciclos próprios. Não presumir SSO, banco único, cobrança única ou monitoramento centralizado.

**NAVI permanece independente** e fora dos procedimentos de operação integrada descritos aqui.

## 2. Papéis e responsabilidades

| Papel | Responsabilidade operacional |
|---|---|
| Responsável pelo produto | Aprovar escopo, release, comunicação e decisão de retorno |
| Operador técnico | Executar checklist, acompanhar logs, registrar evidências e escalar incidentes |
| Desenvolvedor/revisor | Corrigir código, abrir PR, revisar mudanças e manter testes |
| Administrador de infraestrutura | Gerir DNS, hospedagem, banco, segredos, backups e permissões |
| Atendimento | Registrar solicitações, orientar usuários e escalar casos técnicos |
| Privacidade/encarregado designado | Coordenar solicitações de titulares e incidentes envolvendo dados pessoais |

Uma pessoa pode acumular papéis, mas ações privilegiadas devem ter registro e, sempre que viável, revisão por outra pessoa.

## 3. Regras obrigatórias de operação

1. Nunca editar diretamente a produção para contornar o fluxo de revisão, salvo contingência documentada.
2. Toda alteração deve ter objetivo, responsável, ambiente, commit, evidência de teste e plano de rollback.
3. Não executar testes destrutivos em produção.
4. Não conceder licença ou acesso com base apenas em confirmação visual de pagamento; validar evento no backend e conciliar a transação.
5. Não desabilitar RLS, autenticação, validação de webhook ou controles de autorização para “fazer funcionar”.
6. Não copiar segredos para issues, PRs, relatórios, chats, prints ou arquivos versionados.
7. Restringir dados pessoais em logs; preferir IDs de correlação e dados mascarados.
8. Suspensão de matrículas de teste do SWIRI é intencional e não deve ser interpretada como falha ou métrica de adesão.
9. Distinguir evidência de build/deploy de homologação E2E.
10. Em caso de dúvida sobre o estado de produção, interromper a mudança e confirmar antes de agir.

## 4. Mapa operacional e dependências

| Sistema | Componentes conhecidos | Console/serviço de referência | Observação |
|---|---|---|---|
| Portal institucional | GitHub Pages, domínio customizado | GitHub / DNS | Confirmar domínio canônico e TLS |
| LMS / cursos | Supabase Auth, PostgreSQL, RLS, rotinas server-side | Supabase | Fluxo de matrícula e cobrança deve ser validado por curso |
| IA Estendida | Ambiente de curso e Edge Function Kiwify v17 | Supabase / Kiwify | Compra real e ciclo de vida ainda precisam E2E |
| Write and Back | Integrado ao LMS e versão autônoma | Repositório/ambiente próprio | Versões 5.2.0 e 5.0.3 precisam conciliação |
| Alcance Studio | Frontend 5.4.3 e backend em Render | GitHub / Render | Verificar persistência SQLite em disco/banco gerenciado |
| SecPulse Studio | Aplicação e Supabase próprio | GitHub / Supabase | E2E multi-conta e backup/restore pendentes |
| SWIRI | Aplicação e serviços próprios | GitHub / serviços de execução | Resolver repositório/versão canônicos e validar telemetria |
| TwoSix English | Cloudflare Workers/Pages e licenciamento | Cloudflare / Kiwify | Revalidação operacional individual pendente |
| San Financer | Aplicação e assinatura planejada | Provedor do app / Kiwify | Dados financeiros exigem controles reforçados |
| AVI + EDI / Dataservice / TI Suporte / Imob Velocity | Componentes próprios | Confirmar por projeto | Este manual não presume detalhes de implantação |

## 5. Rotina diária de abertura

Executar no início do expediente ou antes de uma janela de atendimento.

### 5.1 Checklist de saúde

- [ ] Abrir o portal pelo domínio institucional aprovado.
- [ ] Confirmar HTTPS/certificado válido e ausência de alerta de navegador.
- [ ] Percorrer links institucionais prioritários.
- [ ] Consultar status recente dos workflows de deploy e QA.
- [ ] Verificar alertas de hospedagem, banco e funções server-side.
- [ ] Verificar erros recentes de autenticação e webhooks.
- [ ] Confirmar espaço/persistência do backend quando aplicável.
- [ ] Verificar se há incidentes abertos e mudanças em andamento.
- [ ] Registrar horário, operador, resultado e evidências.

### 5.2 Critérios de classificação

- **Normal:** serviços essenciais respondem e não há alertas críticos.
- **Atenção:** degradação parcial, falhas intermitentes ou evidência incompleta; monitorar e abrir ocorrência.
- **Crítico:** indisponibilidade, exposição de dados, acesso indevido, perda de persistência ou cobrança/licenciamento incorretos; iniciar resposta a incidente.

Não declarar “saudável” apenas porque a página inicial abriu. Testar os fluxos críticos do produto, dentro do ambiente de homologação autorizado.

## 6. Publicação e atualização

### 6.1 Fluxo padrão

1. Abrir branch de trabalho a partir da branch base confirmada.
2. Fazer alterações pequenas e rastreáveis.
3. Executar lint, testes unitários, build e verificações de segurança disponíveis.
4. Abrir Pull Request com objetivo, arquivos, risco, evidências e rollback.
5. Revisar diff e dependências; confirmar ausência de segredos e dados pessoais.
6. Aguardar checks exigidos.
7. Aprovar e fazer merge conforme política do repositório.
8. Acompanhar deploy e verificar o commit implantado.
9. Executar smoke tests e fluxos de negócio relevantes.
10. Registrar resultado e encerrar a mudança.

**Não fazer:** publicar diretamente em branch de produção sem revisão; assumir que workflow verde equivale a homologação integral; alterar DNS, Site URL do Supabase ou callback OAuth sem análise de impacto.

### 6.2 Checklist pós-deploy

- [ ] Deploy concluído no commit esperado.
- [ ] URL responde em HTTPS.
- [ ] Página inicial e rotas principais carregam.
- [ ] Login/logout e autorização testados, se aplicável.
- [ ] APIs e funções server-side respondem.
- [ ] Persistência confirmada após recarregar e, quando pertinente, após redeploy.
- [ ] Nenhum erro crítico novo nos logs.
- [ ] Versão exibida e changelog coerentes.
- [ ] Evidência anexada ao PR ou registro de mudança.

### 6.3 Rollback

1. Interromper novas mudanças.
2. Identificar o último commit/release conhecido como estável.
3. Verificar se houve migration ou mudança de dados incompatível.
4. Reverter pelo mecanismo oficial do provedor ou por novo commit de reversão; evitar force-push.
5. Reimplantar versão estável.
6. Validar login, rotas, APIs e persistência.
7. Registrar causa, duração, impacto e ações preventivas.

Se houve migration destrutiva ou alteração de dados, não executar rollback cego: avaliar restauração e compatibilidade com responsável pelo banco.

## 7. Operação de autenticação e autorização

### 7.1 Diagnóstico de login

1. Confirmar URL e domínio de retorno configurados para o produto.
2. Verificar se o provedor de autenticação está operacional.
3. Conferir callback/redirect allowlist sem expor tokens.
4. Inspecionar status HTTP e logs server-side; nunca publicar o bearer token.
5. Confirmar expiração e renovação da sessão.
6. Testar logout e acesso subsequente a rota protegida.
7. Testar usuário sem permissão e acesso cruzado entre contas/workspaces.

Para SecPulse, o callback OAuth documentado é `https://xacuawtdrdqjoyxmkykg.supabase.co/auth/v1/callback`. Não alterar o Site URL global do projeto Supabase sem avaliar os demais fluxos vinculados.

### 7.2 Usuários e privilégios

- Conceder somente o papel necessário.
- Remover acessos de pessoas que não precisam mais operar o sistema.
- Exigir MFA para contas administrativas sempre que disponível.
- Revisar usuários de serviço e tokens periodicamente.
- Não compartilhar contas administrativas.
- Registrar quem autorizou e executou alterações de privilégio.

### 7.3 RLS e isolamento

Antes de publicar mudanças em políticas:
- testar SELECT, INSERT, UPDATE e DELETE com usuário autorizado;
- repetir com usuário não autorizado;
- testar duas contas distintas e workspaces distintos;
- verificar acesso via API direta, não apenas pela interface;
- confirmar que service-role key não chega ao cliente;
- guardar resultado dos testes no PR.

## 8. Operação de cursos, matrícula e licença

### 8.1 Fluxo de compra

1. Usuário realiza checkout no provedor.
2. Webhook chega ao endpoint server-side.
3. Backend valida autenticidade, evento, produto e transação.
4. Processador verifica idempotência.
5. Backend cria/atualiza matrícula ou licença.
6. Usuário recebe orientação de acesso.
7. Operador confere conciliação e logs sem expor dados desnecessários.

### 8.2 Tratamento de eventos

- **Pagamento aprovado:** provisionar acesso somente após validação do backend.
- **Evento repetido:** retornar resultado idempotente; não duplicar licença/matrícula.
- **Pagamento pendente:** não conceder acesso definitivo.
- **Cancelamento/reembolso/chargeback:** aplicar regra contratual e política de suspensão; preservar trilha.
- **Webhook inválido:** rejeitar, registrar metadados seguros e investigar.
- **Falha transitória:** retry controlado; evitar duplicidade.

### 8.3 Conferência manual segura

Quando houver divergência:
- comparar identificador da transação, produto, status e horário entre checkout e backend;
- não solicitar senha ou dados completos de cartão;
- não criar matrícula manual sem autorização e evidência;
- registrar justificativa, operador e referência da transação;
- após correção, testar login do usuário e expiração/revogação conforme regra.

### 8.4 Certificados

Emitir somente quando critérios acadêmicos e de negócio estiverem satisfeitos. Verificar identificador, titular, curso, carga horária, data e mecanismo público/privado de validação. Testar revogação quando houver motivo válido. Não editar diretamente registros de certificado sem trilha de auditoria.

## 9. Operação por produto

### 9.1 Portal institucional

- Verificar domínio canônico, DNS e TLS antes de mudanças.
- Confirmar branch de publicação e workflow.
- Testar links externos e internos após deploy.
- Manter catálogo coerente com o estado real de cada produto.
- Não anunciar como pronto um produto cujo gate comercial esteja pendente.

### 9.2 LMS e cursos

- Monitorar Supabase Auth, banco, RLS e Edge Functions.
- Validar matrícula e licença por curso, sem presumir webhook genérico.
- Verificar progresso, avaliação, conclusão e certificado.
- Executar testes de compra em ambiente de homologação ou transação controlada.

### 9.3 Write and Back

- Confirmar versão efetivamente entregue no LMS e no ambiente autônomo.
- Validar permissões, limites de uso e disponibilidade do motor.
- Não expor chaves de IA no navegador.
- Registrar falhas de geração com identificadores e contexto minimizado.

### 9.4 Alcance Studio Intelligence

- Verificar saúde do serviço Render e logs de aplicação.
- Confirmar que o armazenamento persiste após reinício/redeploy.
- Se SQLite estiver em uso, confirmar disco persistente; caso contrário, tratar como risco de perda de dados.
- Testar OAuth, conexão de conta, eventos e webhook.
- Não considerar QA de frontend suficiente para provar persistência e conversão em produção.

### 9.5 SecPulse Studio

- Verificar deploy e versão.
- Testar login, logout, workspace e autorização.
- Testar leitura e escrita com duas contas distintas.
- Conferir logs e execução de scanner em ambiente autorizado.
- Não afirmar proteção empresarial multiusuário sem RBAC server-side e isolamento validados.
- Manter callback OAuth documentado; mudanças no Supabase exigem revisão de impacto.

### 9.6 SWIRI

- Confirmar repositório e release canônicos antes de implantar.
- Verificar autenticação JWT e autorização por workspace.
- Validar ingestão real de telemetria Windows/Linux, não apenas dados simulados.
- Verificar baseline UEBA, alertas e playbooks com eventos controlados.
- Testar backup e restauração de configuração/dados.
- Matrículas de teste suspensas intencionalmente não são indicador de atividade operacional nem falha.
- Não declarar homologação concluída sem testes de isolamento, carga e segurança.

### 9.7 Sistemas relacionados

TwoSix English, San Financer, Dataservice, AVI/EDI, TI Suporte Avançado e Imob Velocity exigem runbooks específicos após inspeção atualizada. Até lá, usar apenas controles comuns deste manual e consultar documentação própria do produto. Não improvisar comandos de produção.

## 10. Monitoramento e logs

Monitorar, por produto:
- disponibilidade e latência;
- taxa de erros HTTP e de aplicação;
- falhas de login e autorização;
- erros de banco e Edge Functions;
- filas, retries e webhooks;
- falhas de pagamento/licença;
- uso de CPU/memória/armazenamento quando expostos;
- validade de certificados TLS e domínio;
- execução de backup e restauração.

Logs devem conter timestamp, serviço, ambiente, nível, request/correlation ID e mensagem sanitizada. Não registrar senha, bearer token, cookie de sessão, dados de cartão, conteúdo privado desnecessário ou segredos.

## 11. Backup e restauração

### 11.1 Política mínima a formalizar

Para cada sistema, definir:
- dados cobertos e excluídos;
- frequência e retenção;
- criptografia e controle de acesso;
- localização e isolamento da cópia;
- responsável e alerta de falha;
- RPO e RTO aprovados;
- teste de restauração e evidência.

### 11.2 Teste de restauração

1. Selecionar ambiente isolado.
2. Identificar backup, data e integridade.
3. Restaurar sem sobrescrever produção.
4. Validar schema, contagens e integridade referencial.
5. Executar testes de autenticação e fluxos essenciais.
6. Registrar duração, divergências e RPO/RTO medidos.
7. Descartar dados temporários com segurança.

**Estado:** a existência de backup não foi comprovada para todos os sistemas. Não declarar continuidade testada até haver evidência de restauração.

## 12. Atendimento e gestão de incidentes

### 12.1 Classificação sugerida

| Severidade | Exemplo | Ação inicial |
|---|---|---|
| P1 — Crítica | Exposição de dados, acesso indevido, indisponibilidade ampla, cobrança indevida em escala | Conter imediatamente, acionar responsável e preservar evidências |
| P2 — Alta | Produto essencial indisponível, falha de login generalizada, licenças incorretas | Priorizar diagnóstico e comunicação |
| P3 — Moderada | Falha parcial com alternativa operacional | Registrar, contornar com segurança e planejar correção |
| P4 — Baixa | Dúvida, melhoria visual ou problema isolado sem impacto relevante | Registrar e tratar no fluxo normal |

### 12.2 Procedimento de incidente

1. Registrar hora, sistema, ambiente, sintoma e impacto percebido.
2. Classificar severidade e nomear responsável.
3. Conter o risco sem apagar evidências.
4. Preservar logs e IDs de correlação, minimizando dados pessoais.
5. Identificar causa provável e dependências afetadas.
6. Aplicar correção ou rollback autorizado.
7. Validar recuperação com testes relevantes.
8. Comunicar usuários afetados quando aplicável.
9. Avaliar obrigações legais e contratuais de notificação.
10. Produzir postmortem com causa, impacto, cronologia e ações preventivas.

Em incidente de segurança com dados pessoais, acionar o responsável por privacidade e seguir o procedimento legal/regulatório aplicável. Não prometer prazos de notificação sem avaliação do caso.

## 13. Gestão de mudanças e releases

Toda mudança deve registrar:

| Campo | Conteúdo |
|---|---|
| Identificador | PR, issue ou ticket |
| Produto/ambiente | Nome e ambiente afetado |
| Motivo | Problema ou melhoria |
| Risco | Baixo, médio ou alto e justificativa |
| Responsável | Executor e aprovador |
| Evidências | Testes, logs sanitizados, screenshots sem dados sensíveis |
| Commit/release | SHA e versão |
| Rollback | Procedimento e condição de acionamento |
| Resultado | Sucesso, falha ou parcial |

Mudanças de DNS, OAuth, RLS, schema, webhook, licenciamento e pagamentos são de risco elevado e exigem revisão de impacto.

## 14. Encerramento diário

- [ ] Incidentes e solicitações atualizados.
- [ ] Mudanças abertas com responsável definido.
- [ ] Falhas críticas escaladas.
- [ ] Backups/alertas verificados conforme rotina aprovada.
- [ ] Nenhum segredo ou dado sensível exposto em registros.
- [ ] Evidências e decisões anexadas ao ticket/PR.
- [ ] Próximo operador informado sobre pendências.

## 15. Modelos de registro

### 15.1 Registro de operação

```text
Data/hora:
Operador:
Produto:
Ambiente:
Rotina executada:
Commit/versão:
Resultado:
Evidências (links/IDs):
Pendências:
Aprovador:
```

### 15.2 Registro de incidente

```text
ID:
Data/hora de detecção:
Sistema/ambiente:
Severidade:
Impacto:
Sintoma:
Ações de contenção:
Evidências preservadas:
Causa identificada:
Correção/rollback:
Validação de recuperação:
Comunicações:
Ações preventivas:
Responsável:
```

## 16. Critério de atualização deste manual

Atualizar quando houver alteração de arquitetura, domínio, provedor, branch de publicação, versão, autenticação, integração, política de backup, fluxo de dados, contato de suporte ou resultado de homologação. Toda instrução específica de produto deve ser confirmada no ambiente antes de ser tratada como procedimento operacional aprovado.
