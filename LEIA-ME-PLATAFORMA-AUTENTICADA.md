# Lima Virtual Cursos — camada de plataforma autenticada

## O que foi preservado
- Portal e logomarca originais.
- Os dois cursos independentes e seus HTML completos.
- Programação Assistida por IA: currículo, laboratório, flashcards, mapas, avaliações e prévia local de certificado.
- Inteligência Artificial Estendida V5.9: autenticação, estado, licenciamento e fluxo de certificado já existentes no projeto Supabase. Não foram substituídos.
- Write and Back 5.2 educacional e seu arquivo comercial independente.

## Implementação conectada
Projeto Supabase existente: `piagfpnjiwpngbikkkfp` (Painel-Lima-Virtual).

- Migration `202611290001_lvc_courses_portal_enrollment_progress_certificate_v1` aplicada.
- Migration `202611290002_lvc_certificate_request_requires_enrollment_progress_v1` aplicada.
- Migration `202611290003_lvc_admin_console_queues_and_certificate_revocation_v1` aplicada.
- Migration `202611290004_lvc_progress_rpc_only_and_certificate_issue_recheck_v1` aplicada; gravação de progresso restrita à RPC e revalidação no ato da emissão.
- Migration `202611290005_lvc_admins_self_read_policy_v1` aplicada; administrador pode consultar somente seu próprio vínculo.
- Console `lvc-admin.html` com fila de matrícula, ativação, revisão/emissão e revogação de certificados.
- Tabelas isoladas `lvc_*` para catálogo, matrícula, progresso, pedidos e certificados.
- RLS aplicada; o aluno só lê seus próprios registros. Não há permissão de cliente para ativar matrícula ou emitir/revogar certificado.
- Os administradores já cadastrados na tabela `iae_course_admins` foram habilitados como administradores Lima Virtual Cursos (1 conta).
- RPCs para solicitar matrícula, sincronizar progresso, solicitar certificado, ativar matrícula e emitir certificado.
- Verificação pública de certificado via `lvc_verify_certificate`.

## Integração frontend
- Portal: conta Supabase, cadastro/login/recuperação e solicitação de matrícula pendente.
- Programação Assistida por IA: sincronização do estado com a conta quando a matrícula está ativa; mantém salvamento local como fallback.
- Botão de solicitação de certificado oficial aparece após a prévia local e envia pedido para análise administrativa.
- `validar-certificado.html`: página de consulta pública para certificados LVC e compatibilidade com a verificação existente de IA Estendida.
- `lvc-certificate.html`: certificado individual em layout A4 paisagem, com QR; imprimir/salvar como PDF no navegador.
- `cursos/verificar-certificado.html`: compatibilidade com o destino de QR usado pelo certificado premium já existente de IA Estendida.
- `lvc-config.js` contém somente URL e chave publishable pública; não contém service-role ou segredo.

## Importante: acesso em transição
`requireEnrollment` está em `false` intencionalmente para não bloquear alunos atuais nem interromper a navegação durante a migração. Depois de cadastrar/confirmar matrículas ativas, altere para `true` em `lvc-config.js` e teste com uma conta autorizada e uma não autorizada.

A matrícula de Programação Assistida por IA fica `pending` até ativação administrativa ou integração de checkout. O projeto Kiwify ainda precisa do ID real do produto e validação do webhook correspondente; não foram inventados IDs nem links de compra.

## Configuração administrativa
A console fica em `lvc-admin.html` e aparece no portal para a conta administradora. Ela permite ativar matrículas pendentes, emitir certificados após revisão e revogar registros.
A conta administradora já está vinculada com base na lista de administradores do curso IA Estendida. O portal e a IA Estendida usam o mesmo projeto Supabase, mas o ambiente IA Estendida mantém seu fluxo de sessão próprio; o aluno pode precisar autenticar novamente dentro desse curso até uma futura ponte SSO. Para ativar uma matrícula, use RPC `lvc_admin_activate_enrollment` com o ID do pedido. Para emitir, use `lvc_admin_issue_certificate` após revisar o pedido.

Exemplo de pedido de matrícula no frontend: `lvc_request_enrollment('programacao-assistida-ia')`.

## Certificados
- A solicitação exige matrícula ativa e progresso remoto de 100%.
- A emissão ainda exige revisão administrativa; a conclusão local não é aceita como prova automática.
- O registro de autenticidade é criado no banco e pode ser consultado pelo código.
- A geração/armazenamento de PDF definitivo deve usar o modelo visual aprovado e ser concluída após a confirmação do nome do emissor, assinaturas e processo institucional. O curso continua mostrando a prévia local claramente identificada até emissão oficial.

## Testes e limites
- Pacote ZIP: integridade CRC validada.
- JavaScript: verificação de sintaxe automatizada prevista no relatório QA.
- Não foi possível validar visualmente em navegador Android nesta execução.
- A configuração de acesso está em transição; HTML estático não é DRM. O backend protege operações e dados, mas para proteção forte do conteúdo é necessário servir aulas/arquivos protegidos por backend ou storage privado com URLs assinadas.
- Revisar política LGPD, termos, retenção, suporte, checkout e teste de reembolso antes de comercialização ampla.
