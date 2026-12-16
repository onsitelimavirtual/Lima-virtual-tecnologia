# QA PEDAGÓGICO — Mapas mentais e flashcards
Data: 16/12/2026
Branch: feature/learning-maps-flashcards-2026

## Objetivo
Acrescentar recursos visuais e recuperação ativa às cinco demonstrações, sem prometer aprendizagem garantida nem confundir atividades de demonstração com avaliação institucional.

## Implementação por curso
Cada módulo recebe:
- Mapa mental vetorial SVG, com conceito central e quatro ramos semânticos.
- Cinco flashcards interativos (pergunta/resposta), com navegação anterior/próximo e revelação sob ação do estudante.
- Instrução de recuperação antes da revelação, feedback na aula e calendário sugerido de revisões espaçadas (hoje, 1, 3, 7 e 14 dias), ajustável conforme desempenho.
- Layout responsivo, controles nativos de botão, rótulos acessíveis e estado anunciado em texto.

## Método didático aplicado
1. Ativação de conhecimentos prévios e definição de objetivo.
2. Explicação em blocos curtos, com vocabulário e exemplos contextualizados.
3. Organização visual das relações (mapa conceitual).
4. Recuperação ativa com cartões antes de consultar a resposta.
5. Aplicação em atividade prática e evidência observável.
6. Feedback explicativo e retomada espaçada.
7. Avaliação formativa alinhada ao objetivo; cartão/quiz curto não é prova de competência profissional.

## Fundamentação
- Carpenter, Pan & Butler (2022), Nature Reviews Psychology: revisão sobre prática de recuperação e espaçamento: https://www.nature.com/articles/s44159-022-00089-1
- Agarwal, Nunes & Blunt (2021), Educational Psychology Review: revisão sistemática de prática de recuperação em escolas e salas de aula: https://eric.ed.gov/?id=EJ1319572
- Mawson & Kang (2025), Behavioral Sciences: revisão meta-analítica sobre prática distribuída em contexto de sala de aula: https://www.mdpi.com/2076-328X/15/6/771
- Mayer (multimedia learning) deve ser aplicado com parcimônia: imagem precisa explicar relação ou processo, não apenas decorar a tela. Os mapas são sínteses esquemáticas originais, não ilustrações de banco de imagens.

## QA estático
- 5 módulos identificados e enriquecidos.
- 5 mapas SVG com quatro ramos por módulo.
- 25 cartões no total, com pergunta e resposta curtas.
- Eventos de virar, avançar e retroceder implementados.
- Sem chamadas de rede, cookies, coleta de dados, persistência de notas ou acesso a matrícula.
- SVG com título acessível por aria-label; navegação por botões com rótulos.
- CSS mobile-first e redução de movimento preservada.
- A amostra continua sem registrar progresso, frequência, nota oficial ou certificado.

## Limites e pendências
- QA estático não substitui testes em aparelhos reais, leitor de tela e testes de usabilidade com estudantes.
- A agenda de revisão é orientação inicial, não algoritmo adaptativo; personalização futura exigirá dados de desempenho e consentimento/aviso adequado.
- Especialistas devem validar terminologia e exemplos de cada área antes da homologação integral.
