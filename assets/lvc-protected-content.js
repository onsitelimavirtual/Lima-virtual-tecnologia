/* Lima Virtual — desbloqueio de conteúdo pago criptografado (AES-256-GCM).
 * O payload cifrado é público (cursos/conteudo-protegido/*.json); a chave
 * só é entregue pela RPC lvc_get_course_key a matriculado ativo/admin.
 * Gabaritos nunca passam por aqui: correção é sempre no servidor.
 */
(function () {
  'use strict';
  function b64ToBytes(b64) {
    var bin = atob(String(b64 || ''));
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  async function decryptPayload(payload, keyBase64) {
    if (!window.crypto || !crypto.subtle) throw new Error('Este navegador não oferece criptografia segura (WebCrypto).');
    if (!payload || payload.alg !== 'AES-256-GCM' || !payload.iv || !payload.dados) {
      throw new Error('Pacote de conteúdo protegido inválido.');
    }
    var key = await crypto.subtle.importKey('raw', b64ToBytes(keyBase64), { name: 'AES-GCM' }, false, ['decrypt']);
    var plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(payload.iv) }, key, b64ToBytes(payload.dados));
    return JSON.parse(new TextDecoder('utf-8').decode(plain));
  }
  async function fetchPayload(url) {
    var r = await fetch(url, { credentials: 'same-origin' });
    if (!r.ok) throw new Error('Não foi possível baixar o conteúdo protegido (' + r.status + ').');
    return r.json();
  }
  window.LVCProtectedContent = { decryptPayload: decryptPayload, fetchPayload: fetchPayload };
})();
