# Lima Virtual Cursos — release candidate comercial

## Entrada oficial
A entrada canônica é `index.html`. Nesta versão 1.1, a página pública já carrega:
- Supabase JS v2;
- `lvc-config.js`;
- `lvc-platform.js`;
- `lvc-portal-auth.js`.

`index-plataforma-autenticada.html` permanece como página alternativa/legada de catálogo autenticado. Os links de retorno dos cursos devem apontar para `../index.html`.

## Cursos e checkouts
- Programação Assistida por IA — 100 horas; checkout Kiwify: https://pay.kiwify.com.br/xSn8xG2
- Inteligência Artificial Estendida — 80 horas; checkout Kiwify: https://pay.kiwify.com.br/A1SE8Tb

Os links de checkout foram inseridos nos dois portais. A existência dos checkouts não prova, por si só, que os eventos Kiwify estejam vinculados ao provisionamento de matrícula LVC. A IA Estendida mantém seu webhook/licenciamento próprio (`iae-kiwify-webhook`); o curso Programação Assistida por IA usa matrícula LVC e ainda requer homologação específica do evento de pagamento antes da venda com liberação automática.

## Estado verificado do Supabase em 14/12/2026
Projeto: `Painel-Lima-Virtual` (`piagfpnjiwpngbikkkfp`).
- Projeto `ACTIVE_HEALTHY`.
- Cinco migrações LVC presentes no histórico remoto.
- Seis tabelas `lvc_*` com RLS habilitada.
- Dois cursos publicados no catálogo: `programacao-assistida-ia` (100h) e `inteligencia-artificial-estendida` (80h).
- Uma conta administrativa em `lvc_admins`.
- No momento da consulta: zero matrículas, zero registros de progresso e zero certificados LVC.

## Correções desta revisão
- O portal público `index.html` foi confirmado como entrada autenticada integrada.
- Links de compra dos dois checkouts adicionados aos cartões dos cursos.
- O guard do curso Programação Assistida por IA agora falha fechado: nega acesso quando a matrícula não é autorizada ou quando a verificação Supabase falha; a inicialização do curso é interrompida.
- Mensagem antiga de “curso disponível nesta transição” removida para não contradizer `requireEnrollment=true`.
- Documentação de release atualizada para não afirmar `requireEnrollment=false`.

## Limitações que ainda impedem declarar homologação comercial completa
1. O webhook de Programação Assistida por IA não está publicado/configurado no LVC. O produto Kiwify foi identificado em registro anterior como ID `138a7dc0-ec53-11f1-ac7b-abfe8acf6727` e checkout `xSn8xG2`, mas é necessário configurar e testar o evento de pagamento no ambiente real.
2. A validade da licença de Programação Assistida por IA deve ser formalizada no contrato/oferta. A política geral do Lima Virtual Cursos foi descrita como 12 meses; confirme a aplicação ao produto antes de ativar expiração automática.
3. A IA Estendida possui webhook próprio ativo (`iae-kiwify-webhook`, versão 17), mas a configuração do segredo e uma transação real de ponta a ponta não foram verificadas nesta auditoria.
4. A conta de administrador precisa ser testada em navegador real para confirmar fila, ativação e emissão/revogação.
5. Os documentos legais continuam pré-comerciais e exigem identificação real do fornecedor, dados de contato, condições comerciais, privacidade, suporte, cancelamento e reembolso.
6. O conteúdo HTML estático pode ser inspecionado/baixado. O guard controla a experiência e os dados remotos, mas não oferece sigilo de conteúdo. Não anunciar proteção anti-cópia/DRM.
7. Testes E2E em Android/desktop, recuperação de senha, compra, webhook, matrícula, expiração, reembolso e certificado ainda precisam ser registrados.

## Regras de comunicação comercial
- Descrever os certificados como certificados de conclusão emitidos pelo ofertante, após critérios e revisão administrativa.
- Não anunciar reconhecimento pelo MEC, acreditação externa ou certificação de terceiro.
- Não prometer conteúdo inviolável, DRM ou bloqueio de download do HTML.
- Não anunciar matrícula automática para Programação Assistida por IA antes da homologação do webhook.
- A turma-piloto pode ser organizada com ativação administrativa, desde que o prazo de liberação e o suporte sejam informados claramente e a documentação legal esteja concluída.

## Contato atualmente exibido no portal
onsite.limavirtual@gmail.com

Este arquivo descreve verificações e limites conhecidos; não substitui validação jurídica nem teste real de produção.
