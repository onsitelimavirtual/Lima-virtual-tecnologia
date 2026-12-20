# Piloto IAE — avaliação server-side do módulo 1

Status: implementação proposta em branch; não aplicada ao Supabase e não integrada à interface.

## Escopo
- Módulo 1: Fundamentos e responsabilidade.
- Preserva o questionário e a experiência atual durante a homologação.
- Questões e gabarito passam a residir em tabelas do servidor.
- A RPC de leitura retorna somente identificador, enunciado e alternativas.
- A RPC de submissão recebe respostas por UUID de questão e índice de alternativa; a pontuação é calculada no PostgreSQL.
- Registra tentativa, versão, nota, acertos e data; limite inicial de cinco tentativas em quinze minutos por usuário/módulo.
- A pontuação do piloto não altera automaticamente o JSON legado nem autoriza certificado.

## Arquivos
- `supabase/audit/20261220_iae_server_assessment_pilot.sql`: migração proposta. Aplicar somente em projeto Supabase isolado após revisão.
- Este documento: plano de integração e critérios de homologação.

## Segurança e limites
- RLS habilitado e forçado nas tabelas novas; sem políticas de acesso direto.
- SELECT/INSERT/UPDATE/DELETE revogados para anon e authenticated.
- Acesso via RPC SECURITY DEFINER com search_path vazio e checagem de autenticação e entitlement ativo.
- O gabarito não é retornado pela RPC de leitura.
- O limite de tentativas é mitigação básica, não substitui monitoramento/anti-abuso.
- O piloto não prova autoria da atividade escrita, frequência ou carga horária.
- O legado `save_student_state` e `request_course_certificate` permanecem inalterados; portanto, não promover este piloto a mecanismo de certificação até completar a migração.

## Homologação obrigatória
1. Aplicar em projeto Supabase de staging, nunca no projeto compartilhado de produção.
2. Testar anon: ambas RPCs devem falhar por ausência de autenticação.
3. Testar usuário sem entitlement, entitlement expirado e usuário com entitlement ativo.
4. Confirmar que a RPC de leitura não contém `correct_option`, respostas corretas ou campos internos.
5. Testar respostas ausentes, IDs extras, JSON array/string, opção negativa, opção fora do intervalo, versão antiga e módulo não habilitado.
6. Confirmar cálculo correto (0%, 33%, 67%, 100%) e persistência associada exclusivamente ao auth.uid().
7. Duas contas: usuário A não lê nem altera tentativas de B por acesso direto ao PostgREST.
8. Testar limite de tentativas, concorrência, rollback e auditoria.
9. Testar regressão de login, renovação/expiração de licença, navegação, salvamento legado e solicitação administrativa.
10. Só então integrar a interface do módulo 1; não habilitar certificação baseada neste piloto.

## Critérios de aceite
- Nenhuma nota ou gabarito é aceito do cliente.
- Nota persistida coincide com recálculo independente.
- Tentativas ficam isoladas por usuário.
- Erros de API não são apresentados como sucesso.
- O curso continua funcional no modo legado durante o shadow mode.
- Relatório de teste registra ambiente, data, contas de teste, resultados e evidências sem dados pessoais.
