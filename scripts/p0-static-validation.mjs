import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const network = readFileSync('network/index.html', 'utf8');
const sql = readFileSync('supabase/audit/20261220_iae_server_assessment_pilot.sql', 'utf8');

const inlineScripts = [...network.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)].map(match => match[1]);
assert.ok(inlineScripts.length > 0, 'Network precisa conter script de aplicação.');
for (const [index, source] of inlineScripts.entries()) {
  assert.doesNotThrow(() => new Function(source), `Network: sintaxe inválida no script inline #${index}.`);
}
assert.ok(network.includes("db.rpc('lvc_is_admin')"), 'Network deve usar o RPC de autorização administrativa.');
assert.ok(!network.includes(".from('lvc_admins')"), 'Network não deve consultar diretamente a tabela administrativa.');
assert.ok(network.includes('db.auth.onAuthStateChange'), 'Network deve reagir às mudanças de autenticação.');
assert.ok(network.includes('user=null;partner=null;admin=false'), 'Network deve limpar o estado ao encerrar a sessão.');
assert.ok(network.includes("signOut({scope:'global'})"), 'Network deve manter encerramento global da sessão.');

const getStart = sql.indexOf('create or replace function public.iae_get_module_assessment');
const submitStart = sql.indexOf('create or replace function public.iae_submit_module_assessment');
assert.ok(getStart >= 0 && submitStart > getStart, 'As duas RPCs do piloto devem existir.');
const getter = sql.slice(getStart, submitStart);
const submitter = sql.slice(submitStart);
assert.ok(getter.includes("'options',q.options"), 'RPC de leitura deve entregar alternativas.');
assert.ok(!getter.includes('correct_option'), 'RPC de leitura não pode expor o gabarito.');
assert.ok(submitter.includes('auth.uid()'), 'Submissão deve exigir usuário autenticado.');
assert.ok(submitter.includes('public.iae_has_active_access()'), 'Submissão deve validar acesso ativo.');
assert.ok(submitter.includes('v_choice = v_q.correct_option'), 'Correção deve ocorrer no servidor.');
assert.ok(!/p_score|p_correct_count|p_passed/i.test(submitter), 'Cliente não pode fornecer nota, acertos ou aprovação.');
assert.ok(submitter.includes('pg_advisory_xact_lock(hashtextextended'), 'Limite de tentativas deve ser serializado contra concorrência.');
assert.ok(submitter.includes("interval '15 minutes'") && submitter.includes('count(*) >= 5'), 'Limite deve ser de cinco tentativas por janela de quinze minutos.');
assert.ok(sql.includes('force row level security'), 'Tabelas do piloto devem forçar RLS.');
assert.ok(sql.includes('revoke all on public.iae_assessment_questions from anon, authenticated'), 'Acesso direto às questões deve ser revogado.');
assert.ok(sql.includes('revoke all on public.iae_assessment_attempts from anon, authenticated'), 'Acesso direto às tentativas deve ser revogado.');

console.log(JSON.stringify({
  status: 'passed',
  checks: [
    'sintaxe dos scripts inline do Network',
    'autorização administrativa via RPC',
    'limpeza de sessão no sign-out',
    'gabarito ausente na RPC de leitura',
    'correção e nota calculadas no servidor',
    'bloqueio de acesso direto e RLS forçado',
    'limite concorrente de tentativas serializado'
  ]
}, null, 2));
