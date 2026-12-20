#!/usr/bin/env node
/* Recriptografa um bloco de conteúdo pago (AES-256-GCM) para publicação.
 *
 * A fonte em texto claro NUNCA entra no repositório: mantenha-a fora do
 * Git (ex.: pasta fontes-claras/ fora do repo) e gere apenas o payload.
 *
 * Uso:
 *   node scripts/criptografar-conteudo.mjs \
 *     --fonte /caminho/fora-do-repo/curso-pago.json \
 *     --curso programacao-assistida-ia \
 *     --versao 2 \
 *     --saida cursos/conteudo-protegido/programacao-assistida-ia.v2.json \
 *     --chave-saida /caminho/fora-do-repo/chave-v2.txt
 *
 * Sem --chave-entrada, gera uma chave nova e grava em --chave-saida
 * (obrigatório e fora do repo). Com --chave-entrada <arquivo>, reutiliza
 * a chave existente (mesma versão; útil para corrigir texto sem rotacionar).
 *
 * Depois de gerar: inserir/atualizar a chave na tabela
 * lvc_private.course_content_keys via SQL (fora do Git), publicar o
 * payload novo e apontar a página para o arquivo/versão novos.
 * Gabaritos NÃO entram no payload: ficam só no banco
 * (lvc_private.local_quiz_answers, RPC lvc_check_local_quiz).
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { webcrypto as crypto } from 'node:crypto';

const args = {};
for (let i = 2; i < process.argv.length; i += 2) {
  const k = process.argv[i];
  if (!k.startsWith('--') || process.argv[i + 1] === undefined) {
    console.error('Argumento inválido:', k); process.exit(1);
  }
  args[k.slice(2)] = process.argv[i + 1];
}
for (const req of ['fonte', 'curso', 'versao', 'saida']) {
  if (!args[req]) { console.error('Falta --' + req); process.exit(1); }
}
const repoRoot = resolve(new URL('..', import.meta.url).pathname);
function foraDoRepo(path, label) {
  const abs = resolve(path);
  if (abs === repoRoot || abs.startsWith(repoRoot + sep)) {
    console.error(label + ' precisa ficar FORA do repositório: ' + abs);
    process.exit(1);
  }
  return abs;
}
const fontePath = foraDoRepo(args.fonte, 'A fonte em texto claro');
const conteudo = JSON.parse(readFileSync(fontePath, 'utf8'));

let keyB64;
if (args['chave-entrada']) {
  keyB64 = readFileSync(foraDoRepo(args['chave-entrada'], 'O arquivo de chave'), 'utf8').trim();
} else {
  if (!args['chave-saida']) { console.error('Falta --chave-saida (ou use --chave-entrada)'); process.exit(1); }
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  keyB64 = Buffer.from(new Uint8Array(await crypto.subtle.exportKey('raw', key))).toString('base64');
  const chavePath = foraDoRepo(args['chave-saida'], 'O arquivo de chave');
  if (existsSync(chavePath)) { console.error('Arquivo de chave já existe, não sobrescrevo: ' + chavePath); process.exit(1); }
  writeFileSync(chavePath, keyB64 + '\n', { mode: 0o600 });
  console.log('Chave nova gravada fora do repo em:', chavePath);
}
const rawKey = Buffer.from(keyB64, 'base64');
if (rawKey.length !== 32) { console.error('Chave inválida: esperados 32 bytes em base64.'); process.exit(1); }
const key = await crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['encrypt']);
const iv = crypto.getRandomValues(new Uint8Array(12));
const plain = new TextEncoder().encode(JSON.stringify(conteudo));
const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
const payload = {
  curso: args.curso,
  versao_chave: Number(args.versao),
  alg: 'AES-256-GCM',
  iv: Buffer.from(iv).toString('base64'),
  dados: Buffer.from(cipher).toString('base64')
};
writeFileSync(args.saida, JSON.stringify(payload, null, 2));
console.log('Payload gerado:', args.saida, '| texto claro:', plain.length, 'bytes | cifrado:', cipher.length, 'bytes');
console.log('Lembrete: atualizar a chave no Supabase (SQL fora do Git) antes de publicar.');
