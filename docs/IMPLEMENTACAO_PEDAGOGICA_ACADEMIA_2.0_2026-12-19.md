# Implementação pedagógica — Academia Lima Virtual 2.0

Data: 19/12/2026  
Branch: `feature/academia-aprendizagem-2.0`  
Escopo: IA Aplicada aos Negócios (40h propostas) e Desenvolvimento Web com IA (100h).

## Implementado
- Novo recurso compartilhado `cursos/apoio-aprendizagem.js`, integrado às duas páginas.
- Mapa conceitual SVG por módulo, com conceito central e até quatro relações extraídas dos tópicos curriculares.
- Flashcards por módulo, com pergunta, revelação/ocultação e navegação anterior/próximo.
- Layout responsivo, botões nativos, foco visível, rótulos acessíveis e indicação do cartão corrente.
- Orientação de revisão espaçada (hoje, 1, 3, 7 e 14 dias).
- Execução local no navegador, sem chamadas de rede, coleta de respostas, notas ou alteração de progresso/certificação.
- IA Aplicada aos Negócios passa a indicar expressamente que 40h são propostas e estão em validação.

## Critérios de aceite
- [x] Recurso compartilhado criado e referenciado nas duas páginas.
- [x] Conteúdo gerado a partir dos módulos existentes, sem duplicar o currículo.
- [x] Respostas não são reveladas automaticamente.
- [x] Navegação por botões e foco visível.
- [x] Nenhuma persistência de nota ou progresso introduzida.
- [ ] Teste de execução em navegador desktop e Android.
- [ ] Verificação com leitor de tela e teclado em dispositivo real.
- [ ] Revisão da precisão pedagógica dos cartões por especialista.
- [ ] Homologação da carga horária de IA Aplicada aos Negócios por plano de atividades e piloto.

## Limites
Os flashcards são apoio à recuperação ativa; não substituem questões autorais revisadas, gabaritos comentados nem avaliação de competência. Os mapas são sínteses esquemáticas e devem ser revisados quanto à clareza e às relações semânticas. O recurso não registra progresso nem adapta a sequência com base no desempenho.

## Próxima etapa
Executar testes reais nos navegadores e dispositivos suportados, revisar cartões e mapas, concluir o plano de tempo/atividade de IA Aplicada aos Negócios e atualizar a homologação somente após evidências suficientes.

## Decisão
**Implementação de código concluída nesta branch; homologação pedagógica integral ainda não concedida.** Não declarar as formações plenamente homologadas nem liberar matrícula irrestrita com base apenas nesta alteração.
