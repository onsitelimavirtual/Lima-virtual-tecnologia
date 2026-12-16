/* Lima Virtual Cursos — runtime de aprendizagem autenticado 1.0.0 */
(function(){
 'use strict';
 const script=document.currentScript;
 const courseSlug=script?.dataset.courseSlug;
 const courseTitle=script?.dataset.courseTitle||document.title;
 const modules=[...document.querySelectorAll('details.module[data-module-no]')];
 const main=document.querySelector('main');
 if(!courseSlug||!main||!window.LVCPlatform){console.error('LVC course runtime: configuração ausente.');return;}
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const portal=(window.LVCPlatform.config.portalUrl||'../../index.html').replace(/\/$/,'')+'/';
 const bar=document.createElement('section');bar.className='lvc-learning-status';bar.setAttribute('aria-live','polite');
 bar.innerHTML='<div class="lvc-status-row"><strong>Meu percurso</strong><span id="lvcPercent">0%</span></div><div class="lvc-track"><span id="lvcTrack"></span></div><p id="lvcStatusText">Validando matrícula e preparando seu ambiente...</p>';
 main.prepend(bar);
 const status=(msg)=>{const el=document.getElementById('lvcStatusText');if(el)el.textContent=msg;};
 let user=null,progress=null,finalLoaded=false;
 function setProgress(p){const pct=Math.max(0,Math.min(100,Number(p)||0));document.getElementById('lvcPercent').textContent=pct+'%';document.getElementById('lvcTrack').style.width=pct+'%';}
 function safeContent(html){
  const holder=document.createElement('div');holder.innerHTML=String(html||'');
  holder.querySelectorAll('script,iframe,object,embed,form,style,link,meta,base').forEach(n=>n.remove());
  holder.querySelectorAll('*').forEach(el=>[...el.attributes].forEach(a=>{
   if(/^on/i.test(a.name)||((a.name==='href'||a.name==='src')&&/^\s*javascript:/i.test(a.value)))el.removeAttribute(a.name);
  }));
  return holder;
 }
 function updateProgressFrom(result){if(result?.completion_percent!==undefined)setProgress(result.completion_percent);}
 async function getProgress(){progress=await window.LVCPlatform.loadProgress(courseSlug);setProgress(progress?.completion_percent||0);return progress;}
 function renderModuleQuiz(mod,payload){
  const host=mod.querySelector('.inside');
  const box=document.createElement('section');box.className='lvc-assessment';
  const questions=Array.isArray(payload.questions)?payload.questions:[];
  box.innerHTML='<h3>Verificação de aprendizagem</h3><p>Responda às três questões. A aprovação do módulo exige pelo menos 67%. Você pode revisar o conteúdo e tentar novamente.</p>';
  if(payload.completed){const badge=document.createElement('p');badge.className='lvc-passed';badge.textContent='✓ Módulo aprovado · melhor resultado: '+payload.best_score+'%';box.appendChild(badge);}
  const form=document.createElement('form');form.className='lvc-quiz-form';
  questions.forEach((q,i)=>{
   const field=document.createElement('fieldset');field.className='lvc-question';
   const legend=document.createElement('legend');legend.textContent=(i+1)+'. '+q.prompt;field.appendChild(legend);
   (q.options||[]).forEach((option,j)=>{
    const label=document.createElement('label');label.className='lvc-option';
    label.innerHTML='<input type="radio" name="q'+i+'" value="'+j+'"><span>'+esc(option)+'</span>';
    field.appendChild(label);
   });
   form.appendChild(field);
  });
  const submit=document.createElement('button');submit.type='submit';submit.className='lvc-submit';submit.textContent='Enviar respostas do módulo';
  const feedback=document.createElement('p');feedback.className='lvc-feedback';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
  form.append(submit,feedback);box.appendChild(form);host.appendChild(box);
  form.addEventListener('submit',async e=>{
   e.preventDefault();if(submit.disabled)return;
   const answers=[];
   for(let i=0;i<questions.length;i++){
    const chosen=form.querySelector('input[name="q'+i+'"]:checked');
    if(!chosen){feedback.textContent='Responda a todas as questões antes de enviar.';return;}
    answers.push({question_id:questions[i].id,selected_index:Number(chosen.value)});
   }
   submit.disabled=true;feedback.textContent='Corrigindo e registrando sua tentativa...';
   try{
    const {data,error}=await window.LVCPlatform.getClient().rpc('lvc_submit_module_assessment',{p_course_slug:courseSlug,p_module_no:Number(mod.dataset.moduleNo),p_answers:answers});
    if(error)throw error;
    feedback.textContent=data.feedback+' Resultado: '+data.correct+'/'+data.total+' ('+data.score+'%).';
    if(data.passed){let b=box.querySelector('.lvc-passed');if(!b){b=document.createElement('p');b.className='lvc-passed';box.insertBefore(b,form);}b.textContent='✓ Módulo aprovado · resultado desta tentativa: '+data.score+'%';}
    updateProgressFrom(data);await getProgress();
    if(Number(progress?.completion_percent)>=90)await loadFinalAssessment();
    status('Progresso sincronizado com sua conta. '+data.completed_modules+' de '+data.module_count+' módulos aprovados.');
   }catch(err){feedback.textContent='Não foi possível registrar: '+(err.message||'erro de conexão.');}
   finally{submit.disabled=false;}
  });
 }
 async function loadModule(mod){
  const moduleNo=Number(mod.dataset.moduleNo);
  const host=mod.querySelector('[data-module-content]');
  try{
   const {data,error}=await window.LVCPlatform.getClient().rpc('lvc_get_module_assessment',{p_course_slug:courseSlug,p_module_no:moduleNo});
   if(error)throw error;
   if(!data)throw new Error('Conteúdo do módulo indisponível.');
   if(host){const safe=safeContent(data.content_html);host.replaceChildren(...safe.childNodes);}
   renderModuleQuiz(mod,data);
   if(data.completed&&!mod.querySelector('.lvc-passed')){const b=document.createElement('p');b.className='lvc-passed';b.textContent='✓ Módulo aprovado · melhor resultado: '+data.best_score+'%';mod.querySelector('.inside').appendChild(b);}
  }catch(err){if(host)host.textContent='Não foi possível carregar este módulo: '+(err.message||'verifique sua matrícula e tente novamente.');}
 }
 function renderCertificate(){
  const section=document.getElementById('lvc-certificate');
  section.innerHTML='<h2>Certificação</h2><p>Todos os módulos e a avaliação final foram aprovados. Solicite a emissão oficial; o pedido será analisado pela administração acadêmica.</p><label for="lvcCertName">Nome completo para o certificado</label><input id="lvcCertName" maxlength="120" autocomplete="name" placeholder="Seu nome completo"><button class="lvc-submit" id="lvcCertRequest" type="button">Solicitar certificado oficial</button><p id="lvcCertFeedback" role="status" aria-live="polite"></p>';
  const nameField=document.getElementById('lvcCertName');
  nameField.value=user?.user_metadata?.full_name||user?.user_metadata?.name||'';
  document.getElementById('lvcCertRequest').addEventListener('click',async()=>{
   const name=nameField.value.trim(),btn=document.getElementById('lvcCertRequest'),msg=document.getElementById('lvcCertFeedback');
   if(name.length<3){msg.textContent='Informe seu nome completo.';return;}
   btn.disabled=true;msg.textContent='Registrando solicitação...';
   try{const req=await window.LVCPlatform.requestCertificate(courseSlug,name);msg.textContent='Solicitação registrada. Protocolo: '+req.id+'. A emissão depende da conferência administrativa.';btn.textContent='Solicitação registrada';}
   catch(e){msg.textContent='Não foi possível solicitar: '+(e.message||'verifique seu progresso e matrícula.');btn.disabled=false;}
  });
 }
 async function loadFinalAssessment(){
  if(finalLoaded)return;finalLoaded=true;
  const section=document.getElementById('lvc-final-assessment');
  if(Number(progress?.completion_percent)>=100){section.innerHTML='<h2>Avaliação final</h2><p class="lvc-passed">✓ Avaliação final aprovada. Seu progresso acadêmico está completo.</p>';renderCertificate();return;}
  section.innerHTML='<h2>Avaliação final integradora</h2><p>Após concluir todos os módulos, responda a dez questões selecionadas do conteúdo do curso. Aprovação mínima: 70%.</p><p>Carregando avaliação...</p>';
  try{
   const {data,error}=await window.LVCPlatform.getClient().rpc('lvc_get_final_assessment',{p_course_slug:courseSlug});
   if(error)throw error;
   const questions=data?.questions||[];if(questions.length!==10)throw new Error('A avaliação final não retornou dez questões.');
   section.innerHTML='<h2>Avaliação final integradora</h2><p>Dez questões · nota mínima 70%. A tentativa é corrigida pelo servidor.</p>';
   const form=document.createElement('form');form.className='lvc-quiz-form';
   questions.forEach((q,i)=>{
    const field=document.createElement('fieldset');field.className='lvc-question';
    const legend=document.createElement('legend');legend.textContent=(i+1)+'. '+q.prompt;field.appendChild(legend);
    (q.options||[]).forEach((opt,j)=>{const label=document.createElement('label');label.className='lvc-option';label.innerHTML='<input type="radio" name="final'+i+'" value="'+j+'"><span>'+esc(opt)+'</span>';field.appendChild(label);});
    form.appendChild(field);
   });
   const btn=document.createElement('button');btn.type='submit';btn.className='lvc-submit';btn.textContent='Enviar avaliação final';
   const feedback=document.createElement('p');feedback.className='lvc-feedback';feedback.setAttribute('role','status');form.append(btn,feedback);section.appendChild(form);
   form.addEventListener('submit',async e=>{
    e.preventDefault();const answers=[];
    for(let i=0;i<questions.length;i++){const c=form.querySelector('input[name="final'+i+'"]:checked');if(!c){feedback.textContent='Responda a todas as questões.';return;}answers.push({question_id:questions[i].id,selected_index:Number(c.value)});}
    btn.disabled=true;feedback.textContent='Corrigindo avaliação...';
    try{
     const {data,error}=await window.LVCPlatform.getClient().rpc('lvc_submit_final_assessment',{p_course_slug:courseSlug,p_answers:answers});
     if(error)throw error;feedback.textContent=data.feedback+' Resultado: '+data.correct+'/'+data.total+' ('+data.score+'%).';
     await getProgress();
     if(data.passed){section.querySelector('form').remove();const p=document.createElement('p');p.className='lvc-passed';p.textContent='✓ Avaliação final aprovada. Você concluiu os requisitos acadêmicos.';section.appendChild(p);renderCertificate();}
     else{btn.disabled=false;const retry=document.createElement('button');retry.type='button';retry.className='lvc-submit';retry.textContent='Gerar nova tentativa';retry.addEventListener('click',()=>{finalLoaded=false;loadFinalAssessment();});section.appendChild(retry);}
    }catch(err){feedback.textContent='Não foi possível registrar: '+(err.message||'erro de conexão.');btn.disabled=false;}
   });
  }catch(err){section.innerHTML='<h2>Avaliação final integradora</h2><p>'+esc(err.message||'A avaliação final estará disponível após a conclusão dos módulos.')+'</p>';finalLoaded=false;}
 }
 async function init(){
  try{
   const guard=await window.LVCPlatform.showCourseGuard(courseSlug);
   if(guard?.allowed===false){
    const link=document.querySelector('#lvc-access-block a');
    if(link)link.href=portal+'?curso='+encodeURIComponent(courseSlug);
    status('Acesso completo condicionado à matrícula ativa. Use o portal para solicitar ou consultar sua matrícula.');
    return;
   }
   user=await window.LVCPlatform.getUser();
   if(!user){status('Entre no portal para sincronizar seu percurso.');return;}
   await getProgress();
   const count=modules.length;
   const final=document.createElement('section');final.id='lvc-final-assessment';final.className='lvc-final';main.appendChild(final);
   const cert=document.createElement('section');cert.id='lvc-certificate';cert.className='lvc-final';main.appendChild(cert);
   await Promise.all(modules.map(loadModule));
   await getProgress();
   const done=modules.filter(m=>m.querySelector('.lvc-passed')).length;
   status('Conta autenticada. '+done+' de '+count+' módulos aprovados. O progresso é sincronizado no servidor.');
   if(Number(progress?.completion_percent)>=90)await loadFinalAssessment();
  }catch(err){status('Falha ao inicializar o ambiente: '+(err.message||'tente recarregar a página.'));}
 }
 init();
})();