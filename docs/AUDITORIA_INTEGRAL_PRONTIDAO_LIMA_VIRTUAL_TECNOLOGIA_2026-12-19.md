# Auditoria integral revisada de prontidão — Lima Virtual Tecnologia

**Data-base:** 19/12/2026  
**Portal informado:** https://tecnologia.limavirtual.com.br/  
**Repositório institucional:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch de produção examinada:** `portfoliolimavirtual`  
**Branch de revisão:** `audit/auditoria-integral-lima-virtual-tecnologia-2026-12-19`  
**Escopo:** portal institucional, componentes efetivamente integrados ao portal, LMS e cursos nele disponibilizados, além do SecPulse Studio quando apresentado como solução do ambiente.  
**Método:** auditoria documental e estática, com revalidação de evidências de QA disponíveis. Não equivale a pentest, certificação independente ou homologação completa em navegador.

> **Conclusão executiva revisada:** PRONTIDÃO DO PORTAL CONDICIONADA À VALIDAÇÃO DE PUBLICAÇÃO, FLUXOS DO LMS E GOVERNANÇA LEGAL. Esta conclusão não reprova nem condiciona o portal à prontidão de projetos externos apresentados apenas como referências de estudo tecnológico.

## 1. Correção de escopo e critério de inclusão

A versão anterior ampliou indevidamente o perímetro ao tratar AVI+EDI, Alcance Studio, Dataservice, TwoSix English, San Financer, TI Suporte, Imob Velocity e outros projetos mencionados em conversas de desenvolvimento como se fossem necessariamente produtos integrantes do catálogo comercial ou dependências técnicas do portal.

**Correção:** a apresentação desses projetos teve finalidade de estudo, experimentação e identificação de mecanismos que poderiam ser úteis à construção de soluções do portal. A mera apresentação de um projeto não comprova sua incorporação, integração, dependência operacional ou oferta comercial pela Lima Virtual Tecnologia.

Esses projetos ficam classificados como **referências técnicas externas ao escopo desta auditoria**, salvo quando houver evidência concreta de que um componente específico foi incorporado ao portal. Não serão:
- contabilizados como produtos do catálogo;
- avaliados como se tivessem de estar comercialmente prontos para liberar o portal;
- tratados como dependências, riscos ou bloqueadores sem vínculo técnico comprovado;
- incluídos em valuation ou prontidão global do portal por simples menção histórica.

NAVI permanece independente e fora do perímetro desta auditoria.

## 2. Escopo efetivamente auditado

Foram considerados:
1. Portal institucional e seu código versionado.
2. Catálogo e navegação dos itens efetivamente apresentados no portal.
3. Componentes de autenticação, autorização e integração com o LMS.
4. Cursos identificados no catálogo e seus fluxos de acesso, progresso, avaliação e certificação, conforme evidências disponíveis.
5. SecPulse Studio, na medida em que consta como solução apresentada no portal.
6. Documentação institucional, termos, privacidade e governança diretamente aplicáveis ao portal e aos serviços efetivamente ofertados.
7. Dependências técnicas comprovadas desses componentes.

Não foram auditados como produtos integrantes: AVI+EDI, Alcance Studio, Dataservice, TwoSix English, San Financer, TI Suporte, Imob Velocity ou outros projetos de estudo, salvo eventual componente comprovadamente reutilizado.

## 3. Método, evidências e limitações

Classificação:
- **Comprovado documentalmente/estaticamente:** artefato ou resultado específico consultado.
- **Parcial:** implementação ou teste limitado, sem cobertura de todos os cenários.
- **Pendente:** não foi encontrada evidência suficiente de execução ou aceite.
- **Não verificável nesta rodada:** depende de navegador real, painel de provedor, conta operacional ou ambiente externo não acessível.

O acesso automatizado direto ao domínio informado não retornou conteúdo verificável pelo canal de consulta utilizado. Isso **não comprova indisponibilidade**. A análise do portal foi feita pelo código versionado e não substitui teste real de DNS, TLS, cache, rotas e conteúdo servido em navegador.

## 4. Portal institucional

### Evidências observadas
- Repositório: `onsitelimavirtual/Lima-virtual-tecnologia`.
- Branch examinada: `portfoliolimavirtual`.
- Arquivo principal: `index.html`, blob anteriormente identificado como `6ea4c28cb29cea4c71551f7d4f41ca794a85ab06`.
- Título/identidade: “Lima Virtual — Tecnologia e Educação”.
- Itens visíveis no catálogo examinado: SecPulse Studio, Programação Assistida por IA, Inteligência Artificial Estendida, Desenvolvimento Web com IA, IA Aplicada aos Negócios, SWIRI Academy e Laboratórios.
- A página carrega `lvc-config.js`, `lvc-platform.js` e `lvc-portal-auth.js`.
- A configuração de cliente utiliza chave Supabase publishable/anon, própria para uso público quando acompanhada de RLS e privilégios mínimos. A presença dessa chave pública, isoladamente, não caracteriza vazamento de segredo.
- Verificação estática simples encontrou texto alternativo nas duas imagens principais e nenhum link externo com `target="_blank"` sem `rel="noopener"` no HTML examinado.

### Achados
**PORT-01 — Publicação real ainda não validada nesta rodada (prioridade alta para aceite de release).**  
O código-fonte não comprova que o domínio serve o commit esperado nem valida DNS, TLS, cache, redirecionamentos ou rotas em desktop e celular.  
**Ação:** executar teste real em navegador desktop/mobile; registrar URL, data, versão/commit servido, certificado, redirecionamentos, navegação e erros.

**PORT-02 — Documentos legais do rodapé não cobrem adequadamente o portal como um todo (prioridade crítica comercial).**  
Os links examinados apontam para documentos intitulados “Termos de Uso — IA Estendida” e “Política de Privacidade — IA Estendida”. Os textos consultados indicam caráter pré-comercial e contêm campos de identificação do fornecedor/controlador por preencher.  
**Ação:** publicar termos e política institucionais coerentes com o portal e seus fluxos reais, complementados por condições específicas quando um curso ou serviço exigir regras próprias. Preencher identificação, contato, oferta, preço, validade, cancelamento, reembolso, suporte, finalidades, bases legais, operadores, retenção, transferências e canal dos titulares; submeter a revisão jurídica.

**PORT-03 — Status e escopo da oferta precisam ser inequívocos (prioridade média).**  
A interface deve distinguir o que está disponível, em demonstração, em piloto ou em homologação, sem sugerir que todo item mencionado em estudos anteriores integra a oferta.  
**Ação:** manter no catálogo apenas soluções e cursos efetivamente integrantes do portal e apresentar status verificável de cada item.

**PORT-04 — Acessibilidade e qualidade visual ainda não foram homologadas integralmente.**  
A checagem de HTML foi limitada e não equivale a avaliação WCAG nem a testes de leitor de tela, teclado, contraste, responsividade ou fluxos completos.  
**Ação:** executar checklist de acessibilidade e testes funcionais em tamanhos de tela distintos.

## 5. Autenticação, autorização e LMS

### Evidências observadas
- Projeto Supabase LMS identificado como `piagfpnjiwpngbikkkfp`.
- `lvc-config.js` utiliza chave publishable/anon e define `requireEnrollment: true`.
- `lvc-platform.js` utiliza Supabase Auth com PKCE, sessão persistente e refresh automático.
- A autorização administrativa consulta RPC server-side `lvc_is_admin`; o código examinado não utiliza e-mail informado pelo navegador como autorização.
- O acesso aos cursos considera matrícula/validade e exceção administrativa server-side.
- O dossiê anterior registra RLS nas tabelas examinadas e rotinas server-side para progresso, avaliações e certificados.
- O contexto administrativo institucional foi previamente configurado por associação administrativa, não devendo depender de matrículas artificiais de teste.

### Achados
**LMS-01 — Fluxo de matrícula e provisionamento precisa de E2E por curso (prioridade alta).**  
A documentação consultada registra webhook específico da IA Estendida, mas não comprova que todos os cursos tenham fluxo comercial uniforme e validado.  
**Ação:** para cada curso efetivamente comercializado, testar compra aprovada, evento repetido, pagamento pendente, cancelamento, reembolso, chargeback, expiração, renovação e revogação de acesso.

**LMS-02 — Guarda de matrícula identificada como pré-release no código (prioridade alta).**  
A configuração comenta que o guard foi habilitado antes da liberação e que o deploy depende de teste com matrícula ativa e ativação administrativa. A proteção de página estática não é DRM e não impede, por si só, que o HTML público seja baixado.  
**Ação:** testar em navegador com conta administrativa, conta de aluno autorizada e conta sem acesso; validar refresh, logout, expiração e tentativa de acesso direto à URL.

**LMS-03 — Avaliação, progresso e certificado exigem teste ponta a ponta (prioridade alta).**  
A existência de rotinas no banco não comprova o fluxo real de conclusão, emissão, validação pública e eventual revogação.  
**Ação:** realizar testes controlados por curso, sem emitir certificados indevidos, e guardar IDs de execução e resultados.

**LMS-04 — Versões do componente Write and Back precisam de reconciliação (prioridade média).**  
A integração LMS foi identificada como 5.2.0 e o repositório autônomo como 5.0.3. A diferença só é relevante para o portal se esse componente estiver efetivamente incorporado ao fluxo publicado.  
**Ação:** documentar versão embarcada, versão independente, compatibilidade, permissões e changelog. Não tratar o repositório autônomo como produto do portal por si só.

### Curso Desenvolvimento Web com IA
A auditoria pedagógica v3.0 registrou 10 módulos/100h, 50 flashcards, 30 questões únicas e avaliação final balanceada. A migração foi aplicada e os testes estruturais passaram. Permanecem piloto, revisão independente, navegação autenticada e aferição empírica da carga horária. O PR #13 estava aberto e não incorporado à branch de publicação na data-base desta auditoria.

## 6. SecPulse Studio

### Evidências observadas
- Repositório identificado: `Lima-Virtual-Pro/sec-pulse`; README consultado identifica release 4.5.5.
- A documentação de publicação 4.5.4 registra QA de repositório aprovado, mas não confirma que a versão servida em Pages corresponda ao commit aprovado.
- O scanner é estático/parcial e o score é heurístico.
- Workspaces e papéis locais não constituem, por si só, autorização de servidor.
- Auditoria anterior do backend identificou ausência de evidência suficiente sobre schema remoto, policies, grants, triggers e isolamento; também descreveu risco de sincronização em múltiplas chamadas e duplicidade em retries.
- O responsável informou sucesso do retorno OAuth após ajuste; isso não equivale a teste independente de todos os fluxos.

### Parecer
**SECPULSE: QA estático favorável; prontidão multiusuário/comercial condicionada.**  
Não anunciar como SaaS empresarial multiusuário até comprovar autorização server-side, RLS/grants, isolamento entre contas, consistência/idempotência da sincronização, equivalência do deploy e backup/restore.

**Ações prioritárias:** validar domínio e versão servida; testar login/refresh/logout; testar duas contas e workspaces com leituras e escritas cruzadas; revisar interpolação em `innerHTML`; validar exportação e restauração; documentar limites do scanner e não apresentar score heurístico como certificação de segurança.

## 7. Governança institucional, privacidade e continuidade

**GOV-01 — Identificação do fornecedor/controlador e documentos legais incompletos (crítico comercial).**  
Os documentos consultados são pré-comerciais e não podem sustentar uma oferta ampla enquanto mantiverem campos pendentes ou escopo restrito a um único curso.  
**Ação:** preencher dados do fornecedor/controlador, escopo real, condições de contratação, política de privacidade, canal de direitos, retenção, subprocessadores e incidentes; revisão jurídica antes da cobrança.

**GOV-02 — Inventário de dados e provedores dos componentes efetivamente integrados (alto).**  
Mapear somente os provedores e fluxos de dados realmente utilizados pelo portal, LMS, cursos e SecPulse. Não importar para este parecer a infraestrutura de projetos apresentados apenas como referência.  
**Ação:** registrar dados tratados, finalidade, base legal, região, operador, retenção, transferência e salvaguardas de cada componente efetivamente integrado.

**GOV-03 — Direitos de uso e licenças dos ativos publicados (alto).**  
A declaração de titularidade não substitui registros de autoria, cessões/licenças de colaboradores, dependências open source, conteúdos, marcas, domínios e direito de distribuição.  
**Ação:** manter matriz de direitos dos materiais, código e componentes efetivamente publicados ou comercializados no portal.

**GOV-04 — Backup, restauração e continuidade (alto).**  
Há documentação e requisitos, mas não existe evidência de restauração testada de todos os componentes efetivamente integrados.  
**Ação:** definir RPO/RTO, retenção, responsáveis, criptografia, cópias externas e ensaios de restauração do LMS e demais serviços em produção.

**GOV-05 — Operação e suporte (médio/alto).**  
Não foi demonstrado um modelo institucional completo de suporte, registro de chamados, severidade, tempos de resposta e tratamento de incidentes para os serviços efetivamente ofertados.  
**Ação:** publicar canal, escopo e prazos de suporte compatíveis com a capacidade operacional.

## 8. Matriz consolidada revisada

| Área efetivamente no escopo | Evidência | Situação |
|---|---|---|
| Portal institucional | Código estático analisado; domínio/produção não testado em navegador | Condicionado à validação de publicação |
| Catálogo do portal | Itens visíveis identificados; status de oferta precisa ser explícito | Ajuste de governança |
| Termos e privacidade | Documentos pré-comerciais, específicos da IA Estendida e com campos pendentes | Bloqueador comercial |
| LMS / autenticação | Auth e autorização administrativa documentadas; E2E comercial não uniforme | Condicionado |
| Cursos publicados | Estrutura e materiais parcialmente auditados; E2E de matrícula, avaliação e certificado pendente | Condicionado por curso |
| Desenvolvimento Web com IA 100h | QA estrutural pedagógico aprovado; piloto e E2E pendentes; PR #13 aberto na data-base | Aprovado no escopo pedagógico, não homologado integralmente |
| SecPulse Studio | QA estático favorável; backend, produção e multi-conta pendentes | Condicionado |
| Write and Back | Divergência de versão entre integração e repositório autônomo | Verificar somente a versão incorporada |
| Projetos apresentados como referência | Não são automaticamente componentes ou produtos do portal | Fora do escopo; sem efeito na prontidão global |

## 9. Plano de fechamento revisado

### P0 — Antes de ampliar a comercialização
1. Finalizar termos e política institucionais e os complementos específicos dos cursos/serviços realmente ofertados.
2. Confirmar quais itens estão efetivamente publicados e quais estão disponíveis para contratação.
3. Testar compra, provisionamento, expiração, cancelamento e reembolso por curso efetivamente comercializado.
4. Validar autorização server-side, RLS e isolamento nas áreas multiusuário efetivamente integradas.
5. Confirmar em navegador a versão servida do portal e os fluxos críticos.

### P1 — Antes de operação ampliada ou com dados reais
6. Executar E2E desktop/mobile e testes negativos de acesso.
7. Validar avaliação, progresso, certificado e recuperação de conta.
8. Confirmar persistência, backup e restauração dos componentes em produção.
9. Fechar homologação de segurança do SecPulse no escopo de uso anunciado.
10. Definir suporte, incidentes, RPO/RTO e responsáveis operacionais.

### P2 — Melhoria contínua
11. Reconciliar versões dos componentes efetivamente incorporados.
12. Manter inventário de dados, operadores e licenças do que integra o portal.
13. Instituir painel de prontidão com evidência, data, responsável e validade.
14. Atualizar documentação e status do catálogo a cada release.

## 10. Limites desta auditoria

Esta rodada não executou:
- login real em todos os cursos e produtos;
- compra e provisionamento em navegador controlado;
- DAST, pentest ou exploração de vulnerabilidades;
- validação de todos os projetos Supabase e dos painéis de hospedagem;
- restauração real de backups;
- auditoria jurídica independente;
- comprovação documental completa de direitos autorais/licenças.

O documento é um parecer de prontidão baseado em código e evidências acessíveis, não um certificado de segurança ou homologação integral. As pendências devem ser fechadas antes de elevar o status de prontidão.

## 11. Referências internas consultadas

- Portal: `index.html`, `secpulse.html`, `lvc-config.js`, `lvc-platform.js`, `lvc-portal-auth.js`, branch `portfoliolimavirtual`.
- Dossiê técnico mestre, manual operacional, FAQ e auditoria comercial anteriores, PR #12.
- Auditoria pedagógica Desenvolvimento Web com IA v3.0 e PR #13.
- SecPulse: `README.md`, `docs/PUBLICATION_AUDIT_4.5.4_2026-12-19.md`, `BACKEND_AUDIT_4.5.1.md`.
- Documentos legais: `cursos/termos.html` e `cursos/privacidade.html`.
- Registros e documentação do LMS efetivamente utilizados no portal.

**Parecer final revisado:** a avaliação do Lima Virtual Tecnologia deve refletir o portal, os cursos, o LMS e as soluções efetivamente incorporadas. Projetos apresentados para estudo de mecanismos não constituem, por si só, produtos do portal nem pendências de sua prontidão. O status global permanece **condicionado**, principalmente por validação em produção, E2E do LMS e governança legal; essa conclusão é mais restrita e fiel ao objeto auditado do que a classificação anterior.


## 12. Revalidação complementar do catálogo e da prontidão de publicação

**Base desta revalidação:** leitura direta dos arquivos da branch `portfoliolimavirtual`, sem alteração do código de produção.

### 12.1 Catálogo efetivamente publicado no código

A página `index.html` contém um card de software para SecPulse Studio e cards educacionais para:
- Programação Assistida por IA (100h);
- Inteligência Artificial Estendida;
- Desenvolvimento Web com IA (100h);
- IA Aplicada aos Negócios (40h propostas);
- SWIRI Academy (20h, ambiente independente em implantação);
- Laboratórios e materiais.

Não foram encontrados cards para AVI+EDI, Alcance Studio, Dataservice, TwoSix English, San Financer, TI Suporte ou Imob Velocity no catálogo examinado. Isso é coerente com a delimitação corrigida: tais projetos não são incluídos como produtos do portal por simples referência histórica.

### 12.2 Estados comerciais explicitamente declarados no portal

- Programação Assistida por IA: “Inscrições em homologação”, com liberação após validação da plataforma.
- SWIRI Academy: ambiente independente em implantação e inscrições suspensas.
- Inteligência Artificial Estendida: há link de aquisição Kiwify no código; o fluxo real de compra, provisionamento, renovação e reembolso não foi executado nesta auditoria.
- Desenvolvimento Web com IA e IA Aplicada aos Negócios: há links de solicitação de matrícula, mas não foi comprovado nesta rodada o ciclo completo de provisionamento.
- SecPulse Studio: o portal apresenta link para página de produto e domínio externo; a equivalência da versão publicada e os testes E2E não foram verificados aqui.

A nota geral do catálogo já informa que cada formação possui estágio próprio e que disponibilidade/condições devem ser confirmadas antes da compra. Essa transparência é positiva e deve ser preservada.

### 12.3 Achado legal confirmado

Os arquivos atuais do rodapé continuam apontando para documentos intitulados “Termos de Uso — IA Estendida” e “Política de Privacidade — IA Estendida”. O texto dos termos declara documento pré-comercial e descreve especificamente ambientes Professional/Kids Creator. A política ainda contém o campo de controlador “[nome ou razão social, documento e contato a preencher]” e declara que o pacote é demonstração local, não operação comercial configurada.

**Classificação:** bloqueador para comercialização ampla e para uso como política institucional do portal. Não é uma falha técnica de autenticação; é uma inadequação documental e de governança.

### 12.4 Revalidação do componente de autenticação

A leitura estática dos arquivos confirma:
- configuração Supabase no cliente com chave publishable/anon;
- PKCE, sessão persistente e renovação automática;
- RPC server-side `lvc_is_admin` para privilégio administrativo;
- verificação de acesso por matrícula/validade para cursos, com fluxo específico para IA Estendida;
- guarda de matrícula habilitada por `requireEnrollment: true`;
- funções para solicitar matrícula, salvar progresso, solicitar certificado e verificar certificado.

Isso comprova a presença de mecanismos no código, não que políticas RLS, RPCs, webhooks, redirects e todos os cenários estejam funcionando em produção. A própria configuração marca o guard como pré-release e exige teste de matrícula ativa e ativação administrativa antes do deploy.

### 12.5 Matriz de prontidão para decisão operacional

| Área | Estado atual da evidência | Gate necessário para aprovação |
|---|---|---|
| Portal estático | HTML/CSS e links revisados no branch de produção | Teste real do domínio, desktop/mobile, TLS, rotas e commit servido |
| Catálogo | Estados de implantação declarados; catálogo não inclui projetos de referência | Confirmar correspondência entre status exibido e disponibilidade real |
| Login/conta | Fluxos implementados em código | Testes reais de cadastro, login, OAuth quando aplicável, logout, refresh e recuperação |
| Administração | RPC server-side identificada | Teste de conta admin e não-admin, inclusive acesso direto às rotas |
| Matrículas | RPC e consulta de matrículas identificadas; guard pré-release | Testar aluno autorizado, não autorizado, expiração, revogação e renovação |
| Pagamento IA Estendida | Link Kiwify presente; webhook específico documentado anteriormente | Transação controlada ponta a ponta, idempotência, reembolso e conciliação |
| Outros cursos | Links de solicitação de matrícula presentes | Confirmar provisionamento administrativo e política de acesso por curso |
| Progresso/certificados | RPCs presentes no adaptador | Testar persistência, conclusão, emissão e verificação com dados de teste |
| SecPulse | Card e link externo presentes | Teste independente do domínio, versão servida, autenticação e isolamento |
| Termos/privacidade | Documentos específicos de IA Estendida, pré-comerciais e com placeholder de controlador | Substituir por documentos institucionais completos e revisar juridicamente |
| Suporte/continuidade | Contato institucional visível; evidência limitada de SLA e restore | Definir suporte, incidentes, backup/restore e responsáveis |

### 12.6 Critérios de liberação

**Pode ser considerado pronto para apresentação institucional:** o portal tem identidade, navegação, catálogo limitado e contato institucional no código examinado, desde que a versão servida corresponda ao branch aprovado.

**Ainda não há base suficiente para declarar prontidão comercial irrestrita:** documentos legais inadequados/incompletos e ausência de evidência E2E de compra, provisionamento, expiração, reembolso e suporte.

**Aprovação por oferta:** cada curso ou software deve ser liberado individualmente, após fechar seu próprio fluxo e confirmar os termos aplicáveis. O estado de um curso não deve ser inferido a partir do estado de outro.

### 12.7 Plano objetivo de homologação final

1. Abrir o domínio institucional em navegador desktop e Android; registrar commit servido, HTTPS, navegação e erros.
2. Testar cadastro/login/logout/refresh e recuperação com contas de teste.
3. Testar conta administrativa e conta comum; confirmar que privilégios são decididos no servidor.
4. Testar matrícula ativa, pendente, expirada e revogada em cada curso publicado.
5. Executar compra controlada do curso com checkout ativo; confirmar webhook, provisionamento, evento duplicado, cancelamento e reembolso.
6. Testar progresso, avaliação, conclusão, certificado e verificação pública.
7. Testar links do SecPulse e confirmar versão efetivamente publicada.
8. Substituir os documentos legais atuais por versões institucionais adequadas e específicas por oferta.
9. Registrar evidência por teste: data, ambiente, conta de teste, resultado esperado, resultado obtido, ID de execução e responsável.
10. Somente então emitir decisão de prontidão por produto e consolidada.

**Conclusão complementar:** o código atual sustenta a existência de um portal institucional e de mecanismos integrados de LMS. A prontidão de apresentação é positiva em nível de código; a prontidão operacional e comercial permanece condicionada a testes reais de produção/homologação e à correção documental. Nenhum projeto de referência externo foi usado como bloqueador.


## 13. Fechamento de prontidão e implantação — registro de 19/12/2026

### 13.1 Evidências operacionais relatadas pelo responsável

Em teste assistido no ambiente acessado por navegador móvel, o responsável informou:
- acesso administrativo: OK;
- abertura dos conteúdos: OK;
- continuidade da experiência de estudos: comprovada;
- acesso à área e navegação de estudos: confirmado pelo relato do teste.

Esses resultados são registrados como **evidência funcional relatada pelo responsável**, não como execução independente automatizada. Não foram fornecidos nesta rodada IDs de usuário, matrícula ou transação, e não são necessários para registrar a confirmação funcional. Não se deve expor dados pessoais em evidências públicas.

### 13.2 Evidência visual do portal

As capturas móveis apresentadas em 19/12/2026 mostram:
- cabeçalho e identidade Lima Virtual;
- navegação para conta, softwares, academia, empresas, sobre e contato;
- chamada institucional e catálogo;
- SWIRI Academy identificada como ambiente independente em implantação;
- inscrições suspensas até conclusão do ambiente;
- prévia didática disponível.

**Resultado:** apresentação móvel aprovada visualmente pelo responsável. A inspeção de capturas não comprova acessibilidade WCAG, HTTPS/TLS, desempenho ou disponibilidade contínua.

### 13.3 Estado de implantação por componente

| Componente | Estado de liberação indicado | Condição para mudar o estado |
|---|---|---|
| Portal institucional | Apresentação visual aprovada; código versionado | Verificar domínio, HTTPS, rotas, versão servida e navegação em navegador |
| Login e administração do LMS | Teste administrativo relatado como OK | Registrar testes de conta comum, logout, refresh e recuperação |
| Programação Assistida por IA | Em homologação conforme catálogo | Fechar fluxo completo de acesso e teste da correção de navegação no build candidato |
| Inteligência Artificial Estendida | Link de checkout presente | E2E controlado de pagamento, webhook, matrícula, expiração e reembolso |
| Desenvolvimento Web com IA | Estrutura pedagógica aprovada; campo operacional pendente | Teste de matrícula, conteúdo, progresso e certificado |
| IA Aplicada aos Negócios | Oferta apresentada com solicitação de matrícula | Confirmar provisionamento e regras de acesso |
| SWIRI Academy | Ambiente independente em implantação; inscrições suspensas | Finalizar ambiente próprio, autenticação, trilha, avaliação, suporte, privacidade, backup e homologação; só então abrir inscrições |
| SecPulse Studio | Página e link externo apresentados | Confirmar domínio, build/versão, autenticação e limites operacionais |

### 13.4 Solução final de implantação — sequência segura

**Gate A — Congelamento de release**
1. Selecionar um único commit candidato do portal e registrar seu SHA.
2. Confirmar que todos os links internos e externos do catálogo apontam para destinos existentes.
3. Não incluir no catálogo como “disponível” qualquer curso com inscrição suspensa ou homologação aberta.
4. Manter SWIRI Academy em status de implantação, com prévia didática sem chamada de matrícula ou pagamento.

**Gate B — Homologação de produção**
5. Testar domínio e certificado HTTPS em navegador real, tanto desktop quanto Android; registrar redirecionamentos, rotas e erros.
6. Testar conta administrativa e conta comum, incluindo login, logout, refresh, recuperação e bloqueio de áreas não autorizadas.
7. Testar em cada curso: matrícula ativa, pendente, expirada e revogada; progresso; avaliação; certificado e verificação.
8. Executar transação controlada somente no checkout de oferta já liberada; validar webhook duplicado, falha, cancelamento e reembolso.
9. Confirmar que o domínio do SecPulse e a versão publicada correspondem ao build homologado.

**Gate C — Governança e continuidade**
10. Substituir os termos e a política de privacidade atualmente específicos da IA Estendida por documentos institucionais adequados ao portal e complementos por oferta.
11. Confirmar a identificação legal do fornecedor/controlador, endereço/canal de contato, escopo de tratamento, operadores, retenção e condições comerciais. Não preencher esses dados por suposição.
12. Executar backup e restauração em ambiente controlado; definir RPO/RTO, responsável e canal de suporte.
13. Publicar changelog, versão, status dos serviços e canal de atendimento.

**Gate D — Publicação**
14. Aprovar e integrar o commit candidato após os Gates A–C.
15. Aguardar deploy automático do provedor e verificar o SHA/versão servida no domínio.
16. Repetir smoke tests pós-deploy: página inicial, navegação, login, rota de curso, links externos e visualização mobile.
17. Emitir termo interno de aceite com evidências, data, commit e escopo aprovado.

### 13.5 Pendências que impedem declarar implantação comercial irrestrita

- A consulta automatizada ao domínio institucional não conseguiu obter conteúdo nesta rodada; isso não prova indisponibilidade, mas impede afirmar que HTTPS, DNS e build servido foram validados por essa via.
- Os documentos legais institucionais ainda não foram substituídos; a identificação legal do fornecedor/controlador precisa ser confirmada pelo responsável.
- Não há evidência registrada de transação E2E completa para todas as ofertas.
- Não há evidência independente de backup/restauração e de SLA operacional.
- SWIRI Academy permanece deliberadamente sem inscrições, até que o ambiente independente seja concluído.
- A correção de navegação do botão “Estudar” foi preparada em PR separado no repositório do curso; o teste informado pelo responsável confirma o acesso ao conteúdo, mas não identifica se o build testado contém aquele commit. A integração do PR deve aguardar a confirmação de que o teste corresponde ao build candidato ou reteste da branch.

### 13.6 Decisão de release

**Aprovado para apresentação institucional e demonstração controlada**, conforme evidência visual e funcional relatada.

**Não aprovado ainda para declaração de operação comercial irrestrita.** O caminho de implantação está definido acima; os bloqueadores restantes são objetivos e verificáveis. Nenhuma matrícula, cobrança, permissão, configuração de produção ou dado foi alterado por esta atualização documental.


### 13.7 Definição inicial do fornecedor

O responsável confirmou em 19/12/2026 que a oferta institucional será estruturada **inicialmente em nome de pessoa física**. Os documentos legais e comerciais devem, portanto, identificar o fornecedor como pessoa física, sem atribuir a contratação à pessoa jurídica Lima Virtual.

A identificação civil/fiscal, endereço para notificações, canal formal de atendimento e demais dados cadastrais necessários ainda precisam ser fornecidos e confirmados pelo responsável. Nenhum CPF, endereço ou dado não confirmado deve ser presumido ou publicado. Caso a operação migre futuramente para pessoa jurídica, os documentos, checkout, faturamento, privacidade e responsabilidades deverão ser revisados antes da mudança.


### 13.8 Dados comerciais informados e forma de contratação

O responsável informou:
- **Fornecedor inicial:** pessoa física, Nailson Rodrigues de Lima.
- **Contato institucional/comercial:** onsite.limavirtual@gmail.com.
- **CPF:** foi informado de forma parcialmente mascarada (`***.591.911.**`). Esse dado não é suficiente para identificação fiscal ou validação cadastral e não deve ser publicado em repositório, site ou documento público. O número completo deverá ser inserido apenas no ambiente privado e seguro do provedor de checkout/contrato, quando necessário.

**Forma de contratação:** contrato eletrônico com aceite expresso do contratante. A implantação deverá registrar, no mínimo:
1. versão identificável dos Termos/Contrato aceitos;
2. identificação do fornecedor e do contratante nos campos apropriados;
3. oferta, produto/curso, preço, forma de pagamento e prazo de acesso;
4. escopo, limitações, requisitos técnicos e responsabilidades;
5. suporte, canais e prazos aplicáveis;
6. cancelamento, reembolso e tratamento de inadimplência, conforme legislação aplicável;
7. política de privacidade e tratamento de dados vinculados ao contrato;
8. manifestação inequívoca de aceite, com data/hora, identificador da transação/contrato e registro íntegro da versão aceita;
9. disponibilização de cópia do contrato ao contratante.

O aceite deve ser voluntário, informado, destacado e não pré-selecionado. A solução deverá permitir ao contratante consultar e guardar uma cópia. O registro técnico deve evitar armazenar CPF completo em logs ou analytics; limitar o acesso aos dados cadastrais e proteger sua transmissão e armazenamento.

**Pendências antes da publicação:** confirmar os dados cadastrais completos em canal seguro; revisar juridicamente o contrato e as condições específicas de cada oferta; configurar o fluxo de aceite e retenção de evidências; validar a consistência entre contrato, checkout, cobrança, política de privacidade e suporte. Esta anotação não constitui parecer jurídico nem comprova que o mecanismo de aceite já esteja implementado.
