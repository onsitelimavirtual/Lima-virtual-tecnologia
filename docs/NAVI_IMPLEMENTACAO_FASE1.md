# NAVI — Implementação Fase 1 (MVP frontend)

**Branch:** `navi-laboratorios-v1`  
**Base:** `portfoliolimavirtual`  
**Escopo:** identidade visual, página do núcleo, três laboratórios guiados e integração de fluxo com Write and Back.

## Entregas
- `assets/NAVI-logo.svg`: logomarca vetorial responsiva com símbolo N/V, circuito neural e paleta ciano/azul/laranja.
- `navi/index.html`: ambiente inicial responsivo com NAVI Web, NAVI Apps e NAVI Cyber.
- Construtor de briefing que transforma a descrição do aluno em requisitos, etapas de implementação e critérios de QA.
- Botão que copia o briefing e abre a edição educacional existente do Write and Back em nova aba.
- Salvamento, reabertura e exclusão de até 30 rascunhos no armazenamento local do navegador.
- Card de acesso ao NAVI na seção Academia da página principal do portal.

## Limites deliberados desta fase
- Sem backend, autenticação própria, sincronização de projetos, chamadas diretas a modelos de IA, execução de código em servidor ou publicação de projetos.
- O Write and Back é aberto como ferramenta existente; a transferência do briefing é feita por copiar/colar, sem presumir API de integração.
- Rascunhos ficam no dispositivo/navegador e podem ser perdidos ao limpar os dados locais.
- NAVI Cyber utiliza apenas orientação para protótipo defensivo e dados sintéticos; não executa ações em sistemas reais.

## QA estático realizado
- Estrutura de diretórios e caminhos relativos conferidos: `../assets/NAVI-logo.svg`, `../cursos/write-and-back-educacional.html` e `./navi/`.
- Página principal recebe um único card de entrada NAVI na grade da Academia.
- Controles de formulário têm rótulos; botões de laboratório e ações têm handlers.
- Conteúdo e armazenamento local limitados; rascunhos são criados com `textContent` para evitar inserir conteúdo do aluno como HTML.
- Layout inclui breakpoints para desktop, tablet e celular, além de foco visível e preferência por movimento reduzido.

## Homologação ainda necessária
1. Teste real em navegador desktop e Android.
2. Validar cópia automática e abertura do Write and Back em navegadores móveis.
3. Testar navegação no portal publicado e eventuais regras de base path do GitHub Pages.
4. Backend futuro: autenticação, ownership de projetos, sincronização, limites de uso, execução isolada e trilha de auditoria.
5. Integração real com IA só após definir provedor, API segura no servidor, orçamento e política de retenção.

**Status:** MVP frontend preparado para revisão em pull request. Não declarar backend nem publicação em produção como concluídos.
