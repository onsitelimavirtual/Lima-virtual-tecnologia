/* Academia Lima Virtual — Apoio de aprendizagem 2.0 */
(() => {
'use strict';
const modules=[...document.querySelectorAll('.module')];
if(!modules.length||document.getElementById('apoio-aprendizagem'))return;
const style=document.createElement('style');
style.textContent='.learning-tools{margin-top:18px;padding:15px;border:1px solid #55dcd455;border-radius:14px;background:#0a2036}.learning-tools h4{margin:0 0 10px;color:#a9e9e4;font-size:14px}.learning-tools .tools-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.learning-tools .mindmap{width:100%;height:auto;display:block;background:#0d2943;border-radius:10px}.learning-tools .mindmap text{font:600 11px system-ui;fill:#eaf6fb}.learning-tools .mindmap .center{fill:#174c66;stroke:#6ce0d7;stroke-width:1.5}.learning-tools .mindmap .branch{fill:#183b59;stroke:#6caeb8;stroke-width:1}.learning-tools .mindmap line{stroke:#76cfc9;stroke-width:1.5}.flashcard{min-height:150px;border:1px solid #ffffff2a;border-radius:12px;padding:14px;background:#102d49;display:flex;flex-direction:column;justify-content:space-between}.flashcard .question{font-weight:800;color:#f4d99e}.flashcard .answer{color:#d1e0eb;margin-top:10px}.flashcard .answer[hidden]{display:none}.flashcard-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px}.flashcard-controls button{font:700 12px system-ui;padding:8px 11px;border-radius:8px;border:1px solid #69d9d255;background:#153c58;color:#effaff;cursor:pointer}.flashcard-controls button:focus-visible{outline:3px solid #f0cf82;outline-offset:2px}.flashcard-count,.learning-note{color:#9fb8c9;font-size:12px}.learning-note{margin:9px 0 0}@media(max-width:700px){.learning-tools .tools-grid{grid-template-columns:1fr}}';
document.head.append(style);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=(s,n)=>s.length>n?s.slice(0,n-1).trim()+'…':s;
modules.forEach((module,index)=>{
const title=module.querySelector('h3')?.textContent.trim()||('Módulo '+(index+1));
const bullets=[...module.querySelectorAll('ul li')].map(li=>li.textContent.trim()).filter(Boolean).slice(0,6);
if(!bullets.length)return;
const cx=180,cy=105,radius=78,nodes=bullets.slice(0,4);
const svgNodes=nodes.map((label,i)=>{
const angle=(-Math.PI/2)+(2*Math.PI*i/nodes.length),x=cx+radius*Math.cos(angle),y=cy+radius*Math.sin(angle);
return '<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'"/><rect class="branch" x="'+(x-65)+'" y="'+(y-17)+'" width="130" height="34" rx="8"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle">'+esc(short(label,25))+'</text>';
}).join('');
const map='<svg class="mindmap" viewBox="0 0 360 210" role="img" aria-label="Mapa conceitual do módulo '+(index+1)+': '+esc(title)+'"><title>Mapa conceitual: '+esc(title)+'</title>'+svgNodes+'<rect class="center" x="112" y="82" width="136" height="46" rx="12"/><text x="180" y="101" text-anchor="middle">'+esc(short(title,22))+'</text><text x="180" y="116" text-anchor="middle">IDEIA CENTRAL</text></svg>';
const cards=bullets.map(b=>({q:'Como aplicar ou explicar: '+b+'?',a:'Ponto-chave do módulo: '+b+'. Relacione este conceito ao objetivo "'+title+'" e procure um exemplo prático antes de avançar.'}));
const section=document.createElement('section');section.className='learning-tools';section.setAttribute('aria-label','Recursos de aprendizagem do módulo '+(index+1));
section.innerHTML='<h4>🧠 Mapa de conceitos e recuperação ativa</h4><div class="tools-grid"><div><p class="learning-note">Mapa-resumo — revise as relações principais.</p>'+map+'</div><div><p class="learning-note">Flashcards — tente responder antes de revelar.</p><div class="flashcard" aria-live="polite"><div><div class="question"></div><div class="answer" hidden></div></div><div class="flashcard-controls"><button type="button" class="reveal">Revelar resposta</button><button type="button" class="previous">Anterior</button><button type="button" class="next">Próximo</button><span class="flashcard-count"></span></div></div></div></div><p class="learning-note">Sugestão de revisão: hoje e depois em 1, 3, 7 e 14 dias. Ajuste conforme sua segurança no conteúdo.</p>';
module.append(section);
let current=0;const q=section.querySelector('.question'),a=section.querySelector('.answer'),count=section.querySelector('.flashcard-count'),reveal=section.querySelector('.reveal');
function render(){q.textContent=cards[current].q;a.textContent=cards[current].a;a.hidden=true;reveal.textContent='Revelar resposta';count.textContent='Cartão '+(current+1)+' de '+cards.length;}
reveal.addEventListener('click',()=>{a.hidden=!a.hidden;reveal.textContent=a.hidden?'Revelar resposta':'Ocultar resposta';});
section.querySelector('.previous').addEventListener('click',()=>{current=(current-1+cards.length)%cards.length;render();});
section.querySelector('.next').addEventListener('click',()=>{current=(current+1)%cards.length;render();});render();
});
const marker=document.createElement('p');marker.id='apoio-aprendizagem';marker.className='learning-note';marker.textContent='Recursos locais de estudo. Não registram respostas, notas ou progresso.';
if(modules[0])modules[0].parentElement.insertBefore(marker,modules[0]);
})();
