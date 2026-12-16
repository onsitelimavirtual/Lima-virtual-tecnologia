# Relatório de implantação funcional e QA — Lima Virtual Cursos
**Data:** 16/12/2026  
**Repositório:** `onsitelimavirtual/Lima-virtual-tecnologia`  
**Branch:** `implantacao-conteudos-reais-qa`  
**Pull Request:** [#7 — Implantação dos conteúdos reais e QA (mesclada)](https://github.com/onsitelimavirtual/Lima-virtual-tecnologia/pull/7)  
**Commit de produção:** `a0eb34c22820aaec06b5fe914182adfb07eef38c`

## 1. Resultado da implantação

Foram implantados três ambientes didáticos independentes, com conteúdo completo no backend privado e interface de aprendizagem autenticada:

| Formação | Carga horária | Módulos | Questões de módulo |
|---|---:|---:|---:|
| Desenvolvimento Web com IA | 100h | 10 | 30 |
| IA Aplicada aos Negócios | 40h | 8 | 24 |
| SWIRI Academy | 20h | 4 | 12 |
| **Total das três formações novas** | **160h** | **22** | **66** |

### Integração adicional — Programação Assistida por IA

| Formação | Carga horária | Módulos | Questões de módulo |
|---|---:|---:|---:|
| Programação Assistida por IA | 100h | 10 | 30 |
| **Total com Programação Assistida** | **260h** | **32** | **96** |

Cada módulo possui objetivo, conteúdo didático, estudo de caso, atividade/entregável, critérios de verificação e avaliação formativa.

## 2. Arquitetura funcional implantada

### Conteúdo e proteção
- Os conteúdos integrais foram transferidos das páginas públicas para o schema privado `lvc_private`.
- As páginas públicas contêm somente a estrutura da trilha, títulos e objetivos; as aulas completas são carregadas após validação de sessão e matrícula.
- O schema privado não concede USAGE nem leitura às roles `anon` e `authenticated`.
- A leitura do conteúdo ocorre por RPC autenticada, com verificação de curso publicado e matrícula ativa ou perfil administrativo.
- O conteúdo retornado é sanitizado no cliente antes de ser inserido no DOM.

### Avaliação e progresso
- Cada módulo das quatro formações integradas apresenta três questões de múltipla escolha.
- A aprovação de módulo exige pelo menos 67% (2 de 3 respostas).
- A avaliação final apresenta dez questões selecionadas do banco do curso e exige 70%.
- O servidor corrige as respostas e registra tentativas; a chave de resposta não é entregue ao cliente.
- A conclusão dos módulos representa até 90% do progresso; a avaliação final aprovada eleva a conclusão a 100%.
- Para Desenvolvimento Web com IA, IA Aplicada aos Negócios, SWIRI Academy e Programação Assistida por IA, o percentual é calculado com base em aprovações persistidas no banco, não no valor declarado pelo navegador.
- A solicitação de certificado exige todos os módulos aprovados, avaliação final aprovada e progresso de 100%.

### Matrícula e administração
- O console administrativo apresenta visão geral das formações, filas de matrículas e certificados, matrículas ativas, renovação por 12 meses e suspensão de acesso.
- O menu principal mostra atalho direto à administração somente para contas autorizadas; o console restaura uma sessão administrativa válida.
- A ativação administrativa concede validade padrão de 12 meses, salvo data futura explicitamente definida.
- Os três cursos foram cadastrados como publicados em `lvc_courses`, com carga horária, quantidade de módulos e caminho do ambiente.
- O portal passou a aceitar solicitação de matrícula por curso, inclusive por links com o parâmetro `?curso=`.
- As solicitações entram como pendentes; o console administrativo existente permite ativar a matrícula.
- O console administrativo existente também permite analisar pedidos e emitir certificados.
- A verificação pública de certificado permanece pelo RPC já existente.

## 3. QA executado

### QA estático do frontend
- JavaScript do runtime de aprendizagem: sintaxe aprovada.
- JavaScript do portal de autenticação/matrícula: sintaxe aprovada.
- Estrutura das três páginas: 10, 8 e 4 módulos, respectivamente.
- Referências aos scripts compartilhados: aprovadas.
- Links de solicitação de matrícula no portal: aprovados.
- Verificação de ausência de conteúdo integral nos HTML públicos: aprovada.
- Verificação de integridade básica dos blocos de script: aprovada.

### QA transacional do backend
Foi executado teste ponta a ponta em transação com usuário administrativo de teste já autorizado nos quatro cursos integrados, incluindo:
1. leitura do conteúdo privado de cada módulo;
2. carregamento das três questões;
3. submissão de respostas corretas e aprovação de todos os módulos;
4. geração da avaliação final de dez questões;
5. correção e aprovação da avaliação final;
6. solicitação de certificado;
7. emissão administrativa do certificado.

**Resultado:** os quatro cursos completaram o fluxo de teste, com nota final de 100% e emissão administrativa confirmada dentro da transação de QA. Também foi testada uma tentativa de declarar 100% de conclusão apenas pelo navegador; o servidor rejeitou o valor e manteve o progresso oficial em 0% antes das avaliações. A transação foi revertida intencionalmente após a validação. Consulta posterior confirmou zero matrículas, progresso, pedidos ou certificados residuais desses testes.

### QA de segurança
- Novas tabelas de conteúdo, questões, progresso de módulo, tentativas e avaliação final permanecem no schema privado.
- As roles `anon` e `authenticated` não possuem USAGE no schema privado nem leitura das chaves de resposta.
- As RPCs de conteúdo, avaliação, progresso e certificado estão disponíveis somente para usuários autenticados.
- As funções validam identidade, curso publicado, matrícula ou papel administrativo antes de executar operações.
- A auditoria Supabase não identificou achados críticos no projeto.
- O linter ainda aponta avisos preexistentes em funções SECURITY DEFINER e políticas RLS de outras áreas do projeto; também aponta proteção contra senhas vazadas desativada. Esses avisos não foram tratados nesta implantação porque exigem revisão de escopo mais amplo.

## 4. Situação das formações preexistentes

- **Programação Assistida por IA:** integrada ao padrão server-side. Os 10 módulos e 30 questões foram transferidos para o schema privado; o conteúdo é carregado após matrícula, há avaliações oficiais por módulo e avaliação final, e a certificação depende de aprovações registradas no servidor. O laboratório, flashcards, mapas mentais, portfólio e rubrica locais foram preservados como recursos complementares; seus checklists locais não liberam certificados.
- **Inteligência Artificial Estendida:** matriz de 8 módulos e 80 horas; mantém seu ambiente, autenticação, licença e certificado próprios. Requer regressão funcional independente, sem substituir nem fundir o fluxo existente.

Não houve fusão entre as formações.

## 5. Pendências para homologação comercial plena

1. Teste de navegação real em navegador desktop e Android, com contas de aluno e administrador.
2. Teste operacional de cadastro, confirmação de e-mail, Google OAuth, recuperação de senha e sessão.
3. Teste real de solicitação e ativação de matrícula pelo console administrativo.
4. Os checkouts Kiwify já existentes permanecem nos três landing pages; a ativação automática por webhook ainda não foi ligada aos novos produtos. Até a validação dos IDs reais dos produtos e da configuração segura do webhook, a equipe deve conferir o pagamento e ativar a matrícula manualmente.
5. Revisão pedagógica independente das questões e dos critérios de aprovação.
6. Teste real de emissão, consulta e revogação de certificados.
7. Auditoria de regressão específica da Inteligência Artificial Estendida.
8. Atualização final dos termos, política de privacidade, suporte e condições comerciais.

## 6. Condição de publicação

A camada de banco e os fluxos automatizados passaram em teste transacional. O frontend foi submetido a QA estático, mas ainda requer teste de campo em navegador e homologação comercial.

A implementação está na branch `portfoliolimavirtual`. O schema e as funções do Supabase foram aplicados ao projeto. A disponibilidade pública das rotas e os comportamentos básicos em navegador desktop/mobile passaram no smoke test Playwright do GitHub Actions. Ainda falta teste autenticado de campo com contas reais de aluno e administrador e validação real do OAuth Google. Não anunciar a oferta comercial plena antes de concluir as pendências do item 5. O conteúdo não é DRM: após um aluno autorizado receber o material no navegador, não há garantia contra captura de tela ou cópia pelo próprio aluno.
