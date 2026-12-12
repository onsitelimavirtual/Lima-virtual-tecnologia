# Portal principal — Lima Virtual | Tecnologia e Educação 1.1

## Objetivo
Página institucional principal da empresa/portfólio, separando duas frentes:
- soluções de software e licenciamento;
- Academia Lima Virtual — Tecnologia e Educação.

## Implementado
- Identidade institucional no topo e navegação responsiva.
- Seção de soluções com SWIRI, SecPulse Studio, Dataservice, San Financer, TwoSix English, Write and Back PRO e AVI + EDI.
- Aviso explícito de que presença no catálogo não garante titularidade, disponibilidade ou autorização comercial.
- Catálogo educacional com Programação Assistida por IA, IA Estendida, Desenvolvimento Web com IA, IA Aplicada aos Negócios e SWIRI Academy.
- Status distinguindo curso existente, em preparação e projeto em estruturação.
- Área empresarial, contato, termos, privacidade e verificação de certificados.
- Integração com o mecanismo existente de login/conta do LVC, sem alterar seu adapter ou banco.

## Preservação
Foram mantidos os arquivos de cursos, scripts, configuração Supabase, migrações, console administrativo, verificação e emissão de certificados. O novo portal não altera as migrações nem executa operações no Supabase.

## Limites e pendências
- Os links comerciais usam contato institucional; não foram criados checkout ou contratos inexistentes.
- O catálogo de softwares é institucional e sujeito à comprovação de direitos e disponibilidade.
- SWIRI Academy e IA Aplicada aos Negócios são apresentados como planejados/em estruturação.
- O novo curso Desenvolvimento Web com IA continua em preparação e `draft`.
- A integração AVI + EDI não foi ativada no navegador.
- O login existente deve ser testado em domínio de publicação e com configuração OAuth correspondente.
- HTML estático não protege materiais pagos contra download; conteúdo restrito exige backend/armazenamento privado e autorização servidor-side.

## Testes locais
- Verificação de links relativos e arquivos de destino.
- Verificação de IDs duplicados.
- Verificação de inclusão dos scripts existentes de autenticação.
- Verificação de preservação dos arquivos-base.
- Não foram executados testes reais de Supabase, OAuth, checkout ou hospedagem.
