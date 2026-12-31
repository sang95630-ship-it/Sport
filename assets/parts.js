// 共用繪圖部件。主題檔用 const {G,R,T,…}=Notes.parts 取用。
window.Notes={};
Notes.parts=(()=>{
// ===== 繪圖部件：每個動畫是 f(p)，p 由 0 到 1，輸出 400×300 的 SVG。漸變在頁首 <defs>，顏色跟隨深淺色主題 =====
const f2=v=>+v.toFixed(2),L=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const k=(p,a,b)=>{p=cl((p-a)/(b-a));return p*p*p*(p*(p*6-15)+10)};
const bk=(p,a,b)=>{p=cl((p-a)/(b-a))-1;return 1+2.2*p*p*p+1.2*p*p};
const sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs,arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const INK='var(--k)',SO='var(--s)',TY='var(--ty)',TR='var(--tr)',TB='var(--tb)',AY='var(--ay)',AR='var(--ar)',AB='var(--ab)',ED='var(--ed)',u=n=>`url(#${n})`;
const G=(x,y,s,h,o=1,r=0)=>o<.01?'':`<g transform="translate(${f2(x)} ${f2(y)})${r?` rotate(${f2(r)})`:''}${s!==1?` scale(${f2(s)})`:''}"${o<1?` opacity="${f2(o)}"`:''}>${h}</g>`;
const R=(x,y,w,h,r,f,o=1,x2='')=>w<=0||h<=0?'':`<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${r}" fill="${f}"${o<1?` opacity="${f2(o)}"`:''} ${x2}/>`;
const C=(x,y,r,f,o=1,x2='')=>`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(Math.max(0,r))}" fill="${f}"${o<1?` opacity="${f2(o)}"`:''} ${x2}/>`;
const E=(x,y,a,b,f,o=1)=>`<ellipse cx="${f2(x)}" cy="${f2(y)}" rx="${f2(a)}" ry="${f2(b)}" fill="${f}" opacity="${f2(o)}"/>`;
const S=(d,c,w=3,o=1,x2='')=>o<.01?'':`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${f2(o)}" ${x2}/>`;
const F=(d,f,o=1)=>`<path d="${d}" fill="${f}"${o<1?` opacity="${f2(o)}"`:''}/>`;
const T=(x,y,t,o={})=>(o.o??1)<.01?'':`<text x="${f2(x)}" y="${f2(y)}" text-anchor="${o.a||'middle'}" font-size="${o.z||16}" opacity="${f2(o.o??1)}"${o.on?' class="on"':''} style="fill:${o.c||INK}">${t}</text>`;
const shd=(x,y,a,o=1)=>E(x,y,a,a*.13+1.5,u('sh'),o);
const glow=(x,y,r,c,o=1)=>o<.01?'':C(x,y,r,u('g'+c),o);
const ring=(x,y,r,c,o)=>o<.01?'':`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="none" stroke="${c}" stroke-width="3" opacity="${f2(o)}"/>`;
// 沿直線流動的光點
const flow=(x1,y1,x2,y2,ph,c,m=5,o=1)=>arr(m,i=>{const t=((ph+i/m)%1+1)%1,a=sin(t*PI)*o,x=L(x1,x2,t),y=L(y1,y2,t);return a<.03?'':C(x,y,6,u('g'+c),a)+C(x,y,2.3,{y:AY,r:AR,b:AB}[c],a)});
const arrow=(x1,y1,x2,y2,t,c=SO)=>{if(t<=.03)return'';const x=L(x1,x2,t),y=L(y1,y2,t),a=Math.atan2(y2-y1,x2-x1),h=b=>`${f2(x-8*cos(a+b))} ${f2(y-8*sin(a+b))}`;return S(`M${x1} ${y1}L${f2(x)} ${f2(y)}M${h(.6)}L${f2(x)} ${f2(y)}L${h(-.6)}`,c,2.6)};
const badge=(x,y,ok,v)=>v<.02?'':G(x,y,v,C(0,0,14,u(ok?'gB':'gR'))+S(ok?'M-6 .5l4 4.5 8-9.5':'M-5 -5L5 5M5 -5L-5 5','#fff',3));
const pill=(x,y,t,c='n',w=0,o=1)=>{w=w||t.length*16+26;return G(x,y,1,shd(0,18,w*.46,.8)+R(-w/2,-16,w,32,16,u(c=='n'?'shell':'g'+c),1,c=='n'?`stroke="${ED}"`:'')+R(-w/2+7,-13,w-14,9,4.5,u('gl'),c=='n'?.35:.55)+T(0,5.5,t,{z:15.5,c:c=='n'?INK:c=='Y'?'var(--oy)':'#fff',on:c!='n'}),o)};
// 磷酸格、電池
const cell=(x,y,y1=1,s=1,o=1)=>G(x,y,s,R(0,0,25,36,7,u(y1?'gY':'gN'))+R(3,2.5,19,12,5,u('gl'),.6)+T(12.5,24,'P',{z:17,c:y1?'var(--oy)':'var(--on)',on:1}),o);
const bat=(x,y,s,a,b,c,g=null)=>{const full=c>.95,gv=g??(full?1:0);return G(x,y,s,(gv>.01?E(54,28,88,58,u('gy'),gv*.9):'')+shd(54,62,56)+R(104,17,9,22,4,u('gM'))+R(0,0,107,56,15,u('shell'),1,`stroke="${gv>.5?AY:ED}" stroke-width="1.6"`)+[a,b,c].map((v,i)=>R(9+i*31,9,27,38,8,'var(--slot)')+(v>.02?cell(10+i*31,10,full||(a+b<1.9),1,v):'')).join('')+R(7,3.5,92,9,4.5,u('gl'),.45))};
// 細小電池：減少元件，保持流暢
const mini=(x,y,v)=>{const a=v>.95;return G(x,y,1,(v>.01?E(27,14,40,26,u('gy'),v*.9):'')+R(52,8.5,4.5,11,2,u('gM'))+R(0,0,53,28,7.5,u('shell'),1,`stroke="${v>.5?AY:ED}"`)+R(36,5,13,18,4,'var(--slot)')+F('M8 5H14Q18 5 18 9V19Q18 23 14 23H8Q4.500 23 4.500 19V9Q4.500 5 8 5ZM23.500 5H29.500Q33.500 5 33.500 9V19Q33.500 23 29.500 23H23.500Q20 23 20 19V9Q20 5 23.500 5Z',u(a?'gY':'gN'))+(v>.02?R(36,5,13,18,4,u(a?'gY':'gN'),v):'')+S('M8 2.6H46','#fff',2,.4))};
// 備用電、充電底座
const zap=(x,y,s=1,o=1,r=0)=>G(x,y,s,R(-6,17,4,7,1.5,u('gM'))+R(2,17,4,7,1.5,u('gM'))+R(-14,-19,28,38,8,u('gY'))+R(-11,-16.5,22,13,6,u('gl'),.65)+F('M3 -11L-7 2.5H-1L-3 12L7 -2H1Z','var(--oy)'),o,r);
const dock=(x,y,v=1,s=1,o=1)=>G(x,y,s,(v>.05?C(0,-12,34,u('gy'),v*.55):'')+shd(0,17,27)+(v>.02?zap(0,-13,1,v):'')+F('M-22 3Q-22 0 -19 0H-14V5H14V0H19Q22 0 22 3V11Q22 16 17 16H-17Q-22 16 -22 11Z',u('shell'))+S('M-22 3Q-22 0 -19 0H-14V5H14V0H19Q22 0 22 3V11Q22 16 17 16H-17Q-22 16 -22 11Z',ED,1.2)+C(0,10.5,2.2,v>.5?AY:SO,v>.5?1:.5),o);
// 手：拇指在前，四指在後，g 為握緊程度
const hand=(x,y,g=1,o=1)=>{const d=L(9,0,g),fi=(yy,l,r)=>G(34,yy,1,R(-l,-5,l+8,10,5,u('gH'),1,'stroke="var(--hs)" stroke-width=".8"'),1,r);return G(x,y,1,R(86,-17,360,37,10,u('gB'))+R(80,-19,14,41,6,u('shell'),1,`stroke="${ED}"`)+fi(-13-d*.4,38,d*1.4)+fi(-4-d*.3,42,d)+fi(5-d*.1,39,d*.6)+F('M30 -20Q50 -25 84 -16V19Q54 24 34 17Q26 0 30 -20Z',u('gH'))+G(46,14,1,R(-34,-5.5,42,11,5.5,u('gH'),1,'stroke="var(--hs)" stroke-width=".8"'),1,-8-d*2.4),o)};
// 肌肉：c 為收縮程度
const muscle=(x,y,s=1,c=0,g=0)=>{const a=47-9*c,b=17+9*c,w=j=>`M${f2(-a)} 0C${f2(-a*.55)} ${f2(-b*1.3*j)} ${f2(a*.55)} ${f2(-b*1.3*j)} ${f2(a)} 0`;return G(x,y,s,(g>.01?E(0,0,82,58,u('gy'),g):'')+shd(0,b+13,46)+F(`M${f2(-a+9)} -6Q${f2(-a-10)} -3 -64 -4V4Q${f2(-a-10)} 3 ${f2(-a+9)} 6ZM${f2(a-9)} -6Q${f2(a+10)} -3 64 -4V4Q${f2(a+10)} 3 ${f2(a-9)} 6Z`,u('gT'))+F(w(1)+`C${f2(a*.55)} ${f2(b*1.3)} ${f2(-a*.55)} ${f2(b*1.3)} ${f2(-a)} 0Z`,u('gMu'))+[-.72,-.42,-.12,.18,.48,.76].map(j=>S(w(j),'#fff',1.1,.34)).join('')+E(-4,-b*.52,a*.5,b*.2,'#fff',.28))};
// 粒線體：外膜、內膜和摺疊
const mito=(x,y,s=1,ph=0,o=1)=>G(x,y,s,E(0,0,84,58,u('gb'),.55)+shd(0,43,50,.45)+F('M-60 2C-60 -33 -22 -40 6 -38C44 -36 63 -22 61 4C59 33 24 40 -8 38C-42 37 -60 26 -60 2Z',u('gB'))+F('M-53 2C-53 -27 -20 -33 6 -31C38 -30 55 -18 54 4C52 27 22 33 -8 31C-38 30 -53 21 -53 2Z','var(--mi)')+[['var(--mc)',7],['var(--mh)',2]].map(z=>S('M-43 5C-41 -24 -31 -24 -28 -2C-26 23 -18 24 -14 0C-11 -29 -3 -29 0 -2C3 27 12 27 15 0C18 -26 26 -25 29 -1C31 20 38 18 43 -6',z[0],z[1])).join('')+arr(5,i=>{const t=(ph*2+i/5)%1;return C(-42+84*t,sin(t*17+i)*13,2.2,'#ffe27a',sin(t*PI))})+E(-14,-33.5,30,2.6,'#fff',.4),o);
// 粒子
const ball=(x,y,r,c,t='',o=1,z=0)=>o<.01?'':G(x,y,1,C(0,0,r,u('s'+c))+E(-r*.3,-r*.48,r*.4,r*.22,'#fff',.55)+(t?T(0,r*.36,t,{z:z||r*1.05,c:c=='Y'?'var(--oy)':c=='N'?'var(--on)':'#fff',on:1}):''),o);
const H=(x,y,o=1,s=1)=>ball(x,y,14*s,'R','H⁺',o,14.5*s),Ox=(x,y,o=1)=>ball(x,y,15,'B','O',o,16);
const water=(x,y,s=1,o=1)=>G(x,y,s,C(-13,9,8,u('sW'))+C(13,9,8,u('sW'))+C(0,0,15,u('sB'))+E(-5,-7,6,3.4,'#fff',.55)+T(0,5.5,'O',{z:15,c:'#fff',on:1}),o);
const co2=(x,y,s=1,o=1)=>G(x,y,s,C(-15,0,10,u('sB'))+C(15,0,10,u('sB'))+C(0,0,12,u('sN'))+E(-4,-6,5,2.6,'#fff',.5),o);
const mol=(x,y,n,s=1,o=1,r=0)=>{const q=i=>[(i-(n-1)/2)*15,i%2?-6:6];return G(x,y,s,S('M'+Array.from({length:n},(_,i)=>q(i).join(' ')).join('L'),'var(--bo)',4.5)+arr(n,i=>C(q(i)[0],q(i)[1],7.6,u('sY'))+E(q(i)[0]-2.4,q(i)[1]-3.5,3,1.7,'#fff',.6)),o,r)};
// 機械
const gear=(x,y,r,a,c='M',n=10)=>{let d='';for(let i=0;i<n;i++)for(const[t,q]of[[-.3,0],[-.17,1],[.17,1],[.3,0]]){const g=a+(i+t)*2*PI/n,z=r+q*r*.27;d+=(d?'L':'M')+f2(z*cos(g))+' '+f2(z*sin(g))}return G(x,y,1,F(d+'Z',u('g'+c))+C(0,0,r*.68,u('gd'),.5)+arr(5,i=>{const g=a+i*2*PI/5;return C(r*.44*cos(g),r*.44*sin(g),r*.13,'var(--ho)',.75)})+C(0,0,r*.2,'var(--ho)'))};
const belt=(x,y,w,ph)=>shd(x+w/2,y+19,w*.54)+R(x-13,y-12,w+26,24,12,u('gK'))+arr(Math.round(w/17),i=>{const t=((ph+i/Math.round(w/17))%1+1)%1;return R(x+w*t-1.5,y-11.5,3,4,1,'#fff',.28*sin(t*PI)+.08)})+[x,x+w/2,x+w].map(z=>C(z,y,8,u('gM'))+S(`M${f2(z-5*cos(ph*20))} ${f2(y-5*sin(ph*20))}L${f2(z+5*cos(ph*20))} ${f2(y+5*sin(ph*20))}`,'var(--ho)',1.6,.6)).join('');
const plant=(x,y,w,h,st='b',o=1)=>shd(x+w/2,y+h+4,w*.52)+R(x,y,w,h,16,u('shell'),o,`stroke="${st=='r'?AR:ED}" stroke-width="${st=='r'?2:1.4}"`)+R(x+8,y+3,w-16,8,4,u('gl'),.4)+C(x+w-13,y+13,8,u('g'+st))+C(x+w-13,y+13,3.4,{y:AY,r:AR,b:AB}[st]);
const truck=(x,y,load,dir=1,lab='',c=INK)=>G(x,y,1,shd(0,17,38)+G(0,0,1,`<g transform="scale(${dir} 1)">`+R(-36,3,52,7,3,u('gM'))+R(-36,-3,50,7,3,u(load>.5?'gY':'gN'))+F('M17 10V-14Q17 -18 21 -18H28Q32 -18 34 -14L39 -3Q41 0 41 4V7Q41 10 38 10Z',u(load>.5?'gY':'gN'))+F('M23 -13H28Q30 -13 31 -11L34 -3H23Z','var(--win)')+C(40,4,2,'#fff',.9)+'</g>'+[-23,27].map(q=>{const w=q*dir,a=x/7;return C(w,11,7.5,u('gK'))+C(w,11,3.4,u('gM'))+S(`M${f2(w-2.6*cos(a))} ${f2(11-2.6*sin(a))}L${f2(w+2.6*cos(a))} ${f2(11+2.6*sin(a))}`,'var(--ho)',1.2)}).join(''))+(load>.02?H(-23*dir,-15,load,.88)+H(2*dir,-15,load,.88):'')+(lab?T(0,39,lab,{c,z:15}):''));
const road=(x1,x2,y,ph=0)=>R(x1,y,x2-x1,7,3.5,u('gK'),.9)+arr(Math.floor((x2-x1)/22),i=>R(x1+8+i*22,y+2.8,10,1.4,.7,'#fff',.5));
// 液體：有波浪和高光的容器
const liquid=(id,x,y,w,h,v,ph,c,r=12)=>{const top=y+h*(1-v),a=v>.02&&v<.995?2.6:0;let d=`M${f2(x)} ${f2(y+h)}V${f2(top)}`;for(let i=0;i<=16;i++)d+=`L${f2(x+w*i/16)} ${f2(top+a*sin(i*.75+ph*38))}`;return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})">`+F(d+`V${f2(y+h)}Z`,u('g'+c))+arr(5,i=>{const t=(ph*3+i*.23)%1;return C(x+w*(.16+.17*i),L(y+h,top+4,t),1.6+i%3*.7,'#fff',v>.08?.5*sin(t*PI):0)})+'</g>'};
const tube=(x,y,w,h,v,c,o=1)=>R(x,y,w,h,h/2,'var(--slot)',o)+(v>.01?R(x+3,y+3,Math.max(h-6,(w-6)*v),h-6,(h-6)/2,u('g'+c),o)+R(x+10,y+6,Math.max(4,(w-6)*v-16),(h-6)*.26,3,'#fff',.38*o):'');
const sponge=(x,y,w,h,q=0)=>{const n=Math.max(2,Math.round(w/47)),m=Math.max(1,Math.round(h/46));return shd(x+w/2,y+h+5,w*.5)+R(x-q,y+q,w+2*q,h-q,18,u('gS'))+R(x+10,y+4+q,w-20,7,3.5,'#fff',.3)+arr(Math.round(w*h/520),i=>C(x+8+(i*47.3)%(w-16),y+14+(i*29.7)%(h-20),1.8+i%3,'var(--sp)',.32))+arr(m*n,i=>E(x+w*(i%n+.5)/n,y+h*(Math.floor(i/n)+.5)/m+q,15.5,14.5,'var(--sp)',.62))};
// 人物
const limb=(q,c,w=8)=>S('M'+q.map(a=>a.map(f2).join(' ')).join('L'),c,w);
const runner=(x,y,a,s=1)=>{const J=(o,l,t)=>[o[0]+l*sin(t),o[1]+l*cos(t)],hp=[0,0],sh=[9,-31],leg=q=>{const t=.22+.78*sin(q),m=.22+1.25*Math.max(0,cos(q)),n=J(hp,20,t),e=J(n,20,t-m);return[hp,n,e,J(e,6,t-m+1.5)]},arm=q=>{const t=-.15+.85*sin(q),n=J(sh,14,t);return[sh,n,J(n,13,t+1.65)]};return G(x,y,s,shd(3,45,24)+G(0,-3.2*abs(sin(a)),1,limb(arm(a),'var(--f2)',6)+limb(leg(a+PI),'var(--f2)')+limb([hp,sh],'var(--f1)',13)+C(15,-46,8.6,u('gF'))+limb(leg(a),'var(--f1)')+limb(arm(a+PI),'var(--f1)',6.5)))};
const press=(x,y,h,c='K')=>{const sx=x-16,sy=y-4,d=L(11,31,h),b=Math.sqrt(Math.max(0,16.5*16.5-d*d/4)),hy=sy-d;return shd(x,y+49,66)+R(x-62,y+4,104,9,4.5,u('gM'))+R(x-50,y+12,6,34,3,u('gM'))+R(x+26,y+12,6,34,3,u('gM'))+limb([[x+24,y-5],[x+47,y-9],[x+56,y+41],[x+64,y+42]],'var(--f1)',9)+limb([[x-14,y-4],[x+22,y-4]],'var(--f1)',15)+C(x-39,y-5,9.5,u('gF'))+C(sx,hy,22,u('g'+c))+C(sx,hy,16,'none',1,'stroke="#fff" stroke-opacity=".28" stroke-width="2"')+C(sx,hy,5.5,u('gM'))+limb([[sx,sy],[sx+b,sy-d/2],[sx,hy]],'var(--f2)',7)};
const tick6=[0,1,2,3,4,5];
return{f2,L,cl,k,bk,sin,cos,PI,abs,arr,INK,SO,TY,TR,TB,AY,AR,AB,ED,u,G,R,C,E,S,F,T,shd,glow,ring,flow,arrow,badge,pill,cell,bat,mini,zap,dock,hand,muscle,mito,ball,H,Ox,water,co2,mol,gear,belt,plant,truck,road,liquid,tube,sponge,limb,runner,press,tick6};
})();
