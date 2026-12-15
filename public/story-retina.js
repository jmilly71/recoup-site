const el=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const plant=el('#plant');
if(typeof printIris==='function'){
  const url=URL.createObjectURL(new Blob([printIris()],{type:'image/svg+xml'}));
  const prints=[plant,el('.iris-detail img')];
  let remaining=prints.length;
  for(const img of prints){
    img.onload=img.onerror=()=>{if(!--remaining)URL.revokeObjectURL(url)};
    img.src=url;
  }
}
const screenSet=name=>name+'-900.webp 900w, '+name+'-1320.webp 1320w';
const gallerySize='(max-width:680px) min(74vw,33svh,315px), clamp(235px,24vw,465px)';

const nav=el('nav');
new IntersectionObserver(([e])=>nav.classList.toggle('shown',e.intersectionRatio<.16),{threshold:.16}).observe(el('#home'));
const buttons=all('.deck button'),sum=el('output');
let total=Number(sum.textContent.replace(/[^0-9]/g,'')),frame;
function update(){
 const selected=buttons.filter(b=>b.getAttribute('aria-pressed')==='true');
 const end=selected.reduce((value,b)=>value+Number(b.dataset.fee),0);
 const n=selected.length;
 el('#count').textContent=n===1?'per year for 1 card':n?'per year across '+n+' cards':'Select a card to begin';
 cancelAnimationFrame(frame);
 const start=total,begin=performance.now();
 function tick(now){
  const t=reduced.matches?1:Math.min(1,Math.max(0,(now-begin)/430));
  total=Math.round(start+(end-start)*(1-(1-t)**4));
  sum.textContent='$'+total.toLocaleString('en-US');
  if(t<1)frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
}
buttons.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');update()});
update();
const steps=all('.step button'),pics=all('.device picture');
const chapter=el('#how'),demo=el('.demo'),copy=demo.firstElementChild;
let active=0,runway=0,origin=0,queued=false;
function openStep(i){
 if(i===active)return;
 active=i;
 steps.forEach((b,j)=>{
  b.setAttribute('aria-expanded',i===j);
  pics[j].setAttribute('aria-hidden',i!==j);
 });
}
function syncStep(){
 queued=false;
 if(!runway)return;
 const progress=(window.scrollY-origin)/runway;
 openStep(progress<.29?0:progress<.68?1:2);
}
// Measure the small viewport with browser controls expanded.
const stageGauge=document.createElement('div');
stageGauge.style.cssText='position:fixed;visibility:hidden;pointer-events:none;width:0;height:100vh;height:100svh';
document.body.append(stageGauge);
function fitStory(){
 const top=nav.offsetHeight;
 chapter.style.setProperty('--bar',top+'px');
 const small=matchMedia('(max-width:680px)').matches;
 const height=el('.device').offsetHeight;
 const room=Math.max(...all('.detail div').map(d=>d.scrollHeight));
 const text=copy.offsetHeight-all('.detail').reduce((n,d)=>n+d.offsetHeight,0)+room;
 const needed=small?text+height+parseFloat(getComputedStyle(demo).rowGap):Math.max(text,height);
 const usable=Math.min(window.innerHeight,stageGauge.offsetHeight)-top;
 chapter.classList.toggle('pinned',!small && !reduced.matches && needed+24<=usable);
 runway=chapter.classList.contains('pinned')?chapter.clientHeight-demo.offsetHeight:0;
 origin=chapter.getBoundingClientRect().top+window.scrollY-top+chapter.clientTop;
 syncStep();
}
steps.forEach((b,i)=>b.onclick=()=>{
 if(!runway){openStep(i);return}
 if(active!==i)window.scrollTo({top:origin+runway*[.1,.48,.86][i],behavior:'smooth'});
});
addEventListener('scroll',()=>{if(runway&&!queued){queued=true;requestAnimationFrame(syncStep)}},{passive:true});
addEventListener('resize',fitStory);
new ResizeObserver(fitStory).observe(stageGauge);
reduced.addEventListener('change',fitStory);
document.fonts.ready.then(fitStory);
addEventListener('load',fitStory);
fitStory();
const screens=[[2,'This month','Remaining benefits and credits due this month'],[3,'Your cards','Benefits used and fees paid for each card'],[4,'Enrollment','A Platinum Card benefit with its enrollment settings'],[5,'Your year','Annual fees and cumulative benefits claimed'],[6,'Benefit history','Monthly credits used, organized by benefit'],[7,'The engravings','The flowers paired with each card'],[1,'Welcome','Rēcoup welcome screen'],[8,'Getting started','Setup for your cards and renewal dates']];
const strip=el('#strip');
function render(duo){
 strip.replaceChildren();strip.classList.toggle("duo",duo);
 if(!duo)for(const [id,label,desc] of screens){
 const item=document.createElement('li');
 item.innerHTML='<picture><source media="(prefers-color-scheme:dark)" srcset="'+screenSet(id+'dark')+'" sizes="'+gallerySize+'"><img loading="lazy" width="1320" height="2868" src="'+id+'light-1320.webp" srcset="'+screenSet(id+'light')+'" sizes="'+gallerySize+'" alt="'+desc+'"></picture><h3>'+label+'</h3>';
 strip.append(item);
}
else for(const [left,right,name] of [[5,6,'Your year and benefit history'],[3,4,'Your cards and enrollment'],[2,3,'This month and your cards']]){
 const item=document.createElement('li');
 const panel=id=>'<picture><source media="(prefers-color-scheme:dark)" srcset="'+id+'dark.webp"><img loading="lazy" src="'+id+'light.webp" alt="'+screens.find(s=>s[0]===id)[2]+'"></picture>';
 item.innerHTML='<div class="duo-frame"><div class="status" aria-hidden="true">9:41<svg viewBox="0 0 72 14" fill="currentColor"><path d="M1 12V8H4V12M6 12V6H9V12M11 12V4H14V12M16 12V2H19V12M24 5Q33 -3 42 5L33 14Z"/><rect x="48" y="2" width="21" height="11" rx="3" stroke="currentColor" fill="none"/><rect x="50" y="4" width="16" height="7" rx="1"/></svg></div>'+panel(left)+panel(right)+'</div><h3>'+name+'</h3>';
 strip.append(item);
}
strip.scrollTo({left:0,behavior:'instant'});
el('.caption span').textContent=duo?'iPhone Duo layout studies using iPhone screenshots.':'App screens shown with demo data.';
}
render(false);
const modes=all('.switch button');
modes.forEach((b,i)=>b.onclick=()=>{
 if(b.getAttribute('aria-pressed')==='true')return;
 modes.forEach((btn,k)=>btn.setAttribute('aria-pressed',k===i));
 render(i===1);showRange();
 if(!reduced.matches)strip.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
});
const stride=()=>strip.children[1].offsetLeft-strip.children[0].offsetLeft;
function showRange(){
 if(matchMedia('(max-width:680px)').matches){
  const index=Math.max(0,Math.min(strip.children.length-1,Math.round(strip.scrollLeft/stride())));
  el('#position').textContent=(index+1)+' / '+strip.children.length;
  return;
 }
 const first=Math.floor((strip.scrollLeft+2)/stride());
 const last=strip.scrollLeft>=strip.scrollWidth-strip.clientWidth-3?strip.children.length:Math.min(strip.children.length,first+Math.max(1,Math.floor((strip.clientWidth+3)/stride())));
 el('#position').textContent=(last>first+1?(first+1)+'–':'')+last+' / '+strip.children.length;
}
function slide(dir){
 const max=strip.scrollWidth-strip.clientWidth;
 const next=dir>0?strip.scrollLeft>=max-3?0:Math.min(max,(Math.floor(strip.scrollLeft/stride()+.03)+1)*stride()):strip.scrollLeft<=3?max:(Math.ceil(strip.scrollLeft/stride()-.03)-1)*stride();
 strip.scrollTo({left:next,behavior:reduced.matches?'auto':'smooth'});
}
document.querySelectorAll('.controls button').forEach((btn,i)=>btn.addEventListener('click',()=>slide(i?1:-1)));
strip.addEventListener('scroll',showRange,{passive:true});addEventListener('resize',showRange);showRange();
strip.addEventListener('keydown',event=>{if(['ArrowRight','ArrowLeft'].includes(event.key)){event.preventDefault();slide(event.key==='ArrowRight'?1:-1)}});
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}},{threshold:.12});
 document.documentElement.classList.add('js');
 document.querySelectorAll('.lift').forEach(node=>reveal.observe(node));
}
