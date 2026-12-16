/* Lima Virtual — emissor visual de certificados.
 * Segurança: este módulo NÃO emite certificados nem decide aprovação.
 * Só renderiza registros já emitidos e validados pelo backend institucional.
 */
(function (root) {
  'use strict';
  const registry = () => root.LVC_CERTIFICATE_COURSES || {};
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
  function configFor(courseId) {
    const cfg = registry()[String(courseId || '')];
    if (!cfg) throw new Error('Curso não cadastrado no registro institucional de certificados.');
    if (!Number.isInteger(cfg.workloadHours) || cfg.workloadHours <= 0) {
      throw new Error('A carga horária deste curso ainda não foi homologada. A emissão permanece bloqueada.');
    }
    return cfg;
  }
  function validateIssuedRecord(record, cfg) {
    const verified = !!record && ((record.valid === true && record.status === 'valid') ||
      (record.verified === true && record.status === 'issued'));
    if (!verified) throw new Error('Somente certificados válidos e confirmados pelo servidor podem ser apresentados.');
    const courseId = record.course_slug || record.course_id;
    if (String(courseId || '') !== cfg.id) throw new Error('O registro pertence a outro curso ou não informa o identificador do curso.');
    const hours = Number(record.workload_hours || record.hours);
    if (hours !== cfg.workloadHours) throw new Error('A carga horária do registro diverge da matriz homologada.');
    const code = String(record.code || record.certificate_code || '').trim();
    for (const [key,value] of Object.entries({full_name:record.full_name, code, issued_at:record.issued_at})) {
      if (!String(value || '').trim()) throw new Error('Registro oficial incompleto: ' + key + '.');
    }
    const issued = new Date(record.issued_at);
    if (!Number.isFinite(issued.getTime())) throw new Error('Data de emissão inválida.');
    const validation = record.validation_url || (cfg.validationPath
      ? new URL(cfg.validationPath, root.location.href).href
      : '');
    if (!validation) throw new Error('A rota pública de validação deste certificado ainda não está configurada.');
    const url = new URL(validation, root.location.href);
    url.searchParams.set('code', code);
    if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('A validação do certificado deve usar HTTPS.');
    return { issued, url, code };
  }
  function qrSvg(url, target) {
    const model = root.IAE_QR_MODEL;
    if (typeof model !== 'function') {
      target.textContent = 'Valide pelo endereço indicado';
      return false;
    }
    const qr = model(url);
    if (!qr || !Number.isInteger(qr.count) || typeof qr.dark !== 'function') {
      target.textContent = 'Valide pelo endereço indicado';
      return false;
    }
    const ns = 'http://www.w3.org/2000/svg', n = qr.count, quiet = 4, size = n + quiet * 2;
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'QR Code para validação pública do certificado');
    const bg = document.createElementNS(ns, 'rect');
    bg.setAttribute('width', size); bg.setAttribute('height', size); bg.setAttribute('fill', '#fff'); svg.appendChild(bg);
    let d = '';
    for (let y=0; y<n; y++) for (let x=0; x<n; x++) if (qr.dark(y,x)) d += 'M'+(x+quiet)+' '+(y+quiet)+'h1v1h-1z';
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d); path.setAttribute('fill', '#0b2443'); svg.appendChild(path);
    target.replaceChildren(svg);
    return true;
  }
  function renderIssued(record, mount) {
    if (!mount) throw new Error('Elemento de destino não informado.');
    const cfg = configFor(record && (record.course_slug || record.course_id));
    const { issued, url, code } = validateIssuedRecord(record, cfg);
    const date = new Intl.DateTimeFormat('pt-BR', {dateStyle:'long', timeZone:'America/Sao_Paulo'}).format(issued);
    const article = document.createElement('article');
    article.className = 'lvc-certificate';
    article.innerHTML =
      '<header class="lvc-cert-head"><div class="lvc-cert-brand">LIMA VIRTUAL <span>CURSOS</span></div><div class="lvc-cert-kicker">Formação prática · Certificação institucional</div></header>' +
      '<main class="lvc-cert-main"><div class="lvc-cert-title">CERTIFICADO DE CONCLUSÃO</div><div class="lvc-cert-rule"></div>' +
      '<p class="lvc-cert-intro">Certificamos que</p><div class="lvc-cert-name">'+esc(record.full_name)+'</div>' +
      '<p class="lvc-cert-copy">concluiu com aproveitamento o curso de</p><h1 class="lvc-cert-course">'+esc(cfg.title)+'</h1>' +
      '<p class="lvc-cert-hours">com carga horária de <strong>'+cfg.workloadHours+' horas</strong>.</p>' +
      '<p class="lvc-cert-date">Emitido em '+esc(date)+'</p></main>' +
      '<footer class="lvc-cert-footer"><div class="lvc-cert-sign"><span></span><b>'+esc(record.issuer_name || cfg.institution)+'</b><small>Instituição ofertante</small></div>' +
      '<div class="lvc-cert-auth"><div class="lvc-cert-qr"></div><small>Autenticidade e validação pública</small><b>'+esc(code)+'</b><a rel="noopener" target="_blank"></a></div></footer>';
    const style = document.createElement('style');
    style.textContent = '.lvc-certificate{--navy:#0b2443;--gold:#b58b43;max-width:1100px;min-height:740px;margin:16px auto;padding:0;background:#fffdf7;color:#172c47;border:7px double var(--gold);box-shadow:0 12px 32px #071d3824;font-family:Georgia,serif;display:flex;flex-direction:column;position:relative;overflow:hidden}.lvc-cert-head{background:linear-gradient(110deg,#071a31,#17466d,#071a31);color:#f8e8c6;text-align:center;padding:30px 20px 24px;border-bottom:5px solid var(--gold)}.lvc-cert-brand{font:800 28px/1.1 system-ui,sans-serif;letter-spacing:.13em}.lvc-cert-brand span{display:block;font-size:15px;letter-spacing:.45em;color:#d4e6f6;margin-top:7px}.lvc-cert-kicker{font:12px system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;margin-top:15px}.lvc-cert-main{text-align:center;padding:54px 7% 28px;flex:1}.lvc-cert-title{font:bold clamp(30px,4vw,46px) Georgia,serif;letter-spacing:.06em;color:var(--navy)}.lvc-cert-rule{height:2px;width:55%;margin:18px auto 35px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}.lvc-cert-intro,.lvc-cert-copy{font-size:21px;margin:12px 0}.lvc-cert-name{font:bold clamp(24px,3vw,36px) Georgia,serif;color:var(--navy);padding:12px 8px;border-bottom:2px solid var(--gold);overflow-wrap:anywhere}.lvc-cert-course{font:bold clamp(23px,3.4vw,36px) Georgia,serif;color:#183d63;margin:17px 0}.lvc-cert-hours{font-size:20px}.lvc-cert-date{font-size:16px;margin-top:28px}.lvc-cert-footer{display:grid;grid-template-columns:1fr 190px;gap:25px;align-items:end;padding:18px 5%;border-top:1px solid #d8c69f;background:#fffaf0}.lvc-cert-sign{text-align:center;align-self:end;padding-bottom:20px}.lvc-cert-sign span{display:block;border-top:1px solid var(--gold);max-width:320px;margin:0 auto 8px}.lvc-cert-sign b,.lvc-cert-sign small,.lvc-cert-auth small,.lvc-cert-auth b{display:block}.lvc-cert-sign small,.lvc-cert-auth small{font:11px system-ui,sans-serif;color:#566a80}.lvc-cert-auth{text-align:center;font:11px system-ui,sans-serif}.lvc-cert-qr{width:116px;height:116px;padding:5px;background:white;border:1px solid var(--gold);margin:0 auto 6px}.lvc-cert-qr svg{width:100%;height:100%;display:block}.lvc-cert-auth b{font-weight:700;overflow-wrap:anywhere;margin:5px 0}.lvc-cert-auth a{color:#214d7c;overflow-wrap:anywhere}@media(max-width:650px){.lvc-certificate{min-height:0}.lvc-cert-main{padding:28px 5%}.lvc-cert-title{font-size:27px}.lvc-cert-intro,.lvc-cert-copy{font-size:17px}.lvc-cert-footer{grid-template-columns:1fr 130px;gap:8px;padding:14px 3%}.lvc-cert-qr{width:94px;height:94px}}@media print{@page{size:A4 landscape;margin:8mm}body *{visibility:hidden!important}.lvc-certificate,.lvc-certificate *{visibility:visible!important}.lvc-certificate{position:absolute;inset:0;width:100%;max-width:none;min-height:0;height:190mm;box-shadow:none;margin:0;break-inside:avoid}}';
    mount.replaceChildren(style, article);
    const auth = article.querySelector('.lvc-cert-auth');
    const anchor = auth.querySelector('a');
    anchor.href = url.href; anchor.textContent = url.href;
    qrSvg(url.href, article.querySelector('.lvc-cert-qr'));
    return { element: article, course: cfg.id, workloadHours: cfg.workloadHours, code };
  }
  root.LVC_CERTIFICATE_ENGINE = Object.freeze({ configFor, renderIssued });
})(window);
