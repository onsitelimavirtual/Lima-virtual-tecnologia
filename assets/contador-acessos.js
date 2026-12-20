/* Contador discreto de acessos da pagina inicial.
 * Usa apenas a infraestrutura propria (Supabase ja usado pelo portal):
 * RPC lvc_increment_page_view, que incrementa e devolve o total.
 * Conta no maximo uma vez por sessao do navegador e nao coleta
 * nenhum dado pessoal (sem IP, sem cookie, sem fingerprint).
 * Se a RPC ainda nao existir ou falhar, o contador fica oculto.
 */
(function () {
  'use strict';
  var el = document.getElementById('contador-acessos');
  var cfg = window.LVC_PLATFORM_CONFIG;
  if (!el || !cfg || !cfg.supabaseUrl || !cfg.supabasePublishableKey) return;

  var jaContou = false;
  try { jaContou = sessionStorage.getItem('lvc_view_home') === '1'; } catch (e) { /* sem storage: conta */ }

  function mostrar(total) {
    var n = Number(total);
    if (!isFinite(n) || n < 1) return;
    el.textContent = ' · ' + n.toLocaleString('pt-BR') + (n === 1 ? ' acesso' : ' acessos');
    el.hidden = false;
  }

  // Quem ja contou nesta sessao apenas le o total atual, sem incrementar.
  var rpc = jaContou ? 'lvc_get_page_views' : 'lvc_increment_page_view';

  fetch(cfg.supabaseUrl + '/rest/v1/rpc/' + rpc, {
    method: 'POST',
    headers: {
      'apikey': cfg.supabasePublishableKey,
      'Authorization': 'Bearer ' + cfg.supabasePublishableKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ p_page: 'home' })
  }).then(function (r) {
    if (!r.ok) throw new Error('rpc');
    return r.json();
  }).then(function (total) {
    if (!jaContou) { try { sessionStorage.setItem('lvc_view_home', '1'); } catch (e) {} }
    mostrar(total);
  }).catch(function () { /* contador oculto em caso de falha */ });
})();
