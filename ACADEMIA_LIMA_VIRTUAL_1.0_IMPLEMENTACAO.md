# Academia Lima Virtual — Tecnologia e Educação 1.0

## Escopo desta entrega
- Atualiza a identidade do portal institucional para **Academia Lima Virtual — Tecnologia e Educação**.
- Preserva os cursos e recursos existentes, inclusive Programação Assistida por IA (100h), IA Estendida V5.9, Write and Back educacional, laboratório, certificados, console administrativo e integrações LVC.
- Adiciona a apresentação curricular de **Desenvolvimento Web com Inteligência Artificial (100h)**, reunindo Criação de Sites com IA e Desenvolvimento de Aplicações Web em uma trilha progressiva.
- Adiciona migration SQL aditiva para registrar o curso em estado `draft` e generalizar, com validação de matrícula ativa, sincronização de progresso e solicitação/emissão de certificado para futuros cursos LVC.
- Mantém IA Estendida fora do fluxo genérico, respeitando seu entitlement e processo próprio.

## Decisão curricular
A unificação é pedagogicamente coerente: criação de sites constitui a etapa inicial do ciclo de desenvolvimento de aplicações web. A trilha progride de fundamentos, UX/UI, HTML/CSS e JavaScript para arquitetura frontend, backend/APIs, banco de dados, autenticação, integrações, segurança, testes, publicação e projeto integrador.

Carga horária proposta: 100h, em dez módulos de 10h. Essa carga é uma proposta de planejamento e deve ser sustentada por aulas, leituras, exercícios, entregas e avaliação.

## Estado real do produto
**Implementado no pacote:** identidade institucional do portal, card e página curricular do novo curso, documentação e migration SQL.

**Ainda não implementado/homologado:** aulas completas, vídeos, materiais detalhados de cada aula, banco de questões do curso, laboratório específico, rubricas e avaliação final, checkout/webhook, ativação de matrícula, execução da migration no Supabase e testes integrados no ambiente publicado.

O curso permanece `draft` no banco após aplicação da migration. Isso é intencional: não pode ser vendido nem matriculado até homologação. A página pública permite apenas manifestação de interesse.

## Arquitetura e preservação
- Supabase existente LVC: mantém tabelas `lvc_*` e RLS.
- IA Estendida: mantém fluxo próprio `iae_*`, autenticação/licenciamento e certificado específico.
- SWIRI Academy: deverá usar ambiente isolado próprio conforme briefing SWIRI; não compartilhar banco operacional ou segredos.
- AVI + EDI V12.1: não foi embutido no portal. Recomenda-se integração futura por API/Worker, com autenticação servidor-servidor, allowlist de origem, limites de uso e contexto pedagógico minimizado. Não expor tokens no navegador.

## Aplicação da migration
Arquivo: `supabase/migrations/202612120001_academia_lima_virtual_web_ia_course_v1.sql`

Aplicar no projeto Supabase LVC após backup e revisão. A migration:
1. Insere/atualiza o curso como `draft`.
2. Exige curso publicado e matrícula ativa para sincronizar progresso em cursos LVC (exceto IA Estendida, que usa entitlement próprio).
3. Permite solicitar certificado para cursos LVC publicados somente com matrícula ativa e progresso remoto de 100%.
4. Revalida matrícula e progresso no momento da emissão administrativa.

A migration não foi executada remotamente nesta entrega. Não presumir que o banco hospedado já contém o novo curso ou as novas funções.

## Checklist pré-lançamento
- [ ] Revisão pedagógica dos 10 módulos e distribuição efetiva das 100h.
- [ ] Produzir aulas, materiais, exercícios e projeto final.
- [ ] Implementar laboratório e avaliações rastreáveis.
- [ ] Testar matrícula pendente/ativa/expirada e isolamento por usuário.
- [ ] Aplicar migration e validar RPCs em staging.
- [ ] Testar solicitação e emissão/revogação de certificados.
- [ ] Integrar checkout e webhook com IDs reais e idempotência.
- [ ] Revisar termos, privacidade, retenção e atendimento.
- [ ] Testar portal em desktop e Android.
- [ ] Alterar `draft` para `published` somente após aprovação formal.

## Limites
HTML estático não impede download direto de materiais. Conteúdo pago deve ser entregue por armazenamento privado e URLs assinadas ou backend autorizado. A chave publishable no frontend não é segredo; service-role e tokens privados nunca podem ser publicados.
