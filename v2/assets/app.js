const LG=document.documentElement.lang,T=(r,e,o)=>LG=='en'?e:LG=='ro'?o:r;
{
const NAMES=[['Expert Audit & Consulting','EA'],['ClearMarket','CM'],['FieldPoint Audit','FP'],['Insight Audit & Consulting','IA'],['Vector Consulting','VC'],['Shelf & Field','SF']];
const PAL=[['1','Сапфир и коралл','#0f2a5c','#ff6a4d'],['2','Изумруд и лайм','#0b4a3f','#c8f560'],['3','Графит и мандарин','#17171a','#ff7a1a'],['4','Белый и синий','#ffffff','#1f4fd6'],['5','Белый и золотой','#ffffff','#a87a1f'],['6','Белый и оранжевый','#ffffff','#e8590c']];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};

// sample report bars
const bars=$('#bars');
if(bars){const B=[[T('Ваш бренд','Your brand','Brandul dvs.'),18,1],[T('Конкурент А','Competitor A','Concurent A'),31],[T('Конкурент Б','Competitor B','Concurent B'),24],[T('Конкурент В','Competitor C','Concurent C'),14],[T('Прочие','Others','Alții'),13]];
  bars.innerHTML=B.map(b=>`<div class="${b[2]?'us':''}"><span>${b[0]}</span><i><em data-w="${b[1]/31*100}"></em></i><span>${b[1]}%</span></div>`).join('')}
const raci=$('#raci');
if(raci){const R=[['R','A','C','I'],['I','R','A','C'],['A','C','I','R']];
  raci.innerHTML=`<rect x="60" y="20" width="170" height="22" rx="6" fill="currentColor" opacity=".1"/>`+T(['Дир','Прод','Скл','Фин'],['Dir','Sales','Whs','Fin'],['Dir','Vânz','Dep','Fin']).map((t,i)=>`<text x="${68+i*44}" y="36" font-size="12" font-family="Inter" fill="currentColor">${t}</text>`).join('')+R.map((row,j)=>`<rect x="14" y="${62+j*30}" width="38" height="8" rx="4" fill="currentColor" opacity=".2"/>`+row.map((c,i)=>`<text x="${72+i*44}" y="${72+j*30}" font-size="14" font-family="Onest" font-weight="800" fill="${c==='R'?'var(--acc)':'currentColor'}">${c}</text>`).join('')).join('')}
const route=$('#route');
const fill=()=>bars&&bars.querySelectorAll('em').forEach(e=>e.style.width=e.dataset.w+'%');
const targets=[bars,route].filter(Boolean);
if(targets.length){if('IntersectionObserver' in window&&!still){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(e.target===bars)fill();else e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.3});targets.forEach(t=>io.observe(t))}else{fill();route&&route.classList.add('on')}}

// dot map
const cv=$('#map');
let relayout=()=>{};
if(cv&&window.G){
  const G=window.G,ctx=cv.getContext('2d');
  let la0=1e9,la1=-1e9,lo0=1e9,lo1=-1e9;const B=window.B||[];for(const p of G.concat(B)){la0=Math.min(la0,p[0]);la1=Math.max(la1,p[0]);lo0=Math.min(lo0,p[1]);lo1=Math.max(lo1,p[1])}
  let bd=[],sel=null,vis=[],segC=[],pts=[],W=0,H=0,dpr=1,pings=[],tPrev=0,dotC='#888',accC='#f00';
  const layout=()=>{dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;
    const cs=getComputedStyle(document.documentElement);dotC=cs.getPropertyValue('--dot').trim();segC=window.SC||[dotC,1,2,3,4,5,6].map((v,i)=>i?cs.getPropertyValue('--s'+i).trim():v);accC=cs.getPropertyValue('--acc').trim();
    const kx=Math.cos(47*Math.PI/180),sx=(lo1-lo0)*0.006*kx,sy=(la1-la0)*0.004,s=Math.min(W*.94/sx,H*.94/sy),ox=(W-sx*s)/2,oy=(H-sy*s)/2;
    const P=p=>[ox+(p[1]-lo0)*0.006*kx*s,oy+(la1-p[0])*0.004*s,p[2]|0];pts=G.map(P);bd=B.map(P);filt()};
  const filt=()=>{vis=sel===null?pts:pts.filter(p=>p[2]===sel)};;
  const dots=()=>{ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);if(bd.length){ctx.beginPath();bd.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=dotC;ctx.globalAlpha=.06;ctx.fill();ctx.globalAlpha=.55;ctx.strokeStyle=dotC;ctx.lineWidth=1.2;ctx.lineJoin='round';ctx.stroke();ctx.globalAlpha=1}const r=Math.max(1,W/520),r2=r*1.4;let c=-1;for(const p of vis){if(p[2]!==c){c=p[2];ctx.fillStyle=segC[c];ctx.globalAlpha=c?.9:sel===null?.65:.9}const q=c||sel!==null?r2:r;ctx.fillRect(p[0]-q/2,p[1]-q/2,q,q)}ctx.globalAlpha=1};
  const staticPings=()=>{ctx.fillStyle=accC;for(let i=0;i<40;i++){if(!vis.length)return;const p=vis[(i*137)%vis.length];ctx.beginPath();ctx.arc(p[0],p[1],3,0,7);ctx.fill()}};
  const frame=t=>{if(!W){requestAnimationFrame(frame);return}dots();
    if(t-tPrev>140&&vis.length){tPrev=t;pings.push([vis[(Math.random()*vis.length)|0],t])}
    pings=pings.filter(p=>t-p[1]<1800);
    for(const [p,t0] of pings){const k=(t-t0)/1800;ctx.globalAlpha=1-k;ctx.strokeStyle=accC;ctx.lineWidth=2;ctx.beginPath();ctx.arc(p[0],p[1],3+k*22,0,7);ctx.stroke();ctx.fillStyle=accC;ctx.beginPath();ctx.arc(p[0],p[1],3,0,7);ctx.fill()}
    ctx.globalAlpha=1;requestAnimationFrame(frame)};
  relayout=()=>{layout();dots();if(still)staticPings()};
  const bs=document.querySelectorAll('.segf button'),ls=document.querySelectorAll('.leg li');
  const pick=k=>{sel=k==='all'?null:+k;pings=[];filt();bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.seg===(sel===null?'all':String(sel))));ls.forEach(l=>l.classList.toggle('off',sel!==null&&+l.dataset.seg!==sel));dots();if(still)staticPings()};
  bs.forEach(b=>b.addEventListener('click',()=>pick(b.getAttribute('aria-pressed')==='true'&&b.dataset.seg!=='all'?'all':b.dataset.seg)));
  ls.forEach(l=>{l.style.cursor='pointer';l.addEventListener('click',()=>pick(+l.dataset.seg===sel?'all':l.dataset.seg))});
  const ro=new ResizeObserver(relayout);ro.observe(cv);
  if(!still)requestAnimationFrame(frame);
}

// form
const f=$('#f'),ok=$('#ok');
if(f)f.addEventListener('submit',e=>{e.preventDefault();ok.style.display='block';const nm=f.fn.value.trim(),ct=f.ft.value.trim();
  ok.textContent=(!nm||!ct)?T('Укажите имя и телефон или e-mail, чтобы мы могли ответить.','Please enter your name and a phone number or e-mail so we can reply.','Indicați numele și telefonul sau e-mailul, ca să vă putem răspunde.'):T('Спасибо, '+nm+'. Это предварительная версия сайта: заявка пока не отправляется. Отправку на почту подключим перед запуском.','Thank you, '+nm+'. This is a preview version of the site: enquiries are not sent yet. E-mail delivery will be connected before launch.','Vă mulțumim, '+nm+'. Aceasta este o versiune preliminară a site-ului: solicitarea încă nu se trimite. Trimiterea pe e-mail o vom conecta înainte de lansare.')});

// picker (names + palettes, remembered across pages)
const pn=$('#pn'),pv=$('#pv');
const setName=i=>{const n=NAMES[i];document.querySelectorAll('[data-nm]').forEach(x=>x.textContent=n[0]);document.querySelectorAll('[data-mk]').forEach(x=>x.textContent=n[1]);const d=document.title;document.title=d.includes(' — ')?d.split(' — ')[0]+' — '+n[0]:n[0]};
const setPal=v=>{document.documentElement.dataset.v=v;pv.querySelectorAll('.sw').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v));relayout()};
if(pn&&pv){
  pn.innerHTML=NAMES.map((n,i)=>`<option value="${i}">${n[0]}</option>`).join('');
  pv.innerHTML=PAL.map(p=>`<button type="button" class="sw" data-v="${p[0]}" title="${p[1]}" aria-label="${p[1]}" aria-pressed="false" style="background:linear-gradient(135deg,${p[2]} 55%,${p[3]} 55%)"></button>`).join('');
  pn.addEventListener('change',()=>{setName(+pn.value);store('lp-name',pn.value)});
  pv.addEventListener('click',e=>{const b=e.target.closest('.sw');if(!b)return;setPal(b.dataset.v);store('lp-pal',b.dataset.v)});
  $('#px').addEventListener('click',()=>{$('#pick').style.display='none'});
  const a=store('lp-name');if(a&&NAMES[a]){pn.value=a;setName(+a)}
  setPal(store('lp-pal')||document.documentElement.dataset.v||'2');
}
}

// mobile menu
(function(){var b=document.getElementById('mb'),n=document.querySelector('nav');if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})})();

// TEMP palette switcher (remove after choice)
(function(){var b=document.getElementById('palb'),p=document.getElementById('palp');if(!b||!p)return;
var L=[['1',T('Сапфир и коралл','Sapphire & coral','Safir și coral'),'#0f2a5c','#ff6a4d'],['2',T('Изумруд и лайм','Emerald & lime','Smarald și lime'),'#0b4a3f','#c8f560'],['3',T('Графит и мандарин','Graphite & tangerine','Grafit și mandarină'),'#17171a','#ff7a1a'],['4',T('Белый и синий','White & blue','Alb și albastru'),'#ffffff','#1f4fd6'],['5',T('Белый и золотой','White & gold','Alb și auriu'),'#ffffff','#a87a1f'],['6',T('Белый и оранжевый','White & orange','Alb și portocaliu'),'#ffffff','#e8590c']];
p.innerHTML='<b>'+T('Цветовая схема (временно)','Colour scheme (temporary)','Schemă de culori (temporar)')+'</b>'+L.map(function(x){return '<button type="button" data-p="'+x[0]+'" aria-pressed="false"><i style="background:linear-gradient(135deg,'+x[2]+' 50%,'+x[3]+' 50%)"></i>'+x[1]+'</button>'}).join('');
function mark(){var v=document.documentElement.dataset.v;p.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.p===v)})}
function close(){p.hidden=true;b.setAttribute('aria-expanded','false')}
b.addEventListener('click',function(e){e.stopPropagation();p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden))});
p.addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;e.stopPropagation();document.documentElement.dataset.v=x.dataset.p;try{localStorage.setItem('v2pal',x.dataset.p)}catch(_){}mark();try{relayout()}catch(_){}});
document.addEventListener('click',function(e){if(!p.hidden&&!p.contains(e.target))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){close();b.focus()}});
mark()})();
