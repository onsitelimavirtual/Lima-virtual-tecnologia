# Checklist de validação comercial — Lima Virtual Cursos
Data: 29/11/2026
Build: pré-release (não publicar para venda ainda)

## Ajustes aplicados
- [x] requireEnrollment ativado para páginas que chamam o guard LVC.
- [x] Contato conhecido de suporte/privacidade: onsite.limavirtual@gmail.com.
- [x] Documentos marcados como pré-comerciais.
- [x] Curso Programação Assistida por IA (100h), materiais, scripts e migrações preservados.
- [x] ZIP e manifesto SHA-256 regenerados e testados.

## Pendências que exigem dados/ação do titular
- [ ] Nome legal do fornecedor, CPF/CNPJ quando aplicável e endereço de contato comercial.
- [ ] Preço, forma de pagamento, prazo de acesso, renovação, suporte e cancelamento/reembolso.
- [ ] Checkout real e URL/ID do produto confirmados.
- [ ] Webhook autenticado e idempotente; testar aprovação, falha, estorno e chargeback.
- [ ] Fluxo compra -> matrícula ativa -> acesso; revogação/expiração.
- [ ] Revisão final dos Termos, Privacidade e Contrato.
- [ ] Emissor/critério de certificado definidos; não anunciar reconhecimento oficial/MEC sem comprovação.
- [ ] Revisão LGPD/ECA Digital se houver oferta a menores.
- [ ] Testar conta sem matrícula, pendente, ativa, concluída, expirada e admin.
- [ ] Testar login, recuperação, logout, progresso, certificado e revogação.
- [ ] Testes visuais em Android/desktop, acessibilidade e segurança.

## Limite de segurança
O controle de matrícula é uma barreira apoiada em autorização Supabase, mas as páginas são HTML estático e podem ser baixadas. Para conteúdo realmente privado, mover os materiais para backend/Storage com autorização server-side e URLs assinadas. Não tratar requireEnrollment como DRM.

## Gate
Aprovar para venda somente após concluir as pendências aplicáveis e registrar os testes ponta a ponta. Esta pré-release não afirma que checkout, webhook ou certificação estejam concluídos.
