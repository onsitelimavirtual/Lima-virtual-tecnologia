# Academia Lima Virtual — pacote candidato de deploy 1.2

## Conteúdo
- Portal e páginas dos cursos.
- Estrutura LVC/Supabase e migrações já existentes no pacote-base.
- Três páginas de curso com links comerciais Kiwify fornecidos pelo responsável.
- Modelos institucionais de certificados (não emitidos e sem validade).
- Laudo técnico-pedagógico e mapa comercial.
- Documentação de homologação e padrão de IA pedagógica confiável.

## Deploy estático
1. Faça backup da publicação atual.
2. Extraia o conteúdo da pasta `lima-virtual/`.
3. Publique o conteúdo dessa pasta na raiz da branch/diretório de publicação do site.
4. Preserve integralmente a hierarquia de diretórios.
5. Verifique a página inicial, navegação para cada curso, responsividade, links comerciais e console do navegador.
6. Não remova nem substitua configurações do Supabase sem validar ambiente e credenciais.

## Estado e limitações
Este ZIP é um **candidato de deploy/homologação**, não uma certificação de prontidão comercial plena. As páginas mantêm o status de homologação. A presença de links de venda não significa que o checkout foi testado nem que o pagamento libera acesso automaticamente.

Antes de venda irrestrita, concluir: webhook Kiwify autenticado e idempotente; mapeamento de produto para curso; ativação, expiração e revogação de matrícula; testes de compra real e reembolso; autorização server-side; testes de progresso e certificado; aulas e materiais completos; validação das cargas horárias; avaliação oficial; QA Android/desktop e acessibilidade.

## Certificados
Os arquivos em `certificados_modelos/` são modelos institucionais. Não preencher códigos ou QR fictícios nem emitir antes da aprovação documentada dos requisitos. A carga de IA Aplicada aos Negócios permanece proposta até validação formal.

## Segurança
`lvc-config.js` contém configuração pública de cliente. Nunca adicionar service_role, segredo de webhook ou chave privada ao frontend. Configurar segredos somente no ambiente server-side apropriado.

## Verificações executadas neste empacotamento
- Extração e recomposição do ZIP-base.
- Inclusão dos modelos e do laudo.
- Verificação de integridade CRC do arquivo final.
- Geração de manifesto SHA-256.
- Verificação estática de presença dos três product IDs e URLs comerciais.
- Não foram executados testes de navegador, compra real, webhook, Supabase remoto ou deploy em produção.
