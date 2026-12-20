# Plano de transição segura — IA Estendida (legado)

**Status:** desenho técnico em branch de auditoria; não aplicado ao Supabase compartilhado.

## 1. Estado comprovado

- `iae_student_state` contém uma linha por usuário, com `data jsonb` e `updated_at`.
- `save_student_state(p_state)` exige usuário autenticado e acesso ativo, limita o payload a 100 KB e substitui o JSON integral.
- A página V5.9 deriva `done`, notas e conclusão no navegador. A função `request_course_certificate` verifica oito flags `done` nesse JSON.
- A emissão legada passa por `admin_issue_certificate`, que exige `is_course_admin()`, justificativa de revisão com ao menos 15 caracteres e emissor habilitado. A ação gera trilha em `iae_audit`.
- O verificador público `verify_course_certificate` retorna nome, emissor, data e carga horária para códigos não revogados. A entropia atual do código é 128 bits aleatórios em hexadecimal; ainda é necessário avaliar rate limiting e exposição de dados na política de privacidade.

## 2. Riscos e limites

1. As flags `done` e notas persistidas são declarações do cliente, não eventos independentes verificados pelo servidor.
2. O campo `hours` do certificado tem default de 80; não há medição confiável de tempo efetivo de estudo na estrutura consultada.
3. A revisão humana reduz o risco de emissão automática indevida, mas depende de evidências disponíveis ao revisor e de procedimento consistente.
4. Não converter dados históricos em evidência retroativa nem invalidar certificados emitidos sem análise individual.

## 3. Arquitetura alvo (aditiva e compatível)

### Fase A — instrumentação sem ruptura
- Criar registro append-only de eventos de aprendizagem, vinculado a `auth.uid()`, curso e módulo.
- Eventos mínimos: início de atividade, submissão de resposta, avaliação concluída, entrega de artefato e revisão pedagógica.
- Armazenar versão do conteúdo/avaliação, resultado calculado no servidor, timestamp do servidor e identificador idempotente.
- RLS: aluno consulta apenas os próprios eventos; escrita somente por RPC validada; cliente não recebe UPDATE/DELETE.
- Não armazenar conteúdo pessoal desnecessário nem capturar tempo de tela como prova isolada de aprendizagem.

### Fase B — avaliação corrigida no servidor
- Migrar o banco de questões para tabela privada versionada, inacessível por SELECT direto ao aluno.
- RPC entrega questões sem gabarito e registra tentativa; outra RPC recebe respostas, corrige com gabarito no servidor e grava resultado imutável.
- Proteger tentativas contra repetição, adulteração de identificadores, replay e concorrência.
- O front-end passa a exibir o resultado retornado pela RPC; não é fonte de autoridade.

### Fase C — atividades e evidências
- Cada atividade mantém o texto/artefato do aluno, mas o servidor registra submissão, versão, hash do artefato e estado de revisão.
- Hash comprova integridade do arquivo submetido, não autoria nem qualidade; avaliação pedagógica continua humana quando aplicável.
- Conclusão de módulo depende de critérios objetivos versionados e, quando necessário, aprovação de avaliador.

### Fase D — certificado
- A RPC de solicitação verifica eventos, avaliações e entregas aceitas no servidor.
- A fila administrativa mostra as evidências verificadas, versões e pendências.
- A emissão exige autorização administrativa, revisão registrada e elegibilidade calculada no servidor.
- Carga horária declarada deve ser carga horária curricular planejada, não tempo de tela inferido. O certificado não deve alegar horas efetivamente cursadas sem mecanismo e critério válidos para isso.

## 4. Estratégia de migração

1. Criar tabelas e RPCs novas sem remover `iae_student_state`.
2. Ativar modo sombra: registrar eventos novos em paralelo ao JSON legado e comparar divergências sem bloquear o aluno.
3. Homologar com contas de aluno ativo, licença expirada, administrador e usuário sem matrícula.
4. Migrar a interface para ler eventos verificados; manter leitura de estado legado para continuidade e consulta histórica.
5. Definir política explícita de transição: progresso anterior é histórico/importado, não evidência nova verificada.
6. Só depois de período de estabilidade, descontinuar escrita no JSON legado; manter exportação/consulta histórica conforme retenção e LGPD.

## 5. Testes obrigatórios

- Usuário anônimo não lê nem grava eventos.
- Aluno A não lê eventos de B nem altera eventos já registrados.
- Aluno sem licença não submete novas avaliações.
- Resposta adulterada no navegador não altera gabarito ou nota calculada.
- Repetição da mesma submissão não duplica conclusão.
- Tentativas simultâneas não geram duas aprovações inconsistentes.
- Alterar JSON legado não satisfaz critérios novos de conclusão.
- Administrador não emite certificado sem revisão e evidências elegíveis.
- Rejeição e revogação permanecem auditáveis.
- Certificados antigos continuam verificáveis e não são reemitidos automaticamente.

## 6. Critério de liberação

A mudança só pode sair da branch após revisão do SQL, testes automatizados em projeto de staging isolado, teste de regressão na página V5.9, validação de acessibilidade/usabilidade e aprovação explícita para aplicar no projeto Supabase compartilhado.

**Não executar esta arquitetura diretamente em produção.** O projeto Supabase é compartilhado por mais de um produto Lima Virtual; qualquer migração deve ter análise de impacto, backup restaurável e janela de implantação.
