# Relatório de implantação didática e QA — Lima Virtual Cursos
**Data:** 16/12/2026  
**Branch:** `implantacao-conteudos-reais-qa`  
**Base:** `portfoliolimavirtual`  
**Repositório:** `onsitelimavirtual/Lima-virtual-tecnologia`

## 1. Objetivo
Converter matrizes curriculares em percursos didáticos navegáveis, com aulas orientadoras, casos, práticas, entregáveis e critérios verificáveis, sem declarar homologação que ainda não ocorreu.

## 2. Entregas realizadas nesta branch

| Formação | Carga | Estrutura implantada | Conteúdo novo |
|---|---:|---:|---:|
| Desenvolvimento Web com IA | 100h | 10 módulos × 10h | 30 blocos de aula, 10 casos, 10 entregáveis e 40 critérios de verificação |
| IA Aplicada aos Negócios | 40h | 8 módulos × 5h | 24 blocos de aula, 8 casos, 8 entregáveis e 32 critérios de verificação |
| SWIRI Academy | 20h | 4 módulos × 5h | 12 blocos de aula, 4 casos, 4 entregáveis e 16 critérios de verificação |

As páginas de apresentação das três formações receberam links diretos para os novos percursos didáticos.

## 3. Auditoria do conteúdo preexistente

- **Inteligência Artificial Estendida:** a página V5.9 contém matriz dinâmica de 8 módulos, totalizando 80 horas, com objetivos, lições, tarefas e questionários. O conteúdo já existente deve ser preservado e submetido a validação pedagógica e integração de progresso/certificação.
- **Programação Assistida por IA:** a página de 100 horas contém 10 módulos que somam 100 horas, laboratório, avaliação, portfólio, rubrica, checklist de QA e critérios locais de conclusão. Deve permanecer como formação independente; conteúdos compartilhados com Desenvolvimento Web com IA precisam ser comparados para evitar duplicidade, não simplesmente fundidos.

## 4. QA estático executado nesta branch

| Verificação | Web com IA | IA para Negócios | SWIRI |
|---|---:|---:|---:|
| Quantidade de módulos | 10/10 | 8/8 | 4/4 |
| Blocos didáticos | 30 | 24 | 12 |
| Estudos de caso | 10 | 8 | 4 |
| Entregáveis | 10 | 8 | 4 |
| Link da página de apresentação | Aprovado | Aprovado | Aprovado |
| Estrutura HTML básica e tags balanceadas | Aprovado | Aprovado | Aprovado |
| Marcadores de conteúdo provisório | Não encontrados | Não encontrados | Não encontrados |

**Resultado:** QA estrutural estático aprovado para os três novos percursos. A aprovação confirma presença e consistência estrutural do material; não equivale a teste de navegação real, revisão por especialista, validação de aprendizagem ou homologação em produção.

## 5. Critério de valor pedagógico e comercial
Cada módulo contém objetivo de aprendizagem, conteúdo explicativo, aplicação contextual, estudo de caso, atividade prática, evidência/entregável, critérios de verificação e reflexão. A avaliação integradora apresenta rubrica ponderada:
- Domínio conceitual: 20%
- Aplicação prática: 30%
- Análise e decisão: 20%
- Qualidade, segurança e responsabilidade: 20%
- Comunicação e documentação: 10%

A regra de aprovação proposta é 70/100, com entrega das evidências obrigatórias e sem falha crítica de segurança, integridade ou ética. Essa regra ainda precisa ser implementada e validada no mecanismo oficial de avaliação da plataforma.

## 6. Pendências bloqueadoras antes da oferta comercial plena

1. Integrar módulos, tarefas, respostas e evidências ao Supabase e ao mecanismo oficial de progresso; o conteúdo em páginas HTML independentes ainda não comprova sincronização.
2. Implementar avaliação formativa por módulo, avaliação final, rubrica e recuperação, com persistência no backend e proteção contra manipulação pelo cliente.
3. Integrar conclusão, matrícula, controle de acesso, emissão e revogação de certificados verificáveis por curso.
4. Validar autenticação e autorização com contas reais, incluindo a conta administrativa institucional; confirmar autorização no servidor para cada operação.
5. Testar navegação, links, acessibilidade, responsividade, desempenho e fluxos de erro em navegador desktop e Android.
6. Realizar revisão pedagógica por especialista, revisão técnica das referências e conferência de atualização dos conteúdos.
7. Homologar pagamento, webhook, reembolso, renovação, cancelamento e concessão/revogação de acesso.
8. Confirmar preço, condições comerciais, suporte, carga horária efetivamente cumprível e descrição pública de cada formação.

## 7. Condição de publicação
Esta branch é uma entrega de implantação didática em homologação. Não mesclar em produção nem anunciar os três cursos como integralmente homologados até concluir as pendências acima e registrar evidências de teste.

