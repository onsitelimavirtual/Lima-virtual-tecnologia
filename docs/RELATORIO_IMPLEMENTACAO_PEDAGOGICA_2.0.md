# Relatório de implementação pedagógica 2.0

**Repositório:** onsitelimavirtual/Lima-virtual-tecnologia  
**Branch:** feature/baseline-pedagogica-2-2026  
**Backend examinado:** Supabase Painel-Lima-Virtual (piagfpnjiwpngbikkkfp)  
**Estado:** implementação parcial; não homologado para lançamento irrestrito.

## Implementações realizadas

### Backend — IA Aplicada aos Negócios e Desenvolvimento Web com IA
- Atualizados 18 módulos: 8 de IA Aplicada aos Negócios e 10 de Desenvolvimento Web com IA.
- Cada módulo recebeu um mapa mental estruturado, dois flashcards de recuperação ativa e marcação de versão pedagógica 2.0.
- Atualizadas 54 questões (3 por módulo), com enunciados contextualizados, quatro alternativas, gabarito e explicação.
- Consultas de verificação confirmaram 18/18 módulos com quatro itens de mapa e dois flashcards; 54/54 questões com quatro alternativas, explicação e enunciados distintos.

### Programação Assistida por IA
- Os 10 módulos receberam conteúdo didático explícito: explicações, quatro conceitos por módulo, exemplos, prática, entregas, três critérios de autoverificação e orientação metacognitiva.
- A interface mantém abas de aula, método, flashcards, mapa mental e prática/QA; o smoke test agora abre as cinco abas em cada módulo.
- Limite crítico mantido visível: o próprio ambiente informa que progresso é salvo somente no navegador, sem autenticação ou sincronização centralizada. Por isso, o gate de lançamento permanece `REVIEW` e a certificação oficial/frequência não deve ser prometida até a migração server-side.

### Inteligência Artificial Estendida
- Auditoria estática confirmou mapa mental ilustrado nos módulos.
- Criada página complementar com 24 flashcards (3 por módulo), sem dados embutidos no HTML.
- Os cartões foram armazenados em tabela com RLS e sem leitura direta para anon/authenticated; a RPC iae_get_flashcards valida sessão e iae_my_access antes de entregar o conteúdo.
- O link aparece somente no menu da IA Estendida quando a licença está ativa; o catálogo público não expõe o recurso.

### SWIRI Academy
- Criada prévia didática com 4 módulos, mapas mentais, flashcards e projeto proporcional.
- Corrigida a comunicação do catálogo para informar que o ambiente independente está em implantação.
- O curso foi retirado do LMS compartilhado: registro passou a draft e 4 módulos foram despublicados, preservando os dados. Isso respeita a separação operacional previamente definida.
- O backend próprio, autenticação, matrícula, progresso e certificação independentes ainda não foram implantados. A consulta encontrou uma matrícula ativa associada ao curso em rascunho; ela deve ser preservada e reconciliada com o aluno antes de qualquer migração ou encerramento.

## QA executado
- Verificação de estrutura e contagem de módulos, cargas e questões no banco.
- QA estático de HTML: estrutura do documento, idioma, viewport, encerramento de tags, quantidade de módulos/cartões e referências entre catálogo e prévias; 12 verificações passaram.
- A leitura autenticada do RPC de módulo foi exercitada com matrícula ativa em Desenvolvimento Web: retornou o conteúdo, três questões e os flashcards.
- Correção de auditoria: as páginas de conteúdo existem na branch atual e são servidas por RPC autenticado; a consulta inicial de árvore usou um snapshot anterior. O bloqueio real era a necessidade de reforçar o conteúdo e a avaliação, não ausência atual dos arquivos.
- Verificação de 18 mapas estruturados e 36 flashcards no backend para os dois cursos alterados.
- Verificação de 54 questões com quatro alternativas e explicações.
- Verificação de status do curso SWIRI como draft e módulos não publicados no LMS compartilhado.
- Verificação dos privilégios do recurso IA Estendida: anon/authenticated sem SELECT direto na tabela, anon sem EXECUTE da RPC e authenticated com EXECUTE; chamada administrativa de teste retornou 24 cartões em 8 módulos.
- Revisão estática de links e recursos criados na branch.

## QA estrutural automatizado
- Criada a RPC administrativa `lvc_admin_course_qa()` com autenticação e checagem de administrador; a função gera relatório JSON com módulos, publicação, conteúdo, mapas, flashcards, questões e matrículas ativas.
- A RPC foi executada com sessão administrativa: Desenvolvimento Web com IA, IA Aplicada aos Negócios, Programação Assistida por IA e SWIRI passaram no gate estrutural. O gate de liberação permanece `REVIEW` até os testes humanos/E2E e o piloto; A matrícula anteriormente identificada no SWIRI foi suspensa pelo responsável e era apenas de teste; não constitui pendência de cursista, não exige reconciliação comercial e não deve bloquear a migração.
- O painel `lvc-admin.html` ganhou botão para executar e exibir o relatório sem expor dados pessoais dos alunos, além de acesso administrativo às evidências do projeto em pedidos de certificado da Programação Assistida.
- O workflow Playwright foi ampliado para 1365/768/390 px, rota IA Estendida, bloqueio de checkout SWIRI, proteção dos flashcards e validação das cinco abas em todos os 10 módulos da Programação Assistida; o relatório JSON é armazenado como artefato de CI. A execução #36 passou com o painel administrativo atualizado; a execução #40 está validando os dez módulos e o novo projeto proporcional.

## QA pendente
- O repositório possui workflow Playwright de smoke test. A suíte foi ampliada para verificar catálogo, checkout, proteção de flashcards, rotas e todas as abas dos 10 módulos da Programação Assistida. As execuções intermediárias identificaram defeitos no próprio teste (seletor de cards ocultos e contagem textual de flashcards); o harness foi corrigido e a execução #59 está pendente.
- Teste de ponta a ponta com usuários autenticados e matrículas reais.
- Execução dos RPCs de avaliação e progresso em sessão real; teste cross-device.
- Leitor de tela, teclado e acessibilidade assistiva ainda não foram homologados. O Playwright cobre Chromium em desktop/mobile (390px/1365px), overflow, erros de console, rotas e controles visuais.
- Revisão pedagógica independente, validação dos gabaritos e execução integral das práticas.
- Piloto para validar a carga de 40h de IA Aplicada aos Negócios e as demais cargas.
- Homologação de certificado, QR/código, revogação e conciliação de pagamentos.
- Backend separado para SWIRI Academy.
- Triagem de avisos de segurança do Supabase, inclusive funções privilegiadas expostas e proteção contra senhas comprometidas; não foram alteradas políticas globais compartilhadas nesta etapa.
- A licença ativa de estudante não está disponível para teste ponta a ponta da tela de flashcards; o teste de entrega foi executado com conta administrativa, e o bloqueio de acesso direto foi confirmado por privilégios SQL.

## Observações de segurança do Supabase
O linter do projeto apontou 5 funções SECURITY DEFINER executáveis por anon, 42 executáveis por authenticated, 2 funções com search_path mutável e proteção contra senhas comprometidas desativada. As funções LVC inspecionadas para leitura de módulo, submissão de avaliação e ações administrativas validam identidade, matrícula ou associação à tabela de administradores. A função pública de verificação de certificado expõe nome, curso, carga horária, emissor, data e estado por código; esse comportamento é funcional para validação pública, mas requer revisão de privacidade e política de divulgação. Os avisos abrangem também outros produtos que compartilham o mesmo projeto Supabase; alterações globais foram evitadas.

## Decisão
**Não homologado para lançamento irrestrito.** As melhorias didáticas e a atualização do banco foram implementadas nos escopos indicados e passaram por verificações estruturais. Os gates de segurança, acessibilidade, autenticação real, piloto e certificação continuam obrigatórios.

## Avaliação responsável do cursista
A rubrica e as regras de feedback/reenvio estão em `docs/CRITERIOS_AVALIACAO_FORMATIVA_2.0.md`. A automação mede integridade estrutural, não atribui nota automática a projetos abertos nem reprova por falha da plataforma.


## Artefatos da execução CI #59
- Relatório QA JSON: https://github.com/onsitelimavirtual/Lima-virtual-tecnologia/actions/runs/50216221969/artifacts/17191176530
- Pacote completo do repositório: https://github.com/onsitelimavirtual/Lima-virtual-tecnologia/actions/runs/50216221969/artifacts/17191536257
- Resultado Playwright: `failures: []`.

## QA backend transacional
O fluxo da Programação Assistida foi exercitado com sessão administrativa em transação revertida: 10 avaliações de módulo, avaliação final aprovada, persistência do progresso, solicitação de certificado e leitura administrativa da evidência do projeto. Após rollback, as consultas confirmaram zero registros residuais do teste. Isso valida as funções e a sequência de backend, mas não substitui o teste real de um cursista matriculado.
