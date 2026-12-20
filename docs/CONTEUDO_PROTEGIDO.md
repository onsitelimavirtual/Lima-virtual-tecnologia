# Conteúdo pago protegido (lote estrutural)

Como o conteúdo pago dos cursos fica fora do HTML público sem exigir
reescrever o player dos cursos.

> **Versão atual das chaves/payloads: 2.** As chaves v1 foram expostas
> em chat antes da publicação e estão comprometidas: payloads v1 foram
> descartados e o SQL v2 remove as chaves v1 do banco. **Nunca cole o
> SQL de execução (nem trechos) em chat, IA, e-mail ou mensageiro** —
> ele contém chaves e gabaritos. Trate como senha.

## Modelo

- **Payload cifrado público:** `cursos/conteudo-protegido/<curso>.v<versão>.json`
  contém o bloco pago criptografado com AES-256-GCM. Pode ir ao Git e ser
  cacheado: sem a chave, é texto cifrado.
- **Chave só no servidor:** tabela `lvc_private.course_content_keys`
  (RLS ligada, sem policies). A RPC `lvc_get_course_key(slug, versão)`
  entrega a chave apenas a aluno com matrícula/licença ativa ou admin.
- **Gabaritos nunca no cliente:** nem em texto claro, nem dentro do payload.
  Ficam em `lvc_private.local_quiz_answers`; a RPC
  `lvc_check_local_quiz(slug, módulo, respostas)` devolve só
  `{correct,total,percent,passed}`. Exceção: o quiz do módulo demo da
  IA Estendida pode ser corrigido sem login (módulo gratuito).
- **Demo gratuita:** módulo 1 de cada curso em texto claro na página.
- **Loader no navegador:** `assets/lvc-protected-content.js`
  (WebCrypto). Falha de rede/RPC mostra mensagem com botão de tentar
  novamente; o conteúdo não aparece pela metade.

Cursos cobertos: Programação Assistida por IA (módulos 2–10, laboratório,
perguntas do quiz formativo sem gabarito, rubrica e checklist QA) e
IA Estendida (módulos 2–8 + enrichment). A trilha de Programação que era
embutida na IAE via `srcdoc` foi removida; a IAE linka para a página
própria do curso.

Limite honesto: aluno matriculado pode copiar o conteúdo da própria
sessão. O mecanismo elimina o acesso de quem **não** é matriculado.

## Atualizar conteúdo no futuro

1. Edite a fonte em texto claro **fora do repositório**
   (pasta `fontes-claras/` fora do repo — nunca commitar).
2. Gere o payload novo:
   `node scripts/criptografar-conteudo.mjs --fonte <fora-do-repo.json> --curso <slug> --versao <n> --saida cursos/conteudo-protegido/<slug>.v<n>.json --chave-saida <fora-do-repo.txt>`
   Para corrigir texto sem trocar a chave, use `--chave-entrada` com a
   chave atual e mantenha a mesma versão.
3. Se a chave for nova, insira-a em `lvc_private.course_content_keys`
   via SQL executado no Supabase (arquivo de SQL com chave nunca vai ao Git).
4. Aponte a página do curso para o novo arquivo de payload e publique.
5. Rotação completa: publicar payload+chave novos primeiro; só depois
   aposentar a versão antiga (`retired_at`) no banco.

## Ordem de publicação (importante)

1. Executar o SQL no Supabase (chaves + gabaritos + RPCs).
2. Testar com conta de aluno matriculado e conta sem matrícula.
3. Só então publicar as páginas novas. Publicar antes do SQL deixa
   aluno matriculado sem acesso ao conteúdo completo.
