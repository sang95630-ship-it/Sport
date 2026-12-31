// 主題：運動後放鬆。欄位說明見 topics/template.js
// 用色：黃＝按壓（滾筒、按摩球），藍＝伸展，紅＝停止或警示
(()=>{
const {f2,L,cl,k,sin,cos,PI,abs,arr,INK,SO,TY,TR,TB,AY,AR,AB,ED,u,G,R,C,E,S,F,T,shd,glow,arrow,badge,muscle,limb,runner}=Notes.parts;
const LN='var(--ln)',SL='var(--slot)',OY='var(--oy)',F1='var(--f1)',F2='var(--f2)';

// ===== 本主題專用部件 =====
const FL=232,floor=(y=FL)=>S(`M20 ${y}H380`,LN,5);
// 由兩端求中間關節；d 為彎曲方向
const ik=(a,b,l,m,d=1)=>{const x=b[0]-a[0],y=b[1]-a[1],D=Math.min(l+m-.1,Math.hypot(x,y)||1),q=(l*l-m*m+D*D)/(2*D),h=Math.sqrt(Math.max(0,l*l-q*q))*d,w=Math.hypot(x,y)||1;return[a[0]+(q*x-h*y)/w,a[1]+(q*y+h*x)/w]};
const pt=(o,l,g)=>[o[0]+l*cos(g),o[1]+l*sin(g)],mix=(a,b,t)=>[L(a[0],b[0],t),L(a[1],b[1],t)];
// ===== 側面人體 =====
// 所有姿勢共用同一比例：U 為身高，各段長度為身高的固定倍數，不會隨姿勢伸縮
const BP={tr:.288,nk:.118,th:.245,sh:.246,ua:.186,fa:.15,hd:.06};
const nrm=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],w=Math.hypot(x,y)||1;return[x/w,y/w]},ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),go=(o,v,l)=>[o[0]+v[0]*l,o[1]+v[1]*l];
// 錐形肢體：兩端半徑不同
const cap=(a,b,r,q)=>{const g=ang(a,b),D=Math.hypot(b[0]-a[0],b[1]-a[1]);if(D<=abs(r-q)+.1)return C(a[0],a[1],Math.max(r,q),'currentColor');const t=Math.acos((r-q)/D),P=(o,l,e)=>pt(o,l,e).map(f2).join(' ');return`<path d="M${P(a,r,g+t)}A${f2(r)} ${f2(r)} 0 ${t<PI/2?1:0} 1 ${P(a,r,g-t)}L${P(b,q,g-t)}A${f2(q)} ${f2(q)} 0 ${t>PI/2?1:0} 1 ${P(b,q,g+t)}Z"/>`};
const paint=(h,c,x='')=>`<g fill="${c}" color="${c}" ${x}>${h}</g>`;
// 正面方向：f=1 時，站立者面向右。腿和手由近端向遠端計，軀幹由髖向肩計
const front=(a,b,f)=>{const d=nrm(a,b);return[f*d[1],-f*d[0]]};
// 腿：o 可給踝的位置 to（自動求膝，膝蓋必定向正面屈），或給大腿、小腿角度 g
const leg=(U,p,f,o)=>{const l=BP.th*U,m=BP.sh*U;let kn,an;if(o.to){kn=ik(p,o.to,l,m,-f);const D=Math.hypot(o.to[0]-p[0],o.to[1]-p[1]);an=D>l+m-.1?go(p,nrm(p,o.to),l+m-.1):o.to;if(o.open)kn=mix(kn,mix(p,an,.5),o.open)}else{kn=pt(p,l,o.g[0]);an=pt(kn,m,o.g[1])}
 const fr=front(kn,an,f),dn=nrm(kn,an),pf=o.pf||0,ft=o.flat!=null?[cos(o.flat),sin(o.flat)]:[fr[0]*cos(pf)+dn[0]*sin(pf),fr[1]*cos(pf)+dn[1]*sin(pf)];
 let so=[-f*ft[1],f*ft[0]];                          // 腳底一側
 const hl=go(go(an,ft,-.03*U),so,.02*U),bl=go(go(an,ft,.078*U),so,.027*U),te=go(go(an,ft,.113*U),so,.029*U),bk=[-fr[0],-fr[1]],tf=front(p,kn,f);
 return{k:kn,a:an,heel:hl,ball:bl,toe:te,ft,so,d:cap(p,kn,.051*U,.031*U)+cap(go(mix(p,kn,.12),tf,.012*U),go(mix(p,kn,.6),tf,.008*U),.044*U,.034*U)+cap(kn,an,.03*U,.018*U)+cap(go(mix(kn,an,.06),bk,.002*U),go(mix(kn,an,.32),bk,.012*U),.029*U,.027*U)+cap(go(mix(kn,an,.32),bk,.012*U),go(mix(kn,an,.8),bk,.002*U),.027*U,.019*U)+cap(an,hl,.019*U,.018*U)+cap(an,bl,.021*U,.013*U)+cap(hl,bl,.018*U,.013*U)+cap(bl,te,.013*U,.01*U)}};
// 手：to 為掌心位置；肘自動向後屈，e=-1 時反向（例如雙手抱頭）
const arm=(U,s,f,o)=>{const l=BP.ua*U,m=BP.fa*U,D=Math.hypot(o.to[0]-s[0],o.to[1]-s[1]),w=D>l+m-.1?go(s,nrm(s,o.to),l+m-.1):o.to,e=ik(s,w,l,m,f*(o.e||1)),h=o.h!=null?pt(w,.05*U,o.h):go(w,nrm(e,w),.05*U);return{e,w,h,d:cap(s,e,.03*U,.022*U)+cap(e,w,.022*U,.015*U)+cap(w,h,.017*U,.013*U)}};
// 頭：由頸軸決定方向，鼻尖指出面向
const skull=(U,c,ax,f)=>{const fr=[-f*ax[1],f*ax[0]],r=BP.hd*U,n=go(go(c,fr,r*.98),ax,-r*.12),q=ang([0,0],ax)*180/PI;return`<ellipse cx="${f2(c[0])}" cy="${f2(c[1])}" rx="${f2(r*1.16)}" ry="${f2(r*.96)}" transform="rotate(${f2(q)} ${f2(c[0])} ${f2(c[1])})"/>`+cap(go(c,fr,r*.55),n,r*.34,r*.13)+cap(go(go(c,fr,r*.25),ax,-r*.45),go(go(c,fr,r*.42),ax,-r*.78),r*.6,r*.36)};
// 全身：p 髖、t 軀幹角度（髖向肩）、t2 上背角度、n 頸角度；A 近側腿、B 遠側腿、a 近側手、b 遠側手
const man=o=>{const{U,p,f=1}=o,m=pt(p,BP.tr*U*.55,o.t),s=pt(m,BP.tr*U*.45,o.t2??o.t),c=pt(s,BP.nk*U,o.n),A=leg(U,p,f,o.A),B=leg(U,o.pB||p,f,o.B),a=o.a&&arm(U,s,f,o.a),b=o.b&&arm(U,s,f,o.b),
 tf=v=>{const d=nrm(p,v);return[-f*d[1],f*d[0]]},w=tf(m),z=(d=>[-f*d[1],f*d[0]])(nrm(m,s)),ax=nrm(s,c);
 const tor=cap(p,go(m,w,.004*U),.056*U,.05*U)+cap(go(p,w,-.014*U),go(mix(p,m,.35),w,-.004*U),.05*U,.04*U)+cap(go(m,z,.004*U),go(mix(m,s,.62),z,.012*U),.05*U,.055*U)+cap(go(mix(m,s,.62),z,.008*U),s,.054*U,.036*U)+cap(s,go(s,ax,.075*U),.03*U,.026*U);
 return{s,m,c,A,B,a,b,d:(b?paint(b.d,F2):'')+paint(B.d,F2)+(o.mid||'')+(o.dim?paint(A.d,F2):'')+paint(tor+(o.dim?'':A.d)+skull(U,c,ax,f),F1)+(o.top||'')+(a?paint(a.d,F2,`stroke="${F2}" stroke-width="2.4" stroke-linejoin="round"`)+paint(a.d,F1):'')}};
// 肌肉標示：貼着大腿或小腿的正面（d=1）或背面（d=-1）
const mus=(U,a,b,f,d,x,y,r,c,o=1,off=.026)=>{const n=front(a,b,f),q=go(mix(a,b,(x+y)/2),n,d*off*U),l=Math.hypot(b[0]-a[0],b[1]-a[1])*(y-x)/2;return o<.02?'':`<ellipse cx="${f2(q[0])}" cy="${f2(q[1])}" rx="${f2(l)}" ry="${f2(r*U)}" transform="rotate(${f2(ang(a,b)*180/PI)} ${f2(q[0])} ${f2(q[1])})" fill="${c}" opacity="${f2(o)}"/>`};
const roller=(x,y,r,a)=>shd(x,y+r+2,r)+C(x,y,r,u('gY'))+C(x,y,r*.55,u('gK'))+arr(6,i=>C(x+r*.78*cos(a+i*PI/3),y+r*.78*sin(a+i*PI/3),r*.1,OY,.55))+C(x,y,r,'none',1,`stroke="${ED}"`);
const orb=(x,y,r,a=0)=>shd(x,y+r+2,r)+C(x,y,r,u('sY'))+S(`M${f2(x+r*.6*cos(a))} ${f2(y+r*.6*sin(a))}Q${f2(x)} ${f2(y)} ${f2(x-r*.6*sin(a))} ${f2(y+r*.6*cos(a))}`,OY,1.6,.6);
const seat=(x,y,w=92)=>R(x,y,w,8,4,u('gM'))+R(x+5,y+8,7,FL-y-8,3,u('gM'))+R(x+w-12,y+8,7,FL-y-8,3,u('gM'));
const head=(a,b,c)=>T(200,28,a,{z:20})+(b?T(200,262,b,{z:17,c:c||INK}):'');
const sub=(t,o=1)=>T(200,286,t,{z:15,c:SO,o});
const card=(x,y,w,h,o=1,c=ED)=>R(x,y,w,h,18,u('shell'),o,`stroke="${c}" stroke-width="${c==ED?1.4:2.6}"`);
const wave=(p,n)=>.5-.5*cos(p*2*PI*n);           // 0→1→0，n 為來回次數
const curl=(x,y,r,a,b,c,o=1)=>{const p=pt([x,y],r,a),q=pt([x,y],r,b),s=b>a?1:0,t=b+(s?PI/2:-PI/2),h=e=>pt(q,8,t+PI+e);return S(`M${p.map(f2).join(' ')}A${r} ${r} 0 0 ${s} ${q.map(f2).join(' ')}M${h(.55).map(f2).join(' ')}L${q.map(f2).join(' ')}L${h(-.55).map(f2).join(' ')}`,c,3,o)};

// ===== 動作：m 由 0 到 1 為動作幅度，r 為滾動位置 =====
// 俯臥：手肘固定，身體前後移動，滾筒走身體一半的距離
const quad=(m,r)=>{const U=286,D=L(-15,15,r),e=[112,FL-7],l=BP.ua*U,s=[e[0]+D,e[1]-Math.sqrt(l*l-D*D)],g=PI+.17,p=go(s,[cos(g),sin(g)],-BP.tr*U),x=246+D/2,b=man({U,p,f:-1,t:PI+.17,n:PI+.3,A:{g:[.06,L(.06,-1.75,m)],pf:L(.15,.5,m)},B:{g:[.05,.05],pf:.12}});
 const ar=(q,c,x)=>{const e2=[e[0]+q,e[1]-q*.3],w=[e2[0]-43,e2[1]];return paint(cap(s,e2,.03*U,.022*U)+cap(e2,w,.022*U,.015*U)+cap(w,[w[0]-14,w[1]+1],.017*U,.013*U),c,x)},a=ar(0,F1,`stroke="${F2}" stroke-width="2"`);
 return floor()+roller(x,FL-15,14.5,x/7)+ar(7,F2,'')+b.d+mus(U,p,b.A.k,-1,1,.14,.82,.017,AY,.95)+a};
// 跪姿：後膝固定，後腳背放梳化
const couch=m=>{const U=248,K=[158,FL-8],p=pt(K,BP.th*U,L(-1.2,-1.36,m)),an=pt(K,BP.sh*U,-2.2),b0=o=>man({U,p,t:L(-.85,-1.52,m),n:L(-.95,-1.5,m),A:{g:[ang(p,K),-2.2],pf:.66},B:{to:[p[0]+64,FL-11],flat:0},...o}),z=b0({}),h=mix([z.B.k[0]-4,z.B.k[1]-12],[z.B.k[0]-22,z.B.k[1]-12],m),b=b0({a:{to:h,h:.35},b:{to:[h[0]+7,h[1]+1],h:.35}});
 return floor()+R(26,an[1]+7,an[0]-22,FL-an[1]-7,10,u('gN'))+R(26,an[1]-42,20,FL-an[1]+42,9,u('gN'))+R(134,FL-4,50,6,3,u('gM'))+b.d+mus(U,p,K,1,1,-.12,.72,.018,AB,L(.15,1,m))};
// 坐姿：球在大腿後側與椅面之間
const ham=m=>{const U=246,p=[146,158],y=176,b=man({U,p,t:-1.5,n:-1.42,A:{g:[-.17,L(1.62,.12,m)],pf:.1},B:{to:[212,FL-11],flat:0},b:{to:[186,140],h:.3},a:{to:[176,141],h:.2}}),x=184;return floor()+R(94,84,8,94,4,u('gM'))+seat(98,y,98)+b.d+orb(x,y-7,7.5,m*1.5)+mus(U,p,b.A.k,1,-1,.3,.92,.013,AY,.95,.028)};
// 仰臥：伸直的腿向上抬，帶套住腳掌
const lie=(U,x,g,o={})=>man({U,p:[x,FL-.058*U],t:PI,n:PI+.04,A:{g:[-g,-g-(o.kb||0)],pf:.05},B:{g:[.035,.03],pf:.18},...o});
const strap=m=>{const U=282,x=186,g=L(.8,1.42,m),z=lie(U,x,g,{kb:-.06}),q=mix(z.A.ball,z.A.heel,.35),h=mix([162,150],[150,146],m),b=lie(U,x,g,{kb:-.06,a:{to:h},b:{to:[h[0]+7,h[1]-3]}}),so=go(q,z.A.so,3);
 return floor()+S(`M${b.b.w.map(f2).join(' ')}L${go(so,z.A.ft,5).map(f2).join(' ')}`,AB,3,.55)+b.d+S(`M${b.a.w.map(f2).join(' ')}L${so.map(f2).join(' ')}`,AB,4)+C(b.a.w[0],b.a.w[1],5,F1)+mus(U,[x,FL-.058*U],b.A.k,1,-1,.18,.92,.018,AB,L(.25,1,m))};
// 坐地：球在臀部下，近側膝向外打開
const glute=m=>{const U=250,p=[176,FL-30],h=[90,FL-11],b=man({U,p,t:-2.3,n:-1.75,A:{to:[250,FL-11],flat:0,open:L(0,.72,m)},B:{to:[259,FL-11],flat:0},a:{to:h,h:2.9},b:{to:[h[0]+9,h[1]],h:2.9}});return floor()+orb(171,FL-9,8.5,m*1.6)+b.d+E(172,FL-26,14,6,AY,.95)+curl(212,170,44,-1.75,-.55,INK,.8)};
// 蹺腳：左為正面看腿的擺位，右為側面看前傾
const four=m=>{const U=190,y=186,q=[92,y-10],hd=.06*U,
 fr=R(q[0]-36,y,72,7,3.5,u('gM'))+R(q[0]-32,y+7,6,FL-y-7,3,u('gM'))+R(q[0]+26,y+7,6,FL-y-7,3,u('gM'))+paint(cap([q[0]+13,q[1]],[q[0]+17,y-3],10,8.5)+cap([q[0]+17,y-3],[q[0]+17,FL-9],6.5,4)+cap([q[0]+17,FL-7],[q[0]+19,FL-4],5.5,5),F2)
  +paint(cap([q[0],q[1]-2],[q[0],q[1]-26],17,14)+cap([q[0],q[1]-26],[q[0],q[1]-46],15,18)+cap([q[0]-16,q[1]-52],[q[0]+16,q[1]-52],6.5,6.5)+cap([q[0],q[1]-54],[q[0],q[1]-66],6,5.5)+`<ellipse cx="${q[0]}" cy="${q[1]-76}" rx="${f2(hd*.92)}" ry="${f2(hd*1.16)}"/>`,F1)
  +paint(cap([q[0]-11,q[1]+1],[q[0]-31,y-5],10.5,7)+cap([q[0]-31,y-5],[q[0]+15,y-13],6.5,4)+cap([q[0]+16,y-14],[q[0]+26,y-8],4.2,3),F1,`stroke="${F2}" stroke-width="1.6"`)
  +paint(cap([q[0]-19,q[1]-50],[q[0]-32,q[1]-22],5.5,4)+cap([q[0]-32,q[1]-22],[q[0]-30,y-13],4,3)+cap([q[0]+19,q[1]-50],[q[0]+31,q[1]-22],5.5,4)+cap([q[0]+31,q[1]-22],[q[0]+17,y-19],4,3),F1,`stroke="${F2}" stroke-width="1.6"`)+E(q[0]-19,y+1,9,3.4,AB,.95),
 p=[256,y-10],g=L(-1.5,-.82,m),K=[p[0]+BP.th*U,p[1]+1],s=pt(p,BP.tr*U,g),b=man({U,p,t:g,n:g+.1,dim:1,A:{to:[K[0],FL-9],flat:0},B:{to:[K[0],FL-9],flat:0},a:{to:[K[0]-10,K[1]-15],h:.4},b:{to:[K[0]-3,K[1]-15],h:.4}}),
 kn=[p[0]+27,p[1]+5];
 return floor()+T(92,52,'正面',{z:15,c:SO})+T(290,52,'側面',{z:15,c:SO})+S('M186 46V222',LN,2)+fr+R(p[0]-26,y,60,7,3.5,u('gM'))+R(p[0]-22,y+7,6,FL-y-7,3,u('gM'))+R(p[0]+22,y+7,6,FL-y-7,3,u('gM'))+b.d
  +paint(cap([p[0]+4,p[1]],kn,10.5,7.5)+cap(kn,[K[0]-1,K[1]-8],6.8,4)+cap([K[0]-2,K[1]-9],[K[0]+11,K[1]-5],4.4,3.2),F1,`stroke="${F2}" stroke-width="1.6"`)+E(p[0]-7,p[1]+5,8,6,AB,L(.25,1,m))+S(`M${pt(p,24,g-.0).map((v,i)=>v+(i?0:-15)).map(f2).join(' ')}L${s.map((v,i)=>v+(i?-2:-13)).map(f2).join(' ')}`,AB,3,.8*m,'stroke-dasharray="5 6"')+curl(p[0],p[1],95,-1.42,L(-1.4,-.85,m),AB,m)};
// 坐地：小腿放滾筒，滾筒走小腿一半的距離，再勾腳踩腳
const calf=(m,r)=>{const U=250,D=L(-14,14,r),p=[158,FL-15],h=[66,FL-11],x=258+D/2,b=man({U,p,t:-2.2,n:-1.7,A:{to:[288+D,FL-33],pf:L(0,.85,m)},B:{to:[212,FL-11],flat:0},a:{to:h,h:2.9},b:{to:[h[0]+9,h[1]],h:2.9}});return floor()+b.d.replace('</g>','</g>'+roller(x,FL-13,12,x/6))+mus(U,b.A.k,b.A.a,1,-1,.14,.7,.012,AY,.95,.016)};
// 推牆：後腳全腳掌貼地，b 為後膝微曲
const wall=b=>{const U=214,a=[118,FL-9],p=[L(181,186,b),L(138,150,b)],t=L(-1.18,-1.25,b),W=[276,L(98,104,b)],o=man({U,p,t,n:t+.06,A:{to:a,flat:0},B:{to:[222,FL-9],flat:0},a:{to:[W[0]-6,W[1]],h:-1.5},b:{to:[W[0]-6,W[1]-7],h:-1.5}});return floor()+R(W[0],46,14,FL-46,4,u('gN'))+o.d+mus(U,o.A.k,o.A.a,1,-1,.08,.52,.016,AB,L(1,.2,b),.022)+mus(U,o.A.k,o.A.a,1,-1,.45,.92,.011,AB,L(.2,1,b),.014)};
// 腳底特寫：足弓、五趾、腳踝
const foot=r=>{const x=L(128,262,r),y=FL-24,g=E(214,150,120,40,F2,0);return S('M40 232H360',LN,5)+orb(x,y,22,x/20)+g
 +F('M92 40H160C158 78 160 100 176 114C206 128 246 136 284 150C300 154 318 160 326 170C332 180 326 187 314 188C292 190 274 188 254 186C226 176 196 174 170 184C150 191 118 193 100 186C82 178 80 158 86 138C94 112 94 78 92 40Z',F1)
 +[[318,172,13],[304,166,10],[292,161,9]].map((q,i)=>i?'':C(q[0],q[1],q[2],F1)).join('')+S('M300 160Q312 164 316 172',F2,2.4)+S('M322 166Q328 168 329 174',F2,2.4)+C(134,116,10,F2,.55)+S('M170 184C196 174 226 176 254 186',AY,6,.95)+S('M104 187C130 193 150 191 170 184M254 186C274 188 292 190 312 188',AY,3,.35)};
// 仰臥：滾筒在上背，上背向後彎，骨盆和腰不動
const upper=m=>{const U=262,p=[222,FL-15],t=PI+.55,t2=L(PI+.42,PI-.18,m),n=L(PI+.5,PI-.32,m),z=man({U,p,t,t2,n,A:{to:[300,FL-11],flat:0},B:{to:[309,FL-11],flat:0}}),ax=nrm(z.s,z.c),h=go(go(z.c,[ax[1],-ax[0]],.052*U),ax,.02*U),b=man({U,p,t,t2,n,A:{to:[300,FL-11],flat:0},B:{to:[309,FL-11],flat:0},a:{to:h,h:ang(z.c,z.s)},b:{to:[h[0]+5,h[1]-3],h:ang(z.c,z.s)}});return floor()+roller(z.m[0]-3,FL-15,14.5,m*.9)+b.d+E(z.m[0]-3,z.m[1]+6,15,5.5,AY,.95)};
// 站立前彎：由髖部摺疊，手臂自然垂下
const bend=m=>{const U=206,p=[L(192,184,m),FL-9-.489*U],t=L(-.3,.42,m),s=pt(p,BP.tr*U,t),w=[s[0]+L(2,-4,m),s[1]+(BP.ua+BP.fa)*U-1],b=man({U,p,t,n:t+L(.1,.35,m),A:{to:[196,FL-9],flat:0},B:{to:[202,FL-9],flat:0},a:{to:w},b:{to:[w[0]+6,w[1]]}});return b.d+mus(U,p,b.A.k,1,-1,.1,.9,.017,AB,.9)};
const reach=m=>FL-9-.489*206+BP.tr*206*sin(L(-.3,.42,m))+(BP.ua+BP.fa+.06)*206;

// ===== 動畫：f(p)，p 由 0 到 1，輸出 400×300 的 SVG 內容 =====
const ART={
intro:p=>{const q=[.08,.36,.64].map(a=>k(p,a,a+.16));return G(0,-28,1,quad(wave(p,3),wave(p,2)))+[['先按','Y'],['再拉','B'],['再試','K']].map((a,i)=>G(80+i*120,246,L(.85,1,q[i]),R(-48,-21,96,42,21,u('g'+a[1]))+T(0,7,a[0],{z:20,c:a[1]=='Y'?OY:'#fff'}),L(.25,1,q[i]))).join('')+T(140,253,'→',{z:20})+T(260,253,'→',{z:20})+T(200,290,'每個部位約 4 分鐘',{z:15,c:SO})},
why:[
p=>{const a=k(p,.08,.4),b=k(p,.45,.65);return head('做完伸展，翌日少痛多少？')+R(30,96,340,46,14,SL)+R(34,100,332*a,38,10,u('gN'))+(b>.02?R(34+332*.965,94,332*.035,50,3,u('gB'),b):'')+T(34,166,'0',{a:'start',z:15,c:SO})+T(366,166,'100 分',{a:'end',z:15,c:SO})+T(200,84,'痠痛評分',{z:16,c:SO})+T(200,216,'約 1 分',{z:38,c:TB,o:b})+T(200,254,'滿分 100，感覺不到分別',{z:18,o:k(p,.68,.82)})+T(200,284,'運動後 1 日，4 項試驗合併',{z:14,c:SO})},
p=>{const a=k(p,.08,.35),b=k(p,.42,.65),r=(y,t,v,c,o,m)=>T(26,y,t,{a:'start',z:18})+T(374,y,v,{a:'end',z:18,c,o})+R(26,y+12,348,24,12,SL)+R(29,y+15,342*m,18,9,u(c==TY?'gY':'gN'));return head('滾筒按壓後')+r(66,'痠痛感','改善 6%',TY,a,.3*a)+r(136,'跳躍表現','幾乎沒有分別',SO,b,.03*b)+card(26,196,348,56,k(p,.7,.85))+T(200,230,'整體作用偏小，但痠痛感有改善',{z:18,o:k(p,.7,.85)})+T(200,282,'棒長為示意；7 項運動後使用的研究',{z:14,c:SO})},
p=>{const m=k(p,.1,.65),g=L(-.5,-1.15,m);return head('比較肯定的好處：活動幅度')+floor()+(()=>{const U=216,q=[128,FL-.058*U],a=pt(q,112,g),z=pt(q,124,-.5),e=pt(q,84,-.5),f=pt(q,84,g);return F(`M${q.map(f2)}L${e.map(f2)}A84 84 0 0 0 ${f.map(f2)}Z`,u('gb'),.9)+S(`M${q.map(f2)}L${z.map(f2)}`,SO,3,.7,'stroke-dasharray="7 7"')+lie(U,128,-g,{a:{to:[142,FL-8],h:0}}).d})()+T(300,112,'伸展、滾壓',{z:18})+T(300,138,'都能增加',{z:18})+badge(300,168,1,k(p,.66,.8))+T(200,264,'關節能走多遠，不等於肌肉恢復多快',{z:17})+T(200,288,'角度為示意',{z:13,c:SO})},
p=>{const a=k(p,.1,.35),b=k(p,.42,.66);return head('運動後慢行，能減痠痛嗎？')+runner(200,90,p*34,.76)+card(18,134,176,100)+card(206,134,176,100)+T(106,164,'99 項研究合併',{z:16,c:SO})+T(294,164,'文獻回顧',{z:16,c:SO})+T(106,204,'能減輕',{z:25,c:TB,o:a})+T(294,204,'多數顯示不能',{z:22,c:TR,o:b})+T(200,264,'來源互相矛盾，所以並列',{z:18,o:k(p,.7,.85)})+sub('覺得舒服就做，不必勉強')}],
press:[
p=>{const a=k(p,.08,.35),b=k(p,.45,.7),q=(x,w,d,o,c)=>{const y=150;return F(`M${x-80} ${y}H${x-w}Q${x} ${f2(y+d*2*o)} ${x+w} ${y}H${x+80}V206H${x-80}Z`,u('gMu'))+arr(3,i=>S(`M${x-76} ${184+i*8}H${x+76}`,'#fff',1,.3))};return head('同一體重，接觸面不同')+q(104,46,10,a)+q(296,20,17,b)+roller(104,L(94,122,a),36,0)+orb(296,L(108,146,b),17)+T(104,234,'滾筒',{z:20})+T(296,234,'按摩球',{z:20})+T(104,260,'面積大，較溫和',{z:16,c:SO,o:a})+T(296,260,'面積小，較集中',{z:16,c:SO,o:b})+T(200,288,'新手由滾筒開始',{z:16,o:k(p,.8,.92)})},
p=>{const a=k(p,.1,.4),b=k(p,.48,.75),t=(p*4)%1;return head('按完鬆了，是甚麼改變了？')+card(16,48,178,166)+card(206,48,178,166)+G(105,112,1,arr(4,i=>S(`M-58 ${-24+i*16}q14 -9 29 0t29 0t29 0t29 0`,SO,4)))+badge(105,166,0,a)+T(105,202,'「撕開黏連」',{z:17,o:a})+C(296,92,24,u('gF'))+S('M296 116V164',AB,5)+R(256,164,80,18,9,u('gMu'))+(b>.1?C(296,L(162,118,t),6,u('gY'),sin(t*PI)):'')+T(295,204,'神經調低緊張感',{z:17,c:TB,o:b})+T(200,248,'證據不足以支持「鬆開筋膜」',{z:18,o:k(p,.72,.85)})+sub('神經調節是其中一個較合理的解釋')},
p=>{const i=Math.min(2,Math.floor(p*3)),t=p>=1?1:(p*3)%1,x=[72,200,328],n=['慢慢滾','收緊放鬆','壓住再郁'],d=['來回細步移動','用力 5 秒、放 10 秒','壓住，再屈伸關節'];return head('三種按法')+x.map((q,j)=>{const on=p>=1||i===j,w=on?wave(t,2):0;return card(q-58,50,116,146,1,on?AY:ED)+T(q,80,['1','2','3'][j],{z:20,c:on?TY:SO})+(j==0?R(q-44,104,88,22,11,u('gMu'))+orb(q-24+48*w,140,13,w*5):j==1?G(q,114,.62,muscle(0,0,1,w))+orb(q,146,13):limb([[q-36,118],[q+4,118],pt([q+4,118],32,L(1.3,-.2,w))],F1,14)+orb(q-16,140,13))+T(q,184,n[j],{z:17})}).join('')+T(200,232,p>=1?'三種都可以，揀最舒服的':d[i],{z:20})+sub('秒數屬常用做法，未核實是否最佳')},
p=>{const v=k(p,.08,.6),X=30+340*.5*v;return head('應該按到多痛？')+R(30,110,340,34,17,SL)+R(30,110,170,34,17,u('gY'))+R(270,110,100,34,17,u('gR'))+S('M200 127H270',SO,5,.5)+C(X,127,22,u('shell'),1,`stroke="${INK}" stroke-width="3"`)+T(60,96,'輕鬆',{z:16})+T(200,96,'用力但能忍',{z:16})+T(330,96,'劇痛',{z:16,c:TR})+T(200,196,'還能慢慢呼吸、說完整句子',{z:21,o:k(p,.62,.76)})+T(200,230,'忍住呼吸，就是太重',{z:19,c:TR,o:k(p,.76,.88)})+sub('安全起見的準則，並非研究定出的界線')}],
stretch:[
p=>{const a=k(p,.08,.4),b=k(p,.48,.78),r=(x,v,m,t,g)=>{const q=2*PI*Math.min(.9999,v),R0=48;return C(x,116,R0+8,SL)+(v>.01?F(`M${x} 116V${116-R0}A${R0} ${R0} 0 ${q>PI?1:0} 1 ${f2(x+R0*sin(q))} ${f2(116-R0*cos(q))}Z`,u('gB')):'')+C(x,116,30,u('shell'))+T(x,124,nfl(m*v),{z:25,c:TB})+T(x,200,t,{z:19})+T(x,226,g,{z:16,c:SO})};return head('伸展幾耐先夠？')+r(104,a,4,'每次 4 分鐘','同一部位合計')+r(296,b,10,'每星期 10 分鐘','同一部位合計')+T(200,262,'再多，活動幅度不會再增加',{z:19,o:k(p,.8,.92)})+T(200,287,'189 項研究，6,654 人',{z:14,c:SO})},
p=>{const m=k(p,.1,.6);return head('痛一點，不會伸得好一點')+[[104,.45,'輕微拉扯'],[296,1,'強忍痛楚']].map((a,i)=>card(a[0]-88,48,176,150)+muscle(a[0],104,L(.75,.75+.28*a[1],m),0)+T(a[0],168,a[2],{z:19,c:i?TR:TB})).join('')+G(200,122,L(.7,1,k(p,.62,.75)),C(0,0,21,u('gK'))+T(0,9,'＝',{z:25,c:'#fff'}),k(p,.62,.75))+T(200,234,'強度並不影響改善幅度',{z:20,o:k(p,.66,.8)})+sub('本身較緊的人，改善反而較大',k(p,.8,.92))},
p=>{const a=k(p,.08,.35),b=k(p,.4,.65),r=(y,t,s,q,o)=>T(26,y+20,t,{a:'start',z:17})+['伸展','滾壓'].map((n,i)=>R(170+i*104,y,96,32,16,u((i?s:q)?(i?'gY':'gB'):'shell'),o,`stroke="${ED}"`)+T(218+i*104,y+22,(i?s:q)?'有增加':'未見',{z:16,c:(i?s:q)?(i?OY:'#fff'):SO,o})).join('');return head('伸展，還是滾壓？')+T(218,66,'伸展',{z:18,c:TB})+T(322,66,'滾壓',{z:18,c:TY})+r(82,'4 星期或以內',0,1,a)+r(130,'超過 4 星期',1,1,b)+T(26,204,'小腿滾壓',{a:'start',z:17})+R(274,184,96,32,16,u('shell'),k(p,.66,.8),`stroke="${ED}"`)+T(322,206,'未見',{z:16,c:SO,o:k(p,.66,.8)})+T(200,254,'想練柔軟度，以伸展為主',{z:20,o:k(p,.8,.92)})+sub('指關節活動幅度，與沒有做的人比較')}],
front:[
p=>head('大腿前側：滾筒','慢慢來回碾，再屈伸膝蓋')+quad(k(p,.4,.5)*wave(cl((p-.45)/.55),2),p<.45?wave(p/.45,2):0)+sub('膝蓋骨和髖骨不要壓'),
p=>{const m=k(p,.12,.5);return head('髖前側：後腳放梳化',m>.6?'臀部收緊，身體坐直':'先跪低，後腳背放上梳化')+couch(m)+arrow(112,146,146,146,k(p,.55,.7),AB)+sub('腰部不要向後拗')}],
back:[
p=>head('大腿後側：硬椅加球','球壓大腿後側，慢慢伸直小腿')+ham(p>=1?.75:wave(p,2))+sub('麻痹或放射痛，立即移開'),
p=>head('大腿後側：躺低用帶',p<.5?'一腳伸直，用毛巾或帶套住':'慢慢拉近，膝蓋可以微曲')+strap(k(p,.12,.7))+sub('另一條腿貼地，頭不用抬起'),
p=>head('臀部：坐在球上','球放在臀側，膝蓋慢慢開合')+glute(p>=1?.6:wave(p,3))+sub('避開尾骨；腿麻就停'),
p=>{const m=k(p,.15,.6);return head('臀部：椅上蹺腳',m>.5?'背部挺直，由髖部向前傾':'腳踝放在另一邊膝蓋上')+four(m)+sub('膝蓋痛便改做躺低的版本')}],
low:[
p=>head('小腿：滾筒','來回慢碾，再勾腳、踩腳')+calf(p<.5?0:wave((p-.5)*2,3),p<.5?wave(p*2,2):.4)+sub('按着舒服可以做，但別期望腳踝更靈活'),
p=>{const b=k(p,.45,.65);return head('小腿：推牆伸展',b<.5?'後膝伸直：拉小腿上層':'後膝微曲：拉小腿深層',TB)+wall(b)+sub('後腳跟全程貼地')},
p=>head('腳底：踩球','')+foot(p>=1?.5:wave(p,2))+T(200,262,'由腳跟慢慢滾到腳掌',{z:17})+sub('之後用手將腳趾向上扳，停 30 秒'),
p=>head('上背：滾筒伸展','收緊腹部，上背慢慢向後仰')+upper(p>=1?1:wave(p,2))+sub('只在上背，不要滾到腰')],
check:[
p=>{const a=k(p,.08,.3),b=k(p,.62,.85),m=L(.25*a,1,b),L0=reach(.25),L1=reach(1);return head('先試、再做、再試',p<.35?'做之前：記住手去到哪裏':p<.62?'做 4 分鐘':'做之後：再試同一動作')+floor()+S(`M206 ${f2(L0)}H322`,SO,3,a,'stroke-dasharray="6 6"')+S(`M206 ${f2(L1)}H322`,AB,4,b)+bend(m)+T(330,L0+5,'之前',{a:'start',z:16,c:SO,o:a})+T(330,L1+5,'之後',{a:'start',z:17,c:TB,o:b})+sub('有改善就保留，沒有就換另一個動作')},
p=>{const r=['傷口未癒合','骨折','局部發炎、紅腫','深層靜脈血栓'];return head('這些情況，不要自行按壓')+r.map((t,i)=>{const o=k(p,.08+i*.16,.24+i*.16);return card(26,48+i*50,348,42,L(.35,1,o),i<2?AR:ED)+badge(54,69+i*50,0,o)+T(82,76+i*50,t,{a:'start',z:19,o:L(.35,1,o)})+T(356,75+i*50,i<2?'禁止':'先問醫生',{a:'end',z:16,c:i<2?TR:SO,o})}).join('')+T(200,272,'37 名專家的共識',{z:15,c:SO})},
p=>{const r=['麻痹、針刺','灼熱','撕裂感','關節夾住','腫脹加劇','持續劇痛'],q=.6+.4*abs(sin(p*14));return head('一出現，就停')+r.map((t,i)=>{const o=k(p,.06+i*.1,.2+i*.1),x=106+(i%2)*188,y=64+Math.floor(i/2)*60;return R(x-84,y-22,168,46,23,u('gR'),L(.2,p>=1?1:q,o))+T(x,y+8,t,{z:20,c:'#fff',o})}).join('')+T(200,246,'正常的感覺是鈍鈍的壓力或拉扯',{z:18,o:k(p,.75,.88)})+sub('停下後仍不散，應求醫')}]
};
function nfl(v){return v>=1||v<.05?Math.round(v):f2(v).toFixed(1)}

// ===== 流程編排 =====
// 每個部位：[名稱, 按壓工具, 按壓做法, 伸展做法]
const PT={
 quad:['大腿前側','r','滾筒來回慢碾，再屈伸膝蓋','後腳放梳化，臀部收緊坐直'],
 hip:['髖前側','','','後腳放梳化，身體坐直，腰不後拗'],
 ham:['大腿後側','b','坐硬椅，球壓大腿後側，伸直小腿','躺低用毛巾或帶拉腿'],
 glute:['臀部','b','坐在球上，膝蓋慢慢開合','椅上蹺腳，由髖部前傾'],
 calf:['小腿','r','滾筒來回慢碾，再勾腳踩腳','推牆，後膝伸直和微曲各半'],
 foot:['腳底','b','踩球，由腳跟滾到腳掌','用手將腳趾向上扳'],
 back:['上背','r','滾筒放上背，慢慢後仰','']};
const ORD={run:['跑步',['calf','ham','quad','glute','foot','hip']],cycle:['單車',['quad','hip','glute','back','ham','calf']],lower:['重訓：下身',['quad','glute','ham','hip','calf','back']],upper:['重訓：上身',['back','hip','glute','ham','quad','calf']],court:['羽毛球等球類',['calf','quad','glute','ham','foot','back']],sit:['沒有運動，長時間坐着',['hip','back','glute','ham','calf','quad']]};
function plan(el){
const q=s=>el.querySelector(s),f=q('#rc-form'),out=q('#rc-out');
const draw=()=>{
 const [name,base]=ORD[q('#rc-act').value],tight=q('#rc-tight').value,n=+q('#rc-min').value/4,tool=q('#rc-tool').value,w=+q('#rc-w').value,has=t=>t&&(tool==='a'||tool===t);
 const list=[...new Set([...(tight?[tight]:[]),...base])].slice(0,n);
 const rows=list.map(id=>{const [t,tl,pr,st]=PT[id];
  if(id==='back')return has('r')?{t,p:[pr,'合共 4 分鐘，每分鐘休息一下'],s:0}:{t,x:['坐在椅上，雙手抱頭，上背越過椅背慢慢後仰','合共 4 分鐘，每分鐘休息一下'],s:0};
  return has(tl)?{t,p:[pr,'左右各 1 分鐘'],x:[st,'左右各 1 分鐘'],s:1}:{t,x:[st,'左右各 2 分鐘，可分 2–4 次做'],s:2}});
 const li=rows.map(r=>`<li><h3>${r.t}</h3>${r.p?`<p><strong class="cy">按</strong>${r.p[0]}<small>${r.p[1]}</small></p>`:''}${r.x?`<p><strong class="cb">拉</strong>${r.x[0]}<small>${r.x[1]}</small></p>`:''}</li>`).join('');
 const wk=rows.filter(r=>r.s).map(r=>`${r.t} ${r.s*w} 分鐘`).join('、');
 out.innerHTML=`<p>${name}之後</p><b>${n*4} 分鐘</b><p>${list.length} 個部位，每個約 4 分鐘，轉換動作的時間另計。</p><ol class="rt">${li}</ol>
 ${wk?`<p>每星期做 ${w} 次，每邊的伸展時間合計：<strong>${wk}</strong>。活動幅度的改善在每星期 <strong>10 分鐘</strong>左右到頂；未到也可能有用，只是未到最大效果。</p>`:''}
 ${wk&&rows.some(r=>r.s&&r.s*w<10)?'<p>想增加柔軟度，只需替最緊的一個部位加時間，不必全部加。</p>':''}
 <p class="warn">有傷口、骨折、紅腫發炎或血栓病史，不要自行按壓。出現麻痹、針刺或撕裂感，立即停止。</p>`;
};
f.addEventListener('input',draw);f.addEventListener('submit',e=>e.preventDefault());draw();
}
const ic=(c,h)=>`<div class="${c}"><svg viewBox="-60 -56 120 112" aria-hidden="true">${h}</svg>`;
const opt=(a,s)=>a.map(x=>`<option value="${x[0]}"${x[0]==s?' selected':''}>${x[1]}</option>`).join('');

Notes.topic({
id:'recovery',
title:'運動後放鬆',
lead:'把身體當成收工後的工場：先檢查，再按、再拉，最後驗收。七個部位，每個約 4 分鐘。',
intro:{name:'按、拉、試',text:'俯臥用滾筒按壓大腿前側，之後依次是按壓、伸展和再測試。',sec:9,art:ART.intro},
chapters:[
{id:'why',nav:'有甚麼用',chip:'收工',h2:['放鬆有用，','但不是修理'],
 lead:'工場收工後會執拾，但執拾不會令機器即時翻新。放鬆也一樣：先知道它做得到甚麼，才不會錯怪自己做得不夠。',
 scenes:[
  {h:'伸展不能消除痠痛',name:'伸展與肌肉痠痛',tag:'f',sec:8,text:'運動後做伸展，翌日的痠痛評分平均只少約 1 分，滿分是 100 分（Cochrane，2011）。2021 年的統合分析同樣未見明確效果。',alt:['f','2021 年分析的證據可信度極低，所以是「未能證實有用」，不是「已證實無用」。'],art:ART.why[0]},
  {h:'按壓略好，但幅度很小',name:'滾筒與痠痛',tag:'f',sec:8,text:'運動後用滾筒，痠痛感改善約 6%，跳躍表現則幾乎沒有分別（Wiewelhove 等，2019）。由人手做的按摩，亦能輕微減少痠痛（Davis 等，2020）。',art:ART.why[1]},
  {h:'真正較肯定的，是活動幅度',name:'活動幅度',tag:'f',sec:8,text:'20 名專家的共識：伸展能增加關節活動幅度，並減低肌肉僵硬；但不會即時加快運動後恢復，也不能改善姿勢（Warneke 等，2025）。',art:ART.why[2]},
  {h:'緩和運動：來源有分歧',name:'緩和運動',tag:'f',sec:8,text:'99 項研究的統合分析指，輕量活動能減輕痠痛（Dupuy 等，2018）。另一份文獻回顧則指，多數證據顯示沒有明顯作用（Van Hooren 等，2018）。',art:ART.why[3]}],
 claims:[
  ['運動後不伸展，第二日一定更痛。','不符','x','伸展與否，痠痛只差約 1 分（Cochrane，2011）。'],
  ['伸展可以全面預防受傷。','不符','x','專家共識認為，伸展不能作為全面的防傷方法（Warneke 等，2025）。'],
  ['運動後慢行能排走乳酸，所以不痛。','不完全相符','m','慢行令血液中的乳酸較快下降，但大部分證據未見痠痛明顯減少（Van Hooren 等，2018）。']],
 bridge:'知道目標是「舒服一點、郁得順一點」，就可以揀工具了。'},

{id:'press',nav:'按壓',chip:'工具一',h2:['滾筒和球，','怎樣才算按對'],
 lead:'滾筒像熨斗，球像手指。分別不在於哪一件較專業，而是壓力有多集中。',
 scenes:[
  {h:'滾筒溫和，球較集中',name:'滾筒與按摩球',tag:'v',sec:8,text:'同一份體重，接觸面愈小，壓力愈集中。大肌肉先用滾筒，臀部、腳底等細位才用球。',art:ART.press[0]},
  {h:'不是撕開筋膜',name:'按壓的原理',tag:'f',sec:8,text:'文獻回顧認為，沒有足夠證據顯示滾筒主要靠「鬆開筋膜」起作用。皮膚和筋膜的感受器、痛覺調節，都是可能的解釋（Behm 與 Wilke，2019）。',alt:['c','按到痛，是因為正在鬆開黏連。'],art:ART.press[1]},
  {h:'三種按法，按感覺選',name:'三種按法',tag:'v',sec:10,text:'可以慢慢滾；可以壓住一點，用力 5 秒再放鬆 10 秒；也可以壓住不動，再屈伸關節。',art:ART.press[2]},
  {h:'能說話，才是合適力度',name:'按壓力度',tag:'v',sec:8,text:'感覺應該是「用力但能忍」。如果要忍住呼吸，把部分體重移到手或另一條腿上。',art:ART.press[3]}],
 note:'每個位置應按多久，未能核實到公認的最佳時間。這份筆記用每邊 1 分鐘，是方便執行的安排。',
 claims:[
  ['愈痛愈有效。','未能核實','q','這次沒有找到支持的證據。伸展方面，強度並不影響效果（Ingram 等，2025）。'],
  ['滾筒能提升運動表現。','長期未見效果','m','運動前使用，短跑和柔軟度有輕微改善；連續多星期使用，表現沒有顯著變化（Konrad 等，2022）。'],
  ['用帶把關節綁緊再活動，可以重整關節。','未能核實','q','這次未能核實有足夠可靠的證據，所以沒有收錄。']],
 bridge:'按完，肌肉放低戒心。下一步是把活動幅度拉出來。'},

{id:'stretch',nav:'伸展',chip:'工具二',h2:['伸展有上限，','不用愈多愈好'],
 lead:'伸展像替植物澆水：每次一點、持續地澆，比一次倒一桶有用。而且，杯滿了就不用再倒。',
 scenes:[
  {h:'每次 4 分鐘，每星期 10 分鐘',name:'伸展的份量',tag:'f',sec:9,text:'189 項研究合併：每次合計 4 分鐘、每星期合計 10 分鐘，活動幅度的改善已到頂（Ingram 等，2025）。',alt:['v','可以拆成多次，例如每次停 30–60 秒，做幾次。這是方便執行的拆法。'],art:ART.stretch[0]},
  {h:'不用忍痛',name:'伸展的強度',tag:'f',sec:8,text:'伸展強度、年齡、性別和訓練程度，都沒有影響改善幅度。本身柔軟度較差的人，進步反而較大（Ingram 等，2025）。',art:ART.stretch[1]},
  {h:'短期想變軟，選伸展',name:'伸展與滾壓比較',tag:'f',sec:9,text:'4 星期或以內，伸展能增加活動幅度，滾壓未見顯著作用。整體計，兩者沒有顯著分別（Konrad 等，2024）。滾小腿則未見腳踝活動度增加（Konrad 等，2022）。',art:ART.stretch[2]}],
 claims:[
  ['每個動作停 10 秒就足夠。','視乎總時間','m','關鍵是合計時間。每次停 10 秒，需要重複多次才累積到 4 分鐘。'],
  ['伸展令肌肉變長、變大。','不符','x','專家共識認為，伸展對肌肉增長沒有實質幫助（Warneke 等，2025）。'],
  ['伸展得來的幅度，不用再練也用得着。','不完整','m','新的幅度要配合力量和控制，才能用到動作上。這是訓練原則，沒有逐項附來源。']],
 bridge:'規則講完。由最多人覺得緊的一邊開始：身體前面。'},

{id:'front',nav:'大腿前、髖前',chip:'第一站',h2:['前面兩站：','大腿與髖'],
 lead:'坐得耐，身體前面就像一扇長期關着的門。這兩個動作負責把門推開。',
 scenes:[
  {h:'大腿前側，用滾筒',name:'大腿前側按壓',tag:'v',sec:10,text:'俯臥，滾筒放大腿前側，手肘撐地。先前後慢碾，再停在較緊的位置，慢慢屈伸膝蓋。每邊 1 分鐘。',art:ART.front[0]},
  {h:'髖前側，後腳放梳化',name:'髖前側伸展',tag:'v',sec:9,text:'後腳背放上梳化，膝下墊軟墊。收緊臀部，再慢慢坐直。拉扯感應在大腿前側和髖前方。每邊 1–2 分鐘。',alt:['v','太緊的話，後腳改放地上，或雙手扶椅。'],art:ART.front[1]}],
 note:'膝蓋跪地會痛，可加厚軟墊，或改為站立拉腳跟向臀部。',
 bridge:'前面打開了，轉到背後。'},

{id:'back',nav:'大腿後、臀',chip:'第二站',h2:['後面兩站：','大腿後與臀'],
 lead:'大腿後側和臀部像車的尾軸，跑步、上樓梯和提重物都靠它。這裡有坐骨神經經過，所以寧輕勿重。',
 scenes:[
  {h:'硬椅加一個球',name:'大腿後側按壓',tag:'v',sec:9,text:'坐硬椅，球放大腿後側中段。壓住後，慢慢伸直小腿，再放低。每邊 1 分鐘。',art:ART.back[0]},
  {h:'躺低，用帶拉腿',name:'大腿後側伸展',tag:'v',sec:9,text:'仰臥，用毛巾或帶套住腳掌，慢慢拉近。膝蓋可以微曲，腰部保持貼地。每邊 1–2 分鐘。',art:ART.back[1]},
  {h:'臀部，坐在球上',name:'臀部按壓',tag:'v',sec:9,text:'坐地，雙手在後支撐，球放在一邊臀部的外側。膝蓋慢慢向外、向內擺。每邊 1 分鐘。',art:ART.back[2]},
  {h:'椅上蹺腳前傾',name:'臀部伸展',tag:'v',sec:9,text:'一邊腳踝放在另一邊膝蓋上，背部挺直，由髖部向前傾，直至臀部有拉扯感。每邊 1–2 分鐘。',art:ART.back[3]}],
 note:'按壓時，如麻痹、觸電感或痛楚沿腿向下走，很可能壓到神經，應立即移開。',
 bridge:'下身只剩最底的兩層，還有一個常被遺忘的位置。'},

{id:'low',nav:'小腿、腳底、上背',chip:'第三站',h2:['最後三站：','小腿、腳底、上背'],
 lead:'小腿和腳底是工場的避震，上背則是轉軸。這三站所需的空間最少，在家看電視也做得到。',
 scenes:[
  {h:'小腿，用滾筒',name:'小腿按壓',tag:'v',sec:9,text:'坐地，小腿放滾筒上，來回慢碾，再勾腳、踩腳。每邊 1 分鐘。',alt:['f','滾小腿未見腳踝活動度增加（Konrad 等，2022）。目標是靈活腳踝的話，下一個伸展更重要。'],art:ART.low[0]},
  {h:'小腿，推牆伸展',name:'小腿伸展',tag:'v',sec:9,text:'雙手推牆，後腳跟貼地。先伸直後膝，再微曲後膝，兩種各做一半時間。每邊 1–2 分鐘。',art:ART.low[1]},
  {h:'腳底，踩球',name:'腳底按壓',tag:'v',sec:9,text:'扶牆站立或坐着，由腳跟慢慢滾到腳掌，每邊 1 分鐘。之後用手把腳趾向上扳，停 30 秒，做兩次。',art:ART.low[2]},
  {h:'上背，向後仰',name:'上背伸展',tag:'v',sec:9,text:'滾筒橫放上背，雙手托頭，收緊腹部，慢慢向後仰再返回。合共 2–4 分鐘。',art:ART.low[3]}],
 note:'有骨質疏鬆、頸部或腰椎問題，做上背動作前應先問醫生或物理治療師。腳跟持續疼痛，不應只靠踩球處理。',
 claims:[['按腳底，可以令大腿後側變軟。','證據不足','m','一項 15 人的研究，比較了按腳底、按大腿後側和兩者一起做，結果沒有顯著分別，但沒有「不做」的對照組（Williams 等，2020）。']],
 bridge:'七站走完。最後要驗收，亦要知道何時應該停機。'},

{id:'check',nav:'驗收與安全',chip:'驗收',h2:['有沒有用，','自己驗收'],
 lead:'工場交貨前要驗收。你也只需要一個簡單測試，便知道哪個動作值得留低。',
 scenes:[
  {h:'先試、再做、再試',name:'前後測試',tag:'v',sec:10,text:'揀一個動作做測試，例如彎腰摸腳。記住手去到哪裏，做完再試。改善可能只維持一段短時間，要靠每星期重複。',art:ART.check[0]},
  {h:'甚麼時候不要按',name:'禁忌與注意事項',tag:'f',sec:9,text:'37 名專家的共識：傷口未癒合和骨折，是禁忌；局部發炎、深層靜脈血栓、骨髓炎和骨化性肌炎，要特別小心（Bartsch 等，2021）。',art:ART.check[1]},
  {h:'出現這些感覺，就停',name:'停止訊號',tag:'v',sec:9,text:'麻痹、針刺、灼熱、撕裂感或關節夾住，都不是「有效」的感覺。停下後仍不消退，應該求醫。',art:ART.check[2]}],
 note:'單邊小腿突然腫脹、發熱和疼痛，可能是血栓，不要按壓，應立即求醫。',
 bridge:'規則和動作都齊了，現在按你今日的運動排一套。'},

{id:'plan',nav:'我的流程',chip:'你的工場',h2:['排好今日的','放鬆流程'],cls:'finish',
 lead:'選擇今日做過的運動、時間和手上的工具，便會得出次序和做法。資料不會傳送或儲存。',
 html:`<style>#recovery-plan .rt{list-style:none;counter-reset:a;margin:22px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:10px}
#recovery-plan .rt li{counter-increment:a;background:var(--bg);border-radius:16px;padding:18px 20px}#recovery-plan .rt h3{margin:0 0 8px;font-size:21px}#recovery-plan .rt h3:before{content:counter(a) '. '}
#recovery-plan .rt p{margin:8px 0 0;font-size:16px;line-height:1.5}#recovery-plan .rt strong{margin-right:.6em}#recovery-plan .rt small{display:block;font-size:14px;color:var(--soft)}</style>
<div class="calc"><form id="rc-form"><label>今日做了甚麼<select id="rc-act">${opt(Object.entries(ORD).map(x=>[x[0],x[1][0]]),'run')}</select></label><label>最緊的部位<select id="rc-tight">${opt([['','沒有特別'],...Object.entries(PT).map(x=>[x[0],x[1][0]])],'')}</select></label><label>可用時間<select id="rc-min">${opt([4,8,12,16,20].map(x=>[x,x+' 分鐘']),12)}</select></label><label>手上的工具<select id="rc-tool">${opt([['a','滾筒和球'],['r','只有滾筒'],['b','只有球'],['n','沒有工具']],'a')}</select></label><label>每星期次數<select id="rc-w">${opt([1,2,3,4,5,6,7].map(x=>[x,x+' 次']),3)}</select></label></form><output id="rc-out" for="rc-act rc-tight rc-min rc-tool rc-w" aria-live="polite"></output></div>
<p class="src">部位次序和每邊 1–2 分鐘的分配為自行編排，沒有研究直接測試過這套流程。每星期 10 分鐘取自伸展研究（Ingram 等，2025），計算器以同一部位、每一邊計。</p>
<div class="cols">${ic('cy',roller(0,0,36,.4))}<h3>按</h3><dl><dt>時間</dt><dd>每邊約 1 分鐘</dd><dt>力度</dt><dd>用力但能忍，能說完整句子</dd><dt>作用</dt><dd>痠痛感略減</dd></dl></div>
${ic('cb',G(0,0,.85,muscle(0,0,1,0)))}<h3>拉</h3><dl><dt>時間</dt><dd>同一部位每次最多 4 分鐘</dd><dt>每星期</dt><dd>約 10 分鐘已到頂</dd><dt>作用</dt><dd>增加活動幅度</dd></dl></div>
${ic('cr',C(0,0,36,u('sR'))+S('M-12 -12L12 12M12 -12L-12 12','#fff',8))}<h3>停</h3><dl><dt>感覺</dt><dd>麻痹、針刺、灼熱、撕裂</dd><dt>不要按</dt><dd>傷口、骨折、紅腫發炎</dd><dt>求醫</dt><dd>單邊小腿突然腫痛</dd></dl></div></div>
<div class="sum"><h3>不做放鬆，會怎樣？</h3><p>先看反方，再決定花多少時間。</p><div>
<div><h4 class="cy">不做也可以</h4><p>對翌日痠痛和體能恢復，伸展的作用未能證實。時間不足時，先保留睡眠和正餐。這個反方成立。</p></div>
<div><h4 class="cb">值得做的理由</h4><p>想增加活動幅度，伸展有較穩定的證據。按壓亦令部分人感覺較舒服。</p></div>
<div><h4 class="cr">未解決的風險</h4><p>按壓的最佳時間和力度，仍未有公認答案。滾筒的試驗對象多是年輕健康人士。</p></div></div></div>`,
 mount:plan}
],

quiz:{h2:['看完了，','考考自己'],items:[
 ['運動後伸展，對翌日痠痛的作用是？',['明顯減少一半','約 1 分，滿分 100','令痠痛加倍'],1,'差別小得幾乎感覺不到。'],
 ['同一部位每星期伸展多久，改善已到頂？',['約 10 分鐘','約 60 分鐘','愈多愈好，沒有上限'],0,'每次合計 4 分鐘，每星期合計 10 分鐘。'],
 ['想令腳踝更靈活，應優先做？',['滾小腿','推牆伸展','踩球'],1,'滾小腿未見腳踝活動度增加。'],
 ['按臀部時，腿突然麻痹，應該？',['忍耐，代表有效','加重力度','立即停止並移開'],2,'可能壓到神經。'],
 ['滾筒最有根據的解釋是？',['撕開黏連的筋膜','可能與神經和痛覺調節有關','排走乳酸'],1,'「鬆開筋膜」是主因的說法，證據不足。']]},

footer:`
<h2>這份筆記的依據</h2>
<p>效果和份量由文獻整理，多數只核對摘要。部分動作參考《靈活如豹》（Kelly Starrett、Glen Cordoza），動畫和文字均為自行製作；該書的治療效果說法未能核實，沒有採用。</p>
<ul>
<li>伸展與痠痛：<a href="https://doi.org/10.1002/14651858.CD004577.pub3">Cochrane（Herbert 等），2011</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8133317/">Afonso 等，2021</a></li>
<li>伸展的專家共識：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12305623/">Warneke 等，2025</a></li>
<li>伸展份量：<a href="https://doi.org/10.1007/s40279-024-02143-9">Ingram 等，2025</a></li>
<li>滾筒：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6465761/">Wiewelhove 等，2019</a>、Konrad 等，2022（<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9474417/">活動幅度</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9517147/">表現</a>）</li>
<li>伸展與滾筒比較：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11393112/">Konrad 等，2024</a></li>
<li>滾筒原理：<a href="https://doi.org/10.1007/s40279-019-01149-y">Behm 與 Wilke，2019</a></li>
<li>按摩與緩和運動：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7228568/">Davis 等，2020</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5932411/">Dupuy 等，2018</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5999142/">Van Hooren 等，2018</a></li>
<li>禁忌與注意事項：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8622134/">Bartsch 等，2021</a></li>
<li>腳底按壓：<a href="https://doi.org/10.1123/jsr.2018-0306">Williams 等，2020</a></li>
<li>各動作的做法、停止訊號、按壓力度和血栓徵狀，屬一般訓練及醫學常識，沒有逐項附來源</li>
</ul><p>整理日期：2026 年 12 月 31 日。內容作學習用途，不能取代醫療意見。</p>`
});
})();
