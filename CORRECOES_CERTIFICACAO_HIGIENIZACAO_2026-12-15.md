# Correções de certificação e higienização — 15/12/2026

## Alterações aplicadas
- Criado `cursos/certificado-premium.css` (v6.0), que estava referenciado pela página da IA Estendida mas ausente no pacote.
- Atualizada a referência da folha para `certificado-premium.css?v=6.0`.
- Removido `certificado-padrao.js` da raiz: arquivo legado vazio (1 byte), sem função executável. O renderer específico do curso permanece em `cursos/certificado-padrao.js`.
- Higienizada a página `lvc-certificate.html`: deixou de assumir curso/carga horária/conteúdo fixos; agora usa dados do registro verificado, valida campos mínimos e data, trata revogação e não injeta dados dinâmicos como HTML.

## Verificações executadas
- Integridade do ZIP original: aprovada.
- Sintaxe JavaScript: 5 arquivos verificados; zero erros.
- Scripts inline em HTML: zero erros de sintaxe.
- Referências locais `src`/`href` nos HTML: zero destinos ausentes.
- Arquivo CSS referenciado: presente.

## Limitações que permanecem
- Não foi possível validar emissão real, autenticação, QR Code em câmera física ou impressão em navegadores/dispositivos reais sem sessão e ambiente de produção.
- O fluxo legado de emissão da IA Estendida continua dependente das RPCs próprias e da arte premium específica de 80h; não deve ser reutilizado para outros cursos.
- A tela universal `lvc-certificate.html` depende de `lvc_verify_certificate` retornar registro completo, incluindo nome, código, data, emissor e carga horária. A disponibilidade desses campos deve ser confirmada no backend.
- Nenhuma migração Supabase ou alteração em produção foi executada.

## Status
Correção local de dependências e higienização: concluída. Homologação integral de emissão e validação: pendente de teste autenticado no backend.
