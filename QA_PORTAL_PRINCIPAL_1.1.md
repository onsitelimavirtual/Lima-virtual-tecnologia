# QA — Portal principal Lima Virtual 1.1

Data: 12/12/2026
Status: IMPLEMENTAÇÃO INICIAL — NÃO HOMOLOGADO PARA PRODUÇÃO COMERCIAL.

## Verificações realizadas
- [x] Página principal atualizada para Lima Virtual — Tecnologia e Educação.
- [x] Catálogo institucional de softwares incluído com aviso de disponibilidade e direitos sujeitos à confirmação.
- [x] Catálogo educacional incluído com estados distintos: existente, em preparação e em estruturação.
- [x] Links relativos conferidos contra arquivos existentes.
- [x] IDs HTML duplicados: nenhum encontrado.
- [x] Integração dos scripts existentes de autenticação preservada.
- [x] Arquivos de cursos, Supabase, migrations, certificados e administração preservados no pacote.
- [x] HTML e pacote ZIP validados estruturalmente.

## Não executado / pendente
- [ ] Teste visual real em Chrome Android e desktop.
- [ ] Teste real de login, cadastro, recuperação e logout no domínio publicado.
- [ ] Validação de OAuth redirect URLs, caso login Google seja habilitado.
- [ ] Testes RLS/RPC e matrículas no Supabase remoto.
- [ ] Aplicação da migration do curso Desenvolvimento Web com IA.
- [ ] Checkout, webhooks, emissão fiscal e contratos comerciais.
- [ ] Homologação de direitos de comercialização de cada software.
- [ ] Teste de acessibilidade e desempenho com ferramentas de navegador.

## Avisos
- O portal é HTML estático e não protege conteúdo pago por si só.
- Não foram adicionadas chaves secretas ou tokens de serviço.
- O catálogo de software não implica autorização comercial automática.
- SWIRI Academy e IA Aplicada aos Negócios permanecem em estruturação.
- Desenvolvimento Web com IA permanece em preparação/draft.
- Nenhuma alteração foi aplicada ao Supabase remoto nem publicada em hospedagem nesta execução.
