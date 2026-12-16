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
| **Total** | **160h** | **22** | **66** |

Cada módulo possui objetivo, conteúdo didático, estudo de caso, atividade/entregável, critérios de verificação e avaliação formativa.

## 2. Arquitetura funcional implantada

### Conteúdo e proteção
- Os conteúdos integrais foram transferidos das páginas públicas para o schema privado `lvc_private`.
- As páginas públicas contêm somente a estrutura da trilha, títulos e objetivos; as aulas completas são carregadas após validação de sessão e matrícula.
- O schema privado não concede USAGE nem leitura às roles `anon` e `authenticated`.
- A leitura do conteúdo ocorre por RPC autenticada, com verificação de curso publicado e matrícula ativa ou perfil administrativo.
- O conteúdo retornado é sanitizado no cliente antes de ser inserido no DOM.

### Avaliação e progresso
- Cada módulo apresenta três questões de múltipla escolha.
- A aprovação de módulo exige pelo menos 67% (2 de 3 respostas).
- A avaliação final apresenta dez questões selecionadas do banco do curso e exige 70%.
- O servidor corrige as respostas e registra tentativas; a chave de resposta não é entregue ao cliente.
- A conclusão dos módulos representa até 90% do progresso; a avaliação final aprovada eleva a conclusão a 100%.
- Para os três novos cursos, o percentual é calculado com base em aprovações persistidas no banco, não no valor declarado pelo navegador.
- A solicitação de certificado exige todos os módulos aprovados, avaliação final aprovada e progresso de 100%.

### Matrícula e administração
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
Foi executado teste ponta a ponta em transação com usuário administrativo de teste já autorizado, incluindo:
1. leitura do conteúdo privado de cada módulo;
2. carregamento das três questões;
3. submissão de respostas corretas e aprovação de todos os módulos;
4. geração da avaliação final de dez questões;
5. correção e aprovação da avaliação final;
6. solicitação de certificado;
7. emissão administrativa do certificado.

**Resultado:** os três cursos completaram o fluxo de teste, com nota final de 100% e emissão administrativa confirmada dentro da transação de QA. A transação foi revertida intencionalmente após a validação. Consulta posterior confirmou zero matrículas, progresso, pedidos ou certificados residuais desses testes.

### QA de segurança
- Novas tabelas de conteúdo, questões, progresso de módulo, tentativas e avaliação final permanecem no schema privado.
- As roles `anon` e `authenticated` não possuem USAGE no schema privado nem leitura das chaves de resposta.
- As RPCs de conteúdo, avaliação, progresso e certificado estão disponíveis somente para usuários autenticados.
- As funções validam identidade, curso publicado, matrícula ou papel administrativo antes de executar operações.
- A auditoria Supabase não identificou achados críticos no projeto.
- O linter ainda aponta avisos preexistentes em funções SECURITY DEFINER e políticas RLS de outras áreas do projeto; também aponta proteção contra senhas vazadas desativada. Esses avisos não foram tratados nesta implantação porque exigem revisão de escopo mais amplo.

## 4. Situação das formações preexistentes

- **Inteligência Artificial Estendida:** matriz dinâmica de 8 módulos e 80 horas; ambiente, autenticação, estado e certificado próprios já existentes. Deve receber auditoria pedagógica e teste de regressão separado, sem substituir seu fluxo atual.
- **Programação Assistida por IA:** matriz de 10 módulos e 100 horas, laboratório, portfólio, rubrica e integração existente com o portal. Seu fluxo de sincronização e certificação precisa de auditoria específica para alinhar os critérios locais ao padrão server-side adotado nas três novas formações.

Não houve substituição nem fusão dessas duas formações.

## 5. Pendências para homologação comercial plena

1. Teste de navegação real em navegador desktop e Android, com contas de aluno e administrador.
2. Teste operacional de cadastro, confirmação de e-mail, Google OAuth, recuperação de senha e sessão.
3. Teste real de solicitação e ativação de matrícula pelo console administrativo.
4. Vinculação dos produtos/links de checkout Kiwify e confirmação de webhook para cada nova formação. Não foram inventados IDs ou links comerciais.
5. Revisão pedagógica independente das questões e dos critérios de aprovação.
6. Teste real de emissão, consulta e revogação de certificados.
7. Auditoria de regressão de IA Estendida e Programação Assistida por IA.
8. Atualização final dos termos, política de privacidade, suporte e condições comerciais.

## 6. Condição de publicação

A camada de banco e os fluxos automatizados passaram em teste transacional. O frontend foi submetido a QA estático, mas ainda requer teste de campo em navegador e homologação comercial.

A implementação foi mesclada à branch `portfoliolimavirtual` pelo PR #7. O schema e as funções do Supabase foram aplicados ao projeto de produção. A disponibilidade pública das páginas após o processo de publicação do GitHub Pages ainda precisa de confirmação por teste de navegador; o ambiente de execução desta auditoria não conseguiu abrir as URLs públicas. Não anunciar a oferta comercial plena antes de concluir as pendências do item 5. O conteúdo não é DRM: após um aluno autorizado receber o material no navegador, não há garantia contra captura de tela ou cópia pelo próprio aluno.
