import { chromium } from 'playwright';
// Smoke QA: portal, learning routes, licensed resources and admin release-gate entry point.

const base = (process.env.LVC_PORTAL_URL || 'https://tecnologia.limavirtual.com.br/').replace(/\/$/, '') + '/';
const routes = [
  '',
  'cursos/desenvolvimento-web-com-ia-100h.html',
  'cursos/ia-aplicada-aos-negocios-40h.html',
  'cursos/swiri-academy-20h.html',
  'cursos/conteudos/desenvolvimento-web-com-ia-100h.html',
  'cursos/conteudos/ia-aplicada-aos-negocios-40h.html',
  'cursos/conteudos/swiri-academy-20h.html',
  'cursos/recursos/flashcards-ia-estendida-80h.html',
  'cursos/recursos/swiri-academy-20h-preview.html',
  'cursos/Programacao_Assistida_por_IA_100h.html',
  'cursos/Inteligencia_Artificial_Estendida_V5.9.html',
  'lvc-admin.html',
  'validar-certificado.html',
  'network/'
];

async function waitForDeployment() {
  let last;
  for (let i = 0; i < 24; i++) {
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(10000) });
      if (response.ok) return;
      last = new Error('HTTP ' + response.status);
    } catch (e) { last = e; }
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
  throw new Error('GitHub Pages indisponível após 120s: ' + (last?.message || 'sem resposta'));
}

await waitForDeployment();
const browser = await chromium.launch({ headless: true });
const failures = [];
const results = [];
try {
  for (const width of [1365, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on('pageerror', error => failures.push(width + 'px ' + page.url() + ': ' + error.message));
    const response = await page.goto(base, { waitUntil: 'domcontentloaded' });
    if (!response?.ok()) failures.push('Portal principal retornou HTTP ' + response?.status());
    await page.waitForTimeout(1200);
    const home = await page.evaluate(() => ({
      title: document.title,
      width: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
      courseLinks: ['desenvolvimento-web-com-ia','ia-aplicada-aos-negocios']
        .every(slug => document.querySelector('a[href*="?curso=' + slug + '"]')),
      accountButton: !!document.querySelector('#lvcAccountBtn'),
      flashcardsPublicLink: !!document.querySelector('a[href*="flashcards-ia-estendida-80h.html"]'),
      programacaoCheckout: !!document.querySelector('a[href="https://pay.kiwify.com.br/xSn8xG2"]'),
      swiriPreviewLink: !!document.querySelector('a[href*="swiri-academy-20h-preview.html"]'),
      flashcardsNavLink: !!document.querySelector('a[href*="flashcards-ia-estendida-80h.html"]')
    }));
    if (!home.title.includes('Lima Virtual')) failures.push('Título do portal incorreto.');
    if (home.width > home.viewport + 2) failures.push('Overflow horizontal no portal (' + width + 'px).');
    if (!home.courseLinks) failures.push('CTA de matrícula ausente no portal.');
    if (!home.accountButton) failures.push('Botão de conta ausente no portal.');
    if (home.flashcardsPublicLink) failures.push('Flashcards licenciados não podem estar expostos no catálogo público.');
    if (home.programacaoCheckout) failures.push('Programação Assistida não deve vender antes da homologação de autenticação e persistência server-side.');
    if (!home.swiriPreviewLink) failures.push('Link da prévia independente SWIRI ausente no catálogo.');
    await page.click('#lvcAccountBtn');
    await page.waitForSelector('#lvcAuthDialog[open]');
    const authControls = await page.evaluate(() => ({
      google: !!document.querySelector('#lvcGoogle'),
      reset: !!document.querySelector('#lvcReset'),
      updatePasswordHidden: document.querySelector('#lvcUpdatePassword')?.hidden === true,
      adminNavHidden: !document.querySelector('#lvcAdminNavLink')
    }));
    if (!authControls.google || !authControls.reset || !authControls.updatePasswordHidden || !authControls.adminNavHidden) {
      failures.push('Controles de autenticação/recuperação ou visibilidade administrativa incorretos.');
    }
    await page.click('#lvcReset');
    const resetMessage = await page.locator('#lvcAuthMsg').innerText();
    if (!resetMessage.includes('Informe seu e-mail')) failures.push('Validação de e-mail da recuperação de senha ausente.');
    let googleOAuth = 'not tested';
    if (width === 1365) {
      try {
        await page.click('#lvcGoogle');
        await page.waitForURL(url => url.hostname === 'accounts.google.com', { timeout: 15000 });
        const oauthText = await page.locator('body').innerText().catch(() => '');
        if (/redirect_uri_mismatch|OAuth client was not found|Error 400/i.test(oauthText)) {
          failures.push('Google OAuth redirecionou para uma página de erro de configuração.');
        }
        googleOAuth = 'redirected to Google';
      } catch (error) {
        googleOAuth = 'failed: ' + error.message;
        failures.push('Google OAuth não iniciou redirecionamento para accounts.google.com.');
      }
    }
    results.push({ route: '/', width, ...home, authControls, resetMessage, googleOAuth });
    await page.close();
  }

  for (const route of routes.slice(1)) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.on('pageerror', error => failures.push(route + ': ' + error.message));
    const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
    if (!response?.ok()) failures.push(route + ' retornou HTTP ' + response?.status());
    await page.waitForTimeout(900);
    const scriptSyntax = await page.evaluate(async () => {
      const errors = [];
      for (const [index, script] of [...document.scripts].entries()) {
        if (!script.src && script.textContent.trim()) {
          try { new Function(script.textContent); } catch (e) { errors.push('inline #' + index + ': ' + e.message); }
        }
        if (script.src && new URL(script.src).origin === location.origin && /lvc-.*\.js(?:\?|$)/i.test(script.src)) {
          try {
            const response = await fetch(script.src);
            if (!response.ok) throw new Error('HTTP ' + response.status);
            new Function(await response.text());
          } catch (e) { errors.push(script.src + ': ' + e.message); }
        }
      }
      return errors;
    });
    if (scriptSyntax.length) failures.push('Erro de sintaxe JavaScript em ' + route + ': ' + scriptSyntax.join('; '));
    const data = await page.evaluate(() => ({
      title: document.title,
      width: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
      guard: !!document.querySelector('#lvc-access-block'),
      signIn: !!document.querySelector('#login'),
      verifyForm: !!document.querySelector('#verifyForm'),
      courseQAButton: !!document.querySelector('#runCourseQA'),
      programContentLeak: document.documentElement.innerHTML.includes('Um aplicativo é um sistema que transforma entradas em resultados'),
      moduleSections: document.querySelectorAll('section.module').length,
      flashcards: document.querySelectorAll('details.card').length,
      bodyText: document.body.innerText.toLowerCase(),
      checkoutLinks: document.querySelectorAll('a[href*="kiwify.app"], a[href*="pay.kiwify.com.br"]').length,
      swiriPreviewLink: !!document.querySelector('a[href*="swiri-academy-20h-preview.html"]'),
      flashcardsNavLink: !!document.querySelector('a[href*="flashcards-ia-estendida-80h.html"]'),
      hasLiveRegion: !!document.querySelector('[aria-live="polite"], [role="status"]'),
      officialAssessment: !!document.querySelector('#lvcOfficialAssessment'),
      courseSignOut: !!document.querySelector('#courseSignOut'),
      courseAccessGuard: !!document.querySelector('#lvc-access-block'),
      networkAuth: !!document.querySelector('#auth'),
      networkAppHidden: document.querySelector('#app')?.classList.contains('hidden') === true,
      networkSignIn: !!document.querySelector('#signin'),
      networkGoogle: !!document.querySelector('#google')
    }));
    if (data.width > data.viewport + 2) failures.push('Overflow horizontal: ' + route);
    if (route.startsWith('cursos/conteudos/') && !data.guard) failures.push('A página protegida não exibiu bloqueio sem sessão: ' + route);
    if (route.includes('Programacao_Assistida') && data.programContentLeak) failures.push('Conteúdo integral da Programação está exposto no HTML público.');
    if (route === 'lvc-admin.html' && !data.signIn) failures.push('Login administrativo não encontrado.');
    if (route === 'lvc-admin.html' && !data.courseQAButton) failures.push('Botão de QA automático ausente no painel administrativo.');
    // The browser smoke targets the currently deployed production site, not this audit branch.
    // Branch-only Network auth markup is covered by p0-static-validation.yml until the branch is deployed to staging.
    // Keep the production route in the HTTP, JavaScript syntax and responsive checks above.
    if (route === 'validar-certificado.html' && !data.verifyForm) failures.push('Formulário de validação de certificado ausente.');
    if (route.endsWith('flashcards-ia-estendida-80h.html') && (data.flashcards !== 0 || !data.bodyText.includes('entre na inteligência artificial estendida'))) failures.push('Flashcards IA Estendida: conteúdo deve exigir sessão/licença ativa.');
    if (route.endsWith('Inteligencia_Artificial_Estendida_V5.9.html') && data.flashcardsNavLink) failures.push('Link de flashcards não deve aparecer no modo demonstração.');
    if (route.endsWith('flashcards-ia-estendida-80h.html') && !data.hasLiveRegion) failures.push('Flashcards: mensagens de estado precisam de região acessível.');
    if (route.endsWith('swiri-academy-20h-preview.html') && (data.moduleSections !== 5 || data.flashcards !== 8 || !data.bodyText.includes('prévia didática'))) failures.push('Prévia SWIRI: estrutura, cartões ou aviso de prévia inválidos.');
    if (route.endsWith('Programacao_Assistida_por_IA_100h.html')) {
      if (!data.courseSignOut) failures.push('Programação Assistida: botão Sair da conta ausente no cabeçalho do estudante.');
      if (!data.officialAssessment) failures.push('Programação Assistida: avaliações oficiais server-side não foram carregadas.');
      await page.locator('#lvc-access-block').waitFor({state:'visible',timeout:8000}).catch(()=>{});
      const guardCount = await page.locator('#lvc-access-block').count();
      if (!guardCount) failures.push('Programação Assistida: proteção por matrícula não foi exibida para visitante.');
      else await page.locator('#lvc-access-block').evaluate(el => el.remove()); // remove only in the isolated test browser after confirming the guard
      const moduleCards = await page.locator('#allModules article.module-card').count();
      if (moduleCards !== 10) failures.push('Programação Assistida: esperados 10 módulos visíveis, encontrados ' + moduleCards + '.');
      await page.locator('.navbtn[data-page="lab"]').click();
      const labSteps = await page.locator('#labSteps .lesson').count();
      const labHours = await page.locator('#labSteps .tag').allInnerTexts();
      if (labSteps !== 4 || labHours.map(x => Number(x.replace(/[^0-9]/g,''))).reduce((a,b)=>a+b,0) !== 20) failures.push('Programação Assistida: projeto final deve ter quatro entregas proporcionais e totalizar 20h.');
      await page.locator('.navbtn[data-page="portfolio"]').click();
      const projectFields = await page.locator('#projectName, #projectProblem, #projectFeatures, #projectTech, #projectTests').count();
      if (projectFields !== 5) failures.push('Programação Assistida: campos essenciais do portfólio final ausentes.');
      await page.locator('.navbtn[data-page="modules"]').click();
      for (let n = 1; n <= 10 && moduleCards === 10; n++) {
        await page.locator('#allModules [data-study-module="' + n + '"]').click();
        const lessonLength = await page.locator('#lessonPanel .learning-copy').innerText().then(t => t.length).catch(() => 0);
        if (lessonLength < 300) failures.push('Programação Assistida: conteúdo didático insuficiente no módulo ' + n + '.');
        await page.locator('[data-learning-tab="map"]').click();
        const branches = await page.locator('#lessonPanel .concept-map-branch').count();
        if (branches < 4) failures.push('Programação Assistida: mapa mental incompleto no módulo ' + n + '.');
        await page.locator('[data-learning-tab="flash"]').click();
        const flashcardFace = await page.locator('#lessonPanel .flashcard-face').count();
        if (flashcardFace !== 1) failures.push('Programação Assistida: cartão de revisão não renderizado no módulo ' + n + '.');
        await page.locator('[data-learning-tab="practice"]').click();
        const checks = await page.locator('#lessonPanel input[type="checkbox"]').count();
        if (checks < 3) failures.push('Programação Assistida: checklist de prática insuficiente no módulo ' + n + '.');
      }
    }
    if (route.endsWith('cursos/swiri-academy-20h.html') && (data.checkoutLinks !== 0 || !data.bodyText.includes('inscrições suspensas') || !data.swiriPreviewLink)) failures.push('SWIRI: checkout deve permanecer suspenso até o ambiente independente ser homologado.');
    results.push({ route, ...data });
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ base, results, failures }, null, 2));
if (failures.length) process.exit(1);
