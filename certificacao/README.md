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


## Auditoria de integração em 15/12/2026

A infraestrutura atual ainda não permite ligar emissão automática aos quatro cursos:

- `public.lvc_courses` contém somente `inteligencia-artificial-estendida` (80h) e `programacao-assistida-ia` (100h). Os cursos IA Aplicada aos Negócios (40h) e Desenvolvimento Web com IA (100h) ainda não estão cadastrados nessa tabela.
- A função `lvc_request_certificate` rejeita explicitamente qualquer curso diferente de `programacao-assistida-ia`.
- A função pública `lvc_verify_certificate` não retorna `course_slug`, dado necessário para validar que o certificado pertence ao curso correto no renderizador unificado.
- As páginas IA Aplicada aos Negócios, Desenvolvimento Web com IA e SWIRI Academy são páginas curriculares/diagnósticas locais, sem autenticação, matrícula, progresso remoto ou avaliação final persistida. A amostra de três questões não representa avaliação final.
- A página IA Estendida já possui fluxo de certificado legado próprio; sua emissão usa as tabelas `iae_certificate_requests` e `iae_certificates`. Não substituir esse fluxo sem migração e testes de compatibilidade.
- O SWIRI Academy está marcado como ambiente separado. O repositório contém sua página de apresentação, mas não o backend independente de matrícula, progresso e emissão.

Por segurança, o novo motor não foi conectado a prévias locais nem a percentuais informados pelo navegador. Também não foi aplicada migração ao banco, nem publicado código em produção. Para liberar a emissão nos quatro cursos, é obrigatório concluir a integração do LMS e a validação de progresso/avaliação no servidor, estender o RPC de emissão e de verificação, e fornecer o backend independente do SWIRI Academy.
