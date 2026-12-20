-- Network: bloquear UPDATE direto de leads por clientes autenticados.
-- A interface atual só cria e consulta oportunidades; não oferece edição.
-- A policy anterior permitia ao proprietário atualizar qualquer coluna da própria linha,
-- inclusive partner_id, product_id e stage. A autorização de INSERT e SELECT permanece.
-- Aplique somente após homologar consumidores externos e os testes abaixo.
begin;
drop policy if exists lv_network_leads_update on public.lv_network_leads;
commit;

-- Testes pós-migração (executar em staging com JWTs de cada perfil):
-- 1. authenticated parceiro aprovado: INSERT do próprio lead deve continuar permitido.
-- 2. authenticated parceiro: SELECT dos próprios leads deve continuar permitido.
-- 3. authenticated parceiro: UPDATE do próprio lead deve retornar zero linhas/permission denied.
-- 4. authenticated parceiro: UPDATE tentando trocar partner_id/user_id deve ser negado.
-- 5. authenticated admin: UPDATE via PostgREST também fica bloqueado; não há UI atual
--    que dependa disso. Se operação administrativa de edição for necessária, criar RPC
--    SECURITY DEFINER com validação lvc_is_admin() e trilha de auditoria.
-- 6. service_role / processos internos: validar fluxo legítimo separadamente.
-- 7. regressão: cadastro de parceiro, aprovação, catálogo, leads, comissões e logout.
--
-- Rollback (somente se um consumidor legítimo depender de UPDATE):
-- recriar a policy com predicados estritos e/ou criar RPC administrativa dedicada.
-- Não restaurar a policy ampla original sem limitar colunas/valores.
