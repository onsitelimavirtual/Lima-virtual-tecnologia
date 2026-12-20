# Plano de auditoria P0 — Lima Virtual Tecnologia

**Branch:** `audit/p0-integridade-seguranca-2026-12-20`  
**Base:** `portfoliolimavirtual`  
**Natureza:** auditoria e correções isoladas; nenhuma alteração aplicada à produção.

## Objetivo

Tratar os riscos confirmados na revisão do Muse sem interromper cursos, matrículas, certificados ou aplicações que compartilham o projeto Supabase.

## Evidências verificadas em 20/12/2026

1. O projeto Supabase consultado contém tabelas, políticas RLS e RPCs `lvc_*` e `lv_network_*`. A ausência desses objetos no ZIP não prova ausência no banco.
2. As políticas de `lv_network_partners` limitam a aprovação/atualização administrativa a usuários presentes em `lvc_admins`. As políticas de leitura e atualização de leads restringem registros ao proprietário ou administrador.
3. As tabelas `lv_network_*` apresentam grants amplos para `anon` e `authenticated`; o efeito efetivo depende de RLS, privilégios de coluna, funções e configuração. É necessária revisão de menor privilégio e teste negativo com sessão anônima e usuário comum. Não revogar grants globalmente sem mapear consumidores.
4. `lvc_save_progress` valida matrícula no servidor. Para `desenvolvimento-web-com-ia`, `ia-aplicada-aos-negocios`, `swiri-academy` e `programacao-assistida-ia`, calcula conclusão com base em avaliações e módulos registrados. Para outros cursos, aceita `p_completion_percent` recebido do cliente.
5. `save_student_state` do IAE exige autenticação e acesso ativo, mas registra estado fornecido pelo cliente e declara expressamente que isso não comprova carga horária.
6. As funções de avaliação final e de módulo validam matrícula e corrigem respostas no servidor. A avaliação final exige dez respostas e módulos concluídos.
7. A versão do SDK Supabase é referenciada como `@supabase/supabase-js@2` em páginas verificadas; não há pin de versão exata no padrão observado.
8. A configuração efetiva de CSP, HSTS, X-Content-Type-Options e demais headers não pode ser concluída por inspeção do repositório. Exige resposta HTTP do domínio e validação de compatibilidade.

## Plano P0 — ordem de execução

### P0.1 — Baseline e proteção contra regressão
- Exportar inventário de tabelas, colunas, RLS, policies, grants, funções, triggers e migrations.
- Mapear todos os consumidores do projeto Supabase compartilhado.
- Criar fixtures de teste com usuário anônimo, aluno A, aluno B e administrador.
- Executar testes de isolamento em homologação, sem alterar registros reais.

**Aceite:** aluno A não lê nem altera dados de B; usuário anônimo não executa operações privadas; apenas administrador pode aprovar parceiro, alterar comissão ou consultar auditoria administrativa.

### P0.2 — Progresso e certificação
- Inventariar todos os slugs e fluxos de progresso existentes, inclusive IAE.
- Definir regra de conclusão por curso com fonte server-side verificável.
- Implementar RPC versionada para cursos legados somente após validar módulos, tentativas, estados históricos e critérios de conclusão.
- Reconciliar certificados emitidos e solicitações pendentes antes de qualquer migração.
- Preservar progresso histórico e permitir recuperação em caso de divergência.

**Aceite:** alterar o percentual no navegador não altera o percentual persistido; certificado só pode ser solicitado após critérios server-side; dados históricos permanecem íntegros.

### P0.3 — Network
- Testar aprovação de parceiro, atualização de lead, alteração de comissão e consulta de auditoria com os quatro perfis de teste.
- Migrar operações administrativas para RPCs específicas, com autorização no servidor, validação de transição de estado e gravação atômica de auditoria.
- Aplicar privilégios mínimos somente após inventário de chamadas diretas e homologação.

**Aceite:** nenhuma ação administrativa é autorizada apenas por ocultação de botão ou estado de interface; tentativas não autorizadas falham no servidor.

### P0.4 — Autenticação e dependências
- Inventariar todos os pontos que carregam Supabase JS.
- Selecionar versão exata após teste de compatibilidade e fixá-la de modo consistente.
- Validar PKCE, retorno OAuth, refresh, logout, múltiplas abas e sessão expirada.
- Não migrar para SSR neste ciclo sem requisito comprovado.

**Aceite:** login, renovação, logout e retorno OAuth aprovados em desktop e Android, sem regressão nos cursos.

### P0.5 — Headers e conteúdo
- Capturar headers HTTP reais de cada rota pública e autenticada.
- Aplicar CSP inicialmente em modo Report-Only; mapear scripts inline e origens externas.
- Sanitizar conteúdo dinâmico com allowlist de tags/atributos e protocolos seguros.
- Otimizar imagens e recursos pesados sem alterar conteúdo pedagógico.

**Aceite:** CSP sem violações inesperadas, nenhum script/event handler injetável via conteúdo editável e redução mensurável de peso sem regressão visual.

## Não fazer neste ciclo

- Não alterar diretamente o banco de produção.
- Não revogar grants em massa.
- Não apagar ou recriar tabelas.
- Não reescrever a autenticação inteira.
- Não alterar ou invalidar certificados existentes.
- Não publicar alterações sem testes de regressão e aprovação do PR.

## Estado inicial

- Branch de auditoria criada a partir da produção.
- Consultas ao banco realizadas em modo somente leitura.
- Nenhuma migration executada.
- Nenhuma alteração de produção realizada.
- Correções de aplicação aguardam baseline e testes isolados; não serão simuladas como concluídas.

## Referências de implementação

- `lvc-platform.js`: cliente Supabase, matrícula, acesso, progresso e certificado.
- `lvc-course-runtime.js`: avaliação e fluxo de aprendizagem.
- `network/index.html`: interface de parceiros, leads, comissões e administração.
- `lvc-certificate.html`: renderização do certificado após verificação server-side.
- `supabase/migrations/`: migrations versionadas do repositório.

## Critério de encerramento

O ciclo só pode ser considerado aprovado quando houver:
1. migrations versionadas e aplicadas primeiro em homologação;
2. testes automatizados positivos e negativos;
3. comparação do estado antes/depois;
4. evidência de regressão dos fluxos essenciais;
5. revisão do diff e PR para aprovação explícita.


## Execução na branch de auditoria — 2026-12-20

### Correção aplicada: autenticação administrativa da Network
- Arquivo: `network/index.html`.
- A interface deixou de consultar diretamente `lvc_admins` para descobrir se o usuário é administrador.
- A verificação visual agora utiliza a RPC existente `lvc_is_admin`, alinhando a interface ao mecanismo de autorização já usado pela plataforma.
- O listener de autenticação agora limpa o estado visual e oculta as áreas privadas quando recebe `SIGNED_OUT`; em sessão autenticada, inicializa novamente a área.
- A alteração não cria privilégios, não altera RLS e não modifica o banco de dados.

### Verificações executadas
- [x] Arquivo relido após o commit.
- [x] Confirmação de que a consulta direta à tabela `lvc_admins` foi removida da página.
- [x] Confirmação de chamada à RPC `lvc_is_admin`.
- [x] Confirmação de limpeza visual no evento `SIGNED_OUT`.
- [x] Verificação sintática do JavaScript inline: aprovada.
- [ ] Teste funcional com conta comum, conta administradora e sessão expirada no navegador.
- [ ] Teste RLS independente das operações administrativas e financeiras.
- [ ] Homologação de login Google e logout em produção.

**Limite da validação:** os testes acima são estáticos/sintáticos. Ainda não representam teste E2E no navegador nem homologação de produção. As mutações administrativas de parceiros e comissões permanecem protegidas pelas políticas existentes; sua migração para RPCs dedicadas depende de validar os contratos SQL e os fluxos completos antes de alterar.


## Revisão adicional de Supabase — findings atuais

Consulta realizada diretamente no projeto compartilhado `piagfpnjiwpngbikkkfp`, em modo somente leitura, em 2026-12-20.

### Advisors de segurança
- 5 funções `SECURITY DEFINER` executáveis por `anon`; entre elas, `lvc_verify_certificate(text)` e `verify_course_certificate(text)`. A verificação pública de certificados pode ser intencional, mas o retorno e a enumeração por código precisam de teste específico. Não revogar sem analisar o contrato público.
- 45 funções `SECURITY DEFINER` executáveis por `authenticated`; isso não prova falha de autorização. Cada função precisa ser conferida quanto à validação de identidade, papel administrativo, escopo de dados e efeitos colaterais.
- Proteção contra senhas vazadas está desabilitada no Auth. É uma melhoria recomendada, mas a configuração não foi alterada.
- Duas funções aparecem com `search_path` mutável: `plv_enforce_individual_license_default` e `set_updated_at`. Revisar definições e dependências antes de corrigir.

### Network — políticas RLS lidas diretamente
- Candidatura de parceiro: INSERT exige `user_id = auth.uid()` e status `pending`.
- Alteração do status do parceiro: UPDATE exige registro do usuário em `lvc_admins`.
- Comissões: operações administrativas exigem `lvc_admins`; leitura permite o próprio parceiro ou administrador.
- Leads: INSERT exige usuário autenticado, parceiro próprio aprovado; leitura é restrita ao proprietário ou administrador.
- Atenção: a política UPDATE de leads permite ao proprietário atualizar a linha se `user_id` continuar sendo o próprio usuário. Como a política não restringe colunas, revisar se o parceiro deve poder alterar `partner_id`, `stage` ou outros campos. A interface atual não expõe edição de leads. Nenhuma política foi modificada.

### Performance/RLS
- O linter aponta 19 políticas com chamadas de autenticação reavaliadas por linha e 3 casos de políticas permissivas múltiplas.
- Para a Network, os casos múltiplos listados são SELECT em `lv_network_commissions` e `lv_network_products`. Não são, por si, bypass de segurança; são oportunidades de simplificação após teste de equivalência.

### Decisão
Nenhum GRANT, REVOKE, política RLS, configuração de Auth ou função de produção foi alterado. Próxima correção de banco deverá ser feita como migração versionada em ambiente isolado, com testes de usuário comum, parceiro aprovado, administrador e usuário anônimo, antes de qualquer merge.


### Análise individual das 5 funções SECURITY DEFINER executáveis por anon
- `get_connectivity_observatory_geo_aggregates()`: retorna agregados geográficos arredondados e exige pelo menos 5 contribuidores distintos por grupo. A exposição parece desenhada para estatística pública; confirmar risco de reidentificação por combinações e frequência.
- `get_connectivity_observatory_public_summary()`: retorna resumo agregado por dia/UF/rede/tipo e exige pelo menos 5 contribuidores distintos. Acesso público parece intencional, sujeito a revisão de privacidade.
- `lvc_verify_certificate(text)`: retorna dados de validação de certificado a partir do código. A verificação pública é funcionalidade esperada; avaliar rate limiting, entropia do código, enumeração e dados pessoais expostos.
- `verify_course_certificate(text)`: retorna dados do certificado IA Estendida se o código existir e não estiver revogado. Mesmo conjunto de testes de enumeração, privacidade e limitação de tentativas.
- `noc_valuation_live_metrics()`: apesar de constar como executável por anon no ACL, a própria função exige identidade específica, e-mail correspondente e provedor Google; portanto a chamada anônima deve falhar pela validação interna. A função expõe métricas comerciais sensíveis apenas após essa checagem; revisar a necessidade de manter privilégio anon, mas não há evidência de acesso anônimo efetivo.

**Conclusão revisada:** os 5 avisos do linter não devem ser tratados como 5 vazamentos confirmados. Dois são agregações com limiar mínimo, dois são verificadores públicos por código e um possui bloqueio interno explícito. Permanecem testes necessários de privacidade, rate limiting, tentativa de enumeração e comportamento real via API. Não foi executada chamada RPC anônima nem alterada ACL.


## Correção proposta em migração versionada — Network leads

Arquivo: `supabase/migrations/20261220_network_restrict_lead_updates.sql`.

A policy `lv_network_leads_update` permitia ao proprietário atualizar qualquer coluna da própria oportunidade, desde que preservasse `user_id). Isso deixa possível tentar alterar `partner_id`, `product_id` ou `stage` por chamada direta à API, mesmo sem botão correspondente na interface.

A migração preparada remove a policy de UPDATE para clientes autenticados. Mantém INSERT (parceiro próprio aprovado) e SELECT (proprietário/admin). A interface atual não oferece edição de oportunidades, então não há ação de edição a preservar no fluxo examinado.

**Importante:** a migração está apenas na branch. Não foi executada no Supabase. Antes de aplicar, é obrigatório confirmar que nenhum consumidor externo legítimo depende de UPDATE e executar os testes de regressão listados no próprio SQL. Após a remoção, até administradores autenticados deixam de atualizar leads diretamente; futura edição administrativa deve usar RPC dedicada, com verificação `lvc_is_admin()` e auditoria.

## Revisão de funções SECURITY DEFINER autenticadas

A inspeção das definições confirma que as funções administrativas principais de matrícula e certificados verificam `auth.uid()` e a associação do usuário a `lvc_admins`. As funções da IA Estendida de emissão/rejeição verificam `is_course_admin()`. A administração Pacific usa `pacific_is_admin()`. As funções PLV de licença verificam o usuário autenticado e sua própria licença antes de modificar seleções.

Pontos que exigem validação complementar:
- `admin_certificate_queue()` usa `is_course_admin()` sem referência textual direta a `auth.uid()`; a função auxiliar verifica o usuário autenticado e a tabela de administradores do curso.
- `lvc_request_enrollment()` e `request_course_certificate()` são operações de usuário próprio, não administrativas; suas validações são de matrícula/licença e escopo do usuário.
- `noc_valuation_sync_financials()` exige UID, e-mail e provedor Google específicos antes de sincronizar métricas financeiras. A restrição é forte, mas a identidade fixa e o privilégio de execução devem ser revistos como controle operacional.
- `pacific_admin_list_users()` e `pacific_admin_set_access()` delegam a autorização à função `pacific_is_admin()`; manter teste negativo com conta autenticada comum.
- `get_student_state()` retorna apenas o estado do próprio `auth.uid()` e exige acesso ativo; `iae_get_flashcards()` verifica licença ativa.

A triagem textual não substitui testes reais com JWTs de usuários comuns, administradores, alunos licenciados e usuários sem licença. Nenhuma função ou ACL foi alterada no banco.


## Integridade acadêmica — resultado da etapa seguinte

### Cursos e motores identificados

Consulta ao catálogo ativo do Supabase:
- Desenvolvimento Web com IA: publicado, 10 módulos publicados, 100h.
- IA Aplicada aos Negócios: publicado, 8 módulos publicados, 40h.
- Programação Assistida por IA: publicado, 10 módulos publicados, 100h.
- Inteligência Artificial Estendida: publicado, 8 módulos no catálogo, mas utiliza fluxo legado separado; não possui módulos no catálogo privado novo.
- SWIRI Academy: rascunho, 4 módulos esperados e nenhum publicado. Não deve entrar em homologação de aluno até publicação e revisão.

### Achados concretos

1. **Motor novo:** `lvc_save_progress` calcula no servidor o percentual dos quatro slugs novos, usando conclusão de módulos e aprovação da avaliação final. A emissão padrão também verifica matrícula e evidências de conclusão. A Programação Assistida usa esse motor e solicita certificado após sincronizar o estado.
2. **IA Estendida (legado):** `save_student_state` persiste um JSON enviado pelo navegador. O front-end calcula `done`, notas e atividade localmente; a RPC exige autenticação e licença, mas registra expressamente que o progresso informado pelo cliente não comprova carga horária. `request_course_certificate` confere oito flags `done` desse JSON. Isso é evidência insuficiente para provar aprendizagem/carga horária por si só, embora exista análise administrativa antes da emissão.
3. **Compatibilidade:** o fluxo IAE possui dados e certificados próprios, importação/exportação demonstrativa e estado legado. Substituir imediatamente esse fluxo por regras do motor novo poderia invalidar registros históricos ou interromper o curso. Não foi feita essa alteração.
4. **Catálogo:** SWIRI Academy está em rascunho; não deve ser tratado como curso comercial ou apto a certificação até completar publicação, conteúdo e avaliação.
5. **Dados agregados consultados:** a tabela `lvc_progress` retornou apenas 2 registros de Programação Assistida por IA, ambos abaixo de 100%. Nenhum registro legado com 100% apareceu nessa tabela. Isso não representa o estado legado da IAE, que é armazenado em `iae_student_state`.

### Decisão técnica

Não alterar globalmente `lvc_save_progress` nem o fluxo de certificados nesta etapa. A correção responsável exige:
- preservar a continuidade dos dados legados;
- introduzir eventos/evidências de aprendizagem verificados no servidor para IAE;
- manter uma transição compatível com o histórico, sem converter automaticamente antigas flags `done` em prova de horas;
- exigir revisão humana das evidências antes de emissão, mantendo o fluxo atual enquanto a transição não estiver homologada.

Foi adicionado o diagnóstico somente leitura `supabase/audit/20261220_progress_certificate_integrity_read_only.sql`. Ele contém consultas agregadas e não altera dados. Nenhuma migração foi aplicada ao banco.

### Próxima validação necessária

- Testar o fluxo IAE com conta licenciada, conta sem licença e administrador.
- Verificar salvamento/carregamento, avaliações, atividades, recuperação de sessão e pedido de certificado.
- Testar que manipulação direta do JSON não resulta em emissão automática; a emissão deve permanecer condicionada à revisão humana e evidência.
- Executar Playwright nos fluxos do portal e dos cursos, se o ambiente de execução estiver disponível.
