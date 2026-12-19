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
9. Atualização da versão de conteúdo para 3.0.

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

## QA técnico e limites de validação

A atualização preserva IDs das questões, portanto mantém a referência de tentativas anteriores. Não altera matrículas, progresso, solicitações ou certificados. O acesso administrativo é validado pelo RPC `lvc_is_admin` e pela tabela `lvc_admins`, não por comparação de e-mail no navegador.

A migração não equivale a teste de navegação real, avaliação por especialista independente, piloto com estudante ou aferição empírica de 100 horas. Esses itens permanecem como validação operacional/pedagógica de campo. O curso não deve receber selo de “homologação integral” antes dessas etapas.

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
