# QA da build pré-release
Data: 29/11/2026

## Alterações
- requireEnrollment: true no arquivo de configuração.
- Contato conhecido de suporte/privacidade atualizado nos documentos.
- Documentos identificados como pré-comerciais.
- Checklist de validação comercial incluído.

## Limites
- Nenhuma alteração no Supabase.
- Checkout e webhook não configurados/verificados.
- Não foram inventados dados de identificação, endereço, preço ou oferta.
- Guard client-side não torna HTML estático privado.
- Esta build é para staging/validação, não lançamento comercial final.

## Pós-build
- Integridade CRC e manifesto SHA-256 serão verificados.
- Requer teste real de matrícula, checkout, cancelamento e navegador antes do release.
