/* Lima Virtual Cursos — account and enrollment UI 1.4.0 */
(function () {
  'use strict';
  const nav = document.querySelector('.navlinks');
  if (!nav || !window.LVCPlatform) return;

  const style = document.createElement('style');
  style.textContent = `
    .lvc-account-btn{border:1px solid #ffffff45!important;background:#ffffff12!important;color:#fff!important;border-radius:11px!important;padding:9px 13px!important;font-weight:800!important;cursor:pointer}
    .lvc-auth-dialog{padding:0;max-width:540px;width:min(540px,calc(100% - 24px));max-height:90vh;overflow:auto;background:#fff;color:#18344a;border:0;border-radius:20px;box-shadow:0 24px 80px #0005}
    .lvc-auth-dialog::backdrop{background:#061629cc}
    .lvc-auth-dialog .modal-head{padding:22px 22px 4px;background:#fff;color:#18344a}
    .lvc-auth-dialog .modal-head h2{margin:0 0 5px;font-size:25px}
    .lvc-auth-dialog .modal-head p{margin:0;color:#526d80}
    .lvc-auth-dialog .lvc-auth-body{padding:18px 22px 22px;display:grid;gap:10px;background:#fff;color:#18344a}
    .lvc-auth-dialog label{font-size:13px;font-weight:800;color:#38576b}
    .lvc-auth-dialog input{display:block;width:100%;min-height:50px;border:1px solid #cbd9e3;border-radius:11px;padding:12px 14px;background:#fff!important;color:#18344a!important;-webkit-text-fill-color:#18344a!important;caret-color:#18344a!important;color-scheme:light;font:16px/1.4 system-ui,sans-serif;opacity:1}
    .lvc-auth-dialog input::placeholder{color:#748493!important;-webkit-text-fill-color:#748493!important;opacity:1}
    .lvc-auth-dialog input:focus{outline:3px solid #48b9c455;border-color:#176b87}
    .lvc-auth-dialog .lvc-auth-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}
    .lvc-auth-dialog .lvc-auth-actions button{min-height:44px;cursor:pointer}
    .lvc-auth-dialog .lvc-auth-msg{background:#f1f6fa;border-radius:10px;padding:11px;font-size:13px;color:#36566d;min-height:42px;overflow-wrap:anywhere}
    .lvc-auth-dialog .lvc-user-courses{font-size:13px;color:#526d80}
    .lvc-auth-dialog .lvc-google{background:#fff!important;color:#243746!important;border:1px solid #cbd9e3!important}
    .lvc-auth-dialog button:disabled{opacity:.6;cursor:wait}
    .lvc-auth-dialog [hidden]{display:none!important}
  `;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'lvc-account-btn'; btn.id = 'lvcAccountBtn';
  btn.textContent = 'Entrar / Minha conta'; nav.prepend(btn);

  const dlg = document.createElement('dialog');
  dlg.id = 'lvcAuthDialog'; dlg.className = 'lvc-auth-dialog';
  dlg.innerHTML = `
    <div class="modal-head"><h2>Portal do estudante</h2><p>Lima Virtual Cursos · Conta e matrícula</p></div>
    <div class="lvc-auth-body">
      <div id="lvcUserStatus" class="lvc-auth-msg" role="status">Entre ou crie sua conta para solicitar matrícula.</div>
      <label for="lvcFullName">Nome completo (para cadastro)</label>
      <input id="lvcFullName" type="text" autocomplete="name" maxlength="120" placeholder="Seu nome completo" aria-label="Nome completo">
      <label for="lvcEmail">E-mail</label>
      <input id="lvcEmail" type="email" autocomplete="email" required maxlength="160" placeholder="voce@email.com" aria-label="E-mail">
      <label for="lvcPassword">Senha</label>
      <input id="lvcPassword" type="password" autocomplete="new-password" minlength="10" maxlength="128" placeholder="Mínimo de 10 caracteres" aria-label="Senha">
      <div class="lvc-auth-actions">
        <button class="btn blue" id="lvcSignIn" type="button">Entrar</button>
        <button class="btn enroll" id="lvcSignUp" type="button">Criar conta</button>
        <button class="btn lvc-google" id="lvcGoogle" type="button">Entrar com Google</button>
        <button class="btn blue" id="lvcReset" type="button">Recuperar senha</button>
        <button class="btn blue" id="lvcUpdatePassword" type="button" hidden>Salvar nova senha</button>
        <button class="btn blue" id="lvcSignOut" type="button" hidden>Sair</button>
        <button class="btn blue" id="lvcClose" type="button">Fechar</button>
      </div>
      <div id="lvcAuthMsg" class="lvc-auth-msg" role="status" aria-live="polite">Preencha os campos e escolha uma ação.</div>
      <div id="lvcUserCourses" class="lvc-user-courses"></div>
      <a id="lvcAdminLink" href="lvc-admin.html" hidden>Console administrativa</a>
      <small style="color:#718596">A matrícula fica pendente até confirmação administrativa ou validação de pagamento. O simples cadastro não libera o curso.</small>
    </div>`;
  document.body.appendChild(dlg);

  const $ = id => document.getElementById(id);
  let currentUser = null, busy = false;
  function msg(t) { $('lvcAuthMsg').textContent = t || ''; }
  function setAdminNavigation(enabled) {
    let link = document.getElementById('lvcAdminNavLink');
    if (enabled && !link) {
      link = document.createElement('a');
      link.id = 'lvcAdminNavLink';
      link.href = 'lvc-admin.html';
      link.textContent = 'Administração';
      link.setAttribute('aria-label', 'Abrir painel de administração');
      nav.appendChild(link);
    } else if (!enabled && link) {
      link.remove();
    }
  }
  function setBusy(v) {
    busy = v;
    ['lvcSignIn','lvcSignUp','lvcGoogle','lvcReset','lvcUpdatePassword'].forEach(id => { $(id).disabled = v; });
  }
  function friendly(e) {
    const m = e?.message || String(e || 'Erro desconhecido');
    if (/Invalid login credentials/i.test(m)) return 'E-mail ou senha incorretos.';
    if (/Email not confirmed/i.test(m)) return 'Confirme seu e-mail antes de entrar.';
    if (/User already registered/i.test(m)) return 'Este e-mail já possui cadastro. Use Entrar ou Recuperar senha.';
    if (/Password should be at least/i.test(m)) return 'A senha não atende ao tamanho mínimo exigido.';
    if (/redirect|allow.?list|not allowed/i.test(m)) return 'URL de retorno não autorizada no Supabase Auth. Confira Redirect URLs.';
    return m;
  }
  function renderUser(user) {
    currentUser = user || null;
    if (!currentUser) setAdminNavigation(false);
    const accountLabel = currentUser
      ? 'Conectado: ' + (currentUser.email || 'conta autenticada')
      : 'Entrar / Minha conta';
    btn.textContent = accountLabel;
    btn.title = accountLabel;
    btn.setAttribute('aria-label', accountLabel + ' — abrir conta');
    $('lvcUserStatus').textContent = currentUser ? accountLabel : 'Você ainda não entrou.';
    $('lvcSignOut').hidden = !currentUser;
    $('lvcSignIn').hidden = !!currentUser;
    $('lvcSignUp').hidden = !!currentUser;
    $('lvcGoogle').hidden = !!currentUser;
    $('lvcFullName').hidden = !!currentUser;
    $('lvcUserCourses').textContent = '';
  }
  let refreshPromise = null;
  function refresh() {
    if (!refreshPromise) refreshPromise = refreshInternal().finally(() => { refreshPromise = null; });
    return refreshPromise;
  }
  async function refreshInternal() {
    try {
      const user = await LVCPlatform.getUser();
      renderUser(user);
      if (!user) return null;
      const c = LVCPlatform.getClient();
      const { data, error } = await c.from('lvc_enrollments')
        .select('course_slug,status,expires_at').eq('user_id', user.id);
      if (error) {
        $('lvcUserCourses').textContent = 'Conta autenticada. Não foi possível consultar matrículas: ' + friendly(error);
      } else {
        $('lvcUserCourses').textContent = data?.length
          ? 'Suas matrículas: ' + data.map(x => x.course_slug.replaceAll('-', ' ') + ' — ' + x.status).join(' | ')
          : 'Conta autenticada. Nenhuma matrícula solicitada ainda.';
      }
      try { if (await LVCPlatform.canAccess('inteligencia-artificial-estendida')) $('lvcUserCourses').textContent += ' · Inteligência Artificial Estendida — acesso ativo'; } catch (_) {}
      try {
        const admin = await LVCPlatform.isAdmin();
        $('lvcAdminLink').hidden = admin !== true;
        setAdminNavigation(admin === true);
        if (admin === true) {
          $('lvcUserStatus').textContent = 'Conectado: ' + (user.email || 'conta autenticada') + ' · Administrador Lima Virtual.';
          $('lvcUserCourses').textContent = 'Perfil administrativo verificado pelo servidor. Acesso aos materiais de todos os cursos, sem necessidade de matrícula individual.';
        }
      } catch (_) { $('lvcAdminLink').hidden = true; setAdminNavigation(false); }
      return user;
    } catch (e) {
      renderUser(null);
      $('lvcUserStatus').textContent = 'Não foi possível verificar a sessão: ' + friendly(e);
      return null;
    }
  }
  async function finishEnrollment() {
    const course = sessionStorage.getItem('lvc.pendingCourse');
    if (!course || !currentUser) return;
    try {
      const result = await LVCPlatform.requestEnrollment(course);
      sessionStorage.removeItem('lvc.pendingCourse');
      msg('Solicitação registrada: ' + course + '. Situação: ' + (result?.status || 'pendente') + '. O acesso será liberado após validação.');
      await refresh();
    } catch (e) { msg('Não foi possível solicitar matrícula: ' + friendly(e)); }
  }

  btn.addEventListener('click', async () => {
    if (!dlg.open) dlg.showModal();
    await refresh();
  });
  $('lvcClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  $('lvcSignIn').addEventListener('click', async () => {
    if (busy) return;
    try {
      const email = $('lvcEmail').value.trim(), password = $('lvcPassword').value;
      if (!email || !password) throw new Error('Informe e-mail e senha.');
      setBusy(true); msg('Validando acesso...');
      const { data, error } = await LVCPlatform.getClient().auth.signInWithPassword({ email, password });
      if (error) throw error;
      renderUser(data.user); await finishEnrollment(); msg('Sessão iniciada.');
    } catch (e) { msg('Falha no acesso: ' + friendly(e)); }
    finally { setBusy(false); }
  });

  $('lvcSignUp').addEventListener('click', async () => {
    if (busy) return;
    try {
      const name = $('lvcFullName').value.trim();
      const email = $('lvcEmail').value.trim();
      const password = $('lvcPassword').value;
      if (name.length < 3) throw new Error('Informe seu nome completo (mínimo de 3 caracteres).');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Informe um e-mail válido.');
      if (password.length < 10) throw new Error('Use uma senha com pelo menos 10 caracteres.');
      setBusy(true); msg('Criando sua conta...');
      const redirectTo = location.origin + location.pathname;
      const { data, error } = await LVCPlatform.getClient().auth.signUp({
        email, password,
        options: { data: { full_name: name, name }, emailRedirectTo: redirectTo }
      });
      if (error) throw error;
      if (data.session && data.user) {
        renderUser(data.user); await finishEnrollment();
        msg('Conta criada e sessão iniciada.');
      } else {
        msg('Solicitação de cadastro recebida. Confirme o e-mail enviado; depois retorne e entre com sua senha.');
      }
    } catch (e) { msg('Não foi possível criar a conta: ' + friendly(e)); }
    finally { setBusy(false); }
  });

  $('lvcGoogle').addEventListener('click', async () => {
    if (busy) return;
    try {
      setBusy(true); msg('Conectando à conta Google...');
      const redirectTo = location.origin + location.pathname;
      const { error } = await LVCPlatform.getClient().auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo, queryParams: { prompt: 'select_account' } }
      });
      if (error) throw error;
      // On success, Supabase navigates away to Google; keep busy to avoid duplicate clicks.
    } catch (e) { msg('Falha no acesso com Google: ' + friendly(e)); setBusy(false); }
  });

  $('lvcUpdatePassword').addEventListener('click', async () => {
    if (busy) return;
    try {
      const password = $('lvcPassword').value;
      if (password.length < 10) throw new Error('Use uma nova senha com pelo menos 10 caracteres.');
      setBusy(true); msg('Atualizando sua senha...');
      const { error } = await LVCPlatform.getClient().auth.updateUser({ password });
      if (error) throw error;
      $('lvcPassword').value = '';
      $('lvcUpdatePassword').hidden = true;
      $('lvcPassword').placeholder = 'Mínimo de 10 caracteres';
      $('lvcPassword').setAttribute('aria-label','Senha');
      msg('Senha atualizada com sucesso. Você já pode usar a nova senha nos próximos acessos.');
    } catch (e) { msg('Não foi possível atualizar a senha: ' + friendly(e)); }
    finally { setBusy(false); }
  });

  $('lvcReset').addEventListener('click', async () => {
    if (busy) return;
    try {
      const email = $('lvcEmail').value.trim();
      if (!email) throw new Error('Informe seu e-mail.');
      setBusy(true);
      const { error } = await LVCPlatform.getClient().auth.resetPasswordForEmail(email, {
        redirectTo: location.origin + location.pathname
      });
      if (error) throw error;
      msg('Se o e-mail estiver cadastrado, será enviado um link de recuperação.');
    } catch (e) { msg('Falha ao solicitar recuperação: ' + friendly(e)); }
    finally { setBusy(false); }
  });

  $('lvcSignOut').addEventListener('click', async () => {
    let signOutError = null;
    try {
      const { error } = await LVCPlatform.getClient().auth.signOut({ scope: 'global' });
      if (error) throw error;
    } catch (e) { signOutError = e; }
    sessionStorage.removeItem('lvc.pendingCourse');
    $('lvcFullName').value = '';
    $('lvcEmail').value = '';
    $('lvcPassword').value = '';
    $('lvcAdminLink').hidden = true;
    renderUser(null);
    msg(signOutError ? 'Você saiu neste navegador, mas a revogação no servidor falhou: ' + friendly(signOutError) : 'Você saiu da conta.');
  });

  const form = $('enrollForm');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault(); e.stopImmediatePropagation();
    const course = $('enrollCourse')?.value;
    if (course) sessionStorage.setItem('lvc.pendingCourse', course);
    await refresh();
    if (currentUser) { await finishEnrollment(); return; }
    if (!dlg.open) dlg.showModal();
    msg('Entre ou crie uma conta. Depois disso, a solicitação será registrada.');
  }, { capture: true });

  // Matrículas das formações novas: a solicitação é registrada no servidor e fica pendente de validação.
  const supportedCourseRequests = new Set([
    'desenvolvimento-web-com-ia',
    'ia-aplicada-aos-negocios',
    'swiri-academy',
    'programacao-assistida-ia'
  ]);
  const requestedCourse = new URLSearchParams(location.search).get('curso');
  if (requestedCourse && supportedCourseRequests.has(requestedCourse)) {
    sessionStorage.setItem('lvc.pendingCourse', requestedCourse);
  }
  document.addEventListener('click', async event => {
    const trigger = event.target.closest('[data-lvc-enroll]');
    if (!trigger) return;
    const course = trigger.getAttribute('data-lvc-enroll');
    if (!supportedCourseRequests.has(course)) return;
    sessionStorage.setItem('lvc.pendingCourse', course);
    const user = await refresh();
    if (user) await finishEnrollment();
    else {
      if (!dlg.open) dlg.showModal();
      msg('Entre ou crie sua conta. Depois disso, a solicitação de matrícula será registrada.');
    }
  });

  // Do not call async Supabase methods from inside onAuthStateChange (avoids auth-lock deadlocks).
  const client = LVCPlatform.getClient();
  client.auth.onAuthStateChange((event, session) => {
    renderUser(session?.user || null);
    if (event === 'PASSWORD_RECOVERY') {
      $('lvcPassword').hidden = false;
      $('lvcPassword').value = '';
      $('lvcPassword').placeholder = 'Digite sua nova senha (mínimo de 10 caracteres)';
      $('lvcPassword').setAttribute('aria-label','Nova senha');
      $('lvcUpdatePassword').hidden = false;
      msg('Link de recuperação validado. Informe sua nova senha e salve.');
      if (!dlg.open) dlg.showModal();
    }
  });
  refresh().then(async user => {
    if (sessionStorage.getItem('lvc.pendingCourse')) {
      if (user) await finishEnrollment();
      else {
        if (!dlg.open) dlg.showModal();
        msg('Entre ou crie sua conta para concluir a solicitação de matrícula.');
      }
    }
  });
})();
