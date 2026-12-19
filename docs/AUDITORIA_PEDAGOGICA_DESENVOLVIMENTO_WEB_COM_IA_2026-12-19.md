# Auditoria pedagógica de profundidade — Desenvolvimento Web com IA (100h)

**Data:** 19/12/2026  
**Curso:** `desenvolvimento-web-com-ia`  
**Versão pedagógica proposta:** 3.0  
**Escopo:** 10 módulos, 100 horas, 30 questões formativas.

## Resultado da inspeção inicial

- Curso publicado, com 10 módulos de 10h.
- Os dez módulos tinham conteúdo HTML curto (2.313–2.636 caracteres por módulo), apenas dois flashcards por módulo e três questões por unidade.
- As questões originais repetiam três moldes previsíveis: princípio geral, evidência e falha a evitar. Isso reduzia a validade da avaliação e facilitava responder por padrão sem aplicar o conhecimento.
- A matriz pública era mais detalhada que as aulas protegidas; havia divergência de profundidade entre apresentação e ambiente autenticado.
- A conta `onsite.limavirtual@gmail.com` foi encontrada em `public.lvc_admins`; a função administrativa server-side confirma o acesso sem matrícula individual.

## Intervenções propostas/aplicadas

1. Reescrita das dez aulas com explicação conceitual, contexto, decisões profissionais e limites.
2. Roteiro prático sequenciado em cada módulo.
3. Laboratório contextualizado com dados fictícios e evidência verificável.
4. Plano de 10 horas por módulo, com distribuição entre estudo, laboratório, teste e reflexão. A carga é uma estimativa didática e deve ser aferida no piloto, não inferida pelo tempo conectado.
5. Cinco flashcards por módulo (50 no total).
6. Mapa mental com objetivo, tópicos e riscos por módulo.
7. Critérios de verificação e erros comuns explicitados.
8. Reescrita das 30 questões para cenários de aplicação, com quatro alternativas, chave e justificativa. As posições das respostas corretas variam.
9. Atualização da versão de conteúdo para 3.0.\n10. Balanceamento da avaliação final: quando há dez ou mais módulos publicados, a prova seleciona uma questão aleatória por módulo, evitando que a amostra aleatória deixe unidades inteiras sem representação.

## Critérios pedagógicos de QA

- Alinhamento entre objetivo, conteúdo, prática, evidência e avaliação.
- Questões contextualizadas e não meramente repetitivas.
- Distratores plausíveis, sem depender de pegadinhas.
- Feedback explicativo e possibilidade de nova tentativa.
- Atividades com escopo proporcional e dados sintéticos.
- Acessibilidade, privacidade, segurança e supervisão humana incorporadas transversalmente.

## Matriz de alinhamento

| Módulo | Competência principal | Evidência central |
|---|---|---|
| 1 | Descoberta e requisitos | Briefing, jornada, backlog e critérios |
| 2 | UX e acessibilidade | Mapa, wireframes, protótipo e checklist |
| 3 | HTML/CSS | Página responsiva semântica e validação |
| 4 | JavaScript | Interação, testes e estados de erro |
| 5 | Arquitetura frontend | Componentes, estado e rotas |
| 6 | Backend e dados | Modelo ER, SQL e contrato de API |
| 7 | Identidade e privacidade | Matriz de acesso, threat model e testes negativos |
| 8 | Integrações e IA | Webhook idempotente e avaliação RAG |
| 9 | QA e publicação | Matriz de testes, defeitos, release e rollback |
| 10 | Projeto integrador | Aplicação demonstrável, documentação e defesa |

## Resultado da aplicação e QA de dados

A migração `20261219_desenv_web_ia_pedagogia_v3` foi aplicada com sucesso ao projeto Supabase `piagfpnjiwpngbikkkfp`. A consulta posterior confirmou:

- 10/10 módulos publicados, 10h cada, 100h no total.
- Conteúdo HTML por módulo entre 4.111 e 4.866 caracteres; texto didático estruturado entre 1.233 e 1.719 caracteres.
- Cada módulo contém 5 tópicos, 6 nós de mapa mental, 5 flashcards e 6 blocos de distribuição de tempo.
- 30/30 questões, 30 enunciados únicos, quatro alternativas por questão e quatro posições diferentes para a resposta correta.
- As 30 justificativas superam 40 caracteres, atendendo ao critério estrutural usado pelo QA do banco.
- A versão do curso foi atualizada para `3.0`; o estado `published` e a carga de 100h foram preservados.
- A conta institucional consta em `public.lvc_admins` e `public.iae_course_admins`; as duas associações retornaram `true` no projeto Supabase consultado.\n- A função `lvc_get_final_assessment` foi atualizada para amostrar uma questão por módulo quando existem dez ou mais módulos; para cursos menores, mantém seleção aleatória de dez questões.
- Nenhuma matrícula, tentativa, progresso ou certificado foi atualizado pela migração. Os IDs das questões foram preservados.

A página pública também foi alinhada à regra efetivamente implementada: três questões por módulo (mínimo de 67%), avaliação final de dez questões (mínimo de 70%) e projeto integrador como portfólio formativo, sem afirmar que o projeto é uma nota automática ou um bloqueio já implementado no fluxo de certificado.

## QA técnico e limites de validação

A atualização preserva IDs das questões, portanto mantém a referência de tentativas anteriores. Não altera matrículas, progresso, solicitações ou certificados. O acesso administrativo é validado pelo RPC `lvc_is_admin` e pela tabela `lvc_admins`, não por comparação de e-mail no navegador.

A amostragem balanceada foi verificada pela definição da função e por consulta de simulação sobre os dez módulos. A migração não equivale a teste de navegação real, avaliação por especialista independente, piloto com estudante ou aferição empírica de 100 horas. Esses itens permanecem como validação operacional/pedagógica de campo. O curso não deve receber selo de “homologação integral” antes dessas etapas.

## Recomendações de homologação

1. Abrir os dez módulos com a conta administrativa institucional.
2. Conferir renderização de conteúdo, flashcards e três questões por módulo.
3. Executar tentativa de cada módulo em conta de teste autorizada, confirmando nota, feedback e persistência.
4. Confirmar avaliação final e certificado em ambiente controlado, sem emitir certificados reais durante o teste.
5. Realizar leitura por especialista e teste com ao menos um cursista piloto, com acessibilidade mobile e desktop.
6. Ajustar estimativa de horas conforme observação de esforço e qualidade das entregas, não por duração de sessão.

## Preservação e segurança

- Nenhuma matrícula foi ativada, suspensa ou removida.
- Nenhum registro de progresso, tentativa ou certificado foi apagado.
- Nenhuma política de RLS, função de autorização ou segredo foi alterado.
- A conta administrativa institucional foi confirmada como cadastrada.
