# QA PEDAGÓGICO — Demonstrações Academia Lima Virtual
Data: 16/12/2026
Branch: feature/demo-modules-and-portal-route-2026

## Escopo
Cinco amostras abertas, sem autenticação, matrícula, persistência de nota, frequência ou emissão de certificado:
1. Programação Assistida por IA — Fundamentos de desenvolvimento e IA.
2. Inteligência Artificial Estendida — Fundamentos e responsabilidade.
3. Desenvolvimento Web com IA — Fundamentos da Web e método.
4. IA Aplicada aos Negócios — Diagnóstico e seleção de oportunidades.
5. SWIRI Academy — Fundamentos, governança e escopo operacional.

## Desenho pedagógico
Cada amostra inclui objetivo, resultados esperados, explicação em blocos, exemplo resolvido, atividade com evidência esperada e duas questões de verificação com feedback explicativo.
Alinhamento: objetivo -> conteúdo -> exemplo -> prática -> questão -> feedback.
Nível cognitivo: compreender, aplicar e analisar; não se declara domínio profissional com duas questões.

## Fontes primárias verificadas
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI 600-1: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- MDN Learn Web Development: https://developer.mozilla.org/pt-BR/docs/Learn_web_development
- W3C WCAG 2.2: https://www.w3.org/TR/wcag/
- NIST CSF 2.0: https://www.nist.gov/cyberframework
- NIST SP 800-61 Rev. 3: https://csrc.nist.gov/pubs/sp/800/61/r3/final

## QA técnico estático realizado
- Cinco destinos de demonstração ligados no catálogo.
- Seções com IDs estáveis e links de âncora.
- Forms sem envio de rede e sem coleta de dados pessoais.
- Feedback e placar por formulário, sem persistência ou efeito sobre progresso.
- Links externos com target=_blank e rel=noopener noreferrer.
- Layout responsivo em uma coluna em telas estreitas.
- Navegação por teclado e foco nativo dos controles; mensagens de resultado via role=status.
- Redução de movimento respeitada.
- Conteúdo SWIRI limitado a cenário sintético, defensivo e autorizado.

## Limites / pendências de homologação
- Testes reais em Android/iOS e leitores de tela não executados nesta etapa.
- Revisão por especialista de domínio e validação institucional das cargas horárias ainda necessárias.
- Esta amostra não representa homologação dos cursos completos nem habilita certificação.
