# Lima Virtual Network 1.0 — implantação

## Aplicação
- Caminho de homologação GitHub Pages: `/network/`
- Repositório: `onsitelimavirtual/Lima-virtual-tecnologia`
- Branch: `portfoliolimavirtual`
- Supabase: projeto `Painel-Lima-Virtual` (`piagfpnjiwpngbikkkfp`)
- Autenticação: Supabase Auth (e-mail/senha e Google, sujeito à allowlist OAuth)
- Chave no navegador: publishable key. Nenhuma service_role/secret key foi incluída.

## Banco de dados
Migration aplicada: `create_lima_virtual_network_core`.
Tabelas:
- `lv_network_partners`: candidatura, perfil e situação do parceiro.
- `lv_network_products`: catálogo habilitado.
- `lv_network_leads`: oportunidades comerciais atribuídas ao parceiro.
- `lv_network_commissions`: valores e situação de comissões.
- `lv_network_audit`: trilha de auditoria administrativa.

RLS habilitado em todas as tabelas. Parceiros só leem seu cadastro, suas oportunidades e suas comissões. O controle administrativo utiliza a tabela institucional `lvc_admins`. Parceiros não podem alterar seu próprio status; aprovação/rejeição/suspensão é administrativa.

## Configuração de domínio próprio
A aplicação está publicada no repositório em `/network/`. O subdomínio final ainda requer decisão e configuração DNS no provedor do domínio, apontamento para o destino de hospedagem e inclusão da URL em Supabase Auth > URL Configuration > Redirect URLs e na configuração OAuth do Google. Não declarar o subdomínio ativo antes desses passos e da validação HTTPS.

## Limites desta versão
- Comissões são registros demonstrativos/administrativos; não há cálculo automático, faturamento ou pagamento.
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
7. Executar Supabase Security Advisors e revisar findings específicos das tabelas Network.
8. Publicar política de privacidade e termos específicos antes da abertura pública.
