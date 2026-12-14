(function(){'use strict';
 const nav=document.querySelector('.navlinks'); if(!nav||!window.LVCPlatform)return;
 const style=document.createElement('style');
 style.textContent=`
 .lvc-account-btn{border:1px solid #ffffff45!important;background:#ffffff12!important;color:#fff!important;border-radius:11px!important;padding:9px 13px!important;font-weight:800!important;cursor:pointer}
 .lvc-auth-dialog{padding:0;max-width:540px;width:min(540px,calc(100% - 24px));background:#fff;color:#18344a;border:0;border-radius:20px;box-shadow:0 24px 80px #0005}
 .lvc-auth-dialog .lvc-auth-body{padding:22px;display:grid;gap:12px;background:#fff;color:#18344a}
 .lvc-auth-dialog label{font-size:13px;font-weight:800;color:#38576b}
 .lvc-auth-dialog input{width:100%;min-height:48px;border:1px solid #cbd9e3;border-radius:11px;padding:12px;background:#fff!important;color:#18344a!important;-webkit-text-fill-color:#18344a!important;caret-color:#18344a;color-scheme:light;font:inherit}
 .lvc-auth-dialog input::placeholder{color:#748493;opacity:1}
 .lvc-auth-dialog .lvc-auth-actions{display:flex;gap:8px;flex-wrap:wrap}
 .lvc-auth-dialog .lvc-auth-msg{background:#f1f6fa;border-radius:10px;padding:11px;font-size:13px;color:#36566d;min-height:42px;overflow-wrap:anywhere}
 .lvc-auth-dialog .lvc-user-courses{font-size:13px;color:#526d80}
 .lvc-auth-dialog .lvc-google{background:#fff!important;color:#243746!important;border:1px solid #cbd9e3!important}
 .lvc-auth-dialog button:disabled{opacity:.6;cursor:wait}
 .lvc-enroll-status{padding:12px;border-radius:12px;background:#edf7f8;color:#1c5368;font-size:13px;margin:10px 0}
 `;
 document.head.appendChild(style);
 const btn=document.createElement('button');btn.type='button';btn.className='lvc-account-btn';btn.id='lvcAccountBtn';btn.textContent='Entrar / Minha conta';nav.prepend(btn);
 const dlg=document.createElement('dialog');dlg.id='lvcAuthDialog';dlg.className='lvc-auth-dialog';
 dlg.innerHTML=`
 <div class="modal-head"><h2>Portal do estudante</h2><p>Lima Virtual Cursos · Conta e matrícula</p></div>
 <div class="lvc-auth-body">
  <div id="lvcUserStatus" class="lvc-auth-msg" role="status">Entre ou crie sua conta para solicitar matrícula.</div>
  <label for="lvcFullName">Nome completo (para cadastro)</label><input id="lvcFullName" type="text" autocomplete="name" maxlength="120" placeholder="Seu nome completo">
  <label for="lvcEmail">E-mail</label><input id="lvcEmail" type="email" autocomplete="email" required maxlength="160" placeholder="voce@email.com">
  <label for="lvcPassword">Senha</label><input id="lvcPassword" type="password" autocomplete="current-password" minlength="10" maxlength="128" placeholder="Mínimo de 10 caracteres">
  <div class="lvc-auth-actions">
   <button class="btn blue" id="lvcSignIn" type="button">Entrar</button>
   <button class="btn enroll" id="lvcSignUp" type="button">Criar conta</button>
   <button class="btn lvc-google" id="lvcGoogle" type="button">Entrar com Google</button>
   <button class="btn blue" id="lvcReset" type="button">Recuperar senha</button>
   <button class="btn blue" id="lvcSignOut" type="button" hidden>Sair</button>
   <button class="btn blue" id="lvcClose" type="button">Fechar</button>
  </div>
  <div id="lvcAuthMsg" class="lvc-auth-msg" role="status" aria-live="polite"></div>
  <div id="lvcUserCourses" class="lvc-user-courses"></div>
  <a id="lvcAdminLink" href="lvc-admin.html" hidden>Console administrativa</a>
  <small style="color:#718596">A matrícula solicitada fica pendente até confirmação administrativa ou validação de pagamento. O acesso não é liberado pelo simples envio do formulário.</small>
 </div>`;
 document.body.appendChild(dlg);
 const $=id=>document.getElementById(id); let currentUser=null, busy=false;
 function msg(t){$('lvcAuthMsg').textContent=t||'';}
 function setBusy(v){busy=v;['lvcSignIn','lvcSignUp','lvcGoogle','lvcReset'].forEach(id=>$(id).disabled=v);}
 function friendly(e){const m=e?.message||String(e||'Erro desconhecido');return m.includes('Invalid login credentials')?'E-mail ou senha incorretos.':m.includes('Email not confirmed')?'Confirme seu e-mail antes de entrar.':m;}
 async function refresh(){
  try{
   currentUser=await LVCPlatform.getUser();
   $('lvcUserStatus').textContent=currentUser?'Conectado: '+(currentUser.email||'conta autenticada'):'Você ainda não entrou.';
   $('lvcSignOut').hidden=!currentUser;$('lvcSignIn').hidden=!!currentUser;$('lvcSignUp').hidden=!!currentUser;
   $('lvcGoogle').hidden=!!currentUser;$('lvcFullName').hidden=!!currentUser;
   $('lvcUserCourses').textContent='';
   if(currentUser){
    const c=LVCPlatform.getClient();
    const {data,error}=await c.from('lvc_enrollments').select('course_slug,status,expires_at').eq('user_id',currentUser.id);
    $('lvcUserCourses').textContent=!error&&data?.length?'Suas matrículas: '+data.map(x=>x.course_slug.replaceAll('-',' ')+' — '+x.status).join(' | '):'Nenhuma matrícula solicitada ainda.';
    try{if(await LVCPlatform.canAccess('inteligencia-artificial-estendida'))$('lvcUserCourses').textContent+=' · Inteligência Artificial Estendida — acesso ativo';}catch(e){}
    try{const {data:admin}=await c.rpc('lvc_is_admin');const al=$('lvcAdminLink');if(al)al.hidden=!admin;}catch(e){}
   }
   return currentUser;
  }catch(e){
   currentUser=null;$('lvcUserStatus').textContent='Serviço de autenticação indisponível: '+friendly(e);
   $('lvcSignIn').hidden=false;$('lvcSignUp').hidden=false;$('lvcGoogle').hidden=false;$('lvcFullName').hidden=false;
   return null;
  }
 }
 async function finishEnrollment(){
  const course=sessionStorage.getItem('lvc.pendingCourse');if(!course||!currentUser)return;
  try{const result=await LVCPlatform.requestEnrollment(course);sessionStorage.removeItem('lvc.pendingCourse');msg('Solicitação registrada: '+course+'. Situação: '+(result?.status||'pendente')+'. O acesso será liberado após validação.');await refresh();}
  catch(e){msg('Não foi possível solicitar matrícula: '+friendly(e));}
 }
 btn.addEventListener('click',async()=>{await refresh();if(!dlg.open)dlg.showModal();});
 $('lvcClose').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
 $('lvcSignIn').addEventListener('click',async()=>{
  if(busy)return;try{setBusy(true);msg('Validando acesso...');const {data,error}=await LVCPlatform.getClient().auth.signInWithPassword({email:$('lvcEmail').value.trim(),password:$('lvcPassword').value});if(error)throw error;currentUser=data.user;await refresh();await finishEnrollment();msg('Sessão iniciada.');}
  catch(e){msg('Falha no acesso: '+friendly(e));}finally{setBusy(false);}
 });
 $('lvcSignUp').addEventListener('click',async()=>{
  if(busy)return;try{const name=$('lvcFullName').value.trim(),email=$('lvcEmail').value.trim(),password=$('lvcPassword').value;
   if(name.length<3)throw Error('Informe seu nome completo (mínimo de 3 caracteres).');
   if(!email)throw Error('Informe um e-mail válido.');
   if(password.length<10)throw Error('Use uma senha com pelo menos 10 caracteres.');
   setBusy(true);msg('Criando sua conta...');const {data,error}=await LVCPlatform.getClient().auth.signUp({email,password,options:{data:{full_name:name,name:name},emailRedirectTo:location.origin+location.pathname}});
   if(error)throw error;
   if(data.session){currentUser=data.user;await refresh();await finishEnrollment();msg('Conta criada e sessão iniciada.');}
   else msg('Conta criada. Confirme o e-mail recebido e depois entre para concluir a solicitação de matrícula.');
  }catch(e){msg('Não foi possível criar a conta: '+friendly(e));}finally{setBusy(false);}
 });
 $('lvcGoogle').addEventListener('click',async()=>{
  if(busy)return;try{setBusy(true);msg('Redirecionando para autenticação Google...');const {error}=await LVCPlatform.getClient().auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});if(error)throw error;}
  catch(e){msg('Falha no acesso com Google: '+friendly(e));setBusy(false);}
 });
 $('lvcReset').addEventListener('click',async()=>{
  if(busy)return;try{const email=$('lvcEmail').value.trim();if(!email)throw Error('Informe seu e-mail.');setBusy(true);const {error}=await LVCPlatform.getClient().auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw error;msg('Se o e-mail estiver cadastrado, será enviado um link de recuperação.');}
  catch(e){msg('Falha ao solicitar recuperação: '+friendly(e));}finally{setBusy(false);}
 });
 $('lvcSignOut').addEventListener('click',async()=>{try{const {error}=await LVCPlatform.getClient().auth.signOut();if(error)throw error;currentUser=null;await refresh();msg('Você saiu da conta.');}catch(e){msg(friendly(e));}});
 const form=$('enrollForm');if(form)form.addEventListener('submit',async e=>{e.preventDefault();e.stopImmediatePropagation();const course=$('enrollCourse')?.value;if(course)sessionStorage.setItem('lvc.pendingCourse',course);await refresh();if(currentUser){await finishEnrollment();return;}if(!dlg.open)dlg.showModal();msg('Entre ou crie uma conta. Depois disso, a solicitação será registrada.');},{capture:true});
 // A ausência de sessão é normal; atualiza estado após callbacks de OAuth, login e logout.
 const client=LVCPlatform.getClient();
 client.auth.onAuthStateChange((event,session)=>{currentUser=session?.user||null;queueMicrotask(()=>refresh());});
 refresh();
})();