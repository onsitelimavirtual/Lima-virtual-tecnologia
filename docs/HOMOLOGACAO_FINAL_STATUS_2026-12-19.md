# Homologação final — Lima Virtual Tecnologia / Lima Virtual Cursos
**Data:** 19/12/2026  
**Repositório:** onsitelimavirtual/Lima-virtual-tecnologia  
**Branch de referência:** portfoliolimavirtual  
**Commit examinado:** 5bd1b19d362ae4e85feb68e7fdf634353e5d0706  
**Resultado:** **APROVADO COM RESSALVAS PARA OPERAÇÃO ASSISTIDA; NÃO HOMOLOGADO PARA LANÇAMENTO COMERCIAL IRRESTRITO.**

## 1. Escopo e método
Revisão do repositório, PRs, branch de produção, arquivos de configuração e relatórios de QA; consulta somente de leitura ao projeto Supabase LMS; leitura do estado dos Edge Functions e dos avisos atuais do Supabase; conferência das execuções mais recentes do GitHub Actions.

Esta execução não realizou compras reais, não enviou e-mails de confirmação/recuperação, não executou OAuth com credenciais de aluno, não emitiu certificado para aluno real e não realizou teste físico com leitor de tela. Não foram alterados dados de produção nem executadas migrações SQL.

## 2. Estado publicado e CI
- Repositório ativo, público e com branch padrão `portfoliolimavirtual`.
- Commit atual auditado: `5bd1b19d362ae4e85feb68e7fdf634353e5d0706`.
- GitHub Actions smoke test de 19/12: execução **50443135259**, job `browser-smoke`, conclusão **success**.
- GitHub Pages build/deployment correspondente: execução **50443133987**, conclusão **success**.
- O job executou preparação de evidências, espera pela publicação do GitHub Pages, smoke test do portal, upload de evidências e empacotamento do código-fonte.
- A aprovação do smoke test é evidência de navegação e verificações automatizadas cobertas pelo workflow; não comprova OAuth, pagamento, progresso de aluno real ou emissão de certificado em produção.
- O domínio personalizado `tecnologia.limavirtual.com.br` e seu HTTPS/TLS precisam de verificação externa independente. A disponibilidade do GitHub Pages não comprova, por si só, o domínio personalizado.

## 3. Estado do LMS consultado no Supabase
Projeto `piagfpnjiwpngbikkkfp`: **ACTIVE_HEALTHY**, PostgreSQL 17.

| Formação | Carga | Estado no banco | Parecer |
|---|---:|---|---|
| Programação Assistida por IA | 100h | published | Estrutura e backend publicados; E2E real ainda necessário |
| Desenvolvimento Web com IA | 100h | published | Estrutura e backend publicados; piloto e revisão independente pendentes |
| IA Aplicada aos Negócios | 40h | published | Estrutura publicada; validar carga em piloto |
| Inteligência Artificial Estendida | 80h | published | Ambiente próprio; regressão específica pendente |
| SWIRI Academy | 20h | draft | Não ofertar como LMS compartilhado; ambiente independente pendente |

A consulta identificou 32 módulos e 96 questões em `lvc_private`. As tabelas verificadas desse schema têm RLS habilitada. O conteúdo privado é acessado por rotinas autenticadas; avaliações e progresso são processados no servidor nas formações integradas.

## 4. Certificação
A arquitetura atual contém:
- `lvc_request_certificate`: valida identidade, curso publicado, matrícula, progresso e requisitos de avaliação/evidência antes do pedido.
- `lvc_admin_issue_certificate`: exige perfil administrativo, pedido pendente, curso publicado, progresso integral e matrícula válida quando aplicável.
- `lvc_verify_certificate`: consulta pública por código e retorna os campos necessários à validação.
- `lvc_admin_revoke_certificate`: exige perfil administrativo e motivo de revogação.

A página `lvc-certificate.html` consome o registro verificado e valida campos mínimos antes de renderizar. A página `validar-certificado.html` consulta o código e não precisa expor e-mail ou identificadores internos.

**Limite:** o fluxo de banco e a interface existem, mas não foi repetida nesta execução uma emissão real em conta de aluno, seguida de leitura do QR em câmera física e revogação. Portanto, não declarar certificação ponta a ponta homologada com aluno real.

O PR #2 antigo permanece aberto como WIP e contém premissas anteriores à implantação posterior do LMS. Não deve ser mesclado em bloco. A funcionalidade atual deve ser validada contra o fluxo existente, não substituída pelo código antigo.

## 5. Autenticação e acesso
- `lvc-config.js` aponta para o projeto LMS correto e mantém `requireEnrollment=true`.
- O adaptador utiliza Supabase Auth com persistência de sessão, renovação automática, detecção de sessão no retorno e PKCE.
- A autorização de administrador consulta `lvc_is_admin()`; não usa e-mail nem `user_metadata` como fonte de privilégio.
- A ausência de sessão ou falha na autorização mantém o conteúdo protegido bloqueado.
- Registros documentais anteriores indicam observação de login/sessão e do redirecionamento Google, mas não comprovam o ciclo completo de OAuth, confirmação de e-mail e recuperação com conta real nesta execução.

**Gate pendente:** testar cadastro, confirmação de e-mail, login, Google OAuth com callback, recuperação/atualização de senha, logout e bloqueio de conta comum, em desktop e Android.

## 6. Kiwify e ativação comercial
O projeto Supabase tem a Edge Function `iae-kiwify-webhook` ativa, versão 17, identificada como integração específica da IA Estendida. Não foi encontrada evidência de uma integração LVC genérica homologada para ativar automaticamente as novas formações do LMS.

Até que IDs reais de produto/checkout, segredo, validade de acesso e cenários de evento sejam confirmados, o procedimento seguro é conciliação manual e ativação administrativa. Não declarar pagamento automático integrado aos novos cursos.

Testes necessários: aprovado, duplicado, cancelado, reembolso, chargeback, conta criada antes/depois da compra, conciliação por e-mail, idempotência, expiração e revogação.

## 7. Segurança Supabase — estado atual dos avisos
A consulta `get_issues` retornou os grupos de segurança, performance e saúde como completos, com avisos que exigem tratamento:
- Funções `SECURITY DEFINER` executáveis por `authenticated`: o linter inclui funções administrativas LVC. A consulta às definições das 11 rotinas `lvc_admin_*` mostrou referências a `lvc_admins`, `lvc_is_admin` ou `admin_required` e configuração explícita de `search_path`. O acesso por `authenticated` é necessário para o administrador autenticado; a proteção deve ser confirmada por teste negativo com conta comum. Não revogar em bloco.
- `lvc_verify_certificate` é executável por `anon` de forma intencional para permitir validação pública por código. A resposta atual contém nome, curso, carga, emissor, data, código e estado; não contém e-mail nem ID de matrícula. Preservar esse limite.
- Proteção contra senhas comprometidas está desabilitada. Habilitar no Auth e testar antes da liberação comercial ampla.
- O linter aponta duas funções com `search_path` mutável: `plv_enforce_individual_license_default` e `set_updated_at`; são avisos do projeto mais amplo, não específicos apenas do LMS.
- Há avisos de initplan RLS e políticas permissivas duplicadas em diferentes domínios. Tratar como otimização/revisão de política, sem alterar permissões sem teste de regressão.

Nenhum achado crítico foi retornado no conjunto de avisos consultado; isso não equivale a pentest ou certificação de segurança.

## 8. Pedagogia, acessibilidade e produtos independentes
- A baseline pedagógica 2.0 e os recursos de mapas/flashcards estão registrados. A automação estrutural e a conferência SQL não substituem revisão independente de conteúdo, gabaritos e rubricas.
- A carga de 40h de IA Aplicada aos Negócios ainda requer piloto para comprovar ritmo e adequação.
- Projetos finais devem permanecer proporcionais à carga e ao objetivo; aceitar evidências equivalentes e oferecer feedback/reenvio, sem criar barreiras artificiais.
- Testes com teclado, leitor de tela e dispositivos físicos permanecem pendentes.
- SWIRI Academy permanece `draft` e separada do LMS geral até possuir backend independente e homologação própria.
- As matrículas de teste da SWIRI anteriormente ativas foram suspensas intencionalmente. **Não** tratar a suspensão como falha, baixa adesão, bloqueio ou pendência de migração; não reativar os registros de teste.
- NAVI permanece em repositório independente.

## 9. Plano de fechamento
1. Executar roteiro real de autenticação e autorização com contas de aluno e administrador.
2. Testar matrícula, progresso, avaliação final e persistência entre sessões/dispositivos.
3. Executar emissão, verificação pública, QR e revogação de certificado.
4. Confirmar a conciliação Kiwify; manter ativação manual até a homologação do webhook para cada produto.
5. Fazer regressão da IA Estendida sem fundir seu ambiente/licenciamento.
6. Concluir piloto e revisão pedagógica independente, acessibilidade e revisão dos documentos legais/comerciais.
7. Habilitar proteção contra senhas comprometidas e tratar avisos de segurança/performance com testes de regressão.
8. Verificar o domínio personalizado e HTTPS/TLS externamente.
9. Atualizar este laudo apenas com evidências reproduzíveis; não converter pendência de teste real em aprovação presumida.

## 10. Parecer
A plataforma apresenta estrutura técnica relevante, backend saudável, conteúdo privado, avaliações server-side, console administrativo e CI recente aprovado. A classificação correta é **operação assistida/piloto controlado**. Não há base suficiente para declarar o catálogo inteiro comercialmente homologado nem para prometer automação Kiwify nos novos cursos.

A continuidade deve preservar os ambientes independentes, manter a SWIRI Academy em draft até a implantação própria e não reativar matrículas de teste suspensas.
