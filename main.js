const ICONS={
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
 pencil:'<path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
 frame:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/>',
 poll:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',
 plane:'<path d="M3 11.5 21 3l-6.5 18-3.2-7.3z"/><path d="M11.3 13.7 21 3"/>',
 mark:'<path d="M7 4h10v16l-5-3.5L7 20z"/>'};
const CARDS=[["target","Estratégia","Definição do objetivo de cada conteúdo."],["pencil","Copywriting","Textos personalizados para cada Story."],["frame","Direção visual","Composição das telas com os recursos nativos do Instagram."],["poll","Interação","Enquetes, caixas de perguntas e outros recursos."],["plane","CTA","Chamadas para ação coerentes com o objetivo do conteúdo."],["mark","Praticidade","Artes prontas para salvar e publicar."]];
document.getElementById('cards').innerHTML=CARDS.map((c,i)=>`<div class="card rv" style="--d:${i*.08}s"><svg viewBox="0 0 24 24">${ICONS[c[0]].replace(/<(circle|path|rect)/g,'<$1 pathLength="1"')}</svg><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('');

const PK=[
{n:1,a:"Presença",b:"Essencial",p:"397",t:15,s:3,sub:"Para organizar a comunicação e manter uma presença estratégica ao longo do mês.",
 w:[[["Conexão e identificação"]],[["Autoridade e confiança"]],[["Espaço para conteúdos espontâneos do negócio"]],[["Apresentação da oferta e direcionamento"]]],
 i:["Bastidores do negócio","Dica ou orientação","Interação com a audiência","Posicionamento","Prova social","Chamada para ação"],
 f:"Empreendedoras que precisam organizar sua comunicação e trabalhar conexão, autoridade e oferta com uma entrega mensal enxuta."},
{n:2,a:"Presença",b:"Estratégica",p:"597",t:21,s:5,sub:"Para trabalhar diferentes etapas da jornada de compra e criar mais oportunidades de relacionamento e conversão.",
 w:[["Conexão e identificação","Dores e necessidades do público"],["Autoridade e conhecimento"],["Quebra de objeções"],["Desejo e apresentação da solução","Oferta e direcionamento para compra"]].map(x=>[x]).map(x=>x[0]).map(x=>x),
 i:["Bastidores","Interação ou enquete","Dica estratégica","Prova social","Posicionamento","Chamada para ação"],
 f:"Empreendedoras que já possuem uma oferta e desejam comunicar seu valor com mais consistência, conduzindo a audiência até a compra."},
{n:3,a:"Autoridade",b:"& Vendas",p:"897",t:30,s:8,sub:"Para desenvolver uma comunicação mais abrangente, com maior frequência de sequências estratégicas durante o mês.",
 w:[["Conexão e identificação","Bastidores e humanização"],["Dores e problemas do público","Autoridade e conhecimento"],["Quebra de objeções","Desejo e transformação"],["Apresentação da oferta","Conversão e ação no Direct"]],
 i:["Interação","Posicionamento","Dica","Prova social","Bastidores","Chamada para ação"],
 f:"Empreendedoras que desejam trabalhar diferentes momentos da jornada de compra e manter uma comunicação mais ativa e planejada."}];
PK[0].w=PK[0].w.map(x=>x[0]);
const frames=(s)=>{let h='',k=0;for(let i=0;i<s;i++){h+='<span class="fg">'+[0,1,2].map(()=>`<i class="fr" style="--k:${k++}"></i>`).join('')+'</span>'}h+='<span class="fg">'+Array.from({length:6},()=>`<i class="fr i" style="--k:${k++}"></i>`).join('')+'</span>';return `<div class="frames">${h}</div>`};
document.getElementById('plans').innerHTML=PK.map((k,idx)=>`
<article class="plan rv" style="--d:${idx*.12}s">
 <div class="n">Pacote 0${k.n}</div>
 <h3>${k.a}<em>${k.b}</em></h3>
 <p style="font-size:.95rem">${k.sub}</p>
 <div class="big"><span class="cnt" data-to="${k.t}">0</span><small>Stories prontos<br>para publicar</small></div>
 <div class="seq">${k.s} sequências de 3 Stories + 6 individuais</div>
 ${frames(k.s)}
 <div class="price"><span>R$</span>${k.p}</div><div class="price-sub">planejamento mensal</div>
 <details><summary>Semana a semana</summary><div class="weeks">${k.w.map((w,i)=>`<div class="wk"><b>Semana ${i+1}</b>${(Array.isArray(w)?w:[w]).join('<br>')}</div>`).join('')}</div>
  <div class="label" style="margin-top:18px;font-size:.7rem">Stories individuais</div><div class="chips">${k.i.map(x=>`<span>${x}</span>`).join('')}</div></details>
 <div class="for"><b>Indicado para</b>${k.f}</div>
 <a class="btn" style="margin-top:22px;width:100%;justify-content:center" href="https://wa.me/5521980792506?text=Ol%C3%A1%2C%20Ilda%21%20Vi%20a%20proposta%20do%20Stories%20Sob%20Medida%20e%20quero%20saber%20mais." target="_blank" rel="noopener">Quero este pacote</a>
</article>`).join('');

// revela ao rolar
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv,.und').forEach(el=>io.observe(el));
// botão fixo aparece depois da capa
const st=document.getElementById('sticky'),hero=document.querySelector('.hero'),cta=document.getElementById('contato');
const upd=()=>{const y=scrollY,hh=hero.offsetHeight*.7,ct=cta.getBoundingClientRect().top;st.classList.toggle('show',y>hh&&ct>innerHeight*.6)};
addEventListener('scroll',upd,{passive:true});upd();

/* ===== Instagram vibes ===== */
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const gone=(el,ms)=>setTimeout(()=>el.parentNode&&el.parentNode.removeChild(el),ms);
// barra de stories no topo (1 segmento por seção)
const secs=[$('.hero'),...$$('section')];
const sbar=$('#sbar');sbar.innerHTML=secs.map(()=>'<i><b></b></i>').join('');
const bars=$$('#sbar b');
function prog(){const y=scrollY+innerHeight*.35;secs.forEach((s,i)=>{const t=s.offsetTop,h=s.offsetHeight;bars[i].style.transform='scaleX('+Math.max(0,Math.min(1,(y-t)/h))+')'})}
addEventListener('scroll',prog,{passive:true});prog();
// reações flutuando no hero
const rc=$('#reacts'),EM=['❤️','😍','🔥','👏','✨'];
function react(){const e=document.createElement('span');e.textContent=EM[Math.random()*EM.length|0];e.style.left=(35+Math.random()*50)+'%';e.style.setProperty('--dx',(Math.random()*80-40)+'px');rc.appendChild(e);gone(e,2700)}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){setInterval(()=>{if(scrollY<innerHeight*1.2)react()},900)}
// notificação
setTimeout(()=>{$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.toggle('show',false),6500)},7000);
// enquete
$$('#poll button').forEach(b=>b.addEventListener('click',()=>{const p=$('#poll');if(p.classList.contains('voted'))return;p.classList.add('voted');$$('#poll button').forEach(x=>{$('i',x).style.transform='scaleX('+x.dataset.v/100+')';$('em',x).textContent=x.dataset.v+'%'})}));
// chat com digitando
const MSGS=[['them','Oi! Tudo bem? Me conta sobre o seu negócio?'],['me','Oi Ilda! Quero meu Stories Sob Medida'],['them','Perfeito! Vamos montar o seu briefing 😍']];
let chatStarted=false;
function runChat(){if(chatStarted)return;chatStarted=true;const box=$('#msgs');let t=400;MSGS.forEach(([w,txt])=>{if(w==='them'){setTimeout(()=>{const ty=document.createElement('div');ty.className='m typing';ty.innerHTML='<i></i><i></i><i></i>';box.appendChild(ty);gone(ty,1100)},t);t+=1100}
 setTimeout(()=>{const m=document.createElement('div');m.className='m '+(w==='me'?'me':'');m.textContent=txt;box.appendChild(m)},t);t+=1100})}
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){runChat();o.disconnect()}},{threshold:.5}).observe($('#chat'));
// contagem dos pacotes
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('.cnt').forEach(e=>cio.observe(e));
// stories tocando nos exemplos
$$('.phones').forEach(g=>{const f=$$('figure',g);let i=0;g.classList.add('play');const go=()=>{f.forEach((x,k)=>x.classList.toggle('act',k===i));i=(i+1)%f.length};go();setInterval(go,2200);f.forEach((x,k)=>x.addEventListener('click',()=>{i=k;go()}))});
// curtir (toque duplo) nos celulares
function heart(x,y){const h=document.createElement('div');h.className='burst';h.textContent='❤️';h.style.left=x+'px';h.style.top=y+'px';document.body.appendChild(h);gone(h,950)}
let last=0;$$('.phones img,.hero-ph img,.ph3d').forEach(el=>{el.addEventListener('pointerup',e=>{const n=Date.now();if(n-last<350){for(let k=0;k<3;k++)setTimeout(()=>heart(e.clientX+(Math.random()*60-30),e.clientY+(Math.random()*40-20)),k*120)}last=n})});
// parallax leve nos celulares da capa
const pa=$('.hero-ph .a'),pb=$('.hero-ph .b');
addEventListener('scroll',()=>{const y=scrollY;if(y<1400){pa.style.translate='0 '+(y*.06)+'px';pb.style.translate='0 '+(y*-.05)+'px'}},{passive:true});
