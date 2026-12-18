# QA final — Lima Virtual Cursos
**Data:** 18/12/2026  
**Branch:** `portfoliolimavirtual`  
**Commit de código auditado:** `33f8704eb99a509a9d45e46bfded94c526cee8ca`  
**Supabase:** projeto LMS Lima Virtual (`piagfpnjiwpngbikkkfp`)

## 1. Parecer executivo
**APROVADO COM RESSALVAS para operação assistida; NÃO homologado como lançamento comercial irrestrito de todo o catálogo.**

Autenticação, solicitação de matrícula, ativação administrativa e entrada na formação foram observadas nas evidências de navegador fornecidas e conferidas por leitura do banco. O smoke test automatizado passou no commit auditado. Não foram executadas transações artificiais de avaliação nem emissão de certificado em contas reais.

## 2. Evidências
- GitHub Actions: workflow `Lima Virtual Cursos — portal smoke tests`, execução **50407676692**, conclusão **success**.
- Job `browser-smoke`: todas as etapas concluídas, incluindo navegação, responsividade, verificações de autenticação/rotas, QA da estrutura didática e empacotamento do código-fonte.
- Artefatos gerados: relatório QA e ZIP completo do repositório.
- Evidência manual: conta de aluno autenticada; solicitação de matrícula registrada; trilha de Programação Assistida por IA acessível; painel administrativo identifica a conta conectada.
- Progresso de Programação Assistida por IA registrado em 0%, compatível com início da trilha.

## 3. Conteúdo e avaliações server-side
| Formação | Estado | Módulos publicados | Questões de módulo |
|---|---|---:|---:|
| Programação Assistida por IA | published | 10/10 | 30 |
| Desenvolvimento Web com IA | published | 10/10 | 30 |
| IA Aplicada aos Negócios | published | 8/8 | 24 |
| SWIRI Academy | draft | 0/4 | 0 |

As rotinas server-side verificadas exigem sessão autenticada e matrícula ativa para submissão de avaliações, persistência de progresso e solicitação de certificado. Para Programação Assistida por IA, o certificado também exige módulos concluídos, avaliação final aprovada e evidências mínimas do projeto autoral.

## 4. Matrículas — leitura atual
Os registros são identificados por usuário e curso, com IDs próprios. Solicitações repetidas para o mesmo usuário/curso não criam nova linha, conforme a chave única e o `ON CONFLICT DO NOTHING` em `lvc_request_enrollment`.

Resumo atual, sem dados pessoais:
- Programação Assistida por IA: **2 matrículas ativas**, origem administrativa.
- Desenvolvimento Web com IA: **1 matrícula ativa** de origem administrativa e **1 solicitação pendente** de origem do aluno.
- SWIRI Academy: há registro ativo administrativo de teste, mas o curso permanece `draft`, sem módulos publicados. Isso não representa liberação comercial.

**Ação administrativa:** conferir a solicitação pendente de Desenvolvimento Web com IA e decidir se deve ser ativada ou mantida pendente. A consulta atual ainda a identifica como `pending`; o status não foi alterado automaticamente.

## 5. Segurança e integridade
- Autorização administrativa usa RPC `lvc_is_admin` vinculada a `auth.uid()` e tabela `lvc_admins`; não depende de e-mail ou metadados editáveis no navegador.
- Matrícula e validade são verificadas no servidor nas rotinas críticas.
- Avaliações e tentativas ficam em schema privado; o navegador recebe questões por RPC e submete respostas.
- `lvc_save_progress` calcula o percentual dos cursos estruturados com base em módulos aprovados e avaliação final, ignorando percentual arbitrário enviado pelo cliente.
- `lvc_request_certificate` bloqueia pedidos sem matrícula válida, progresso integral, avaliação final aprovada e evidências do projeto quando aplicável.

## 6. Ressalvas e testes restantes
1. Com aluno real, concluir ao menos um módulo, sair, entrar novamente e confirmar persistência entre sessões/dispositivos.
2. Concluir todos os módulos e avaliação final em ambiente controlado; verificar aprovação e tentativas.
3. Solicitar certificado após cumprir os requisitos; validar revisão administrativa, código público e página de verificação.
4. Resolver a solicitação pendente de Desenvolvimento Web com IA conforme decisão administrativa.
5. Manter SWIRI Academy como rascunho até ambiente independente, conteúdo e avaliações serem homologados; separar registros administrativos de demonstração.
6. O smoke automatizado não simula compra Kiwify, webhook de pagamento, aprovação de matrícula autenticada, avaliação transacional ou emissão real de certificado.
7. A execução validou o endereço técnico GitHub Pages configurado no teste. O domínio personalizado e sua disponibilidade/TLS precisam de verificação externa independente.

## 7. Entrega
Código-fonte integral empacotado no artefato `Lima-Virtual-Cursos-Completo`, execução **50407676692**, com expiração em **25/12/2026**. Relatório automatizado publicado como `Lima-Virtual-Cursos-QA-Report`.

**Conclusão:** autenticação, solicitação e ativação administrativa foram demonstradas; a estrutura do portal e dos cursos publicados passou no smoke automatizado. Homologação acadêmica completa e liberação comercial irrestrita dependem dos testes restantes.
