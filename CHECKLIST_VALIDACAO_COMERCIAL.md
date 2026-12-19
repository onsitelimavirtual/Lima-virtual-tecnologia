# Checklist de homologação comercial — Lima Virtual Cursos
Data de revisão: 19/12/2026
Branch auditada: `portfoliolimavirtual`
Commit auditado: `5bd1b19d362ae4e85feb68e7fdf634353e5d0706`
Status: **APROVADO COM RESSALVAS PARA OPERAÇÃO ASSISTIDA; NÃO LIBERADO PARA LANÇAMENTO COMERCIAL IRRESTRITO.**

## 1. Evidências técnicas confirmadas nesta revisão
- [x] Repositório público ativo; branch padrão `portfoliolimavirtual`.
- [x] GitHub Actions — smoke test mais recente (19/12, execução 50443135259): conclusão `success`.
- [x] GitHub Pages — build/deploy correspondente (execução 50443133987): conclusão `success`.
- [x] Supabase LMS `piagfpnjiwpngbikkkfp`: projeto `ACTIVE_HEALTHY`, PostgreSQL 17.
- [x] Cursos no banco: Programação Assistida por IA (100h, publicado); Desenvolvimento Web com IA (100h, publicado); IA Aplicada aos Negócios (40h, publicado); Inteligência Artificial Estendida (80h, publicado); SWIRI Academy (20h, draft).
- [x] Área privada `lvc_private`: 32 módulos e 96 questões; RLS habilitada nas tabelas verificadas.
- [x] Avaliação, progresso e solicitação de certificado com rotinas server-side; fluxo administrativo de emissão e revogação presente.
- [x] `requireEnrollment=true` no adaptador de plataforma; acesso protegido falha fechado quando a autorização não é confirmada.
- [x] Fluxos administrativos usam funções protegidas e verificações de administrador baseadas em `auth.uid()`/tabela `lvc_admins`; não dependem de e-mail ou metadados editáveis do navegador.
- [x] A verificação pública por código usa `lvc_verify_certificate`; sua execução anônima é intencional para consulta pública limitada ao registro do certificado.
- [x] SWIRI Academy permanece `draft`; a prévia didática não é apresentada como LMS independente homologado.
- [x] NAVI permanece em repositório independente; não deve ser incorporado ao LMS compartilhado.

## 2. Controles operacionais ainda pendentes
- [ ] Testar cadastro, confirmação de e-mail, login por senha, recuperação de senha, atualização de senha, sessão persistente e logout com conta real.
- [ ] Completar OAuth Google em navegador real, incluindo retorno/callback ao domínio efetivamente publicado e confirmação de sessão; a presença do botão e o redirecionamento ao Google não bastam.
- [ ] Executar E2E autenticado com aluno e administrador em desktop e Android: solicitação, ativação, acesso, conclusão de módulo, saída/retorno e persistência entre dispositivos.
- [ ] Executar ciclo real de avaliação final, pedido de certificado, revisão administrativa, emissão, validação pública por código/QR e revogação.
- [ ] Fazer regressão específica da Inteligência Artificial Estendida no ambiente próprio, incluindo licença, conteúdo, progresso e certificado; não fundir seu fluxo com o LMS compartilhado.
- [ ] Fazer piloto acompanhado de IA Aplicada aos Negócios para confirmar carga horária, ritmo, clareza e critérios de conclusão.
- [ ] Fazer revisão pedagógica independente das questões, explicações, mapas, flashcards e projetos finais; revisão documental/SQL não substitui especialista.
- [ ] Testar acessibilidade com teclado e leitor de tela e testar dispositivos físicos. O smoke test automatizado não equivale a avaliação assistiva.
- [ ] Confirmar disponibilidade, HTTPS/TLS e redirecionamentos do domínio personalizado em rede/navegador externo.

## 3. Pagamentos e conciliação Kiwify
- [x] Existe Edge Function ativa `iae-kiwify-webhook` (versão 17) dedicada à Inteligência Artificial Estendida.
- [ ] Não foi comprovado webhook LVC genérico conectado aos novos produtos de Desenvolvimento Web com IA, IA Aplicada aos Negócios e Programação Assistida por IA.
- [ ] Confirmar IDs reais de produto/checkout e vínculo de cada curso, segredo de webhook no ambiente de produção e regra de validade.
- [ ] Testar compra aprovada, evento duplicado, cancelamento, reembolso e chargeback, com idempotência e trilha de auditoria.
- [ ] Testar conciliação por e-mail para conta criada antes/depois da compra.
- [ ] Até a homologação desses eventos, manter conciliação manual documentada e ativação administrativa; não anunciar automação de matrícula por pagamento.

## 4. Segurança, privacidade e governança
- [x] Verificação atual do Supabase retornou os grupos de checks de segurança, performance e saúde como completos.
- [ ] O linter reporta avisos de execução de funções `SECURITY DEFINER`. Nas rotinas administrativas LVC inspecionadas, a execução é acompanhada de verificação de administrador; não remover indiscriminadamente o acesso `authenticated`, pois isso pode quebrar os fluxos administrativos. Manter revisão por função e teste negativo com usuário comum.
- [ ] A função pública `lvc_verify_certificate` deve permanecer limitada à consulta por código e aos campos necessários à validação; não ampliar a resposta com e-mail, IDs internos ou dados de matrícula.
- [ ] Habilitar proteção contra senhas comprometidas no Supabase Auth após avaliação de impacto e teste de cadastro/recuperação.
- [ ] Revisar os avisos de performance RLS e políticas permissivas duplicadas; tratar como otimização, sem alterar políticas sem testes de autorização.
- [ ] Revisar as duas funções com `search_path` mutável apontadas no projeto (`plv_enforce_individual_license_default` e `set_updated_at`); são avisos de escopo mais amplo, não evidência de falha exclusiva do LMS.
- [ ] Revisar Termos de Uso, Política de Privacidade, dados do fornecedor, suporte, preço, validade, renovação, cancelamento e reembolso antes de venda ampla.
- [ ] Documentar backup, restauração e responsáveis operacionais.

## 5. Regras de interpretação
- Matrículas de teste da SWIRI Academy foram suspensas intencionalmente. **Não** tratar essa suspensão como falha, bloqueio de acesso, baixa adesão ou pendência de migração; não reativar esses registros como parte da homologação.
- Matrículas e contagens de registros, isoladamente, não comprovam adoção, pagamento, conclusão ou prontidão comercial.
- PASS estrutural/CI não equivale a homologação pedagógica, teste de autenticação real ou autorização comercial.
- SWIRI Academy continua em ambiente separado/draft até que seu backend próprio seja implantado e homologado.
- NAVI continua produto independente.

## 6. Critério de liberação
Aprovar comercialização ampla por curso somente após evidência registrada dos gates aplicáveis: autenticação e acesso real, pagamento/conciliação, conclusão e certificado, revisão pedagógica, acessibilidade, documentos legais e piloto. Até lá, a classificação correta é **operação assistida/piloto controlado**, com comunicação transparente e ativação manual quando necessário.

Relatório detalhado: `docs/HOMOLOGACAO_FINAL_STATUS_2026-12-19.md`.
