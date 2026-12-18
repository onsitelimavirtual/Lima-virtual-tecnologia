# Relatório de implementação pedagógica 2.0

## Escopo da branch
- Criação de páginas de conteúdo instrucional para IA Aplicada aos Negócios, Desenvolvimento Web com IA e SWIRI Academy.
- Inclusão de mapas mentais hierárquicos acessíveis e flashcards interativos com resposta revelada pelo estudante.
- Conteúdo organizado em explicação, prática guiada, entrega verificável e autoavaliação por módulo.
- Projeto final proporcional e rubrica explícita.
- Baseline pedagógica e matriz QA rastreável.

## Auditoria estática
- As três páginas públicas dos cursos apontavam para caminhos de conteúdo ausentes no branch-base. Esta branch adiciona esses destinos.
- IA Aplicada aos Negócios tem 8 módulos; Desenvolvimento Web com IA, 10; SWIRI Academy, 4.
- SWIRI Academy permanece didática, sintética e defensiva.
- IA Aplicada aos Negócios permanece com carga de 40h como proposta, sem declarar carga definitiva.
- A emissão de certificados permanece bloqueada pelos requisitos de backend registrados no PR #2.

## QA desta etapa
- Revisão estrutural do conteúdo gerado: títulos, seções, listas, mapa, flashcards e projeto.
- Correspondência entre quantidade de módulos e matrizes publicadas.
- Verificação de que as páginas não declaram conclusão oficial, emissão automática ou homologação de carga horária.
- Revisão do escopo SWIRI para excluir ações ofensivas ou contra sistemas de terceiros.

## QA pendente
- Renderização em navegador, Android/iOS/desktop e leitores de tela.
- Teste automatizado de acessibilidade e contraste.
- Revisão independente por especialistas de domínio e pedagogia.
- Execução das práticas e validação dos gabaritos.
- Teste de LMS, matrícula, persistência, avaliação server-side, webhook e certificado.
- Piloto com estudantes e medição de aprendizagem.
- Atualização dos manifestos SHA-256 do pacote completo.

## Decisão
**Não homologado para lançamento irrestrito.** A branch entrega primeira camada didática e QA documental. A aprovação final depende dos gates pendentes.
