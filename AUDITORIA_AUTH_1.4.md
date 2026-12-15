# Auditoria e correção de autenticação — 1.4.0
Data: 14/12/2026

## Evidências das capturas
- A interface publicada mostra `Auth session missing!`.
- Campos de nome/e-mail aparecem sem placeholder em algumas capturas.
- O botão Google não aparece.
- O código 1.3 do pacote anterior já continha botão Google e placeholders. Portanto, a tela capturada não corresponde integralmente aos arquivos 1.3: provável publicação parcial, caminho diferente no GitHub Pages ou cache de JS antigo.
- A mensagem `Auth session missing!` não deve ser exibida a um visitante sem sessão. O adapter 1.4 passa a tratar sessão ausente como `null`.

## Alterações 1.4
- `getSession()` é consultado antes de derivar usuário; ausência de sessão retorna `null`.
- `getUser()` não invoca `auth.getUser()` sem sessão local.
- `onAuthStateChange` atualiza a interface diretamente; não dispara chamadas assíncronas Supabase dentro do callback, evitando deadlock de auth lock.
- Erros de consulta de matrícula são separados de erro de autenticação.
- Formulário valida nome, e-mail e senha, informa conta já existente e preserva o nome em `user_metadata`.
- Botão Google explícito e fluxo OAuth com `redirectTo` calculado a partir da URL da página.
- CSS reforçado para visibilidade de texto, placeholder, cursor e foco.
- Cache-busting `?v=1.4.0` nos scripts locais.

## Configuração externa necessária
1. Supabase > Authentication > Sign In / Providers > Google: habilitar o provedor existente.
2. Manter o Client ID e Client Secret do OAuth já existente; não criar outro cliente.
3. Supabase > Authentication > URL Configuration: incluir a URL exata do portal publicado em Redirect URLs. Para GitHub Pages de projeto, incluir a rota `/lima-virtual-cursos/**` se esse for o caminho efetivo.
4. Google Cloud > OAuth client: Authorized redirect URI deve ser `https://piagfpnjiwpngbikkkfp.supabase.co/auth/v1/callback`.
5. Supabase > Authentication > Providers > Email: confirmar se confirmação de e-mail está habilitada; quando habilitada, cadastro não cria sessão até o usuário confirmar a mensagem.
6. Verificar se signup está permitido e se não há restrição de domínio, CAPTCHA ou rate limit.
7. Não publicar `service_role` nem Client Secret no frontend.

## Publicação correta
O pacote possui pasta raiz `lima-virtual/`. O conteúdo dessa pasta deve ser publicado no diretório/branch que efetivamente serve o site. Não publicar uma pasta duplicada `lima-virtual/lima-virtual/`.
Depois de publicar, abrir DevTools/Network ou testar `.../lvc-platform.js?v=1.4.0` e confirmar que a resposta contém `getSession()` e a versão 1.4.0. Limpar cache do navegador se necessário.

## Limites do QA
Validação estática de sintaxe JavaScript, estrutura e presença de scripts realizada. Não houve login real, cadastro real, envio de e-mail, OAuth Google real, teste de callback, validação remota do Supabase nem teste de RLS. Esses testes exigem o ambiente publicado e configuração OAuth do proprietário.
