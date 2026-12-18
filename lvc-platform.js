/* Lima Virtual Cursos — Supabase adapter 1.4.0 */
(function () {
  'use strict';
  const cfg = window.LVC_PLATFORM_CONFIG || {};
  let client = null;

  function getClient() {
    if (client) return client;
    if (!window.supabase || !cfg.supabaseUrl || !cfg.supabasePublishableKey) {
      throw new Error('Configuração Supabase ausente. Verifique lvc-config.js e a biblioteca Supabase.');
    }
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce'
      }
    });
    return client;
  }

  async function getSession() {
    const { data, error } = await getClient().auth.getSession();
    if (error) throw error;
    return data && data.session ? data.session : null;
  }

  async function getUser() {
    const session = await getSession();
    if (!session) return null;
    // Use the authenticated session user for UI state; server validates JWT/RLS on protected operations.
    return session.user || null;
  }

  async function requestEnrollment(courseSlug) {
    if (courseSlug === 'inteligencia-artificial-estendida' && await canAccess(courseSlug)) {
      return { course_slug: courseSlug, status: 'active', source: 'existing_iae_entitlement' };
    }
    const { data, error } = await getClient().rpc('lvc_request_enrollment', { p_course_slug: courseSlug });
    if (error) throw error;
    return Array.isArray(data) ? data[0] || null : data;
  }

  async function getEnrollment(courseSlug) {
    const user = await getUser();
    if (!user) return null;
    const { data, error } = await getClient().from('lvc_enrollments')
      .select('id,course_slug,status,expires_at,activated_at')
      .eq('user_id', user.id).eq('course_slug', courseSlug).maybeSingle();
    if (error) throw error;
    return data;
  }

  let adminAccessCache = { userId: null, value: false, checkedAt: 0 };
  async function isAdmin() {
    const user = await getUser();
    if (!user) { adminAccessCache = { userId: null, value: false, checkedAt: 0 }; return false; }
    const now = Date.now();
    if (adminAccessCache.userId === user.id && now - adminAccessCache.checkedAt < 60000) return adminAccessCache.value;
    try {
      const { data, error } = await getClient().rpc('lvc_is_admin');
      if (error) throw error;
      adminAccessCache = { userId: user.id, value: data === true, checkedAt: now };
      return adminAccessCache.value;
    } catch (_) {
      adminAccessCache = { userId: user.id, value: false, checkedAt: now };
      return false;
    }
  }

  async function canAccess(courseSlug) {
    const user = await getUser();
    if (!user) return false;
    // Access is granted only by the server-side RPC backed by lvc_admins.
    // Never trust a browser email or user-editable metadata for authorization.
    if (await isAdmin()) return true;
    if (courseSlug === 'inteligencia-artificial-estendida') {
      const { data, error } = await getClient().rpc('iae_my_access');
      if (error) return false;
      return !!(data?.active || data?.has_access || data?.status === 'active' ||
        (Array.isArray(data) && data.some(x => x.active || x.status === 'active')));
    }
    const enrollment = await getEnrollment(courseSlug);
    return !!enrollment && ['active', 'completed'].includes(enrollment.status) &&
      (!enrollment.expires_at || new Date(enrollment.expires_at) > new Date());
  }

  async function loadProgress(courseSlug) {
    const user = await getUser();
    if (!user) return null;
    const { data, error } = await getClient().from('lvc_progress')
      .select('state,completion_percent,revision,updated_at')
      .eq('user_id', user.id).eq('course_slug', courseSlug).maybeSingle();
    if (error) throw error;
    return data;
  }

  async function saveProgress(courseSlug, state, percent) {
    const { data, error } = await getClient().rpc('lvc_save_progress', {
      p_course_slug: courseSlug, p_state: state,
      p_completion_percent: Math.max(0, Math.min(100, Math.round(percent || 0)))
    });
    if (error) throw error;
    return data;
  }

  async function requestCertificate(courseSlug, fullName) {
    const { data, error } = await getClient().rpc('lvc_request_certificate', {
      p_course_slug: courseSlug, p_full_name: fullName
    });
    if (error) throw error;
    return data;
  }

  async function verifyCertificate(code) {
    const { data, error } = await getClient().rpc('lvc_verify_certificate', { p_code: String(code || '').trim() });
    if (error) throw error;
    return Array.isArray(data) ? data[0] || null : data || null;
  }

  function showCourseGuard(courseSlug) {
    if (!cfg.requireEnrollment) return Promise.resolve({ enforced: false, allowed: true });
    return (async () => {
      let allowed = false, errorMessage = '';
      try { allowed = await canAccess(courseSlug); }
      catch (e) { errorMessage = e?.message || 'serviço de autenticação indisponível'; }
      if (allowed) return { enforced: true, allowed: true };
      if (!document.getElementById('lvc-access-block')) {
        const d = document.createElement('div');
        d.id = 'lvc-access-block';
        d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
        d.style.cssText = 'position:fixed;inset:0;z-index:999999;background:#071a2ef2;color:#fff;display:grid;place-items:center;padding:22px;font:16px/1.6 system-ui';
        const panel = document.createElement('div');
        panel.style.cssText = 'max-width:520px;background:#102b45;border:1px solid #3e718d;border-radius:22px;padding:28px;text-align:center';
        const heading = document.createElement('h2');
        heading.textContent = 'Acesso ao curso';
        const description = document.createElement('p');
        description.textContent = 'Entre com sua conta Lima Virtual Cursos e confirme sua matrícula para acessar o ambiente completo.';
        const portalLink = document.createElement('a');
        const portalTarget = new URL(cfg.portalUrl || '../index.html', location.href);
        portalTarget.searchParams.set('curso', courseSlug);
        portalLink.href = portalTarget.href;
        portalLink.textContent = 'Ir ao portal e solicitar matrícula';
        portalLink.style.cssText = 'display:inline-block;background:#e7c16f;color:#10243a;border-radius:12px;padding:12px 18px;font-weight:800;text-decoration:none';
        panel.append(heading, description, portalLink);
        if (errorMessage) {
          const warning = document.createElement('p');
          warning.style.cssText = 'font-size:11px;color:#f4c7a1';
          warning.textContent = 'Verificação temporariamente indisponível. O acesso permanece bloqueado por segurança.';
          panel.appendChild(warning);
        }
        d.appendChild(panel);
        document.body.appendChild(d);
      }
      return { enforced: true, allowed: false, error: errorMessage || undefined };
    })();
  }

  window.LVCPlatform = { getClient, getSession, getUser, isAdmin, requestEnrollment, getEnrollment,
    canAccess, loadProgress, saveProgress, requestCertificate, verifyCertificate, showCourseGuard, config: cfg };
})();
