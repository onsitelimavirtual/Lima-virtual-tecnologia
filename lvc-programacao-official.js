/* Avaliação oficial server-side — Programação Assistida por IA */
(function(){
 'use strict';
 const COURSE='programacao-assistida-ia';
 const host=document.createElement('section');
 host.id='lvcOfficialAssessment';host.className='panel';
 host.innerHTML='<div class="sectionhead"><div><span class="eyebrow">HOMOLOGAÇÃO ACADÊMICA</span><h2>Avaliações oficiais e certificação</h2></div></div><p id="lvcOfficialStatus" role="status" aria-live="polite">Validando matrícula e carregando o conteúdo seguro...</p><div id="lvcOfficialModules"></div><div id="lvcOfficialFinal"></div><div id="lvcOfficialCertificate"></div>';
 const main=document.querySelector('main');
 if(main)main.appendChild(host);
 const $=id=>document.getElementById(id);
 const status=t=>{if($('lvcOfficialStatus'))$('lvcOfficialStatus').textContent=t;};
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const client=()=>LVCPlatform.getClient();
 let payloads=[],user=null,progress=null;
 function updateProgress(){const p=Math.max(0,Math.min(100,Number(progress?.completion_percent)||0));let el=$('lvcOfficialProgress');if(!el){el=document.createElement('p');el.id='lvcOfficialProgress';el.className='notice';}$('lvcOfficialStatus').after(el);el.textContent='Conclusão acadêmica validada pelo servidor: '+p+'%. Os módulos aprovados representam até 90%; a avaliação final aprovada completa 100%.';}
 function quizForm(payload,kind,moduleNo){
  const form=document.createElement('form');form.className='lvc-official-form';
  const questions=payload.questions||[];
  questions.forEach((q,i)=>{
   const field=document.createElement('fieldset');field.className='question';
   const legend=document.createElement('legend');legend.textContent=(i+1)+'. '+q.prompt;field.appendChild(legend);
   (q.options||[]).forEach((opt,j)=>{
    const label=document.createElement('label');label.className='option';
    const input=document.createElement('input');input.type='radio';input.name='q'+i;input.value=String(j);
    const span=document.createElement('span');span.textContent=opt;
    label.append(input,span);field.appendChild(label);
   });
   form.appendChild(field);
  });
  const button=document.createElement('button');button.type='submit';button.className='btn';button.textContent=kind==='final'?'Enviar avaliação final':'Enviar avaliação oficial';
  const feedback=document.createElement('p');feedback.className='notice';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
  form.append(button,feedback);
  form.addEventListener('submit',async event=>{
   event.preventDefault();
   const answers=[];
   for(let i=0;i<questions.length;i++){
    const selected=form.querySelector('input[name="q'+i+'"]:checked');
    if(!selected){feedback.textContent='Responda todas as questões antes de enviar.';return;}
    answers.push({question_id:questions[i].id,selected_index:Number(selected.value)});
   }
   button.disabled=true;feedback.textContent='Corrigindo no servidor...';
   try{
    const call=kind==='final'
     ?await client().rpc('lvc_submit_final_assessment',{p_course_slug:COURSE,p_answers:answers})
     :await client().rpc('lvc_submit_module_assessment',{p_course_slug:COURSE,p_module_no:moduleNo,p_answers:answers});
    if(call.error)throw call.error;
    feedback.textContent=call.data.feedback+' Nota: '+call.data.score+'%.';
    if(kind==='final'&&call.data.passed){await refreshProgress();renderCertificate();}
    else if(kind==='module'){await refreshModules();await refreshProgress();if(payloads.every(x=>x.completed))await loadFinal();}
    else {button.disabled=false;}
   }catch(error){feedback.textContent='Não foi possível registrar a avaliação: '+(error.message||'erro inesperado.');button.disabled=false;}
  });
  return form;
 }
 async function refreshProgress(){progress=await LVCPlatform.loadProgress(COURSE);updateProgress();}
 async function refreshModules(){
  const responses=await Promise.all(Array.from({length:10},(_,i)=>client().rpc('lvc_get_module_assessment',{p_course_slug:COURSE,p_module_no:i+1})));
  payloads=responses.map((response,i)=>{if(response.error)throw response.error;if(!response.data?.content_json)throw new Error('Conteúdo privado do módulo '+(i+1)+' indisponível.');return response.data;});
  modules=payloads.map(x=>x.content_json);
  if(typeof renderModuleCards==='function'){renderModuleCards('homeModules');renderModules();renderLab();renderQuiz();loadProject();updateStats();}
  const list=$('lvcOfficialModules');list.replaceChildren();
  payloads.forEach((p,i)=>{
   const details=document.createElement('details');details.className='official-assessment';
   const summary=document.createElement('summary');summary.textContent='Módulo '+(i+1)+' — '+p.title+(p.completed?' · APROVADO ('+p.best_score+'%)':' · avaliação pendente');
   details.appendChild(summary);
   const intro=document.createElement('p');intro.textContent='Leia o conteúdo do módulo na trilha acima e responda à avaliação. Aprovação mínima: 67%.';details.appendChild(intro);
   if(p.completed){const passed=document.createElement('p');passed.className='success';passed.textContent='✓ Aprovado. Melhor resultado: '+p.best_score+'%.';details.appendChild(passed);}
   details.appendChild(quizForm(p,'module',p.module_no));list.appendChild(details);
  });
  status(payloads.filter(x=>x.completed).length+' de 10 módulos aprovados. Progresso e avaliações registrados na sua conta.');
 }
 async function loadFinal(){
  const section=$('lvcOfficialFinal');section.replaceChildren();
  const title=document.createElement('h3');title.textContent='Avaliação final integradora';section.appendChild(title);
  if(progress?.state?.finalAssessment?.passed){const ok=document.createElement('p');ok.className='success';ok.textContent='✓ Avaliação final aprovada. Conclusão acadêmica: 100%.';section.appendChild(ok);renderCertificate();return;}
  const intro=document.createElement('p');intro.textContent='Dez questões selecionadas do conteúdo do curso. Aprovação mínima: 70%. A correção ocorre no servidor.';section.appendChild(intro);
  const {data,error}=await client().rpc('lvc_get_final_assessment',{p_course_slug:COURSE});
  if(error)throw error;
  if(!data?.questions||data.questions.length!==10)throw new Error('A avaliação final não retornou dez questões.');
  section.appendChild(quizForm(data,'final'));
 }
 function renderCertificate(){
  const section=$('lvcOfficialCertificate');section.replaceChildren();
  const title=document.createElement('h3');title.textContent='Solicitar certificado oficial';section.appendChild(title);
  const intro=document.createElement('p');intro.textContent='Os dez módulos e a avaliação final foram aprovados. A emissão depende de conferência administrativa.';section.appendChild(intro);
  const label=document.createElement('label');label.textContent='Nome completo no certificado';label.htmlFor='lvcOfficialName';section.appendChild(label);
  const input=document.createElement('input');input.id='lvcOfficialName';input.maxLength=120;input.value=user?.user_metadata?.full_name||user?.user_metadata?.name||'';input.autocomplete='name';section.appendChild(input);
  const button=document.createElement('button');button.type='button';button.className='btn';button.textContent='Solicitar emissão oficial';section.appendChild(button);
  const msg=document.createElement('p');msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');section.appendChild(msg);
  button.addEventListener('click',async()=>{
   if(input.value.trim().length<3){msg.textContent='Informe seu nome completo.';return;}
   button.disabled=true;msg.textContent='Registrando solicitação...';
   try{const result=await LVCPlatform.requestCertificate(COURSE,input.value.trim());msg.textContent='Solicitação registrada. Protocolo: '+result.id+'. Acompanhe a análise pela administração acadêmica.';}
   catch(e){msg.textContent='Não foi possível solicitar: '+(e.message||'verifique os requisitos.');button.disabled=false;}
  });
 }
 async function init(){
  try{
   const guard=await LVCPlatform.showCourseGuard(COURSE);
   if(guard?.allowed===false){status('O conteúdo e as avaliações oficiais permanecem bloqueados até a confirmação da matrícula.');return;}
   user=await LVCPlatform.getUser();if(!user){status('Entre na sua conta Lima Virtual para carregar o conteúdo privado.');return;}
   await refreshModules();await refreshProgress();
   if(payloads.every(x=>x.completed))await loadFinal();
   if(progress?.state?.finalAssessment?.passed)renderCertificate();
   const css=document.createElement('style');css.textContent='.official-assessment{border:1px solid #dce5ec;border-radius:12px;padding:14px;margin:12px 0}.official-assessment summary{cursor:pointer;font-weight:800}.lvc-official-form .question{border:1px solid #dce5ec;border-radius:10px;padding:12px;margin:12px 0}.lvc-official-form .option{display:flex;gap:8px;align-items:flex-start;margin:8px 0}.lvc-official-form .option input{width:auto;margin-top:5px}.lvc-official-form .option span{display:inline}.lvc-official-form button:disabled{opacity:.6}#lvcOfficialCertificate input{display:block;width:100%;max-width:480px;padding:12px;border:1px solid #cbd9e3;border-radius:9px;margin:8px 0 12px}';document.head.appendChild(css);
  }catch(e){status('Não foi possível preparar a trilha oficial: '+(e.message||'erro inesperado.'));}
 }
 init();
})();