# Auditoria consolidada do portfólio Lima Virtual — 18/12/2026

## Escopo e critério
Avaliação do portfólio de tecnologia e educação, considerando Lima Virtual Tecnologia, Lima Virtual Cursos, NAVI, SWIRI/SWIRI Academy, SecPulse Studio, Alcance Studio/DivulgaCerto, Write and Back, TwoSix English e ativos correlatos preservados. A análise distingue código existente, software publicado, integração técnica, operação real e prontidão comercial. Compartilhar projeto Supabase ou repositório não prova SSO, sincronização ou licenciamento unificados.

## Sumário executivo
**Resultado: portfólio tecnologicamente relevante, mas prontidão comercial integrada ainda não aprovada.** Há componentes publicados, bases de dados com RLS, workflows de QA e ativos didáticos. Persistem lacunas materiais em homologação operacional, integrações reais, evidências de uso, segurança independente, recuperação, licenciamento e reconciliação financeira.

## Evidências verificadas

### Lima Virtual Cursos — Supabase `piagfpnjiwpngbikkkfp`
- 5 cursos cadastrados: Desenvolvimento Web com IA (100h, 10 módulos, publicado); IA Aplicada aos Negócios (40h, 8 módulos, publicado); IA Estendida (80h, 8 módulos, publicado); Programação Assistida por IA (100h, 10 módulos, publicado); SWIRI Academy (20h, 4 módulos, draft).
- 32 módulos e 96 questões na área privada do LMS.
- QA Playwright #59 anteriormente aprovado: 13 rotas, 3 larguras, sem falhas no relatório.
- Teste transacional do backend da Programação Assistida executou avaliações, final e pedido de certificado com rollback; isso não substitui teste com aluno real e dois dispositivos.
- `module_progress`, `module_attempts` e `final_attempts` sem registros persistentes no snapshot consultado. O portal não deve apresentar matrículas de teste como adoção.
- E2E com aluno licenciado na IA Estendida, persistência cross-device, emissão/verificação/revogação de certificados em fluxo real e piloto permanecem pendentes.
- SWIRI Academy segue draft; matrículas de teste anteriormente ativas foram suspensas intencionalmente e não são indicador de adoção nem falha.

### SWIRI — Supabase `xacuawtdrdqjoyxmkykg`
- README do repositório identifica produção 3.10.1; 3.11 é candidata documental, não release de produção.
- Evidência de release 3.10.1: workflows automatizados aprovados, API de workspace v9 ativa com JWT obrigatório, RLS e arquitetura de ingestão/análise/playbooks.
- Snapshot de banco: 5 workspaces, 9 integrações (4 ativas), 257 eventos de telemetria, 3 ativos, 23 regras habilitadas, 1 detecção, zero incidentes, zero dependências de ativos.
- QA histórico: 73 execuções, 18 aprovadas e 55 bloqueadas. Bloqueio significa evidência insuficiente, não necessariamente defeito.
- Release de software não equivale à homologação operacional. Faltam fontes reais representativas, sinais positivos/benignos revisados, baseline UEBA madura, grafo com evidências, isolamento multi-conta real, pentest independente, MFA/proteção contra senhas vazadas e restauração testada com RPO/RTO.
- Playbooks permanecem manual_only; não vender como SOAR autônomo, EDR ou SIEM universal.
- O produto não deve ser declarado pronto para clientes com base em eventos de telemetria ou contagens de QA isoladas.

### SecPulse Studio
- Tabelas `secpulse_scans`, `secpulse_findings`, `secpulse_reports` e `secpulse_audit_logs` existem no projeto Supabase compartilhado, mas snapshot mostra zero scans e zero findings.
- Portanto, a existência do schema não comprova operação de scanner, inventário, patching ou relatórios com fontes reais. Requer teste funcional de ponta a ponta e evidência por cliente/ambiente.

### NAVI
- Repositório independente `navi-educacional`, branch `oportunidades`; mantém separação arquitetural em relação à Lima Virtual Tecnologia.
- Site institucional e laboratórios Web são ativos identificáveis; Apps e Cyber devem permanecer como roadmap até validação.
- Banco compartilhado registra 20 indicadores e 86 execuções, mas zero projetos NAVI persistidos. Contagens de execução não provam projetos entregues ou clientes.
- API real, persistência de projetos, autenticação/licença, testes de abuso e publicação dos laboratórios devem ser homologados antes de anunciar plataforma completa.

### Alcance Studio / DivulgaCerto
- O projeto Supabase tem workspace e conta Instagram registrados; snapshot mostra zero eventos de publicação e zero snapshots de perfil.
- O README de DivulgaCerto 2.0 descreve dados locais em localStorage, OAuth Google aguardando configuração e ausência de sincronização multiusuário. Não há publicação automática nas redes sociais.
- O banco do módulo DivulgaCerto no projeto consultado tem zero produtos/campanhas/evidências/eventos. Logo, não há evidência de operação comercial multicanal completa.
- A versão comercial do Alcance precisa ser reconciliada com o código efetivamente publicado e o nome de produto definitivo antes de valuation específico.

### Write and Back
- Repositório identifica 5.0.3 e seleção automática heurística de artefatos. É motor auxiliar de criação; não garante que o ambiente/modelo de destino execute o resultado.
- Manter como ativo habilitador integrado à formação de Desenvolvimento Web, sem dupla contagem como SaaS independente enquanto não houver receita/licenças próprias comprovadas.

### TwoSix English
- Repositório existe, mas README disponível é mínimo.
- Snapshot de banco: 2 licenças, zero progresso, zero pedidos Kiwify e auditoria de uso registrada. Isso não comprova operação educacional completa nem receita.
- Necessário E2E com licença válida, progresso persistente, renovação, expiração, logout e certificado, se aplicável.

### Integração e arquitetura do portfólio
- O projeto Supabase `piagfpnjiwpngbikkkfp` contém domínios de cursos, licenças, Kiwify, AVI, Painel, Alcance e outros. O projeto `xacuawtdrdqjoyxmkykg` contém domínios SWIRI, SecPulse, NAVI e DivulgaCerto.
- RLS está habilitado nas tabelas consultadas. Isso é um controle importante, mas não substitui auditoria de políticas, testes de isolamento e revisão de funções privilegiadas.
- Dois projetos Supabase distintos, repositórios e domínios separados implicam integrações explícitas. Não há evidência suficiente de identidade única, catálogo/licenciamento central, telemetria consolidada, billing unificado, observabilidade e recuperação integradas.
- Não se deve migrar ou unificar dados sem inventário de dependências, backup verificado e plano de reversão.

## Matriz de prontidão

| Domínio | Situação | Gate para liberar |
|---|---|---|
| Institucional e portfólio | Parcialmente publicado | Inventário de produtos, posicionamento, termos e preços coerentes |
| LMS cursos | Estrutura e CI aprovados parcialmente | E2E licenciado, cross-device, certificado e piloto |
| NAVI Web | Protótipo/site presente | API, persistência, auth/licença e fluxo de projeto real |
| SWIRI 3.10.1 | Release de software validada | Homologação operacional, pentest, backup/restore e multi-tenant real |
| SWIRI 3.11 | Candidata | Revisão, CI, deploy, regressão e release audit |
| SecPulse | Schema presente, sem scans | Scanner real, evidências, remediação segura e relatórios |
| Alcance/DivulgaCerto | Parcial/local | OAuth, nuvem, APIs oficiais e publicação/analytics reais |
| Write and Back | Motor 5.0.3 | Testes de qualidade, limites e integração documentada |
| TwoSix English | Ativo preservado, evidência incompleta | E2E de licença, progresso, renovação e recuperação |
| Segurança/continuidade | Parcial | MFA, leaked-password protection, pentest, restore e RPO/RTO |
| Comercial/financeiro | Não auditado | Receita líquida, reembolsos, margem, CAC/LTV, churn e contratos |

## Plano objetivo de prontidão
1. Congelar releases candidatas; identificar versão publicada de cada produto e seus responsáveis.
2. Produzir inventário de sistemas, domínios, bancos, Edge Functions, secrets, webhooks, fornecedores, dados pessoais e dependências.
3. Estabelecer identidade e licenciamento coerentes por produto; SSO só após desenho de confiança entre os dois projetos Supabase e teste de RLS.
4. Rodar E2E por sistema com contas de teste isoladas, incluindo pagamento/webhook, expiração, revogação, recuperação e exportação.
5. Corrigir SWIRI security advisories, fazer pentest independente e testar backup/restore.
6. Homologar SecPulse com dados controlados e fontes reais; comprovar que o scanner e as correções não executam ações destrutivas sem aprovação.
7. Concluir NAVI Web com API e persistência; manter Apps/Cyber no roadmap.
8. Reconciliar Alcance/DivulgaCerto e TwoSix com suas versões efetivamente publicadas.
9. Revisão jurídica LGPD/termos/privacidade, titularidade de código/conteúdo, contratos de terceiros e direitos de uso.
10. Executar piloto limitado, medir conclusão, satisfação, conversão, suporte e retenção; só então declarar prontidão comercial integral.

## Estimativa indicativa de valor de mercado do portfólio

**Escopo:** ativos de software, código, arquitetura, conteúdo didático, marcas em uso, documentação, integrações e potencial de exploração do conjunto. Exclui valor de receita recorrente não demonstrada, caixa, dívidas, contingências, ativos pessoais e produtos que o proprietário tenha retirado da oferta ativa sem decisão de reinclusão.

| Cenário | Faixa indicativa |
|---|---:|
| Portfólio no estado técnico observado, com gates operacionais pendentes | **R$ 350 mil – R$ 700 mil** |
| Após integração comprovada, homologação independente, documentação/IP organizada e pilotos aprovados | **R$ 600 mil – R$ 1,0 milhão** |
| Operação escalável com receita recorrente, contratos e métricas auditadas | **Reavaliar por SDE/EBITDA/ARR; não estimável sem dados financeiros** |

### Método e limites
Faixa de planejamento por ativos intangíveis e custo de reposição ajustado por maturidade, integração, risco técnico, dependência de terceiros e evidência de uso. Não é laudo independente, avaliação contábil, preço garantido de venda ou parecer financeiro. Não somar avaliações individuais sem descontar componentes compartilhados (auth, billing, IA, UI, banco, marca e infraestrutura), sob pena de dupla contagem.

Não foram auditados extratos Kiwify/bancos, faturamento, despesas, margem, churn, CAC, LTV, contratos assinados ou passivos. Portanto, não se aplica múltiplo de SaaS/ARR nem se atribui prêmio por usuários ou matrículas de teste. A faixa superior depende de evidências objetivas e receita demonstrável.

## Conclusão
A Lima Virtual possui um portfólio diversificado e ativos reutilizáveis com valor estratégico. No estado observado, a classificação correta é **prontidão tecnológica parcial / prontidão comercial integrada não aprovada**. O próximo marco não é simplesmente adicionar funcionalidades: é comprovar operação real, segurança, integração entre produtos, continuidade, titularidade e receita. A estimativa atual para o conjunto é R$ 350 mil–R$ 700 mil, sujeita a diligência independente.
