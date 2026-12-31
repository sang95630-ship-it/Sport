// 主題：三大供能系統。欄位說明見 topics/template.js
(()=>{
const {f2,L,cl,k,bk,sin,cos,PI,abs,arr,INK,SO,TY,TR,TB,AY,AR,AB,ED,u,G,R,C,E,S,F,T,shd,glow,ring,flow,arrow,badge,pill,cell,bat,mini,zap,dock,hand,muscle,mito,ball,H,Ox,water,co2,mol,gear,belt,plant,truck,road,liquid,tube,sponge,runner,press,tick6}=Notes.parts;
// ===== 動畫：f(p)，p 由 0 到 1，輸出 400×300 的 SVG 內容 =====
const ART={
atp:[
p=>{const pull=k(p,.1,.24),t=k(p,.24,.52),u=k(p,.52,.64),rel=k(p,.86,1),c=u*(1-rel*.55),x=L(131,300,t),y=L(116,136,t)-58*sin(t*PI),gone=k(p,.5,.58);
 return bat(20,94,1.5,1,1,pull>0?0:1,1-k(p,.1,.2))+muscle(312,136,1.05+.05*sin(p*50)*u*(1-rel),c,u*.95)+ring(312,136,40+60*k(p,.54,.8),AY,.7*(1-k(p,.54,.8))*u)+arr(12,i=>{const g=i*PI/6+.2,q=k(p,.54,.82),d=44+42*q;return C(312+d*1.15*cos(g),136+d*sin(g),3.2*(1-q)+.4,AY,u*(1-q))})
 +(pull>0&&gone<1?glow(x,y-10*pull,40,'y',.8*(1-gone))+cell(x-19,y-28-10*pull*(1-t),1,1.5*L(1,.75,t),1-gone):'')+T(100,216,pull>.5?'ADP（兩格）':'ATP（三格）',{z:19,c:pull>.5?INK:TY})+T(312,216,u>.5?'放出能量':'肌肉',{z:19,c:u>.5?TY:INK})},
p=>{const a=k(p,.04,.18)-k(p,.32,.42),f=k(p,.46,.6),b=k(p,.7,.84),sk=p>.18&&p<.32?sin(p*150)*3.5*(1-k(p,.18,.32)):0,x=22+Math.max(a,b)*96+sk,no=k(p,.18,.22)*(1-k(p,.38,.44)),ok=k(p,.84,.92),full=f>.97;
 return R(262,86,116,102,24,u('shell'),1,`stroke="${no>.3?AR:ok>.3?AY:ED}" stroke-width="2"`)+muscle(320,136,.78,ok*.9,ok*.8)+bat(x,108,1.12,1,1,full?1:0)+(f>0&&!full?glow(L(150,x+88,f),L(246,137,f),34,'y',.8)+cell(L(136,x+73.5,f),L(226,119,f),1,1.12):'')+badge(262,86,0,no)+badge(262,86,1,bk(p,.84,.94)*(p>.84))+T(320,216,'肌肉',{z:18})
 +T(200,54,'兩格？不收',{z:22,c:TR,o:no})+T(200,54,'補回第三格',{z:22,c:TY,o:k(p,.44,.5)*(1-k(p,.68,.73))})+T(200,54,'滿格 ATP，收貨',{z:22,c:TY,o:ok})},
p=>{const ph=p*3.2,on=k(p,.22,.34);return['碳水','蛋白質','脂肪'].map((t,i)=>{const y=74+i*66,ye=L(136,160,i/2);return S(`M96 ${y}C124 ${y} 122 ${ye} 150 ${ye}`,'var(--ln)',5)+arr(3,j=>{const q=((ph+j/3+i*.12)%1),m=1-q;const bx=m*m*m*96+3*m*m*q*124+3*m*q*q*122+q*q*q*150,by=m*m*m*y+3*m*m*q*y+3*m*q*q*ye+q*q*q*ye;return C(bx,by,3,AY,sin(q*PI)*k(p,.05,.15))})+pill(54,y,t,'n',86)}).join('')
 +arr(6,i=>{const f=(ph*.6+i/6)%1,q=i%2;return C(174+q*42+f*16+sin(f*6+i)*4,(q?112:92)-f*56,6+f*13,'var(--st)',on*(1-f)*.6)})+shd(196,208,58)
 +F('M150 206C163 168 162 128 154 98Q172 92 192 98C184 128 184 168 196 206Z',u('gN'))+F('M194 206C205 178 204 146 198 118Q214 113 232 118C226 146 226 178 238 206Z',u('gM'))+E(173,97,19,4,'var(--ho)',.55)+E(215,117,17,3.6,'var(--ho)',.55)+S('M163 106C168 134 168 166 161 198','#fff',3,.35)+S('M204 126C208 148 208 172 203 198','#fff',2.6,.3)+R(142,203,104,10,5,u('gB'))
 +T(194,238,'三大供能系統',{z:15.5})+arrow(250,150,276,150,k(p,.4,.5),AY)+[0,1,2].map(i=>{const v=k(p,.44+i*.15,.58+i*.15);return bat(286,58+i*60,.92,v,v,v)}).join('')+T(336,254,'統一的 ATP',{c:TY})},
p=>{const q=p*3,a=q*2*PI-PI/2,us=cos(a)>0,A=(s,e,r=92)=>`M${f2(200+r*cos(s))} ${f2(150+r*sin(s))}A${r} ${r} 0 0 1 ${f2(200+r*cos(e))} ${f2(150+r*sin(e))}`,lap=Math.min(3,Math.floor(q)+1),x=200+92*cos(a),y=150+92*sin(a),frac=q%1;
 return S(A(-PI/2,PI/2),'var(--ln)',9)+S(A(PI/2,PI*1.5),AY,9,.28)+arr(16,i=>{const g=a-i*.075;return C(200+92*cos(g),150+92*sin(g),6.5*(1-i/17),cos(g)>0?SO:AY,(1-i/16)*.7)})+glow(x,y,30,us?'w':'y',.9)+ball(x,y,10,us?'N':'Y')
 +bat(146,28,1,1,1,1,.55+.45*Math.max(0,cos(frac*2*PI)))+bat(146,214,1,1,1,0)+T(200,143,us?'用電':'充電',{z:28,c:us?INK:TY})+T(200,170,'第 '+lap+' 圈',{c:SO})+T(352,146,'放出',{o:us?1:.45})+T(352,168,'能量',{o:us?1:.45})+T(48,146,'三大系統',{c:TY,o:us?.45:1})+T(48,168,'充電',{c:TY,o:us?.45:1})},
p=>{const v=L(1,.66,k(p,.08,.56))+.006*sin(p*60)*k(p,.5,.6),z=k(p,.48,.62),e=k(p,.68,.8),o=k(p,.16,.3);
 return shd(112,248,56)+R(94,28,36,14,5,u('gM'))+R(62,38,100,206,24,u('shell'),1,`stroke="${ED}" stroke-width="1.6"`)+R(70,46,84,190,17,'var(--slot)')+liquid('lq1',70,46,84,190,v,p,'Y',17)+R(78,54,9,172,4.5,'#fff',.32)+(p>.12?arr(3,i=>{const f=(p*9+i/3)%1;return E(136,L(48,236-190*v,f),2.4,4.6,AY,sin(f*PI))}):'')+T(110,150,Math.round(v*100)+'%',{z:29,c:'var(--oy)',on:1})
 +R(166,103,11,19,3,AY,z)+S('M177 112H190',AY,2,z)+T(196,109,'很少低於平時的',{a:'start',c:TY,o:z})+T(196,131,'60–70%',{a:'start',c:TY,o:z,z:20})+S('M52 237H384',AR,2.4,e,'stroke-dasharray="7 7"')+T(196,226,'影片所說的「用光」',{a:'start',c:TR,o:e})+T(112,276,'整塊肌肉的 ATP',{c:SO})+T(196,58,'充電跟得上，',{a:'start',o})+T(196,80,'所以不會見底',{a:'start',o})}],
pcr:[
p=>{const go=k(p,.03,.22),gr=k(p,.22,.3),mv=k(p,.32,.62),out=k(p,.72,.92),full=p>.66,hx=p<.32?L(420,282,go):L(282,148,mv)+out*270,hy=p<.32?L(176,208,go):L(208,78,mv)-sin(mv*PI)*22+out*50,rot=L(0,-6,sin(mv*PI));
 return bat(22,58,1.4,1,1,full?1:0)+ring(140,97,30+60*k(p,.64,.84),AY,.8*(1-k(p,.64,.84))*(p>.64))+T(97,166,full?'ATP，可以再推':'ADP（兩格）',{z:19,c:full?TY:INK})+dock(146,230,1,1.15,.75)+dock(210,230,1,1.15,.75)+dock(274,230,p<.32?1:0,1.15)+T(210,276,'預先備好的底座')
 +(p>=.32&&!full?glow(hx-8,hy+3,46,'y',.8)+zap(hx-8,hy+5,1.15,1,rot):'')+hand(hx+7,hy,gr*(1-k(p,.68,.76)),1-k(p,.88,.95))},
p=>{const fo=i=>p>.92?1:k(p,.02+i*.3,.12+i*.3)-(i<2?k(p,.32+i*.3,.42+i*.3):0),n=[['磷酸肌酸','插着電的底座'],['肌酸','空底座'],['肌酸激酶','充電的手']];
 return n.map((t,i)=>{const v=Math.max(0,fo(i)),x=70+i*130,s=L(.92,1.08,v),o=L(.42,1,v);return R(x-60,62,120,186,22,u('shell'),L(.35,1,v),`stroke="${i==0&&v>.5?AY:ED}"`)+glow(x,128,56,'y',i?0:v*.7)+(i<2?dock(x,146,i?0:1,1.5*s,o):`<clipPath id="hc"><rect x="${x-60}" y="62" width="120" height="186" rx="22"/></clipPath><g clip-path="url(#hc)">${G(x-34,132,.86*s,hand(0,0,.5+.5*sin(p*22)*v),o)}</g>`)+T(x,206,t[0],{z:19,c:i==0?TY:INK,o})+T(x,230,t[1],{z:15,o,c:SO})}).join('')},
p=>{const q=Math.min(1,p/.8),s=q*10,x=46+308*q,run=p<.8;return R(46,76,308,8,4,'var(--slot)')+R(46+308*.6,68,308*.4,24,12,AY,.18)+R(46,76,308*q,8,4,u('gY'))+T(293,112,'6–10 秒',{c:TY})+T(46,112,'0 秒',{a:'start'})+runner(x,46,run?s*7:2.2,.68)
 +tick6.map(i=>{const e=k(s,1+i*1.4,2.3+i*1.4),dx=50+i*60;return dock(dx,196,e>0?0:1,1.1)+(e>0&&e<1?glow(L(dx,x,e),L(180,56,e),24,'y',1-e*.6)+zap(L(dx,x,e*e),L(182,56,e),1.1*L(1,.35,e),1-k(e,.8,1),e*50):'')}).join('')+T(200,262,Math.floor(s)+' 秒',{z:30,o:1-k(p,.8,.86)})+T(200,260,'拔光了，轉到後台充電',{c:TB,z:20,o:k(p,.86,.94)})},
p=>{const q=p*6.5,n=tick6.filter(i=>k(q,i+.1,i+.9)>.98).length;return mito(200,76,1.1,p*5)+T(200,142,'粒線體：後台造新電',{c:TB})+tick6.map(i=>{const x=50+i*60,f=k(q,i+.1,i+.9);return dock(x,234,f>.98?1:0,1.1)+(f>.98?ring(x,220,20+26*k(q,i+.9,i+1.5),AY,.7*(1-k(q,i+.9,i+1.5))):'')+(f>0&&f<=.98?glow(L(200,x,f),L(112,220,f)-26*sin(f*PI),30,'y',.8)+zap(L(200,x,f),L(112,219,f)-26*sin(f*PI),1.1*L(.4,1,k(f,0,.4)),1,(x-200)*.12*sin(f*PI)):'')}).join('')+T(200,284,'充了 '+n+' / 6',{c:TY,z:18})},
p=>{const X=m=>56+m*51,Y=v=>244-v*1.95,q=k(p,.06,.62),o=k(p,.7,.84),V=t=>t<1.5?20+45*(1-(1-t/1.5)**1.7):65+21*(1-(1-(t-1.5)/4.5)**1.8),m=6*q;let d='';for(let i=0;i<=48;i++){const t=m*i/48;d+=(i?'L':'M')+f2(X(t))+' '+f2(Y(V(t)))}
 return[0,50,100].map(v=>S(`M56 ${Y(v)}H370`,'var(--ln)',1.4)+T(48,Y(v)+5,v+'%',{a:'end',c:SO,z:14})).join('')+[0,2,4,6].map(v=>T(X(v),268,v?v+' 分鐘':'剛做完',{c:SO,z:14})).join('')+(q>.01?F(d+`L${f2(X(m))} 244L56 244Z`,u('fy'))+S(d,AY,4.5):'')+(q<1&&q>.01?glow(X(m),Y(V(m)),24,'y')+C(X(m),Y(V(m)),5,AY):'')
 +[[0,20],[1.5,65],[6,86]].map(a=>{const v=q*6>=a[0]-.02?1:0,e=a[0]==6;return v?ball(X(a[0]),Y(a[1]),8.5,'Y')+T(X(a[0])+(e?-4:14),Y(a[1])+(e?30:22),a[1]+'%',{a:e?'end':'start',c:TY,z:20}):''}).join('')
 +C(X(.5),Y(50),7,'none',o,`stroke="${INK}" stroke-width="2" stroke-dasharray="3 3.5"`)+R(X(1),Y(80),51,19.5,6,'none',o,`stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"`)+R(X(3),Y(100),102,19.5,6,'none',o,`stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"`)+T(X(3)+51,Y(100)-9,'虛線：影片估算',{o,z:15})}],
creatine:[
p=>{const v=bk(p,.62,.76)*(p>.62),w=k(p,.3,.4)*(1-k(p,.7,.8));return['精氨酸','甘氨酸','蛋氨酸'].map((t,i)=>{const y=74+i*72,g=k(p,.04+i*.06,.36+i*.06);return S(`M104 ${y}C134 ${y} 134 146 162 146`,'var(--ln)',5)+pill(60,y,t,'n',84)+(g>0&&g<1?C(L(104,190,g),L(y,146,k(g,.1,.9)),7,u('sN'),1-k(g,.85,1)):'')}).join('')
 +G(212,136,1+.025*sin(p*44)*w,glow(0,8,74,'y',w*.8)+shd(0,72,50)+F('M-52 -4C-54 -34 -8 -40 22 -32C46 -26 48 -10 34 0C18 12 2 18 -8 30C-20 42 -48 28 -52 -4Z',u('gO'))+F('M-44 -8C-40 -26 -12 -32 12 -29C-10 -26 -30 -18 -44 -8Z','#fff',.3)+F('M-26 38C-42 34 -44 64 -28 68C-18 69 -18 58 -23 53C-18 49 -16 40 -26 38Z',u('gO'))+F('M26 38C42 34 44 64 28 68C18 69 18 58 23 53C18 49 16 40 26 38Z',u('gO'))+F('M-12 40C0 34 10 42 18 37C16 48 4 50 -12 46Z',u('gO'),.8))
 +T(212,234,'肝、腎、胰')+arrow(268,146,296,146,k(p,.5,.62),AY)+(v>0?dock(344,150,0,1.45*v)+ring(344,146,26+34*k(p,.66,.86),AY,.6*(1-k(p,.66,.86))):'')+T(344,204,'肌酸',{c:TY,z:20,o:k(p,.66,.76)})},
p=>{const a=k(p,.22,.46),f=k(p,.56,.76),X=i=>46+i*58,lx=L(X(4)+30,X(5)+30,a),d=f>.985;return R(16,186,L(276,336,a),9,4.5,u('gM'))+tick6.slice(0,5).map(i=>dock(X(i),166,1,1.12)).join('')+(p>.2?dock(X(5),L(166,166,a),d?1:0,1.12,k(p,.34,.46)):'')+(f>0&&!d?glow(X(5),L(56,150,f),36,'y')+zap(X(5),L(56,151,f),1.12):'')+(d?ring(X(5),150,22+34*k(p,.76,.94),AY,.8*(1-k(p,.76,.94))):'')+S(`M${f2(lx)} 98V202`,a>.9?AY:SO,3,1,'stroke-dasharray="6 7"')+T(200,60,a>.6?'存量上限右移':'平時的存量上限',{z:22,c:a>.6?TY:INK})+T(200,244,a>.9?'5 個底座 ＋ 1 個 ＝ 多 20%':'5 個底座',{z:19,c:a>.9?TY:INK})},
p=>{const fv=k(p,.08,.64)*.86,dr=p<.68;return pill(62,64,'肉、海鮮','n',98)+pill(338,64,'肝、腎','n',88)+S('M112 66C140 66 152 78 160 98','var(--ln)',5)+S('M292 66C260 66 248 78 240 98','var(--ln)',5)+(dr?arr(6,i=>{const t=(p*5+i/6)%1,l=i%2;return E(L(l?114:290,l?170:230,k(t,0,.55)),L(66,238-130*fv,t*t),3,4.6,AY,sin(t*PI)*k(p,.02,.1))}):'')
 +shd(200,252,66)+R(132,92,136,156,26,u('shell'),1,`stroke="${ED}" stroke-width="1.6"`)+R(141,101,118,138,19,'var(--slot)')+liquid('lq2',141,101,118,138,fv,p,'Y',19)+R(149,109,9,120,4.5,'#fff',.34)+S(`M148 ${f2(239-69*fv)}H252`,'var(--oy)',2,k(p,.5,.62)*.75,'stroke-dasharray="5 6"')+T(204,217,'飲食',{o:k(p,.34,.46),c:'var(--oy)',on:1})+T(204,160,'自製',{o:k(p,.52,.64),c:'var(--oy)',on:1})+T(200,64,'約 1–3 g',{z:23,c:TY,o:k(p,.62,.74)})
 +F('M266 226H288Q294 226 294 232V246H286V234H266Z',u('gM'))+(p>.5?arr(3,i=>{const t=(p*5+i/3)%1;return E(290,L(248,282,t),2.6,4.2,AY,1-t)}):'')+T(306,256,'每日流失',{a:'start',c:SO})+T(306,277,'約 1–2%',{a:'start',c:SO})},
p=>{const d=k(p,.04,.9)*28,a=1-Math.exp(-d/2.2),b=cl(d/28),A=cl(a/.94),row=(y,t,v,c)=>T(38,y-14,t,{a:'start',z:18,c})+tube(36,y,328,38,v,'Y')+T(348,y+25,'接近填滿',{a:'end',z:16,c:'var(--oy)',on:1,o:k(v,.95,1)});return R(148,18,104,42,13,u('shell'),1,`stroke="${ED}"`)+R(148,18,104,9,4.5,u('gR'))+T(200,51,'第 '+Math.round(d)+' 日',{z:20})+row(108,'快充：0.3 g/kg，每日',A,TY)+row(200,'慢充：約 3 g，每日',b,INK)+T(200,276,'示意圖，不代表實際升幅',{c:SO,z:15})},
p=>{const c=p>=.999?1:p*4%1,w=c<.5,u4=w?1-k(c,0,.46):k(c,.54,.96);return R(12,24,182,260,24,u('shell'),.75,`stroke="${ED}"`)+R(206,24,182,260,24,u('shell'),.75,`stroke="${ED}"`)+T(103,54,'重訓、間歇',{z:19,c:TY})+[0,1,2,3].map(i=>dock(37+i*44,112,cl(u4*4-i),.92)).join('')+G(102,186,.98,press(0,0,w?.5-.5*cos(c*8*PI):0))+T(103,268,w?'掏空':'補回',{c:w?TR:TY,z:19})
 +T(297,54,'馬拉松',{z:19,c:TB})+[0,1,2,3].map(i=>dock(231+i*44,112,1,.92,.5)).join('')+runner(262,196,p*60,.95)+G(336,190,1,mito(0,0,.62,p*8))+flow(306,190,280,182,p*10,'b',4)+T(297,268,'有氧長開',{c:TB,z:19})}],
glycolysis:[
p=>{const m=k(p,.02,.36),cut=k(p,.38,.44)*(1-k(p,.46,.54)),s=k(p,.42,.52),e=k(p,.54,.84),ph=p*4,x=L(58,164,m),px=(q,i)=>L(q+(i?22:-22)*s,i?232:176,e),py=L(146,258,k(e,.25,1));
 return plant(14,30,256,186,'y')+T(34,60,'糖酵解車間',{a:'start',c:TR,z:17})+gear(150,92,17,p*16)+gear(184,99,12,-p*22.6+.3,'M',8)+R(158,108,14,L(10,26,cut),4,u('gM'))+(cut>.05?glow(165,146,46,'y',cut)+S('M165 128V160','#fff',3,cut):'')+belt(42,172,202,ph)
 +(s<.02?mol(x,146,6):mol(px(164,0),py,3)+mol(px(164,1),py,3))+[0,1].map(i=>{const v=k(p,.5+i*.13,.66+i*.13);return(v>.01&&v<.99?flow(196,104,290,88+i*76,p*7,'y',5):'')+bat(284,58+i*76,.95,1,1,v)}).join('')+T(334,228,'充好 ATP',{c:TY,o:k(p,.74,.84)})+T(204,288,'兩個丙酮酸',{c:TY,o:k(e,.9,1)})},
p=>{const ld=k(p,.05,.18),go=k(p,.2,.48),un=k(p,.5,.58),bk2=k(p,.72,.97),x=L(L(134,252,go),134,bk2),w=k(p,.6,.7),L1=ld>.98&&un<.4;
 return road(94,300,166)+plant(10,98,84,108,'y')+gear(42,146,15,p*18)+gear(68,162,10.5,-p*26+.3,'M',8)+T(52,88,'車間',{c:TR})+mito(342,150,.88,p*6)+T(342,214,'粒線體',{c:TB})+truck(x,150,L1?1:0,bk2>0?-1:1,L1?'NADH':'NAD⁺ 空車',L1?TY:INK)+(ld<=.98&&p>.03?H(L(60,x-23,ld),L(118,135,ld)-24*sin(ld*PI),1,.88)+H(L(84,x+2,ld),L(118,135,ld)-24*sin(ld*PI),1,.88):'')
 +(un>.02&&w<.6?H(L(x-23,322,un),L(135,66,un),1-w,.9)+H(L(x+2,366,un),L(135,66,un),1-w,.9):'')+(w<.6?Ox(344,L(56,56,un),1-w):'')+(w>0?glow(344,62,50,'b',sin(w*PI))+water(344,60,1.15*bk(p,.62,.72),w)+T(306,66,'H₂O 水',{c:TB,a:'end',o:w}):'')+T(200,266,bk2>0?'卸完貨，空車回去再載':ld<.98?'剝出氫，裝車':go<.98?'載貨開往粒線體':'兩個氫配一個氧',{z:19})},
p=>{const hv=p>.42,q=hv?k(p,.46,.68):k(p,.05,.22),v=hv?L(5,30,q):5*q,ov=v>20,sh=ov?sin(p*110)*1.4:0,tr=(p*2.9)%1,x=132+122*(.5-.5*cos(tr*2*PI)),out=tr<.5;
 return tube(34,42,332,34,v/32,ov?'R':'Y')+S('M241 34V84',INK,2.4,1,'stroke-dasharray="5 5"')+T(241,27,'上限 20')+T(38,28,Math.round(v)+' 個氫',{a:'start',z:19,c:ov?TR:TY})+road(92,310,182)
 +(hv?[0,1,2].map(i=>truck(L(122,266-i*72,k(p,.44+i*.04,.64+i*.04))+(ov?sh:0),166,1)).join('')+(ov?[0,1,2,3].map(i=>H(112+i*29,112+sin(p*42+i*1.7)*3.5,k(p,.62+i*.035,.7+i*.035),.95)).join(''):''):truck(x,166,out?1:0,out?1:-1))
 +G(sh,0,1,plant(10,116,80,100,ov?'r':'y')+gear(40,162,14,ov?9.2:p*22,ov?'R':'M')+gear(64,178,10,ov?-13:-p*31,ov?'R':'M',8))+mito(350,164,.72,p*6)+badge(312,130,0,ov?bk(p,.68,.76)*(p>.68):0)+badge(50,166,0,p>.76?bk(p,.76,.84):0)+T(200,252,hv?'8–12RM':'空桿',{z:22,c:ov?TR:TY})+T(200,280,ov?'清不完，流水線停工':hv?'需求大增':'來去自如：有氧糖酵解',{z:18,c:ov?TR:INK})},
p=>{const m=k(p,.14,.4),b=k(p,.6,.86),ok=b>.04,lac=m>.98,a=ok?(p-.6)*26:0;
 return T(200,38,ok?'流水線重新運轉':lac?'丙酮酸接收了氫':'空車回不去',{z:22,c:ok?TY:lac?INK:TR})+road(116,384,136)+plant(10,62,104,124,ok?'y':'r')+gear(46,102,16,a,ok?'M':'R')+gear(77,112,11.5,-a*1.4+.3,ok?'M':'R',8)+belt(34,156,56,ok?p*5:0)+badge(62,104,0,ok?1-k(p,.6,.66):1)
 +truck(L(308,164,b),120,m>.02?0:1,ok?-1:1)+T(L(308,164,b),84,m>.02?'NAD⁺ 空車':'NADH 卡住',{c:m>.02?INK:TR})+(m>.02&&!lac?H(L(285,146,m),L(105,232,m)-26*sin(m*PI))+H(L(310,190,m),L(105,232,m)-26*sin(m*PI)):'')+glow(168,234,70,'y',k(p,.36,.42)*(1-k(p,.46,.6)))+(m>.9?S('M149 243L134 226M187 243L202 226','var(--bo)',5,k(p,.38,.44))+C(134,226,8,u('sW'),k(p,.38,.44))+C(202,226,8,u('sW'),k(p,.38,.44)):'')+mol(168,236,3,1.25)+(lac?H(146,232,1-k(p,.4,.46))+H(190,232,1-k(p,.4,.46)):'')+T(168,278,lac?'乳酸':'丙酮酸',{c:TY,z:18})+T(226,242,'兜底，不是元兇',{a:'start',z:18,o:k(p,.42,.5)})},
p=>{const row=(y,t,v,q)=>{const w=328*q,a=w*(1-v),b=w*v;return T(36,y-13,t,{a:'start',z:18,o:L(.5,1,k(q,0,.1))})+R(34,y,332,50,14,'var(--slot)')+(q>.02?`<clipPath id="r${y}"><rect x="36" y="${y+2}" width="${f2(w)}" height="46" rx="12"/></clipPath><g clip-path="url(#r${y})">${R(36,y+2,a,46,0,u('gY'))+R(36+a+2,y+2,b,46,0,u('gR'))+R(36,y+6,w,13,0,'#fff',.22)}</g>`:'')+(q>.3?T(36+a/2,y+32,Math.round((1-v)*100)+'%',{z:20,c:'var(--oy)',on:1,o:k(q,.88,1)})+T(36+a+b/2,y+32,Math.round(v*100)+'%',{z:20,c:'#fff',on:1,o:k(q,.88,1)}):'')};
 return ball(46,38,9,'Y')+T(62,44,'磷酸原',{a:'start'})+ball(142,38,9,'R')+T(158,44,'糖酵解',{a:'start'})+row(100,'第 1–5 下',.46,k(p,.08,.4))+row(198,'第 6–10 下',.81,k(p,.48,.8))+T(200,280,'只計無氧部分',{c:SO,z:15})}],
beta:[
p=>{const t=k(p,.12,.46),v=k(p,.46,.6),b=bk(p,.48,.66)*(p>.48);return F('M16 150C40 40 130 34 200 40C280 32 364 46 384 150C364 256 280 266 200 258C120 266 40 258 16 150Z',u('gMu'),.3)+arr(7,i=>S(`M34 ${f2(150+(i-3)*8)}C110 ${f2(150+(i-3)*34)} 290 ${f2(150+(i-3)*34)} 366 ${f2(150+(i-3)*8)}`,'var(--mf)',2,.3))+T(64,84,'肌肉',{a:'start',c:TR,z:18})
 +glow(200,150,96,'b',sin(v*PI))+(v<.98?G(L(98,152,t),L(118,150,t)+sin(p*24)*2,1,ball(-15,0,13,'Y')+ball(5,0,13,'Y')+ball(24,-4,9,'N')+T(2,38,'β-丙氨酸',{c:TY}),1-v)+G(L(304,238,t),L(118,150,t)-sin(p*24)*2,1,ball(-18,0,10,'W')+ball(0,0,13,'N')+ball(19,0,13,'N')+T(2,38,'組氨酸',{c:TB}),1-v):'')+(b>0?G(200,146,b,sponge(-92,-31,184,62))+T(200,222,'肌肽',{c:TB,z:23,o:k(p,.58,.7)}):'')},
p=>{const n=tick6.map(i=>cl((p-.08-i*.125)/.17)),c=n.filter(v=>v>.98).length,sq=Math.max(0,...n.map(v=>v>.86&&v<1?sin((v-.86)/.14*PI):0));return gear(180,54,19,p*18)+gear(217,63,13.5,-p*25.4+.2,'M',8)+belt(62,106,276,p*5)+sponge(52,164,296,66,sq*3)+tick6.map(i=>{const x=76.7+i*49.3,v=n[i],y=v<1?L(84,197,v*v):197;return p<i*.125?'':H(x,y+sq*2,k(p,i*.125,i*.125+.05),.96)}).join('')+T(200,270,'吸住 '+c+' / 6，流水線繼續轉',{z:19,c:TY})},
p=>{const q=p*13.2,r=Math.min(12,Math.floor(q)),f=q%1,ex=r>=10;return glow(188,84,92,'y',ex?.6:0)+G(200,92,1.12,press(0,0,r<12?.5-.5*cos(f*2*PI):0,ex?'Y':'K'))+Array.from({length:12},(_,i)=>{const on=i<r,e=i>9,x=22+i*30;return G(x+13,206,on&&i==r-1?1+.14*(1-k(f,0,.4)):1,R(-13,-18,26,36,8,on?u(e?'gY':'gN'):'var(--slot)')+(on?R(-10,-15.5,20,11,5,u('gl'),.5):'')+T(0,5.5,i+1,{z:15,c:on?(e?'var(--oy)':'var(--on)'):SO,on:on?1:0}))}).join('')+S('M320 176V238',AR,2.6,1,'stroke-dasharray="5 6"')+T(312,262,'原本力竭',{c:TR,a:'end'})+T(326,262,'多出的',{c:TY,a:'start',o:k(p,.8,.88)})},
p=>{const d=k(p,.03,.9)*28,n=Math.floor(d),v=d/28,h=L(40,136,v);return R(18,24,218,216,20,u('shell'),1,`stroke="${ED}"`)+F('M18 44Q18 24 38 24H216Q236 24 236 44V60H18Z',u('gR'))+T(127,49,'第 '+n+' 日',{z:19,c:'#fff',on:1})+Array.from({length:28},(_,i)=>{const x=31+i%7*28,y=72+Math.floor(i/7)*40,q=i<n?1:0;return R(x,y,24,31,7,'var(--slot)')+(q>0?G(x+12,y+15.5,bk(q,0,1),R(-12,-15.5,24,31,7,u('gY'))+R(-9,-13,18,9,4,u('gl'),.55)):'')}).join('')+T(127,266,'一格一日',{c:SO,z:15})+T(316,46,'肌肽',{c:TB,z:20})+glow(316,234-h/2,86,'b',.5*v)+sponge(264,234-h,104,h)+T(316,266,'示意，非實測',{c:SO,z:15})},
p=>{const b=(x,w,h,t,s,c,tc,a,e)=>{const q=bk(p,a,e)*(p>a),o=k(p,a,e);return(h<5?R(x,207,w,5,2.5,u('gN'),o):q>0?shd(x+w/2,216,w*.5)+R(x,212-h*q,w,h*q,12,u('g'+c))+R(x+7,212-h*q+5,w-14,Math.min(14,h*.3),6,u('gl'),.55):'')+T(x+w/2,240,t,{o:L(.5,1,o),z:17})+T(x+w/2,200-h*q,s,{c:tc,z:18,o})};return R(22,212,356,4,2,'var(--ln)')+b(34,96,4,'少於 1 分鐘','未見效果','N',SO,.05,.22)+b(152,98,128,'1–4 分鐘','最明顯','Y',TY,.28,.56)+b(270,98,36,'超過 4 分鐘','輕微幫助','B',TB,.62,.84)+T(200,276,'柱高為示意，不代表實際幅度',{c:SO,z:15})}],
aerobic:[
p=>{const a=k(p,.04,.2),b=k(p,.24,.38),c=k(p,.4,.52),st=p>.38?abs(sin(p*20)):0,ph=p*6,W=(x1,y1,x2,y2,col,o)=>S(`M${x1} ${y1}C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}`,'var(--ln)',5,o);
 return W(88,62,150,94,0,1)+W(112,120,136,98,0,1)+W(84,176,150,104,0,1)+W(92,236,238,168,0,1)+W(214,98,240,128,0,1)+(a>.5?flow(90,64,146,92,ph,'y',3,1-k(p,.92,1))+flow(86,174,146,106,ph,'y',3,1-k(p,.92,1)):'')+(b>.3?flow(96,234,236,170,ph,'y',5,1-k(p,.92,1))+flow(214,100,238,126,ph,'y',2,1-k(p,.92,1)):'')
 +pill(54,62,'碳水','n',74)+pill(60,120,'部分蛋白質','n',104)+pill(54,176,'甘油','n',66)+pill(54,236,'脂肪酸','Y',80)+pill(178,98,'丙酮酸','n',80,L(.45,1,a))+plant(236,86,70,122,'b')+R(263,108,16,L(14,34,st),4,u('gM'))+R(249,L(120,140,st),44,14,5,u('gM'))+R(249,176,44,14,5,u('gM'))+(st>.05?R(256,L(166,162,st),30,12,4,u('gY')):'')
 +[0,1,2].map(i=>{const q=k(p,.46+i*.15,.58+i*.15);return q>0?G(L(290,350,q),L(170,186-i*42,q)-18*sin(q*PI),1,shd(0,18,28,i?0:1)+R(-29,-17,58,34,10,u('gY'))+R(-24,-14,48,12,6,u('gl'),.6)):''}).join('')+T(330,244,'乙酰輔酶 A',{c:TY,z:17,o:c})+T(330,268,'標準燃料塊',{z:15,c:SO,o:c})},
p=>{const e=k(p,.02,.18),a=p*9,h=k(p,.28,.42),dr=k(p,.56,.95),ld=h>.98;return glow(200,134,112,'b',.45)+C(200,134,74,u('gB'))+C(200,134,57,'var(--mi)')+arr(8,i=>{const g=a+i*PI/4;return C(200+65.5*cos(g),134+65.5*sin(g),6.2,u(i%2?'sW':'sY'))})+arr(3,i=>{const g=a*1.25+i*2*PI/3;return S(`M${f2(200+47*cos(g))} ${f2(134+47*sin(g))}A47 47 0 0 1 ${f2(200+47*cos(g+1.1))} ${f2(134+47*sin(g+1.1))}`,'var(--mc)',4,.8)})+T(200,130,'三羧酸',{z:19,c:'#fff',on:1})+T(200,153,'循環',{z:19,c:'#fff',on:1})
 +G(L(18,142,e),L(134,134,e),L(1,.6,k(e,.6,1)),R(-26,-16,52,32,10,u('gY'))+R(-21,-13,42,11,5,u('gl'),.6),1-k(p,.16,.2))+(p>.2?arr(3,i=>{const f=(p*2.6+i/3)%1;return co2(268+f*84,100-f*62+sin(f*9)*4,L(.7,1.05,f),sin(f*PI))}):'')+T(350,128,'CO₂ 呼出',{o:h})+road(120,386,262)+truck(L(196,334,dr),246,ld?1:0,1)+(h>0&&!ld?H(L(182,173,h),L(196,231,h),1,.88)+H(L(214,198,h),L(196,231,h),1,.88):'')+T(18,246,ld?'NADH、FADH₂':'NAD⁺、FAD',{a:'start',c:ld?TY:INK,z:15})+T(18,268,ld?'載着氫開走':'空車等候',{a:'start',c:SO,z:15})},
p=>{const t=k(p,.02,.2),on=k(p,.2,.28),b=k(p,.26,.94)*9.2,end=1-k(p,.94,1),ph=p*8;return R(96,134,152,48,10,u('gB'),.28)+S('M103 138H244M103 178H244',AB,8.4,.85,'stroke-dasharray="0 10"')+road(6,92,130)+truck(L(26,50,t),114,t>.95?0:1)+T(48,166,'車隊卸貨',{z:15})
 +[0,1,2].map(i=>{const x=116+i*36,s=1+.05*sin(ph*6+i*2)*on*end;return G(x,158,s,R(-13,-34,26,68,12,u(i==1?'gN':'gB'))+R(-8,-28,7,52,3.5,'#fff',.3))+(on*end>.05?glow(x,158,30,'b',on*end*(.4+.4*sin(ph*6+i*2))):'')}).join('')+(on*end>.05?arr(4,i=>{const q=(ph*.35+i/4)%1;return C(L(98,206,q),158+sin(q*12)*7,3.4,AY,sin(q*PI))}):'')
 +G(226,158,1,R(-7,-26,14,54,6,u('gM'))+gear(0,-34,15,ph*3,'M',9))+T(170,214,'電子傳遞鏈',{c:TB})+(on*end>.05?H(30+36*(ph*.6%1),240,1-ph*.6%1,.95)+H(22+44*((ph*.6+.5)%1),258,1-(ph*.6+.5)%1,.95):'')+Ox(92,250)+arrow(114,250,144,250,k(p,.2,.3),AB)+water(176,250,1.05,k(p,.3,.4))+T(204,256,'H₂O 水',{a:'start',c:TB,o:k(p,.3,.4)})
 +(on*end>.05?flow(244,122,278,122,ph*.6,'y',3,on*end):'')+Array.from({length:9},(_,i)=>mini(276+(i%2)*60,26+Math.floor(i/2)*42,k(b,i,i+.8))).join('')+T(332,254,'大量 ATP',{c:TY,z:18})},
p=>S('M30 246H374','var(--ln)',3)+[[5,'5 秒'],[25,'30 秒'],[50,'79 秒'],[62,'2 分鐘'],[81,'5 分鐘']].map((d,i)=>{const q=k(p,.04+i*.16,.24+i*.16),x=36+i*69,h=176*d[0]/100*q;return`<clipPath id="c${i}"><rect x="${x}" y="66" width="54" height="176" rx="14"/></clipPath>`+shd(x+27,247,28)+`<g clip-path="url(#c${i})" opacity="${f2(L(.4,1,q))}">${R(x,66,54,176,0,u('gR'))+R(x,242-h,54,h+1,0,u('gB'))+S(`M${x} ${f2(242-h)}H${x+54}`,'#fff',1.6,q*.6)+R(x+6,72,8,164,4,'#fff',.26)}</g>`+T(x+29,h<30?242-h-9:242-h/2+6,d[0]+'%',{o:k(q,.8,1),z:18,c:'#fff',on:1})+T(x+27,268,d[1],{o:L(.5,1,q),z:15})}).join('')+ball(44,36,8,'B')+T(58,42,'有氧',{a:'start',c:TB})+ball(118,36,8,'R')+T(132,42,'無氧',{a:'start',c:TR})+T(374,42,'累計平均',{a:'end',c:SO,z:14}),
p=>{const q=p*4.7,n=[0,1,2].map(i=>k(q,i*1.3+.2,i*1.3+1.1)),d=n.filter(v=>v>.98).length,e=1-k(p,.93,1);return R(14,24,174,116,22,u('shell'),.75,`stroke="${ED}"`)+R(212,24,174,116,22,u('shell'),.75,`stroke="${ED}"`)+T(101,50,'補充底座',{c:TY,z:18})+T(299,50,'清走氫',{c:TB,z:18})+[0,1,2].map(i=>dock(51+i*50,108,n[i]>.98?1:0,1)).join('')+[0,1,2].map(i=>H(249+i*50,96,1-n[i],1.05)+water(249+i*50,92,.95*L(.6,1,n[i]),n[i])+T(249+i*50,128,'水',{c:TB,z:15,o:n[i]})).join('')
 +[0,1,2].map(i=>n[i]>0&&n[i]<.98?glow(L(130,51+i*50,n[i]),L(190,95,n[i]),30,'y')+zap(L(130,51+i*50,n[i]),L(190,95,n[i]),L(.5,1,n[i])):'').join('')+flow(178,182,282,146,p*8,'b',5,e)+mito(146,216,1.2,p*7)+T(146,286,'有氧能力',{c:TB,z:18})+T(308,222,d>2?'下一組可以開始':'組間休息中',{z:17,c:d>2?TY:INK})}],
intro:[
p=>{const q=cl((p-.03)/.93),t=q<=0?0:Math.min(900,5*Math.pow(180,q)-5*(1-q)),a=L(1,.16,k(q,.02,.5)),b=q<.5?L(.4,1,k(q,.02,.4)):L(1,.3,k(q,.5,.95)),c=L(.16,1,k(q,.1,.75)),lab=t<60?Math.floor(t)+' 秒':Math.floor(t/60)+' 分 '+String(Math.floor(t%60)).padStart(2,'0')+' 秒',o=v=>L(.36,1,v),sp=p*46;
 return arr(5,i=>{const f=((sp*.09+i/5)%1);return R(118-f*110,26+i*17,20+i%3*8,2.4,1.2,'var(--ln)',sin(f*PI)*(p<1?1:0))})+runner(92,62,sp,.95)+R(18,105,364,3,1.5,'var(--ln)')+arr(9,i=>{const f=((sp*.16+i/9)%1);return R(378-f*358,109,14,2,1,SO,sin(f*PI)*.6)})+T(256,80,lab,{z:42})
 +[[70,a,'y'],[200,b,'r'],[330,c,'b']].map(d=>R(d[0]-58,126,116,108,20,u('shell'),L(.5,1,d[1]),`stroke="${ED}"`)+glow(d[0],170,58,d[2],d[1]*.8)).join('')+dock(45,176,1,.95,o(a))+dock(95,176,1,.95,o(a))+G(200,166,1,gear(-13,-2,23,p*30*b,'R')+gear(24,9,16,-p*43*b+.25,'R',8),o(b))+mito(330,166,.76,p*9,o(c))+T(70,222,'備用電',{c:TY,z:17})+T(200,222,'拆糖車間',{c:TR,z:17})+T(330,222,'發電廠',{c:TB,z:17})+T(200,260,'三個系統一直同時運作，只是主角在換',{z:17})+T(200,284,'亮度為示意；計時愈跳愈快，並非等速',{c:SO,z:14})}]
};

// ===== 衝線：比例圖 =====
// el 為本節元素；ctx.still() 是否減少動態、ctx.auto() 是否自動播放、ctx.onAuto(f) 開關改變時呼叫。回傳清理函式。
function compare(el,ctx){
const q=s=>el.querySelector(s),slider=q('#t'),svg=q('#chart'),run=q('#run'),pick=q('#pick');
// 有氧佔比（%）對全力運動時長（秒）：Gastin 與 Suppiah 2026，表 5
const D=[[5,5],[10,9],[15,14],[20,18],[30,25],[45,34],[60,42],[75,49],[90,54],[120,62],[180,72],[240,78],[300,81],[600,89],[900,94]];
const secs=x=>5*Math.pow(180,x/100),X=t=>100*Math.log(t/5)/Math.log(180);
const share=t=>{for(let i=1;i<D.length;i++)if(t<=D[i][0]+1e-6){const[a,p]=D[i-1],[b,z]=D[i];return p+(z-p)*Math.log(t/a)/Math.log(b/a)}return 94};
const fmt=t=>t<60?Math.round(t)+' 秒':(m=>m[0]+' 分'+(m[1]?' '+m[1]+' 秒':'鐘'))([Math.floor(Math.round(t)/60),Math.round(t)%60]);
const P=[['跳躍、短衝',5],['100 米',14],['200 米',30],['400 米',70],['800 米',165],['1500 米',360],['3 公里',900]];
pick.innerHTML=P.map(p=>`<button type="button" data-t="${p[1]}">${p[0]}</button>`).join('');
function draw(){
  const t=secs(+slider.value),a=Math.round(share(t)),W=svg.clientWidth||600,H=250,b=H-26,h=b-6;
  const px=s=>X(s)/100*W,py=v=>6+h*(v/100);
  const line=D.map(d=>px(d[0]).toFixed(1)+' '+py(d[1]).toFixed(1)).join('L');
  const c=px(t),e=px(78.6);
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.innerHTML=`<rect x="0" y="6" width="${W}" height="${h}" fill="#d70015"/><path d="M0 6L${line}L${W} 6Z" fill="#0066cc"/>
  <g font-size="17" font-weight="900"><text x="${W-12}" y="40" text-anchor="end" style="fill:#fff">有氧</text><text x="12" y="${b-14}" style="fill:#fff">無氧</text></g>
  <path d="M${e} ${py(50)}v${b-py(50)}" stroke="#fff" stroke-dasharray="4 4"/><circle cx="${e}" cy="${py(50)}" r="5" fill="#fff"/><text x="${e+9}" y="${b-12}" font-size="14" style="fill:#fff">約 79 秒各半</text>
  <path d="M${c} 0V${b}" stroke="#ffd60a" stroke-width="4"/>
  <g font-size="13">${[[5,'5 秒','start'],[30,'30 秒','middle'],[120,'2 分鐘','middle'],[900,'15 分鐘','end']].map(k=>`<text x="${px(k[0])}" y="${H-6}" text-anchor="${k[2]}" style="fill:var(--soft)">${k[1]}</text>`).join('')}</g>`;
  q('#nt').textContent=fmt(t);q('#na').textContent=(100-a)+'%';q('#no').textContent=a+'%';
  q('#star').textContent=t<=10.5?'磷酸原系統最突出的階段。磷酸肌酸正快速消耗，糖酵解在頭幾秒亦已大量參與。':t<78?'糖酵解的角色愈來愈重。磷酸肌酸逐漸見底，有氧的比例不斷上升。':t<300?'有氧已成為最大來源，但糖酵解仍然提供可觀能量。':'幾乎全靠有氧系統。強度要降到氧氣供應跟得上，才能撐這麼久。';
  slider.setAttribute('aria-valuetext',fmt(t)+'，有氧 '+a+'%');
  pick.querySelectorAll('button').forEach(k=>k.setAttribute('aria-pressed',Math.abs(+k.dataset.t-t)/t<.03));
}
slider.addEventListener('input',draw);
pick.addEventListener('click',e=>{const b=e.target.closest('button');if(b){slider.step='any';slider.value=X(+b.dataset.t);slider.dispatchEvent(new Event('input',{bubbles:true}))}});
const ro=new ResizeObserver(draw);ro.observe(svg);draw();
// 自動由 5 秒跑到 15 分鐘
let rid=0,ran=false,seen=false,rt=0,began=false;
const ui=()=>{run.textContent=rid?'暫停':ctx.still()?'顯示終點':'播放全程'};
const stop=()=>{cancelAnimationFrame(rid);rid=0;ui()};
const go=()=>{slider.step='any';if(ctx.still()){slider.value=100;draw();return}if(+slider.value>=100)slider.value=0;rt=0;
 const f=t=>{if(rt)slider.value=Math.min(100,+slider.value+Math.min(100,t-rt)/110);rt=t;draw();if(+slider.value>=100){ran=true;stop();return}rid=requestAnimationFrame(f)};rid=requestAnimationFrame(f);ui()};
const autoRun=()=>{if(ctx.auto()&&!ran&&!rid&&seen){if(!began){began=true;slider.value=0}go()}};
run.onclick=()=>{if(rid){ran=true;stop()}else go()};
slider.addEventListener('input',()=>{ran=true;stop()});
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(!seen){if(rid)stop();return}autoRun()},{threshold:.7});io.observe(svg);
ctx.onAuto(()=>ctx.auto()?autoRun():stop());ui();
el.querySelectorAll('[data-ic]').forEach(s=>s.innerHTML={cy:dock(0,12,1,1.75),cr:gear(-15,-4,27,0,'R')+gear(28,13,18,.25,'R',8),cb:mito(0,0,.9)}[s.dataset.ic]);
return()=>{cancelAnimationFrame(rid);ro.disconnect();io.disconnect()};
}

Notes.topic({
id:'energy-systems',
title:'三大供能系統',
lead:'由起跑第 0 秒，到跑足 15 分鐘。向下閱讀，看你的身體怎樣一直充電。',
intro:{name:'三套系統接力',text:'計時由起跑開始。三個系統一直同時運作，只是亮度此消彼長。亮度為示意，計時並非等速。',sec:11,art:ART.intro[0]},
chapters:[
{id:'atp',nav:'ATP',chip:'第 0 秒',h2:['哨子一響，','先用手上的電'],
 lead:'想像你站在起跑線，準備全力跑下去。第一步用的，是肌肉裡現成的 ATP。它像一塊三格電池。所謂三大供能系統，就是三種替它充電的方法。',
 at:'影片 0:50',
 scenes:[
  {h:'踏出第一步，用掉一格',name:'三格電池',tag:'v',sec:6,
   text:'ATP 像一塊三格電池。肌肉用力時拿走第三格，電池剩兩格，名字變成 ADP。',
   art:ART.atp[0]},
  {h:'只剩兩格，肌肉不收',name:'只認滿格',tag:'v',sec:7,
   text:'兩格的 ADP 多數情況下不能直接用。補回第三格，才再次成為可用的 ATP。',
   art:ART.atp[1]},
  {h:'食物為何不能直接用？',name:'先經發電廠',tag:'v',sec:7,
   text:'煤、風、水要先變成電，手機才用得着。食物也一樣，要先統一變成 ATP。',
   art:ART.atp[2]},
  {h:'所以，關鍵是充電要快',name:'充電循環',tag:'v',sec:8,
   text:'用掉、補回、再用掉。身體靠的不是存了多少電，而是充電有多快。',
   art:ART.atp[3]},
  {h:'幸好，電池很少真的見底',name:'不會真的用光',tag:'f',sec:7,
   text:'即使極度疲勞，整塊肌肉的 ATP 也很少低於平時的 60–70%。最疲勞的個別肌纖維則可跌至約 20%。水位為示意。',
   alt:['v','推完第一下，預存的 ATP 基本上全部用光。'],
   art:ART.atp[4]}],
 claims:[
  ['現成的 ATP 只夠全力運動兩三秒。',
   '大致相符','y','若完全不補充，估計不足 2 秒便會耗盡（Sundberg 與 Fitts，2019）。'],
  ['大重量推完第一下，預存的 ATP 基本上全部用光。',
   '不符','x','即使極度疲勞，整塊肌肉的 ATP 也很少低於平時的 60–70%，因為充電一直在進行（Sundberg 與 Fitts，2019）。']],
 bridge:'充電一直跟得上，到底是誰在充？最先出手的，是早已插在旁邊的備用電。'},

{id:'pcr',nav:'磷酸原',chip:'頭 10 秒',h2:['備用電，','最快插上'],
 lead:'肌肉裡有一批插着電的小底座，叫磷酸肌酸。拔下來插進 ADP 就充好電，只需一步。這就是磷酸原系統。',
 at:'影片 2:20',
 scenes:[
  {h:'一拔一插，電就滿了',name:'拔電，插電',tag:'v',sec:6,
   text:'一隻「手」把底座上的備用電拔下來，直接插進 ADP。只需一步，所以最快。',
   art:ART.pcr[0]},
  {h:'先認識三個名字',name:'名詞對號入座',tag:'v',sec:7,
   text:'插着電的底座叫磷酸肌酸。電被拔走，剩下空底座，叫肌酸。那隻手叫肌酸激酶。',
   art:ART.pcr[1]},
  {h:'愈跑，底座愈空',name:'逐個拔空',tag:'v',sec:8,
   text:'每次發力拔空一批。作者說約 6–10 秒便拔光，之後退到後台慢慢充電。',
   art:ART.pcr[2]},
  {h:'停下來喘氣，底座慢慢補回',name:'休息時補回',tag:'v',sec:8,
   text:'組間休息時，有氧系統在後台造新電，再逐粒插回底座。',
   art:ART.pcr[3]},
  {h:'那麼，要等多久？',name:'補回有多快？',tag:'f',sec:7,
   text:'30 秒全力踩單車後，休息 1.5 分鐘回到 65%，6 分鐘回到 86%。圓點是實測，連線只是示意。',
   alt:['v','30 秒約 50%，1–2 分鐘 70–80%，3–5 分鐘超過 90%（圖中虛線）。'],
   art:ART.pcr[4]}],
 claims:[
  ['供能約 6–10 秒。之後系統沒有完全停止，只是退到後台慢慢充電。',
   '大致相符','y','30 秒衝刺後休息約 4 分鐘再衝，磷酸肌酸在首 10 秒幾乎用盡（Bogdanis 等，1996）。第二次衝刺開始時，存量只回復到約 79%。'],
  ['休息 30 秒恢復約 50%，1–2 分鐘 70–80%，3–5 分鐘超過 90%。',
   '後段偏樂觀','m','30 秒全力衝刺後，1.5 分鐘回到 65%，3.8 分鐘 79%，6 分鐘 86%（Bogdanis 等，1995、1996）。另一項研究發現首段恢復很快，半恢復時間約 21–22 秒，與「30 秒約一半」較接近，但其後明顯減慢（Harris 等，1976）。'],
  ['全身的磷酸肌酸約 120–150 g。',
   '不符','x','70 kg 的人，約 120 g 是<strong>總肌酸</strong>，磷酸肌酸約佔其中三分之二（ISSN，2007）。'],
  ['練 1–5RM，組間休息 2–5 分鐘是必要的。',
   '方向相符','y','一項研究以 8–12RM 訓練 8 星期，休息 3 分鐘的力量增長優於 1 分鐘（Schoenfeld 等，2016）。該研究沒有測試 1–5RM。']],
 bridge:'備用電夠快，但底座只有這麼多。可以多加幾個嗎？'},

{id:'creatine',nav:'肌酸',chip:'中場：平日儲備',h2:['補充肌酸，','多加幾個底座'],
 lead:'先暫停這次起跑，看看平日可以怎樣準備。肌酸就是那個空底座。底座多了，便有更多備用電，反覆爆發和組間恢復都受惠。',
 at:'影片 5:09',
 scenes:[
  {h:'底座本來就由身體自製',name:'身體會自製',tag:'v',sec:6,
   text:'三種氨基酸在體內合成肌酸，也就是那個「空底座」。',
   art:ART.creatine[0]},
  {h:'每日流失一點，也要補回一點',name:'每日要補多少？',tag:'f',sec:7,
   text:'身體每日需要約 1–3 g 才能維持存量，約一半來自飲食，其餘自製。',
   alt:['v','人體每日大概能合成 2–5 g。'],
   art:ART.creatine[2]},
  {h:'額外補充，就多了底座',name:'多加底座',tag:'v',sec:7,
   text:'補充肌酸等於多加底座。作者說約多兩成。',
   alt:['f','綜述的升幅為 20–40%（ISSN，2017）。'],
   art:ART.creatine[1]},
  {h:'想快，還是慢？',name:'快充或慢充',tag:'f',sec:7,
   text:'每日 0.3 g/kg，最少 3 日，填得較快。每日約 3 g 較慢，約需 4 星期，初期對表現的幫助亦較未有定論。',
   art:ART.creatine[3]},
  {h:'誰最用得着？',name:'適合反覆爆發',tag:'v',sec:8,
   text:'重訓、間歇跑會反覆掏空底座，多一格就有用。馬拉松主要靠有氧，用得少。',
   art:ART.creatine[4]}],
 note:'有腎病、長期服藥或懷孕者，補充前應先問醫生。',
 claims:[
  ['每日補充 2–5 g，儲備提高約兩成。',
   '大致相符','y','立場文件建議先每日約 0.3 g/kg 最少 3 日，再以每日 3–5 g 維持。每日 2–3 g 也能在 3–4 星期內提高存量，但對運動表現的效果證據較少（ISSN，2007）。升幅約 20–40%（ISSN，2017）。'],
  ['人體每日能合成 2–5 g 肌酸。',
   '偏高','x','每日總需要約 1–3 g，其中約一半來自飲食，餘下才由身體合成（ISSN，2017）。'],
  ['最適合重訓、間歇跑、球類和格鬥；馬拉松不太需要。',
   '大致相符','y','現有研究主要支持高強度、重複的運動（ISSN，2017）。']],
 bridge:'底座再多，一直全力跑，始終會拔空。這時要靠另一個系統扛起來。'},

{id:'glycolysis',nav:'糖酵解',chip:'10 秒之後',h2:['車間全速，','現場拆糖'],
 lead:'回到跑道。備用電快要見底，糖酵解車間的角色愈來愈重。它把糖拆開來充電，撐得較久。按作者的說法，它的瓶頸不是糖不夠，而是氫堆得太快。',
 at:'影片 6:11',
 scenes:[
  {h:'把糖拆開，換成電',name:'拆糖流水線',tag:'v',sec:8,
   text:'糖進入車間，被拆成兩副骨架，即丙酮酸，同時充好 ATP。骨架不是廢料，留給有氧系統。',
   art:ART.glycolysis[0]},
  {h:'其實，它一早已經開工',name:'一開始就在工作',tag:'f',sec:7,
   text:'10RM 腿推的無氧能量：頭 5 下已有 46% 來自糖酵解，後 5 下升至 81%。',
   art:ART.glycolysis[4]},
  {h:'剝出來的氫，有車隊運走',name:'清運車隊',tag:'v',sec:9,
   text:'拆糖會剝出氫。空車 NAD⁺ 把氫載走，變成 NADH，送到粒線體與氧結合成水。',
   art:ART.glycolysis[1]},
  {h:'需求太大，車隊塞車',name:'車隊塞車',tag:'v',sec:9,
   text:'作者假設單位時間內最多清走 20 個氫。推空桿只產生 5 個；推 8–12RM 產生 30 個，便會溢出。',
   art:ART.glycolysis[2]},
  {h:'乳酸來救急',name:'乳酸來救急',tag:'v',sec:8,
   text:'卸不掉的氫交給丙酮酸，變成乳酸。空車騰出來，流水線便能多撐一會。',
   art:ART.glycolysis[3]}],
 claims:[
  ['「無氧」不是沒有氧氣，而是產氫的速度超過用氧清氫的速度。',
   '大致相符','y','供能需求超過粒線體的處理能力時，便要更依賴糖酵解和磷酸原（Robergs 等，2004）。車隊和「20 個氫」是作者為方便理解而作的假設。'],
  ['糖酵解生產 ATP 起碼要十幾秒。',
   '不符','x','首 6 秒衝刺的無氧能量，糖酵解已約佔一半（Gaitanos 等，1993）。'],
  ['臥推 12 下：第 1 下靠 ATP，其後兩三下靠磷酸肌酸，餘下八九下靠糖酵解。',
   '過於分明','m','方向正確，但各系統是重疊的。10RM 腿推的無氧能量，頭 5 下已有 46% 來自糖酵解，後 5 下為 81%（Gorostiaga 等，2010）。'],
  ['氫離子腐蝕流水線，造不出 ATP，就是力竭的底層邏輯。',
   '過於簡化','m','有綜述認為無機磷酸是主要成因之一，變酸的直接影響很小（Westerblad 等，2002）；較近期的綜述認為兩者都有份（Sundberg 與 Fitts，2019）。有學者認為，這些氫離子主要在 ATP 分解時放出，學界仍有爭論（Robergs 等，2004）。'],
  ['乳酸是來兜底的，還可以被心臟和其他肌肉當燃料。第二天酸痛來自微損傷和炎症，與乳酸無關。',
   '大致相符','y','有綜述認為，生成乳酸會延緩而非造成變酸（Robergs 等，2004）。延遲酸痛有六個主要假說，包括乳酸、肌肉損傷和炎症，較可能由兩個或以上共同解釋（Cheung 等，2003）。乳酸可作燃料屬教科書知識。'],
  ['8–12RM 休息 60–90 秒；4–8RM 休息 120 秒以上；12RM 以上可少於 60 秒。',
   '部分相符','m','休息超過 60 秒對增肌略有好處，超過 90 秒未見明顯差別（Singer 等，2024）。所以輕重量也不宜刻意少於 60 秒。'],
  ['肝臟能把蛋白質和脂肪轉化成糖原。',
   '脂肪只限小部分','m','脂肪中的甘油可以，但常見的脂肪酸基本上不能淨轉成糖（Tetrick 與 Odle，2020）。']],
 bridge:'在作者的比喻裡，氫堆得太多，流水線就會停工。能不能預先鋪一塊海綿？'},

{id:'beta',nav:'β-丙氨酸',chip:'中場：平日準備',h2:['β-丙氨酸，','預先鋪一塊海綿'],
 lead:'再暫停一下。β-丙氨酸不直接供能。它在肌肉內合成肌肽，幫忙吸住氫離子，延遲疲勞。',
 at:'影片 10:50',
 scenes:[
  {h:'海綿由兩種材料合成',name:'合成肌肽',tag:'v',sec:6,
   text:'β-丙氨酸進入肌肉，與組氨酸結合成肌肽。作者把肌肽比作海綿。',
   art:ART.beta[0]},
  {h:'海綿幫忙吸走部分氫',name:'海綿吸氫',tag:'v',sec:7,
   text:'肌肽像預先鋪好的海綿，把氫離子吸住，減慢變酸。',
   art:ART.beta[1]},
  {h:'於是，可能多撐一會',name:'多撐一兩下',tag:'v',sec:7,
   text:'作者的例子：原本第 10 下力竭，現在可能多做 1–2 下。',
   alt:['f','「多 1–2 下」未找到研究來源。'],
   art:ART.beta[2]},
  {h:'海綿要逐日鋪',name:'每日累積',tag:'f',sec:7,
   text:'要連續每日 4–6 g，最少 2–4 星期，肌肽才明顯增加。運動前只吃一次，沒有同樣效果。',
   art:ART.beta[3]},
  {h:'運動長短不同，效果也不同',name:'哪些運動有用？',tag:'f',sec:7,
   text:'綜述指 1–4 分鐘最明顯。少於 1 分鐘未見效果；超過 4 分鐘仍有輕微幫助。',
   art:ART.beta[4]}],
 note:'常見副作用是皮膚刺痛感，每次減至約 1.6 g 可以減輕（ISSN，2015）。有長期病患、服藥或懷孕者，補充前應先問醫生。',
 claims:[
  ['最適合持續 1–4 分鐘的中高強度運動；總結卡建議每日 4–6 g。',
   '相符','y','每日 4–6 g，最少 2–4 星期，1–4 分鐘的運動最明顯（ISSN，2015）。'],
  ['原本第 10 下力竭，現在可能多做 1–2 下；適合增肌、遞減組和 HIIT。',
   '證據有限','q','「多 1–2 下」未找到來源。重複短衝未見效果；重訓方面可能增加訓練量，但未見額外力量增長（ISSN，2015）。'],
  ['10 秒爆發或十幾分鐘以上的耐力運動，基本派不上太大用場。',
   '部分相符','m','少於 60 秒未見效果；超過 4 分鐘仍有輕微幫助（ISSN，2015）。']],
 bridge:'海綿只能拖延。想一直跑下去，你需要一間不停運轉的發電廠。'},

{id:'aerobic',nav:'有氧',chip:'約 79 秒之後',h2:['發電廠，','接力跑長途'],
 lead:'一次約 79 秒的全力運動，累計計算，有氧供應的能量約佔一半；運動愈長，佔比愈高。粒線體起步較慢，但產量最大，只要氧氣和燃料不斷，就能一直運轉。',
 at:'影片 11:51',
 scenes:[
  {h:'它由第一步已在運轉',name:'起步慢，但不遲到',tag:'f',sec:8,
   text:'研究估算，有氧由一開始便參與：5 秒全力運動約佔 5%，約 79 秒已佔一半。',
   alt:['v','有氧要兩三分鐘才能大功率供電。'],
   art:ART.aerobic[3]},
  {h:'先把燃料壓成同一款',name:'統一備料',tag:'v',sec:8,
   text:'糖、部分蛋白質和脂肪中的甘油先變成丙酮酸，脂肪酸則直接進廠。最後都壓成同一款燃料塊：乙酰輔酶 A。',
   art:ART.aerobic[0]},
  {h:'燒掉碳，留下氫',name:'進爐燃燒',tag:'v',sec:8,
   text:'燃料塊進入三羧酸循環。碳變成二氧化碳，由口鼻呼出；氫則裝上車隊。',
   art:ART.aerobic[1]},
  {h:'氫遇上氧，換來大量電',name:'集中發電',tag:'v',sec:8,
   text:'車隊開進電子傳遞鏈。氫和氧結合成水，換來大量 ATP。',
   art:ART.aerobic[2]},
  {h:'停下來時，它替你收拾殘局',name:'重訓的恢復底子',tag:'v',sec:8,
   text:'組間喘氣時，粒線體一邊補充底座，一邊清走氫。這是作者建議增肌者也做有氧的原因。',
   art:ART.aerobic[4]}],
 note:'一個葡萄糖完全氧化約得 30–32 個 ATP，糖酵解只淨得 2 個。屬教科書知識，沒有逐項附來源。',
 claims:[
  ['預熱慢，要兩三分鐘才能大功率供電。',
   '部分相符','m','它確實較慢達到高輸出，但一開始就參與：30 秒全力運動已佔約 25%，約 79 秒時與無氧各佔一半（Gastin 與 Suppiah，2026）。'],
  ['有氧底子好的人，組間恢復較快；增肌者也應做有氧。',
   '大致相符','y','綜述指有氧體能有助高強度間歇運動後的恢復，但各研究結果不完全一致（Tomlin 與 Wenger，2001）。'],
  ['「只有做有氧運動才燃脂」是誤區。脂肪只能靠有氧系統代謝，但這個系統全天都在運作。',
   '相符','y','屬教科書知識，沒有逐項附來源。'],
  ['有氧氧化要走上百步，才能生產 ATP。',
   '未能核實','q','步驟確實比另外兩個系統多，但未找到「上百步」的來源。']],
 bridge:'衝線了。由頭到尾，三個系統都沒有停過，只是主角一直在換。'},

{id:'compare',nav:'回看',chip:'衝線',h2:['速度愈快，','撐得愈短'],
 lead:'全力運動的時間愈長，有氧佔比愈高。圖上每一點，代表一次不同時長的全力運動。',
 cls:'finish',html:`
<div class="now"><div>全力運動<b id="nt"></b></div><div class="a">無氧<b id="na"></b></div><div class="o">有氧<b id="no"></b></div></div>
<svg id="chart" role="img" aria-label="有氧與無氧供能比例隨全力運動時長的變化"></svg>
<input type="range" id="t" min="0" max="100" value="35" aria-label="全力運動時長">
<p id="star"></p>
<button type="button" class="pill" id="run">播放全程</button>
<div class="pick" id="pick"></div>
<p class="src">百分比為整段運動的累計平均，不是該秒的瞬間比例。數據：Gastin 與 Suppiah，2026 年系統性回顧，表 5；中間時長為內插估算。原文的預測誤差約 12–14%。運動時長為大約值。</p>
<div class="cols"><div class="cy"><svg viewBox="-60 -44 120 88" aria-hidden="true" data-ic="cy"></svg><h3>磷酸原</h3><dl><dt>比喻</dt><dd>隨手插的備用電</dd><dt>速度</dt><dd>最快</dd><dt>作為主力</dt><dd>約 10 秒內</dd><dt>燃料</dt><dd>磷酸肌酸</dd><dt>訓練例子</dt><dd>1–5 下大重量、短衝、跳躍</dd></dl></div><div class="cr"><svg viewBox="-60 -44 120 88" aria-hidden="true" data-ic="cr"></svg><h3>糖酵解</h3><dl><dt>比喻</dt><dd>只燒糖的應急車間</dd><dt>速度</dt><dd>快</dd><dt>作為主力</dt><dd>約 10 秒至 1 分多鐘</dd><dt>燃料</dt><dd>葡萄糖、肌糖原</dd><dt>訓練例子</dt><dd>8–15 下重訓、400 米跑、30–60 秒間歇</dd></dl></div><div class="cb"><svg viewBox="-60 -44 120 88" aria-hidden="true" data-ic="cb"></svg><h3>有氧</h3><dl><dt>比喻</dt><dd>不挑食的大型發電廠</dd><dt>速度</dt><dd>慢</dd><dt>作為主力</dt><dd>約 80 秒後至數小時</dd><dt>燃料</dt><dd>碳水化合物、脂肪、部分蛋白質</dd><dt>訓練例子</dt><dd>慢跑、單車、游泳等持續運動</dd></dl></div></div><p class="note">時間界線按全力運動計，屬大約值。磷酸原與糖酵解的分界是教科書式劃分，實際高度重疊：首 6 秒衝刺的無氧能量，兩者已約各佔一半（Gaitanos 等，1993）。訓練例子為一般教科書式分類，實際訓練一定混合使用三個系統。</p>
<div class="sum"><h3>作者的總結</h3><p>整理自影片結尾的文字卡，屬影片說法。核實結果見各章節。</p><div>
<div><h4 class="cy">磷酸原，0 至 10 秒</h4><p>管啟動、爆發和大重量。純力量訓練，組間休息 2–5 分鐘。補充品首選肌酸，每日 2–5 g。</p></div>
<div><h4 class="cr">糖酵解，10 秒至 2 分鐘</h4><p>管中高強度和代謝壓力，例如增肌、遞減組和 HIIT。8–12RM 休息 60–90 秒，大動作可到 2 分鐘。想多撐幾下，可用 β-丙氨酸，每日 4–6 g。</p></div>
<div><h4 class="cb">有氧，2 分鐘以上</h4><p>管續航、恢復和日常。減脂要看全日熱量缺口。即使只想增肌，每星期也做 1–2 次中低強度有氧。</p></div></div></div>`,
 mount:compare,
 claims:[
  ['三個系統永遠同時工作，只是佔比不同。圖中列出磷酸原 79%、糖酵解 69%、有氧 83% 等數字，並以 2 分鐘作有氧的起點。',
   '概念相符，數字未採用','m','影片沒有標明比例的來源。按 2026 年系統性回顧，全力運動約 79 秒時，有氧已佔一半；到 2 分鐘約佔 62%。'],
  ['每星期做 1–2 次中低強度有氧，訓練容量上限才能提高。',
   '未能核實','q','未找到支持這個次數的來源，屬作者建議。']]}],

quiz:{h2:['跑完了，','考考自己'],items:[
 ['肌肉收縮時直接使用的能量是？',['葡萄糖','ATP','脂肪'],1,'其他燃料都要先轉成 ATP，肌肉才能使用。'],
 ['30 秒全力衝刺，有氧系統約佔多少能量？',['0%','25%','60%'],1,'三個系統由一開始就同時運作。'],
 ['做 3 下極重深蹲後，為何要休息較久？',['等乳酸完全消失','等磷酸肌酸回復','等脂肪開始燃燒'],1,'30 秒衝刺後休息 1.5 分鐘，磷酸肌酸也只回復到約 65%。'],
 ['β-丙氨酸的主要作用是？',['直接提供 ATP','增加磷酸肌酸','提高肌肽以緩衝氫離子'],2,'它延遲疲勞，但本身不是能量來源。'],
 ['丙酮酸在氧氣足夠時會去哪裡？',['粒線體','皮膚','全部變成乳酸'],0,'進入粒線體後，可以產生更多 ATP。']]},

footer:`
<h2>這份筆記的依據</h2>
<p>影片：小紅書〈萬字拆解三大供能系統！打通健身任督二脈！〉，作者「小崔的健身筆記」。「影片說法」按完整螢幕錄影的字幕整理，章節時間為原片時間。動畫按作者的比喻重新繪製，並非影片畫面。「一次起跑」的故事是這份筆記自行編排，用來串連各章。</p>
<ul>
<li><a href="https://doi.org/10.1007/s40279-026-02414-7">Gastin 與 Suppiah，2026</a>：有氧與無氧供能比例</li>
<li>衝刺後磷酸肌酸恢復：<a href="https://pubmed.ncbi.nlm.nih.gov/7714837/">Bogdanis 等，1995</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/8964751/">1996</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/1034909/">Harris 等，1976</a></li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/8226473/">Gaitanos 等，1993</a>：6 秒衝刺的能量來源</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/20976067/">Gorostiaga 等，2010</a>：10RM 腿推的能量來源</li>
<li>ISSN 肌酸立場文件：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2048496">2007</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/28615996/">2017</a></li>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4501114/">ISSN β-丙氨酸立場文件，2015</a></li>
<li>疲勞成因：<a href="https://pubmed.ncbi.nlm.nih.gov/11821531/">Westerblad 等，2002</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6656370">Sundberg 與 Fitts，2019</a></li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/15308499/">Robergs 等，2004</a>：運動時變酸的生化過程</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/12617692/">Cheung 等，2003</a>：延遲性肌肉酸痛</li>
<li>組間休息：<a href="https://pubmed.ncbi.nlm.nih.gov/26605807/">Schoenfeld 等，2016</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/39205815/">Singer 等，2024</a></li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/11219498/">Tomlin 與 Wenger，2001</a>：有氧體能與恢復</li>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/32652033/">Tetrick 與 Odle，2020</a>：哪些物質能轉成糖</li>
<li>ATP 產量、代謝路徑、燃料及訓練分類為一般運動生理學教科書知識，沒有逐項附來源</li>
</ul><p>整理日期：2026 年 12 月 31 日。內容作學習用途，不能取代醫療意見。</p>`
});
})();
