# Relatório de diligências — Lima Virtual Cursos
**Data:** 14/12/2026  
**Base:** `Lima_Virtual_Tecnologia_Educacao_Portal_Principal_1.1.zip` e Laudo Técnico de Prontidão Comercial e Operacional de 14/12/2026.

## Resultado desta revisão
A versão 1.1 já contém autenticação no `index.html`, ao contrário do pacote-base descrito no laudo. Por isso, a entrada pública foi preservada como página canônica; não houve substituição por página alternativa.

### Alterações realizadas no pacote
1. Inseridos links diretos para os checkouts Kiwify de Programação Assistida por IA e IA Estendida nos cartões de ambos os portais.
2. Corrigido o `init()` de Programação Assistida por IA: quando o guard informa `enforced=true` e `allowed=false`, a inicialização do curso é interrompida. O guard também passou a falhar fechado em indisponibilidade/erro do Supabase, sem liberar o conteúdo por falha de rede.
3. Removida mensagem contraditória que dizia que o curso permanecia disponível durante a transição, embora `requireEnrollment=true`.
4. Atualizados README e checklist para refletir o estado real conhecido e separar evidência de pendência.

### Consultas remotas realizadas
- Projeto Supabase `Painel-Lima-Virtual`: `ACTIVE_HEALTHY`.
- Histórico remoto contém as cinco migrações LVC.
- Seis tabelas LVC com RLS habilitada.
- Dois cursos publicados no catálogo remoto.
- Uma conta administradora cadastrada.
- Zero matrículas, zero progresso e zero certificados na consulta.
- Edge Function `iae-kiwify-webhook` ativa, versão 17.
- Não foi encontrada Edge Function específica `lvc-kiwify-webhook`.
- Não foram executadas compras reais nem emitidos certificados.
- Security checks críticos retornaram zero achados críticos na consulta; permanecem avisos de funções SECURITY DEFINER autenticadas e outros alertas globais que exigem revisão contextual.

### Pendências bloqueadoras para venda automática
- Criar/configurar webhook LVC específico para Programação Assistida por IA, com segredo, validação do produto/checkout, idempotência e conciliação segura da conta do comprador.
- Confirmar formalmente validade de acesso para Programação Assistida por IA antes de configurar expiração.
- Verificar segredo da IA Estendida e executar compra real de homologação.
- Completar documentos legais e oferta comercial com dados reais do fornecedor e condições de venda.
- Executar QA de navegador e ponta a ponta, inclusive cancelamento, reembolso, chargeback, expiração e certificado.
- Reconhecer que HTML estático pode ser baixado; o guard não é DRM.

## Parecer
**Aprovado para homologação controlada e preparação de piloto. Ainda não aprovado para lançamento comercial irrestrito com matrícula automática.** As alterações desta revisão corrigem a entrada/guard e tornam os checkouts acessíveis no portal, mas não simulam nem substituem eventos reais de pagamento.
