# Acesso administrativo integral — Lima Virtual Cursos
Data: 16/12/2026

## Conta definida
E-mail administrativo: onsite.limavirtual@gmail.com

## Verificação realizada
- A conta existe em Supabase Auth.
- O identificador autenticado foi localizado.
- A conta já possui registro em `public.lvc_admins`.
- A função `public.lvc_is_admin()` consulta essa tabela usando `auth.uid()`.
- O projeto possui duas formações publicadas em `lvc_courses` no momento da consulta; páginas de outros cursos existem no portal, mas a publicação e a integração de matrículas são uma questão separada.

## Implementação
- `lvc-platform.js`: adicionada função `isAdmin()`, que consulta a RPC server-side `lvc_is_admin`, com cache curto por usuário. `canAccess(courseSlug)` concede acesso a qualquer conteúdo guardado quando a RPC confirma o perfil administrativo.
- `lvc-portal-auth.js`: painel da conta passa a identificar o perfil como administrador e explicar que o acesso aos materiais não depende de matrícula individual.
- O link do console administrativo continua condicionado à resposta positiva da RPC.

## Segurança
- Não há autorização baseada em comparar o e-mail no navegador.
- Não há confiança em `user_metadata`, que pode ser alterado pelo usuário.
- A autorização depende da tabela protegida `lvc_admins` e da RPC autenticada.
- Em falha na RPC, o acesso permanece negado (fail closed).
- Nenhuma chave service_role foi adicionada ao frontend.

## Escopo e limites
O ajuste concede acesso de leitura/navegação aos conteúdos protegidos pelo guard do portal. Não altera matrícula de estudantes, pagamentos, licenças, certificados, RLS global, outros produtos ou workspaces. Não transforma automaticamente conteúdos locais em cursos publicados nem cria dados de avaliação/progresso institucional.

## QA executado
- Verificada existência da conta e associação a `lvc_admins`.
- Verificada definição de `lvc_is_admin()`.
- Revisado fluxo `canAccess` e guard de conteúdo.
- Verificado comportamento fail-closed em erro da RPC.
- Pendente: teste de sessão real no navegador com essa conta, validação de cada rota protegida e teste negativo com conta de estudante comum.
