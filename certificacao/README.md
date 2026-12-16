# Certificação institucional — Lima Virtual Cursos

## Cursos e cargas horárias conferidos nas páginas do portal

- Inteligência Artificial Estendida — 80h.
- Inteligência Artificial Aplicada aos Negócios — 40h.
- Desenvolvimento Web com IA — 100h.
- SWIRI Academy — 20h; deve manter ambiente e operação próprios, sem compartilhar banco ou matrícula com os demais cursos.

## Regras de segurança

1. Este módulo é somente de apresentação: não emite nem aprova certificados.
2. Só renderiza registros emitidos e confirmados pelo backend, com `status=issued` e `verified=true`.
3. O backend deve validar matrícula, identidade, progresso remoto e avaliação final antes da emissão.
4. O código deve ser único, criado no servidor; QR deve apontar para a página HTTPS de validação pública.
5. A consulta pública deve conferir curso, titular, carga horária, data e revogação.
6. Não usar localStorage como prova de conclusão.
7. SWIRI Academy permanece em implantação separada; sua integração depende do backend próprio do curso.
8. As páginas atuais de IA Aplicada aos Negócios, Desenvolvimento Web com IA e SWIRI Academy são matrizes/ambientes introdutórios com avaliação diagnóstica local, não LMS com progresso remoto homologado. Portanto, a emissão permanece bloqueada até a conclusão da integração pedagógica e do acompanhamento de aprendizagem no servidor.

## Integração

Carregar `certificate-registry.js` antes de `certificate-engine.js`. O front-end só pode chamar `LVC_CERTIFICATE_ENGINE.renderIssued(record, mount)` após obter um registro oficial do serviço autenticado. Não conectar a emissão a prévias locais ou a percentuais calculados exclusivamente no navegador.
