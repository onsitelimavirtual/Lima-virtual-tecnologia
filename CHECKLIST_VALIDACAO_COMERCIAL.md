# Checklist de homologação comercial — Lima Virtual Cursos
Data de revisão: 14/12/2026
Build: Portal Principal 1.1 — candidato a release, não homologado para venda irrestrita.

## Aprovado por inspeção/consulta
- [x] ZIP íntegro (CRC).
- [x] Manifesto SHA-256 original conferido no laudo-base (41/41).
- [x] Portal principal `index.html` carrega autenticação Supabase e adaptador LVC.
- [x] `requireEnrollment=true` na configuração.
- [x] Cinco migrações LVC presentes no histórico remoto.
- [x] Seis tabelas `lvc_*` com RLS habilitada.
- [x] Dois cursos publicados no catálogo remoto (100h e 80h).
- [x] Links de checkout dos dois produtos inseridos nos cartões.
- [x] Guard do curso Programação falha fechado diante de matrícula negada ou erro de verificação e interrompe a inicialização.
- [x] Mensagem de matrícula pendente alinhada com o bloqueio de acesso.

## Pendente de homologação em ambiente real
- [ ] Configurar e testar webhook Kiwify de Programação Assistida por IA (produto `138a7dc0-ec53-11f1-ac7b-abfe8acf6727`, checkout `xSn8xG2`).
- [ ] Confirmar validade de acesso da Programação Assistida por IA e aplicar expiração coerente.
- [ ] Verificar segredo `IAE_KIWIFY_WEBHOOK_TOKEN` e testar compra real da IA Estendida.
- [ ] Testar pagamento aprovado, evento duplicado, reembolso e chargeback.
- [ ] Testar criação de conta antes/depois da compra e conciliação por e-mail.
- [ ] Testar matrícula ativa, pendente, expirada e revogada com duas contas de aluno.
- [ ] Testar painel administrativo real e autorização de não-admin.
- [ ] Testar login, cadastro, confirmação de e-mail, recuperação e logout em Android e desktop.
- [ ] Testar progresso remoto e restauração em segundo dispositivo.
- [ ] Testar pedido, revisão, emissão, QR e revogação de certificado.
- [ ] Atualizar os documentos legais com dados definitivos do fornecedor e condições comerciais.
- [ ] Validar oferta: preço, carga horária, validade, suporte, renovação, cancelamento e reembolso.
- [ ] Reavaliar alertas Supabase relevantes ao LVC e documentar exceções justificadas.
- [ ] Definir se o conteúdo estático é aceito como limitação explícita ou migrar aulas pagas para Storage/backend privado.

## Critério de aprovação
Aprovar comercialização ampla somente após evidência registrada dos itens de pagamento/webhook, acesso, documentos legais e QA ponta a ponta. Até lá, classificar como homologação controlada/piloto com ativação manual e comunicação transparente.
