# Lima Virtual Network 1.1 — implantação e homologação

## Aplicação
- Caminho de homologação GitHub Pages: `/network/`
- Repositório: `onsitelimavirtual/Lima-virtual-tecnologia`
- Branch: `portfoliolimavirtual`
- Supabase: projeto `Painel-Lima-Virtual` (`piagfpnjiwpngbikkkfp`)
- Autenticação: Supabase Auth (e-mail/senha e Google, sujeito à allowlist OAuth)
- Chave no navegador: publishable key. Nenhuma service_role/secret key foi incluída.

## Banco de dados
Migrations aplicadas: `create_lima_virtual_network_core`, `network_audit_triggers_and_commission_guards` e `network_harden_audit_function`.
Tabelas:
- `lv_network_partners`: candidatura, perfil e situação do parceiro.
- `lv_network_products`: catálogo habilitado.
- `lv_network_leads`: oportunidades comerciais atribuídas ao parceiro.
- `lv_network_commissions`: valores e situação de comissões.
- `lv_network_audit`: trilha de auditoria administrativa, com eventos automáticos para alteração de status de parceiro e inclusão/alteração/exclusão de comissão.

RLS habilitado em todas as tabelas. Parceiros só leem seu cadastro, suas oportunidades e suas comissões. O controle administrativo utiliza a tabela institucional `lvc_admins`. Parceiros não podem alterar seu próprio status; aprovação/rejeição/suspensão é administrativa. A função de auditoria tem `search_path` fixo e EXECUTE revogado para `anon` e `authenticated`; sua execução ocorre somente pelos triggers. O acesso às comissões é administrativo para gravação e restrito ao próprio parceiro para leitura.

## Configuração de domínio próprio
A aplicação está publicada no repositório em `/network/`. O subdomínio final ainda requer decisão e configuração DNS no provedor do domínio, apontamento para o destino de hospedagem e inclusão da URL em Supabase Auth > URL Configuration > Redirect URLs e na configuração OAuth do Google. Não declarar o subdomínio ativo antes desses passos e da validação HTTPS.

## Limites desta versão
- Comissões são lançamentos administrativos manuais; o painel permite criar e atualizar status, mas não há cálculo automático, faturamento, liquidação ou pagamento.
- Não há emissão automática de licenças de software nem integração financeira.
- A aprovação do parceiro não cria exclusividade territorial ou representação legal.
- Não foram incluídos contratos, documentos pessoais ou coleta de documentos sensíveis.
- O catálogo inicial é uma lista de referência; direitos de distribuição e condições comerciais devem ser confirmados por produto antes da oferta.

## Checklist de homologação
1. Configurar domínio e HTTPS.
2. Adicionar URLs de redirecionamento no Supabase Auth e Google OAuth.
3. Testar cadastro, confirmação de e-mail, login e logout.
4. Testar candidatura e verificar que usuário comum não consegue aprovar a si mesmo.
5. Testar acesso cruzado entre dois parceiros (deve ser negado).
6. Testar aprovação, suspensão e consulta administrativa.
7. Executar Supabase Security Advisors e revisar findings específicos das tabelas Network. Na revisão de 12/12/2026, a função `lv_network_write_audit` deixou de aparecer nos avisos de execução pública após revogação de permissões. Permanecem alertas de segurança preexistentes em outros objetos do projeto Supabase, fora do escopo Network.
8. Publicar política de privacidade e termos específicos antes da abertura pública.

## Versão 1.1 — alterações entregues
- Painel administrativo para lançar comissões em centavos, vincular oportunidade, competência e atualizar status.
- Consulta administrativa de até 100 comissões e 30 eventos recentes de auditoria.
- Interface comercial do parceiro bloqueada até aprovação; candidatura pendente não exibe catálogo, oportunidades ou comissões.
- Restrição de valor não negativo e status de comissão por constraint no banco.
- Triggers de auditoria em alterações de status do parceiro e ciclo de vida das comissões.
