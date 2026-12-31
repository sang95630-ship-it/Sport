// 筆記引擎：分頁切換、版面、動畫播放、測驗。新增主題時不用改這個檔案。
{
const $=i=>document.getElementById(i),view=$('view'),tabs=$('tabs'),P=Notes.parts;
const still=matchMedia('(prefers-reduced-motion:reduce)');
const LABELS={v:'概念講解',f:'核實結果',c:'常見說法',chk:'常見說法準不準？'};
const data={},loading={};
Notes.topic=t=>{data[t.id]=t};

// ===== 載入主題檔 =====
const load=id=>data[id]?Promise.resolve():loading[id]??=new Promise((ok,no)=>{
 const s=document.createElement('script');s.src=`topics/${id}.js`;
 s.onload=()=>data[id]?ok():no();s.onerror=()=>no();document.body.append(s);
}).catch(()=>{delete loading[id];throw Error('load')});

// ===== 版面 =====
const h2=a=>`<h2>${a.map(x=>`<span>${x}</span>`).join('')}</h2>`;
const chk=(c,lb)=>{if(!c?.length)return'';
 const n=new Map();c.forEach(x=>n.set(x[1],(n.get(x[1])||0)+1));
 return`<details class="chk"><summary><span><b>${lb.chk}</b><small>核對 ${c.length} 個說法：${[...n].map(x=>x.join(' ')).join('、')}</small></span></summary><div class="ck">${c.map(x=>`<div><p><b>${lb.c}</b>${x[0]}</p><p><b>${lb.f}<span class="tag ${x[2]}">${x[1]}</span></b>${x[3]}</p></div>`).join('')}</div></details>`};
const chapter=(t,c,lb)=>{
 const after=(c.note?`<p class="note">${c.note}</p>`:'')+chk(c.claims,lb);
 return`<section id="${t.id}-${c.id}"${c.cls?` class="${c.cls}"`:''}><div class="in"><header class="ch">${c.chip?`<div class="chip">${c.chip}</div>`:''}${h2(c.h2)}${c.lead?`<p class="lead">${c.lead}</p>`:''}${c.at?`<small>${c.at}</small>`:''}</header>
${c.scenes?`<div class="story" data-k="${c.id}"></div>`:''}${c.html||''}${after&&c.scenes?`<div class="after">${after}</div>`:after}${c.bridge?`<p class="bridge">${c.bridge}</p>`:''}</div></section>`};
const page=(t,lb)=>`<header class="hero"><div class="in"><h1 tabindex="-1">${t.title}</h1><p class="lead">${t.lead}</p>${t.intro?'<div class="story" data-k="intro"></div>':''}</div></header>
<nav aria-label="章節"><div class="in"><a id="up" href="#${t.id}">↑ 主題</a><div class="lk">${t.chapters.map(c=>`<a href="#${t.id}-${c.id}">${c.nav}</a>`).join('')}${t.quiz?`<a href="#${t.id}-quiz">測驗</a>`:''}</div><button type="button" id="auto" role="switch" aria-checked="true">自動播放<i></i></button></div><div id="prog"></div></nav>
<main>${t.chapters.map(c=>chapter(t,c,lb)).join('')}
${t.quiz?`<section id="${t.id}-quiz"><div class="in"><header class="ch">${h2(t.quiz.h2)}</header><div id="qs"></div><p id="sc" role="status"></p></div></section>`:''}</main>
<footer><div class="in">${t.footer||''}</div></footer>`;

// ===== 動畫播放器 =====
const want=()=>{if(still.matches)return false;try{return localStorage.getItem('autoplay')!=='0'}catch{return true}};
const ICO={play:'<path d="M8 5l11 7-11 7z"/>',pause:'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>',again:'<path d="M12 5a7 7 0 1 0 7 7h-2.4A4.6 4.6 0 1 1 12 7.4V11l5-4.4L12 2z"/>'};
let VW=[],live=null,last=0,auto=want(),links=[],navIn=null,prog=null,cur='',onAuto=[],undo=[];
// 自動播放時：播完停留 HOLD 秒，用 FADE 秒淡出，再由頭播放並淡入
const HOLD=1.5,FADE=1.1,IN=.4;
function player(el,S,id,lb,intro){
 const v={id,el,i:-1,p:0,on:false,end:0,dim:1};
 el.innerHTML=`<div class="pin"><div class="stage"><svg viewBox="0 0 400 300" role="img"></svg><div class="bar"><button type="button" class="go" id="${id}-play"><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button><input type="range" id="${id}-seek" min="0" max="1000" value="0">${intro?'':'<span class="n"></span>'}</div></div></div>`+(intro?'':`<ol class="steps">${S.map((s,i)=>`<li id="${id}-${i+1}"><div><em class="${s.tag}">${lb[s.tag]}</em><h3>${s.h}</h3><p>${s.text}</p>${s.alt?`<p class="alt2"><em class="${s.alt[0]}">${lb[s.alt[0]]}</em> ${s.alt[1]}</p>`:''}</div></li>`).join('')}</ol>`);
 const svg=el.querySelector('.stage>svg'),go=el.querySelector('.go'),sk=el.querySelector('input'),n=el.querySelector('.n');
 v.steps=[...el.querySelectorAll('.steps>li')];v.pin=el.querySelector('.pin');
 v.draw=()=>{svg.innerHTML=S[v.i].art(v.p);sk.value=Math.round(v.p*1000);sk.setAttribute('aria-valuetext',Math.round(v.p*100)+'%');sk.style.setProperty('--v',v.p*100+'%')};
 v.ui=()=>{const m=v.on?['pause','暫停']:v.p>=1?['again','重播']:['play',still.matches?'顯示結果':'播放'];go.firstChild.innerHTML=ICO[m[0]];go.dataset.s=m[1];go.setAttribute('aria-label',m[1]+'：'+S[v.i].name);sk.setAttribute('aria-label','動畫進度：'+S[v.i].name)};
 v.fade=o=>{if(o!==v.dim){v.dim=o;svg.style.opacity=o===1?'':o.toFixed(3)}};
 v.stop=()=>{v.on=false;v.end=0;v.fade(1);if(live===v)live=null;v.ui()};
 v.play=()=>{if(still.matches){v.p=1;v.draw();v.stop();return}if(live&&live!==v)live.stop();if(v.p>=1)v.p=0;v.on=true;live=v;last=0;v.ui();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)};
 v.set=i=>{if(v.on)v.stop();v.i=i;v.p=0;v.held=false;svg.setAttribute('aria-label',S[i].name+'。'+S[i].text);if(n)n.textContent=(i+1)+' / '+S.length;v.steps.forEach((s,j)=>s.classList.toggle('on',j===i));if(still.matches)v.p=1;v.draw();v.ui()};
 v.step=dt=>{
  if(v.p<1){v.p=Math.min(1,v.p+dt/S[v.i].sec);v.draw();if(v.dim<1)v.fade(Math.min(1,v.dim+dt/IN));if(v.p>=1&&!auto)v.stop();return}
  if(!auto){v.stop();return}
  v.end+=dt;const x=Math.min(1,Math.max(0,(v.end-HOLD)/FADE));v.fade(1-x*x*(3-2*x));
  if(x>=1){v.end=0;v.p=0;v.draw()}
 };
 go.onclick=()=>{if(v.on){v.held=true;v.stop()}else{v.held=false;v.play()}};
 sk.oninput=()=>{const x=sk.value/1000;v.held=true;v.stop();v.p=x;v.draw();v.ui()};
 v.set(0);VW.push(v);
}
let raf=0;
function tick(t){if(!live)return;if(last)live.step(Math.min(.1,(t-last)/1000));last=t;if(live)raf=requestAnimationFrame(tick)}
const onScreen=v=>{const b=v.pin.getBoundingClientRect();return b.top<innerHeight-b.height*.55&&b.bottom>b.height*.45};
// 捲動到哪一段，就播哪一段
function sync(){
 if(!navIn)return;
 const H=innerHeight;
 for(const v of VW){
  const b=v.pin.getBoundingClientRect(),wide=v.steps.length&&v.steps[0].getBoundingClientRect().left>b.right-4;
  const line=wide||!v.steps.length?H*.68:Math.min(H-60,b.bottom+(H-b.bottom)*.5);
  if(!onScreen(v)){if(v.on)v.stop();continue}
  let i=0;v.steps.forEach((s,j)=>{if(s.firstElementChild.getBoundingClientRect().top<=line)i=j});
  if(i!==v.i)v.set(i);
  if(auto&&!still.matches&&!v.on&&!v.held&&(!live||live===v||!onScreen(live)))v.play();
 }
 prog.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-H))})`;
 let c='';for(const a of links)if($(a.hash.slice(1)).getBoundingClientRect().top<=H*.4)c=a.hash;
 if(c!==cur){cur=c;links.forEach(a=>{const on=a.hash===c;on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');if(on)navIn.scrollTo({left:a.offsetLeft-navIn.clientWidth/2+a.offsetWidth/2,behavior:still.matches?'auto':'smooth'})});if(!c)navIn.scrollTo({left:0})}
}
let q=0;const ask=()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;sync()})}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
// 回到頂部
const up=$('totop'),upUi=()=>up.classList.toggle('on',scrollY>innerHeight*.6);
addEventListener('scroll',upUi,{passive:true});upUi();
up.onclick=()=>{scrollTo({top:0,behavior:still.matches?'auto':'smooth'});view.querySelector('h1')?.focus({preventScroll:true})};
const swUi=()=>{const s=$('auto');if(s){s.setAttribute('aria-checked',auto);s.disabled=still.matches;s.firstChild.data=still.matches?'已減少動態':'自動播放'}};
function setAuto(on){auto=on;if(live){live.held=!on;live.stop()}if(on)VW.forEach(v=>v.held=false);swUi();onAuto.forEach(f=>f());sync()}
still.addEventListener('change',()=>{setAuto(want());VW.forEach(v=>v.set(v.i));sync()});

// ===== 測驗 =====
function quiz(Q){
 let done=0,good=0;
 $('qs').innerHTML=Q.map((x,i)=>`<div data-i="${i}"><p>${i+1}. ${x[0]}</p><div class="o">${x[1].map((o,j)=>`<button type="button" data-j="${j}">${o}</button>`).join('')}</div><p class="e" role="status" hidden></p></div>`).join('');
 $('qs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const box=b.closest('[data-i]'),x=Q[box.dataset.i],ok=+b.dataset.j===x[2];if(box.dataset.d)return;box.dataset.d=1;
  const all=box.querySelectorAll('button');b.className=ok?'ok':'no';all[x[2]].className='ok';all.forEach(z=>z.setAttribute('aria-disabled','true'));
  const m=box.querySelector('.e');m.hidden=false;m.textContent=(ok?'答對。':'答案是「'+x[1][x[2]]+'」。')+x[3];done++;good+=ok;if(done===Q.length)$('sc').textContent='得分：'+good+' / '+Q.length};
}

// ===== 掛載與切換 =====
function clear(){if(live)live.stop();undo.forEach(f=>f());undo=[];onAuto=[];VW=[];links=[];navIn=prog=null;cur=''}
function mount(t){
 const lb={...LABELS,...t.labels};
 view.innerHTML=page(t,lb);
 navIn=view.querySelector('nav .lk');prog=$('prog');links=[...navIn.children];
 if(t.intro)player(view.querySelector('.hero .story'),[t.intro],t.id+'-intro',lb,true);
 for(const c of t.chapters){
  const el=$(t.id+'-'+c.id);
  if(c.scenes)player(el.querySelector('.story'),c.scenes,t.id+'-'+c.id,lb);
  if(c.mount){const f=c.mount(el,{still:()=>still.matches,auto:()=>auto&&!still.matches,onAuto:f=>onAuto.push(f)});if(f)undo.push(f)}
 }
 if(t.quiz)quiz(t.quiz.items);
 $('auto').onclick=()=>{try{localStorage.setItem('autoplay',auto?'0':'1')}catch{}setAuto(!auto)};swUi();
}
const icon=x=>x.icon?`<svg viewBox="-60 -44 120 88" aria-hidden="true">${x.icon(P)}</svg>`:'';
const home=()=>`<header class="hero home"><div class="in"><h1 tabindex="-1">${Notes.site.title}</h1><p class="lead">${Notes.site.lead}</p><div class="cards" style="text-align:left">${Notes.list.map(x=>x.plan?`<div class="plan">${icon(x)}<h2>${x.title}</h2><p>${x.desc}</p><b>籌備中</b></div>`:`<a href="#${x.id}">${icon(x)}<h2>${x.title}</h2><p>${x.desc}</p><b>開始閱讀</b></a>`).join('')}</div></div></header>`;
const msg=(a,b)=>`<header class="hero home"><div class="in"><h1 tabindex="-1">${a}</h1><p class="lead">${b}</p></div></header>`;
// #主題 或 #主題-章節；template 不列在清單，但可用 #template 預覽
const find=h=>[...Notes.list,{id:'template',title:'主題範本'}].filter(x=>h===x.id||h.startsWith(x.id+'-')).sort((a,b)=>b.id.length-a.id.length)[0];
let now=null;
async function route(){
 const h=location.hash.slice(1),x=find(h),id=x?x.id:'home',first=now===null;
 if(id===now){if(h===id||h==='')scrollTo(0,0);return}
 now=id;
 tabs.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+id){a.setAttribute('aria-current','page');tabs.scrollTo({left:a.offsetLeft-tabs.clientWidth/2+a.offsetWidth/2})}else a.removeAttribute('aria-current')});
 let bad=false;
 if(x&&!x.plan){try{await load(id)}catch{bad=true}if(now!==id)return}
 clear();
 if(!x)view.innerHTML=home();
 else if(x.plan)view.innerHTML=msg(x.title,'這個主題仍在籌備中。');
 else if(bad){now='';view.innerHTML=msg('載入不到這個主題',`請檢查 topics/${id}.js 是否存在，以及內容有沒有語法錯誤。`)}
 else mount(data[id]);
 document.title=x?x.title+'｜'+Notes.site.title:Notes.site.title;
 const to=h!==id&&$(h);
 if(to)to.scrollIntoView();else scrollTo(0,0);
 if(!first)view.querySelector('h1').focus({preventScroll:true});
 sync();
}
tabs.innerHTML=[{id:'home',tab:'主頁'},...Notes.list].map(x=>`<a href="#${x.id}">${x.tab}${x.plan?'<small>籌備中</small>':''}</a>`).join('');
// hash 沒有改變時，瀏覽器不會觸發 hashchange，要自行回到頂部
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash&&a.hash.slice(1)===now)scrollTo(0,0)});
addEventListener('hashchange',route);
route();
}
