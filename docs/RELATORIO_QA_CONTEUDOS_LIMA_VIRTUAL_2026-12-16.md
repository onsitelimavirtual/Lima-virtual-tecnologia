# Relatório de implantação funcional e QA — Lima Virtual Cursos

**Data:** 16/12/2026  
**Repositório:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch de produção:** `portfoliolimavirtual`  
**Pull Request de implantação inicial:** [#7 — Implantação dos conteúdos reais e QA (mesclada)](https://github.com/onsitelimavirtual/Lima-virtual-tecnologia/pull/7)

## 1. Escopo entregue

Quatro formações estão integradas ao fluxo server-side de conteúdo, avaliação e certificação:

| Formação | Carga horária | Módulos | Questões por módulo |
|---|---:|---:|---:|
| Desenvolvimento Web com IA | 100h | 10 | 30 |
| IA Aplicada aos Negócios | 40h | 8 | 24 |
| SWIRI Academy | 20h | 4 | 12 |
| Programação Assistida por IA | 100h | 10 | 30 |
| **Total** | **260h** | **32** | **96** |

A Inteligência Artificial Estendida permanece como formação independente, com 80 horas e 8 módulos, preservando seu ambiente e fluxo de licença/certificação próprios.

## 2. Arquitetura e funcionamento

### Conteúdo e controle de acesso
- O conteúdo integral das quatro formações integradas está no schema privado `lvc_private`.
- As páginas públicas apresentam catálogo, objetivos e metadados; as aulas completas são carregadas por RPC após autenticação e matrícula ativa.
- O HTML público da Programação Assistida foi higienizado: a matriz de módulos mantém somente metadados. O conteúdo didático completo é carregado como JSON privado.
- O schema privado não concede USAGE nem leitura direta às roles `anon` e `authenticated`.
- O conteúdo retornado é sanitizado antes de ser inserido no DOM.
- Isso protege o acesso não autorizado pelo portal, mas não é DRM: um aluno autorizado pode copiar ou capturar conteúdo recebido no navegador.

### Avaliação e progresso
- Cada módulo integrado apresenta três questões de múltipla escolha.
- Aprovação mínima por módulo: 67% (2 de 3 respostas).
- A avaliação final contém dez questões selecionadas do banco do curso, com aprovação mínima de 70%.
- A correção e o registro das tentativas ocorrem no servidor; as chaves de resposta não são enviadas ao cliente.
- Os módulos aprovados representam até 90% do progresso. A avaliação final aprovada eleva a conclusão a 100%.
- Para os quatro cursos integrados, o percentual oficial é calculado a partir de aprovações persistidas no banco, não do valor informado pelo navegador.
- A solicitação e a emissão de certificado dependem de todos os módulos aprovados, avaliação final aprovada, progresso de 100%, matrícula válida e revisão administrativa.

### Matrícula e administração
- O portal aceita solicitação de matrícula por curso, inclusive por links com o parâmetro `?curso=`.
- O fluxo de recuperação de senha inclui solicitação por e-mail e atualização da nova senha após retorno do link de recuperação. A validação de campo do e-mail de recuperação e a presença do controle de nova senha foram verificadas; o ciclo completo de e-mail precisa de teste com uma conta real.
- O redirecionamento OAuth Google foi observado no navegador, chegando ao domínio `accounts.google.com`; o login completo e o retorno à sessão precisam de confirmação com uma conta real.
- As solicitações ficam pendentes até validação.
- O console administrativo apresenta visão geral dos cursos, filas de matrículas e certificados, matrículas ativas, renovação e suspensão de acesso.
- As filas administrativas foram corrigidas para evitar ambiguidade de colunas de saída e incompatibilidade de tipo de e-mail; os três RPCs de fila foram testados com contexto administrativo.
- O fluxo de solicitação de matrícula → fila pendente → ativação administrativa foi testado em transação, com validade padrão de 12 meses e rollback dos dados de teste.
- Administradores autorizados recebem atalho direto para o console no menu principal; o console restaura uma sessão administrativa válida.
- A ativação administrativa concede validade padrão de 12 meses, salvo data futura definida pelo administrador.
- A verificação pública de certificados usa RPC própria e não expõe dados privados além dos dados de validação.

## 3. QA executado

### Backend — teste transacional ponta a ponta
O teste foi executado em transação com usuário administrativo autorizado nos quatro cursos integrados:
1. carregar conteúdo privado de cada módulo;
2. carregar três questões por módulo;
3. submeter respostas corretas e aprovar todos os módulos;
4. gerar avaliação final com dez questões;
5. aprovar a avaliação final;
6. solicitar certificado;
7. emitir certificado pela função administrativa.

**Resultado:** os quatro cursos completaram o fluxo, com nota final de 100% e emissão administrativa confirmada dentro da transação de QA.

Também foi testada uma tentativa de informar 100% de progresso diretamente pelo cliente, antes das avaliações. O servidor rejeitou a conclusão declarada e manteve o progresso oficial em 0%.

A transação foi revertida intencionalmente. Consulta posterior confirmou zero matrículas, progresso, pedidos de certificado, certificados ou tentativas residuais dos testes.

Um teste administrativo adicional confirmou solicitação de matrícula, presença na fila, ativação com validade padrão de 12 meses, suspensão, reativação e renovação; a transação também foi revertida. Outro teste transacional confirmou emissão, validação pública e revogação de certificado, com estado público alterado para `revoked`; os registros de teste foram revertidos.

### Frontend — sintaxe e estrutura
- Sintaxe JavaScript do portal, plataforma, runtime dos três cursos, runtime oficial da Programação Assistida e console administrativo: aprovada.
- Estrutura das páginas de conteúdo: 10, 8 e 4 módulos nas três formações novas.
- Programação Assistida: 10 módulos carregados a partir do backend privado.
- Links de solicitação de matrícula e links pós-compra: verificados.
- Conteúdo integral da Programação Assistida ausente do HTML público atual.
- Scripts compartilhados e referências de caminho: verificados.

### Navegador — Playwright / GitHub Actions
O smoke test foi executado no GitHub Actions e concluído com sucesso (execução #12). Uma execução subsequente (#14) foi iniciada para acrescentar compilação sintática automatizada de scripts locais e inline. A execução #12 verificou:
- portal principal em viewport desktop (1365 px) e celular (390 px);
- páginas de apresentação das três formações novas;
- três ambientes de conteúdo protegido;
- ambiente da Programação Assistida;
- console administrativo;
- verificação pública de certificados;
- ausência de overflow horizontal nas rotas testadas;
- ausência de erros de página capturados;
- bloqueio do conteúdo protegido sem sessão autenticada;
- ausência do conteúdo integral da Programação Assistida no HTML público;
- presença dos controles de Google OAuth e recuperação de senha, controle de atualização de senha oculto até o evento de recuperação;
- redirecionamento OAuth para o domínio do Google.

O teste de navegador foi executado sem credenciais de aluno. Portanto, ele valida navegação pública, layout, bloqueio e carregamento básico, mas não substitui o teste de campo autenticado com contas reais.

### Segurança Supabase
- As novas tabelas de conteúdo, questões, progresso de módulo e tentativas permanecem no schema privado.
- As RPCs de conteúdo, avaliação, progresso e certificado estão disponíveis somente para usuários autenticados.
- As funções verificam identidade, curso publicado, matrícula válida ou perfil administrativo.
- O último Security Advisor consultado não apresentou achados críticos.
- Permanecem avisos preexistentes em funções SECURITY DEFINER e políticas RLS de outras áreas do projeto, além da configuração de proteção contra senhas vazadas. Esses pontos exigem revisão de escopo mais amplo.

## 4. Situação da Inteligência Artificial Estendida

A Inteligência Artificial Estendida mantém seu ambiente V5.9, autenticação, licenciamento e fluxo de certificação próprios. Não foi fundida com as demais formações. Sua auditoria de regressão específica ainda deve ser executada para comprovar preservação integral de todos os fluxos e materiais.

## 5. Pendências para homologação comercial plena

1. Teste autenticado de campo em Android e desktop, com conta real de aluno e conta administrativa.
2. Teste autenticado com conta real para cadastro, confirmação de e-mail, recuperação de senha por link, atualização da senha, sessão e retorno completo do OAuth Google. O redirecionamento ao Google já foi observado, mas o ciclo completo de autenticação não foi concluído com credenciais reais.
3. Teste real de solicitação e ativação de matrícula pelo console administrativo.
4. Os checkouts Kiwify já existentes permanecem nos três landing pages. A ativação automática por webhook ainda não está ligada aos novos produtos. Até validar os IDs reais dos produtos e configurar o segredo do webhook, a equipe deve conferir o pagamento e ativar a matrícula manualmente.
5. Revisão pedagógica independente do banco de questões e dos critérios de aprovação.
6. Teste real de emissão, consulta e revogação de certificados.
7. Auditoria de regressão específica da Inteligência Artificial Estendida.
8. Revisão final dos Termos de Uso, Política de Privacidade, suporte e condições comerciais.

## 6. Conclusão técnica

A camada de banco, as avaliações server-side, o progresso oficial e o fluxo de certificação dos quatro cursos integrados passaram no teste transacional. O smoke test de navegador desktop/mobile passou nas rotas públicas e protegidas sem sessão.

O portal está operacional para catálogo, solicitação de matrícula, ativação administrativa, estudo autenticado, avaliações oficiais, progresso e solicitação/emissão/validação/revogação administrativa de certificados nas quatro formações integradas. O fluxo de recuperação de senha está implementado e o redirecionamento Google foi observado; a confirmação de e-mail e o ciclo de autenticação completo ainda exigem conta real.

**Ainda não declarar homologação comercial integral** até concluir os testes autenticados de campo, confirmar OAuth Google, automatizar ou formalizar o procedimento de conciliação Kiwify e concluir a regressão da Inteligência Artificial Estendida.
