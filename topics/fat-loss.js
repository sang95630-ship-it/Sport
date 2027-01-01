// 主題：減脂運動。欄位說明見 topics/template.js
// 用色：黃＝運動消耗，藍＝肌肉與蛋白質，紅＝令效果打折的因素。米白色圓點代表脂肪
(()=>{
const {f2,L,cl,k,sin,cos,PI,abs,arr,INK,SO,TY,TR,TB,AY,AR,AB,ED,u,G,R,C,E,S,F,T,shd,glow,arrow,badge,muscle,limb,runner,press}=Notes.parts;

// ===== 運動資料：MET 來自 2024 Adult Compendium =====
const SP=[['walk','快步行',4.8,'5.6–6.3 km/h'],['stroll','一般步行',3.8,'4.5–5.5 km/h'],['jog','慢跑',8.5,'8.0–8.4 km/h'],['run','跑步',9.3,'9.7–10.1 km/h'],['cycle','單車',8,'19–22 km/h'],['spin','健身單車',6.8,'一般強度'],['ell','橢圓機',5,'中等強度'],['row','划艇機',7.5,'100–149 W'],['swim','游泳',5.8,'慢速自由式'],['badm','羽毛球',5.5,'社交性質'],['stair','樓梯機',9.3,'一般強度'],['rope','跳繩',8.3,'每分鐘少於 100 下'],['hiit','HIIT',7,'中等用力']],RT=3.5;
const net=(met,kg,min)=>(met-1)*kg*min/60;   // 已扣除靜止時的 1 MET
const nf=n=>Math.round(n).toLocaleString('en-US');

// ===== 本主題專用部件 =====
const LN='var(--ln)',SL='var(--slot)',OY='var(--oy)';
const man=(x,y,s=1,o=1)=>G(x,y,s,shd(0,238,58)+C(0,62,27,u('gF'))+R(-38,94,76,92,26,u('gF'))+R(-62,98,20,82,10,u('gF'))+R(42,98,20,82,10,u('gF'))+R(-32,176,27,60,11,u('gF'))+R(5,176,27,60,11,u('gF')),o);
// 脂肪：一堆米白色圓點
const FP=[[0,0],[-19,7],[19,7],[-9,-17],[11,-17],[0,20],[-24,-10],[26,-9]];
const fat=(x,y,s=1,o=1)=>G(x,y,s,shd(0,37,34)+FP.map(a=>C(a[0],a[1],14,u('gT'),1,'stroke="var(--bo)" stroke-width="1.6"')+E(a[0]-4,a[1]-6,5,2.8,'#fff',.7)).join(''),o);
const dumb=(x,y,s=1,c='B',r=0,o=1)=>G(x,y,s,R(-26,-4,52,8,3,u('gM'))+R(-38,-19,12,38,5,u('g'+c))+R(26,-19,12,38,5,u('g'+c))+R(-46,-12,9,24,4,u('gK'))+R(37,-12,9,24,4,u('gK')),o,r);
// 由下而上的柱
const col=(x,y,w,h,v,c)=>R(x,y,w,h,10,SL)+(v>.01?R(x+4,y+h-4-(h-8)*v,w-8,(h-8)*v,7,u(c)):'');
const WD=['一','二','三','四','五','六','日'];
// 一星期：a 為每日文字，c 為顏色
const week=(y,a,q,h=54)=>arr(7,i=>{const v=cl(q*7-i),z=a[i];return R(22+i*51.4,y,46,h,10,SL)+(z?R(22+i*51.4,y,46,h,10,u('g'+z[1]),v)+T(45+i*51.4,y+h/2+6,z[0],{z:16,c:z[1]=='Y'?OY:'#fff',o:v}):'')+T(45+i*51.4,y-8,WD[i],{z:14,c:SO})});
const card=(x,y,w,h,o=1,c=ED)=>R(x,y,w,h,18,u('shell'),o,`stroke="${c}" stroke-width="${c==ED?1.4:2.6}"`);

// ===== 動畫：f(p)，p 由 0 到 1，輸出 400×300 的 SVG 內容 =====
const ART={
intro:p=>{const q=k(p,.05,.85);return runner(104,112,p*46,1.45)+glow(104,112,86,'y',.35)+S('M24 184H184',LN,5)+fat(296,112,L(1.55,1,q))+arrow(192,112,226,112,k(p,.1,.3),INK)
 +week(214,[['帶氧','Y'],['重訓','B'],['帶氧','Y'],0,['重訓','B'],['帶氧','Y'],0],k(p,.15,.8),46)+T(200,288,'不是一次拼命，是一星期的總和',{z:17})},
budget:[
p=>{const a=k(p,.05,.28),b=k(p,.32,.52),c=k(p,.58,.78),y=n=>T(176,n[0],n[1],{a:'start',z:21,o:n[3]})+T(176,n[0]+24,n[2],{a:'start',z:15,c:n[4]||SO,o:n[3]});return shd(98,268,66)+R(44,22,108,242,16,SL)+R(48,260-142*a,100,142*a,8,u('gN'))+R(48,118-54*b,100,54*b,8,u('gK'))+R(48,64-34*c,100,34*c,8,u('gY'))+glow(98,47,70,'y',c)
 +y([188,'靜止消耗','躺着也要用的能量',a])+y([102,'日常活動、消化','走動、做家務、消化食物',b])+y([40,'運動','最能由你決定的一筆',c,TY])+T(200,292,'格子大小為示意，因人而異',{z:14,c:SO})},
p=>{const a=k(p,.06,.4),b=k(p,.55,.75);return T(200,32,'同樣 70 kg、175 cm、35 歲',{z:19})+[['男',1624,74],['女',1458,236]].map(r=>man(r[2],22,.72)+col(r[2]+56,56,46,136,r[1]/1624*a*.94,'gN')+T(r[2]+44,222,r[0]+'　'+nf(r[1]*a),{z:20})).join('')+T(200,256,'每日相差 166 kcal',{z:24,o:b})+T(200,284,'按公式估算的靜止消耗（kcal）',{z:14,c:SO})},
p=>{const a=k(p,.05,.35),b=k(p,.45,.7),w=348,y=w*133/1624;return runner(200,78,p*40,1.1)+T(200,156,'快步行 30 分鐘：133 kcal',{z:21,c:TY,o:b})+R(26,176,w,42,12,SL)+R(30,180,(w-8)*a,34,8,u('gN'))+(b>0?R(30,180,y*b,34,8,u('gY')):'')+T(232,203,'一日靜止消耗 1,624 kcal',{z:16,c:'var(--on)',o:a})+T(200,250,'約等於 8%',{z:25,o:k(p,.7,.85)})+T(200,282,'以 70 kg、175 cm、35 歲男性計',{z:14,c:SO})}],
burn:[
p=>{const r=[['坐着',1,60],['快步行',4.8,200],['跑步',9.3,340]],q=k(p,.06,.6),z=k(p,.68,.85);return r.map((a,i)=>{const n=a[1]*q;return arr(Math.ceil(a[1]),j=>{const h=cl(n-j)*Math.min(1,a[1]-j);return h>.03?R(a[2]-34,226-j*20-18*h,68,18*h,5,u(j?'gY':'gN')):''})+T(a[2],250,a[0],{z:19})+T(a[2],274,a[1]+' MET',{z:16,c:i?TY:SO})}).join('')+S('M18 206.500H382',INK,2,z,'stroke-dasharray="6 6"')+T(18,150,'扣去最底',{a:'start',z:15,o:z})+T(18,170,'一格才是',{a:'start',z:15,o:z})+T(18,190,'額外消耗',{a:'start',z:15,o:z})+T(200,296,'跑步以約 9.7 km/h 計',{z:12.5,c:SO})},
p=>{const r=[['跑步',9.3],['單車',8],['划艇機',7.5],['健身單車',6.8],['慢速游泳',5.8],['羽毛球',5.5],['快步行',4.8],['重訓',3.5]];return T(200,26,'70 kg，每 30 分鐘額外消耗',{z:18})+r.map((a,i)=>{const v=net(a[1],70,30),q=k(p,.04+i*.07,.3+i*.07),y=40+i*29.5,w=236*v/291;return T(96,y+18,a[0],{a:'end',z:16})+R(106,y+2,236,22,7,SL)+R(106,y+2,w*q,22,7,u(i==7?'gB':'gY'))+T(350,y+19,nf(v*q),{a:'start',z:16,c:i==7?TB:TY})}).join('')+T(200,294,'單位 kcal；重訓的價值不在這條柱',{z:14,c:SO,o:k(p,.85,.95)})},
p=>{const r=[[50,68,.62],[70,200,.72],[90,332,.82]],q=k(p,.1,.65);return T(200,30,'同樣快步行 30 分鐘',{z:20})+r.map((a,i)=>G(0,0,1,man(a[1],196-a[2]*238,a[2])+T(a[1],226,a[0]+' kg',{z:18})+T(a[1],258,nf(net(4.8,a[0],30)*q),{z:27,c:TY}),L(.35,1,k(p,.05+i*.12,.25+i*.12)))).join('')+T(200,288,'kcal，按體重計，不分性別',{z:15,c:SO})},
p=>{const a=k(p,.06,.35),b=k(p,.4,.65),z=k(p,.75,.9);return T(108,32,'慢',{z:22})+T(292,32,'快',{z:22})+[[108,86,.6,a],[292,166,.34,b]].map(r=>{const h=r[1]*r[3],f=h*r[2];return R(r[0]-40,46,80,176,12,SL)+R(r[0]-36,218-h,72,h-f,7,u('gY'))+R(r[0]-36,218-f,72,f,7,u('gT'),1,'stroke="var(--bo)" stroke-width="1.4"')+T(r[0],218-f/2+5,'脂肪',{z:15,c:OY,o:r[3]})+T(r[0],218-f-(h-f)/2+6,'糖分',{z:15,c:OY,o:r[3]})}).join('')+T(108,244,'脂肪比例較高',{z:16,o:a})+T(292,244,'總消耗較多',{z:16,o:b})+T(200,276,'減脂要看一星期總帳',{z:20,c:TY,o:z})+T(200,295,'比例為示意',{z:12.5,c:SO})}],
week:[
p=>{const X=m=>62+m*1.02,Y=v=>62+v*34,P=[[0,0],[150,2.79],[300,4.19]],q=k(p,.08,.7)*300,v=m=>m<=150?m/150*2.79:2.79+(m-150)/150*1.4;let d='';for(let i=0;i<=30;i++){const m=q*i/30;d+=(i?'L':'M')+f2(X(m))+' '+f2(Y(v(m)))}return T(200,30,'每星期帶氧時間，與體重變化',{z:18})+[0,1,2,3,4].map(i=>S(`M62 ${Y(i)}H368`,LN,1.4)+T(52,Y(i)+5,i?'−'+i:'0',{a:'end',z:14,c:SO})).join('')+S(d,AY,5)+C(X(q),Y(v(q)),6,AY)+P.slice(1).map((a,i)=>{const o=k(p,i?.68:.36,i?.8:.48);return ringed(X(a[0]),Y(a[1]),o)+T(X(a[0])-(i?14:-14),Y(a[1])+(i?30:-12),'−'+a[1]+' kg',{a:i?'end':'start',z:21,c:TY,o})}).join('')+[0,150,300].map(m=>T(X(m),258,m+' 分',{z:15,c:SO})).join('')+T(200,288,'平均值，過重或肥胖的成人',{z:15,c:SO})},
p=>{const a=k(p,.08,.55),z=k(p,.6,.78),v=2.08*a;return T(200,34,'每星期 150 分鐘',{z:21})+fat(86,120,L(1.5,1.12,a))+T(86,204,'體脂率',{z:18})+R(172,98,196,44,14,SL)+R(176,102,188*v/2.4,36,10,u('gY'))+S(`M${f2(176+188*2/2.4)} 82V158`,INK,3,1,'stroke-dasharray="6 5"')+T(176+188*2/2.4,74,'有意義的門檻 2',{z:15})+T(270,194,'−'+v.toFixed(2),{z:36,c:TY})+T(270,220,'個百分點',{z:16})+badge(370,184,1,z)+T(200,264,'體脂率在 150 分鐘時跌幅最大',{z:18,o:z})+T(200,288,'再加時間，體重仍會下降',{z:15,c:SO,o:z})},
p=>{const a=k(p,.08,.4),b=k(p,.45,.7),pie=(x,v,c)=>{const g=2*PI*Math.min(.9999,v),r=44;return C(x,108,52,SL)+(v>.01?F(`M${x} 108V${108-r}A${r} ${r} 0 ${g>PI?1:0} 1 ${f2(x+r*sin(g))} ${f2(108-r*cos(g))}Z`,u(c)):'')+C(x,108,52,'none',1,`stroke="${ED}" stroke-width="2"`)};return T(104,36,'中等強度',{z:20})+T(296,36,'劇烈強度',{z:20})+pie(104,a,'gY')+pie(296,.5*b,'gY')+T(104,194,'150 分鐘',{z:24,c:TY,o:a})+T(296,194,'75 分鐘',{z:24,c:TY,o:b})+T(200,118,'＝',{z:34,o:b})+T(104,222,'能說話，不能唱歌',{z:15,o:a})+T(296,222,'只能說幾個字',{z:15,o:b})+T(104,246,'快步行、社交羽毛球',{z:14,c:SO,o:a})+T(296,246,'跑步、19 km/h 單車',{z:14,c:SO,o:b})+T(200,284,'1 分鐘劇烈，當 2 分鐘中等',{z:18,o:k(p,.75,.9)})},
p=>{const q=k(p,.05,.45),r=k(p,.5,.85),Y5=['30','Y'],Y3=['50','Y'];return T(22,34,'每日少少',{a:'start',z:19})+T(378,34,'30 × 5 ＝ 150',{a:'end',z:19,c:TY,o:q})+week(66,[Y5,Y5,Y5,0,Y5,Y5,0],q,50)+T(22,162,'集中做',{a:'start',z:19})+T(378,162,'50 × 3 ＝ 150',{a:'end',z:19,c:TY,o:r})+week(194,[Y3,0,Y3,0,0,Y3,0],r,50)+T(200,282,'揀你可以重複做的那一種',{z:18,o:k(p,.86,.95)})}],
mix:[
p=>{const a=k(p,.1,.5),z=k(p,.65,.82);return T(104,36,'HIIT／衝刺',{z:20})+T(296,36,'持續中等強度',{z:20})+runner(104,98,p*90,.85)+runner(296,98,p*42,.85)+S('M34 138H174M226 138H366',LN,4)+[[104,1.26],[296,1.48]].map(r=>R(r[0]-70,158,140,28,14,SL)+R(r[0]-67,161,134*r[1]/1.8*a,22,11,u('gY'))+T(r[0],216,'−'+(r[1]*a).toFixed(2)+'%',{z:26,c:TY})).join('')+T(200,250,'體脂率：兩者沒有顯著分別',{z:20,o:z})+T(200,280,'31 項研究，最少 4 星期',{z:15,c:SO})},
p=>{const a=k(p,.08,.4),b=k(p,.45,.75);return T(200,32,'重訓，對比不運動',{z:20})+press(116,96,.5+.5*sin(p*34),'B')+dumb(300,92,1.25,'B',-14)+[['體脂率','−1.46%',86,a],['脂肪','−0.55 kg',200,b],['男女效果','沒有分別',314,k(p,.75,.9)]].map(r=>card(r[2]-54,166,108,78)+T(r[2],192,r[0],{z:15,c:SO})+T(r[2],224,r[1],{z:20,o:r[3]})).join('')+T(200,280,'合併 54 項隨機試驗，最少 4 星期',{z:15,c:SO})},
p=>{const a=k(p,.08,.35),b=k(p,.38,.62),z=k(p,.7,.88);return card(16,20,178,182)+card(206,20,178,182)+T(105,50,'帶氧較強',{z:19,c:TY})+T(295,50,'重訓較強',{z:19,c:TB})+fat(105,104,L(1.35,.85,a))+muscle(295,104,L(.9,1.25,b),.6*b)+T(105,166,'脂肪多減',{z:15,c:SO,o:a})+T(105,190,'1.06 kg',{z:22,c:TY,o:a})+T(295,166,'去脂體重多留',{z:15,c:SO,o:b})+T(295,190,'0.88 kg',{z:22,c:TB,o:b})+G(200,236,L(.8,1,z),R(-132,-19,264,38,19,u('gK'))+T(0,7,'兩樣都做，各取所長',{z:19,c:'#fff'}),z)+T(200,286,'帶氧與重訓直接比較，10 星期或以上',{z:14,c:SO})},
p=>{const a=k(p,.08,.4),b=k(p,.5,.8),r=abs(sin(p*26));return T(200,32,'練腹，可以只減肚腩嗎？',{z:20})+card(16,48,178,190)+card(206,48,178,190)+T(105,78,'統合分析',{z:18})+T(295,78,'一項 16 人試驗',{z:18})+C(105,130,34,SL)+S('M88 130H122',INK,6,a)+T(105,194,'−0.03',{z:26,o:a})+T(105,222,'等於沒有局部效果',{z:15,c:SO,o:a})+G(295,126,1.05,shd(0,26,56)+limb([[8,16],[30,-6-6*r],[48,18]],'var(--f1)',9)+limb([[8,16],[-18-4*r,L(12,-8,r)]],'var(--f1)',15)+C(L(-38,-34,r),L(8,-20,r),9,u('gF')))+T(295,194,'多減 697 g',{z:24,c:TY,o:b})+T(295,222,'只計軀幹脂肪',{z:15,c:SO,o:b})+T(200,276,'兩者並列，不宜寄望局部減脂',{z:17,o:k(p,.82,.94)})}],
diet:[
p=>{const a=k(p,.05,.3),b=k(p,.36,.55),c=k(p,.62,.8);return col(60,44,84,190,.86*a,'gN')+T(102,258,'食入',{z:19})+col(186,44,84,190,.86*Math.max(a,.01),'gN')+R(190,230-182*.86-20*b,76,20*b,6,u('gY'))+T(228,258,'用去',{z:19})+(c>0?R(64,230-182*.86,76,34*c,6,SL)+S(`M150 ${f2(230-182*.86-20)}H180M150 ${f2(230-182*.86+34*c)}H180M165 ${f2(230-182*.86-20)}V${f2(230-182*.86+34*c)}`,INK,2.4,c):'')+T(290,64,'多動一點',{a:'start',z:17,c:TY,o:b})+T(290,98,'少食一點',{a:'start',z:17,o:c})+T(290,134,'差額，',{a:'start',z:20,o:c})+T(290,160,'由脂肪補上',{a:'start',z:17,o:c})+fat(336,206,.8,c)+T(200,288,'柱高為示意',{z:14,c:SO})},
p=>{const X=v=>40+(v-.8)*200,a=k(p,.08,.4),b=k(p,.45,.75),bar=(y,l,r,q,t,g)=>T(40,y-10,t,{a:'start',z:17})+R(40,y,320,28,14,SL)+R(X(l),y,(X(r)-X(l))*q,28,14,u('gB'))+T((X(l)+X(r))/2,y+20,`${l.toFixed(1)}–${r.toFixed(1)}`,{z:16,c:'#fff',o:q})+T(360,y+54,g,{a:'end',z:19,c:TB,o:q});return T(200,34,'每日蛋白質（g/kg 體重）',{z:20})+bar(76,1.2,1.6,a,'一般減重人士','70 kg：84–112 g')+bar(176,1.6,2.2,b,'同時做重訓','70 kg：112–154 g')+T(200,268,'總量最重要，怎樣分餐是其次',{z:17,o:k(p,.8,.92)})+T(200,292,'ISSN 立場文件，2026',{z:14,c:SO})},
p=>{const z=k(p,.6,.8),b=(x,y,t,q)=>card(x,y,146,62,q)+T(x+73,y+38,t,{z:19,o:q});return T(200,34,'熱量赤字相若時',{z:20})+b(28,56,'間歇性斷食',k(p,.05,.2))+b(226,56,'每日持續少食',k(p,.15,.3))+b(28,146,'生酮',k(p,.3,.45))+b(226,146,'低脂',k(p,.4,.55))+T(200,95,'≈',{z:34,o:k(p,.28,.4)})+T(200,185,'≈',{z:34,o:k(p,.53,.65)})+T(200,246,'減重成績相近',{z:24,o:z})+T(200,278,'揀你守得住的一種',{z:18,c:SO,o:k(p,.8,.92)})},
p=>{const a=k(p,.06,.35),b=k(p,.42,.7),X=m=>40+m*320;let f='',s='';for(let i=0;i<=30;i++){const t=i/30;f+=(i?'L':'M')+f2(X(t*a))+' '+f2(66+92*(1-Math.exp(-7*t*a))-(t*a>.35?26*k(t*a,.35,1):0));s+=(i?'L':'M')+f2(X(t*a))+' '+f2(66+68*(1-Math.exp(-3.4*t*a)))}return T(200,32,'每日少於 1,200 kcal 的極端飲食',{z:19})+S('M40 54V172H368',LN,3)+S(s,SO,4.5)+S(f,AR,4.5)+T(44,196,'開始',{a:'start',z:14,c:SO})+T(364,196,'長期',{a:'end',z:14,c:SO})+T(100,163,'極端',{z:17,c:TR,o:a})+T(250,112,'溫和',{z:17,c:SO,o:a})+T(200,226,'初期較快，長期沒有優勢',{z:19,o:b})+T(204,196,'曲線為示意',{z:13,c:SO})+muscle(110,262,.62,0)+T(160,268,'還可能流失更多去脂體重',{a:'start',z:16,c:TR,o:b})},
],
stall:[
p=>{const a=k(p,.06,.35),b=k(p,.45,.75);return T(200,34,'只靠運動時的體重跌幅',{z:20})+T(26,76,'帳面上預計',{a:'start',z:17})+R(26,86,348,44,12,SL)+R(30,90,340*a,36,8,u('gN'))+T(200,115,'100%',{z:19,c:'var(--on)',o:a})+T(26,164,'實際錄得',{a:'start',z:17})+R(26,174,348,44,12,SL)+R(30,178,340*.36*Math.min(1,b*1.5),36,8,u('gY'))+R(30+340*.36,178,340*.09*b,36,2,u('gY'),.55)+T(30+340*.18,203,'36–45%',{z:18,c:OY,o:b})+(b>.05?R(30+340*.45,178,340*.55*b,36,8,u('gR'),.9)+T(30+340*.725,203,'被補償抵銷',{z:17,c:'#fff',o:b}):'')+T(200,254,'少了 55–64%',{z:25,c:TR,o:k(p,.72,.85)})+T(200,284,'餓了多食、累了少動，都會抵銷',{z:16,o:k(p,.82,.94)})},
p=>{const X=t=>54+t*300,q=k(p,.08,.75);let a='',b='';for(let i=0;i<=30;i++){const t=q*i/30;a+=(i?'L':'M')+f2(X(t))+' '+f2(60+t*150);b+=(i?'L':'M')+f2(X(t))+' '+f2(60+90*(1-Math.pow(.5,t*3)))}return T(200,32,'每日同樣少食一點，體重會怎樣走？',{z:18})+S('M54 50V224H368',LN,3)+S(a,SO,4,1,'stroke-dasharray="8 8"')+S(b,AY,5)+T(248,192,'直線算法',{a:'end',z:16,c:SO,o:k(p,.6,.75)})+T(236,118,'真實情況',{a:'start',z:17,c:TY,o:k(p,.6,.75)})+S(`M${X(1/3)} 60V224`,INK,2,k(p,.4,.5),'stroke-dasharray="5 5"')+T(X(1/3),246,'約 1 年',{z:16,o:k(p,.4,.5)})+T(X(1/3)+8,76,'走到一半',{a:'start',z:15,o:k(p,.4,.5)})+T(X(1),246,'3 年',{z:16,c:SO})+T(200,284,'愈輕，用得愈少，所以慢慢變平（示意）',{z:17,o:k(p,.8,.92)})},
p=>{const D=[0,.9,-.4,1.1,.2,-.6,.5,-.3,.8,-.7,.3,1,-.5,0,.6,-.8,.4,.7,-.4,.2,-.6],n=Math.round(k(p,.05,.65)*20),X=i=>38+i*16.2,Y=i=>92+i*3.6-D[i]*22,z=k(p,.7,.88);return T(200,34,'每日磅數會跳動',{z:20})+S('M30 54V214H374',LN,3)+S('M'+D.slice(0,n+1).map((_,i)=>f2(X(i))+' '+f2(Y(i))).join('L'),SO,2,.7)+arr(n+1,i=>C(X(i),Y(i),4.5,u('sN'),1,`stroke="${ED}"`))+S(`M${X(0)} 92L${f2(L(X(0),X(20),z))} ${f2(L(92,164,z))}`,AY,5,z)+[0,1,2].map(i=>T(X(i*7+3),238,'第 '+(i+1)+' 星期',{z:15,c:SO})).join('')+T(200,266,'看每星期的平均',{z:21,c:TY,o:z})+T(200,290,'示意數據，並非真人紀錄',{z:13,c:SO})}]
};
function ringed(x,y,o){return o<.01?'':C(x,y,9,u('gY'),o,`stroke="${INK}" stroke-width="2.4"`)}

// ===== 計算器 =====
// 重訓日盡量不相連；帶氧日由所有組合中挑選：先留休息日，再避免同日重疊，最後避免連續
const LIFT=[[],[0],[0,3],[0,2,4],[0,1,3,4],[0,1,2,3,4],[0,1,2,3,4,5]];
function place(c,l){const A=LIFT[l];let best=null,min=1e9;for(let m=0;m<128;m++){const d=[0,1,2,3,4,5,6].filter(i=>m>>i&1);if(d.length!==c)continue;const all=new Set([...A,...d]).size,v=(all>6?100:0)+d.filter(i=>A.includes(i)).length*10+d.filter(i=>d.includes((i+1)%7)).length*2+(m>>6&1);if(v<min){min=v;best=d}}return[best,A]}
function calc(el){
const q=s=>el.querySelector(s),f=q('#fl-form'),out=q('#fl-out');
const r5=n=>Math.round(n/5)*5;
const draw=()=>{
 const male=q('#fl-sex').value==='m',age=+q('#fl-age').value,cm=+q('#fl-cm').value,kg=+q('#fl-kg').value,cd=+q('#fl-cd').value,cm1=+q('#fl-cm1').value,ld=+q('#fl-ld').value,lm=+q('#fl-lm').value,sp=SP.find(x=>x[0]===q('#fl-sp').value),goal=+q('#fl-goal').value;
 if(!(age>=19&&age<=78)||!(cm>=130&&cm<=220)||!(kg>=35&&kg<=250)||(cd&&!(cm1>=5&&cm1<=180))||(ld&&!(lm>=5&&lm<=180))){out.innerHTML='<p>請輸入年齡（19–78 歲）、身高（130–220 cm）、體重（35–250 kg）和每次時間（5–180 分鐘）。</p>';return}
 if(!cd&&!ld){out.innerHTML='<p>請最少選擇一日帶氧或重訓。</p>';return}
 const bmi=kg/(cm/100)**2,ree=10*kg+6.25*cm-5*age+(male?5:-161);
 if(bmi<18.5){out.innerHTML=`<p class="warn">BMI 為 ${bmi.toFixed(1)}，低於 18.5，屬體重過輕。不建議減重，這裡不提供減脂安排。</p><p>如想改善體能或體重，請先向醫生或註冊營養師查詢。</p>`;return}
 const [cs,ls]=place(cd,ld),plan=WD.map((_,i)=>({i,a:ls.includes(i)?lm:0,c:cs.includes(i)?cm1:0})).filter(x=>x.a||x.c),m=cd?cm1:lm,both=plan.filter(x=>x.a&&x.c).length;
 const car=plan.reduce((t,x)=>t+x.c,0),str=plan.reduce((t,x)=>t+x.a,0),hard=sp[2]>=6,eq=car*(hard?2:1),kcal=net(sp[2],kg,car)+net(RT,kg,str),gap=goal-eq;
 const cards=WD.map((w,i)=>{const x=plan.find(z=>z.i===i);return`<li${x?'':' class="off"'}><b>${w}</b>${x?(x.a?`<span class="cb">重訓 ${x.a} 分</span>`:'')+(x.c?`<span class="cy">${sp[1]} ${x.c} 分</span>`:''):'<span>休息</span>'}</li>`}).join('');
 const extra=Math.ceil(gap/7/5)*5,loss=car<=150?car/150*2.79:2.79+Math.min(150,car-150)/150*1.4;
 const list=[...SP.map(x=>[x[1],x[3],x[2]]),['重訓','8–15 下，多個動作',RT]].sort((a,b)=>b[2]-a[2]),top=net(list[0][2],kg,m);
 out.innerHTML=`<p>一星期額外消耗約</p><b>${nf(kcal)} kcal</b><p>帶氧 ${car} 分鐘、重訓 ${str} 分鐘。平均計，約為每日靜止消耗（${nf(ree)} kcal）的 ${(kcal/7/ree*100).toFixed(0)}%。</p>
 <ol class="wk">${cards}</ol>
 <p>${gap<=0?`帶氧折合 <strong>${eq} 分鐘</strong>中等強度，已達到 ${goal} 分鐘的目標。`:`帶氧折合 <strong>${eq} 分鐘</strong>中等強度，距離 ${goal} 分鐘尚欠 <strong>${gap} 分鐘</strong>。${cd?`可以每次帶氧加約 ${Math.ceil(gap/(hard?2:1)/cd/5)*5} 分鐘，或`:'可以'}每日多快步行約 ${extra} 分鐘。`}${hard&&car?'這項運動屬劇烈強度，1 分鐘當 2 分鐘計。':''}</p>
 <p>${ld>=2?`重訓每星期 <strong>${ld} 日</strong>，已達到世衞建議的最少 2 日。`:`重訓每星期 <strong>${ld} 日</strong>，未達到世衞建議的最少 2 日。可以加 ${2-ld} 日在家做深蹲、掌上壓。`}</p>
 ${both?`<p>有 ${both} 日同時做重訓和帶氧。同日或分日做，體重和體脂率的結果相若。</p>`:''}${plan.length>6?'<p class="warn">這個安排沒有休息日。可以減少一日，或把其中一日改為輕鬆步行。</p>':''}
 ${bmi>=25&&car>=55?`<p>參考：試驗中過重或肥胖的成人，每星期做 ${Math.min(car,300)} 分鐘${car>300?'（資料上限）':''}帶氧，體重平均比沒有做的人少約 ${loss.toFixed(1)} kg。這是群組平均，不是你的預測。</p>`:bmi<25?`<p>你的 BMI 為 ${bmi.toFixed(1)}。減重幅度的試驗對象是過重或肥胖的成人，所以這裡不顯示預計減幅。</p>`:''}
 <p>蛋白質：每日約 <strong class="cb">${nf(kg*1.2)}–${nf(kg*1.6)} g</strong>（1.2–1.6 g/kg）。</p>
 ${age>=60?'<p class="warn">運動消耗的數據取自 19–59 歲人士，60 歲或以上的誤差會較大。</p>':''}
 <h3>同樣 ${m} 分鐘，你做哪一種用得最多？</h3><ul class="rk">${list.map(x=>`<li><span>${x[0]}<small>${x[1]}</small></span><i><i style="width:${(net(x[2],kg,m)/top*100).toFixed(1)}%"${x[0]==='重訓'?' class="s"':''}></i></i><b>${nf(net(x[2],kg,m))}</b></li>`).join('')}</ul><p class="src">單位為 kcal，已扣除靜止時本來會用的能量。</p>`;
};
f.addEventListener('input',draw);f.addEventListener('submit',e=>e.preventDefault());draw();
}
const ic=(c,h)=>`<div class="${c}"><svg viewBox="-60 -56 120 112" aria-hidden="true">${h}</svg>`;
const opt=(a,s)=>a.map(x=>`<option value="${x[0]}"${x[0]==s?' selected':''}>${x[1]}</option>`).join('');

Notes.topic({
id:'fat-loss',
title:'減脂運動',
lead:'把身體當成一本帳簿。先看每日用去多少，再看運動能加多少，最後排成你自己的一星期。',
intro:{name:'一星期的總和',text:'跑步的人和一星期的運動安排：帶氧、重訓和休息日交替，脂肪慢慢減少。',sec:9,art:ART.intro},
chapters:[
{id:'budget',nav:'帳簿',chip:'第一頁',h2:['身體每日，','都在支出'],
 lead:'就算整日躺着，心臟、大腦和體溫都要用能量。運動只是帳簿上的其中一筆，但它是最容易由你決定的一筆。',
 scenes:[
  {h:'每日三筆支出',name:'每日能量支出',tag:'v',sec:8,text:'第一筆是靜止消耗，通常最大。第二筆是日常走動和消化食物。第三筆才是運動。',art:ART.budget[0]},
  {h:'性別影響的，是靜止消耗',name:'性別與靜止消耗',tag:'f',sec:8,text:'Mifflin 公式中，體重、身高和年齡相同時，男性每日的靜止消耗比女性多約 166 kcal。年齡每大 1 歲，約少 5 kcal（Mifflin 等，1990）。',alt:['v','公式只看總體重，沒有量度肌肉量，所以每個人都會有誤差。'],art:ART.budget[1]},
  {h:'快步行 30 分鐘，值多少？',name:'運動佔的比例',tag:'v',sec:8,text:'70 kg 的人快步行 30 分鐘，額外用去約 133 kcal，約為例子中一日靜止消耗的 8%。一次不多，要靠次數累積。',art:ART.budget[2]}],
 claims:[
  ['女性做運動，減脂效果一定較差。','未見支持','x','帶氧運動的統合分析沒有發現可信的分組差異（Jayedi 等，2024）；重訓的統合分析亦指，性別並不影響體脂的減幅（Wewege 等，2022）。'],
  ['運動可以抵銷任何飲食。','不符','x','每星期 150–250 分鐘中等強度運動，只帶來輕微的體重下降（ACSM，2009）。']],
 bridge:'知道運動是其中一筆，下一個問題是：哪一種運動，每分鐘寫下最大的數目？'},

{id:'burn',nav:'消耗',chip:'第二頁',h2:['同樣半小時，','價錢不同'],
 lead:'運動像不同時薪的工作。跑步時薪高，但不是人人做得久；快步行時薪低，卻可以天天做。',
 scenes:[
  {h:'MET：運動的時薪',name:'代謝當量 MET',tag:'v',sec:8,text:'MET 以靜坐為 1。快步行是 4.8，即每分鐘用去靜坐的 4.8 倍。計算「額外」消耗時，要先扣去靜坐那 1 份。',art:ART.burn[0]},
  {h:'八種運動，逐一比較',name:'各項運動的消耗',tag:'f',sec:9,text:'70 kg 的人做 30 分鐘：跑步約 291 kcal，單車約 245 kcal，快步行約 133 kcal，重訓約 88 kcal。數字由 2024 年 Compendium 的 MET 換算。',alt:['v','實際消耗視乎速度、技術和休息時間。重訓的消耗低，但它有另一個作用，稍後會講。'],art:ART.burn[1]},
  {h:'愈重，用得愈多',name:'體重與消耗',tag:'v',sec:8,text:'同一段路，要搬動的重量愈大，用的能量愈多。所以同樣快步行 30 分鐘，90 kg 的人約用 171 kcal，50 kg 的人約用 95 kcal。',art:ART.burn[2]},
  {h:'「燃脂區」只說對了一半',name:'燃脂區',tag:'v',sec:9,text:'低強度時，脂肪佔燃料的比例較高，這是真的。但減脂看的是長期的總帳，不是運動那一刻燒的是哪一種燃料。',alt:['c','要留在燃脂心率區，才能減到脂肪。'],art:ART.burn[3]}],
 note:'這裡的 kcal 是群組平均的估算。運動手錶和健身器材亦是估算，不宜當作可以食回的數目。',
 claims:[
  ['慢慢做才燃脂，快了只會燒糖。','不符','x','直接比較間歇訓練和持續中等強度訓練，體脂率和脂肪量的減幅都沒有分別（Keating 等，2017）。'],
  ['空腹做運動，減脂較快。','證據不支持','m','20 名年輕女性在熱量赤字下運動 4 星期，空腹和進食後的減幅沒有顯著分別（Schoenfeld 等，2014）。研究規模小。'],
  ['出汗愈多，減得愈多脂肪。','不符','x','汗水是水分，飲水後便會回來。這是基本生理知識，沒有另附來源。']],
 bridge:'時薪看完了。真正決定月底結餘的，是你做了多少個鐘。'},

{id:'week',nav:'時間',chip:'第三頁',h2:['一星期，','要儲幾多分鐘？'],
 lead:'減脂不是看哪一日最辛苦，而是看一星期加起來有多少分鐘。這一頁最重要的兩個數字，是 150 和 300。',
 scenes:[
  {h:'由 0 到 300，愈多愈有效',name:'帶氧時間與體重',tag:'f',sec:9,text:'116 項試驗合併：每星期 150 分鐘帶氧，體重平均少 2.79 kg；300 分鐘少 4.19 kg。平均計，每多 30 分鐘約少 0.52 kg（Jayedi 等，2024）。',alt:['v','對象是過重或肥胖的成人，試驗最少 8 星期。300 分鐘的估算誤差較大，範圍是 2.41–5.98 kg。'],art:ART.week[0]},
  {h:'150 分鐘，已跨過門檻',name:'體脂率的門檻',tag:'f',sec:8,text:'體脂率在每星期 150 分鐘時跌幅最大，平均少 2.08 個百分點，超過研究設定的 2 個百分點門檻（Jayedi 等，2024）。',art:ART.week[1]},
  {h:'劇烈運動，時間減半',name:'強度換算',tag:'f',sec:8,text:'世衞建議成人每星期做 150–300 分鐘中等強度，或 75–150 分鐘劇烈強度的帶氧運動，亦可混合。另加每星期最少 2 日肌力訓練（WHO，2020）。',art:ART.week[2]},
  {h:'怎樣拆，都是 150',name:'一星期的拆法',tag:'v',sec:8,text:'可以每次 30 分鐘做 5 日，也可以每次 50 分鐘做 3 日。最好的安排，是下星期仍然做得到的安排。',art:ART.week[3]}],
 note:'平日沒有運動習慣，應由較短時間開始，逐步增加。有心臟病、糖尿病、關節問題，或運動時曾胸口痛、暈眩，應先問醫生。',
 claims:[
  ['每次最少要做 30 分鐘，否則沒有用。','不符','x','世衞 2020 年指引強調，做一點總比不做好，建議按一星期的總時間計算。'],
  ['做得愈多，體脂率跌得愈多，沒有上限。','不完全相符','m','體重隨時間增加而下降，直至 300 分鐘；但體脂率的跌幅在 150 分鐘時最大（Jayedi 等，2024）。'],
  ['運動時間足夠，就一定會瘦。','視乎情況','m','ACSM（2009）指 150–250 分鐘只帶來輕微減重，超過 250 分鐘才與較明顯的減重有關。']],
 bridge:'時間有了。這些分鐘，應該用來跑，還是用來舉？'},

{id:'mix',nav:'種類',chip:'第四頁',h2:['帶氧減脂，','重訓留肌'],
 lead:'磅數下跌，減去的不一定全是脂肪。帶氧像開源，重訓像守住家底，兩者做的是不同的工作。',
 scenes:[
  {h:'HIIT 沒有魔法',name:'HIIT 與持續運動',tag:'f',sec:8,text:'31 項研究合併：間歇訓練令體脂率少 1.26%，持續中等強度少 1.48%，兩者沒有分別，而且幅度都未達臨床意義（Keating 等，2017）。ACSM（2024）亦認為 HIIT 並不更優勝。',alt:['c','HIIT 做 10 分鐘，等於慢跑一小時。'],art:ART.mix[0]},
  {h:'重訓也能減體脂',name:'重訓與體脂',tag:'f',sec:8,text:'與不運動的人比較，重訓令體脂率低 1.46%，脂肪少 0.55 kg。性別並不影響結果（Wewege 等，2022）。',art:ART.mix[1]},
  {h:'一個減得多，一個留得多',name:'帶氧與重訓比較',tag:'f',sec:9,text:'10 星期或以上的試驗中，帶氧比重訓多減 1.06 kg 脂肪，但去脂體重少留 0.88 kg。兩樣都做，比只做重訓多減 1.09 kg 脂肪（Lafontant 等，2025）。',alt:['f','體脂率在三種做法之間沒有分別；總運動量相同，或不足 10 星期時，結果亦相若。去脂體重包括肌肉和水分，不等於純肌肉。'],art:ART.mix[2]},
  {h:'局部減脂，仍有分歧',name:'局部減脂',tag:'f',sec:9,text:'統合分析未見局部效果，效果量只有 −0.03（Ramirez-Campillo 等，2022）。一項 16 名過重男性的試驗，則錄得軀幹脂肪多減 697 g（Brobakken 等，2023）。',alt:['f','同一試驗中，兩組減去的全身脂肪沒有分別。'],art:ART.mix[3]}],
 note:'初學重訓宜先學好動作，再加重量。動作時出現尖銳痛楚，應停止。',
 claims:[
  ['重訓只會變大隻，不會減脂。','不符','x','重訓能降低體脂率、脂肪量和內臟脂肪（Wewege 等，2022）。'],
  ['先做重訓再跑，才會燃脂。','未能核實','q','這次核實的分析比較了同日和分日，沒有比較同一節內的先後次序。'],
  ['重訓後的「後燃效應」可以燒很多。','未能核實','q','這次沒有找到足以引用的數字，所以計算器沒有加入。']],
 bridge:'支出這邊已經排好。但帳簿還有另一邊：收入。'},

{id:'diet',nav:'飲食',chip:'第五頁',h2:['另一半的帳，','在餐桌上'],
 lead:'這一頁只講兩件事：熱量赤字和蛋白質。不提供餐單，因為能守得住的飲食，每個人都不同。',
 scenes:[
  {h:'差額，由脂肪補上',name:'熱量赤字',tag:'v',sec:8,text:'食入少於用去，就是熱量赤字，身體會動用儲備。運動把支出推高，飲食把收入調低，兩邊各做一點，比單靠一邊容易。',art:ART.diet[0]},
  {h:'蛋白質：保住家底',name:'蛋白質份量',tag:'f',sec:8,text:'一般人減重期間，每日 1.2–1.6 g/kg 屬合適；配合重訓，1.6–2.2 g/kg 可能更有利肌肉（ISSN，2026）。重訓加足夠蛋白質，是減少去脂體重流失的關鍵。',art:ART.diet[1]},
  {h:'哪一種飲食法最好？',name:'飲食法比較',tag:'f',sec:8,text:'間歇性斷食與每日持續少食，結果沒有分別。由生酮到低脂，減重成績亦相近（ISSN，2026）。',alt:['f','生酮飲食較易減少去脂體重，部分原因可能是水分和肝醣變化。'],art:ART.diet[2]},
  {h:'食得太少，長遠沒有着數',name:'極低熱量飲食',tag:'f',sec:8,text:'每日少於 800 kcal，或 800–1,200 kcal 的飲食，短期減得較多，但長期沒有優勢，並可能流失更多去脂體重（ISSN，2026）。',art:ART.diet[3]}],
 note:'有腎病、糖尿病、進食障礙病史，懷孕或餵哺母乳，或正在服藥者，改變飲食前應先問醫生或註冊營養師。',
 claims:[
  ['夜晚食東西特別易肥。','未能核實','q','這次沒有核實進食時段。可確定的是，每日餐數對體重和體脂的影響不大（ISSN，2026）。'],
  ['少食多餐可以加快新陳代謝。','不符','m','餐數並不是決定體重和體脂的關鍵（ISSN，2026）。'],
  ['減脂一定要戒澱粉。','不符','x','碳水與脂肪的比例可按個人喜好調整，減重成績相近（ISSN，2026）。']],
 bridge:'兩邊的帳都計好了。為何磅上的數字，仍然追不上計算機？'},

{id:'stall',nav:'落差',chip:'第六頁',h2:['計好的數，','身體會打折'],
 lead:'身體不是計算機。你多做了運動，它會想辦法拿回一部分。預先知道這個折扣，就不會因為進度慢而放棄。',
 scenes:[
  {h:'運動的成績，會被打折',name:'補償效應',tag:'f',sec:9,text:'運動帶來的減重，最多可比預計少 55–64%；控制飲食則最多少 12–44%（Dhurandhar 等，2015）。',alt:['v','常見原因是運動後食多了，或者其餘時間坐多了。'],art:ART.stall[0]},
  {h:'7,700 kcal 不等於 1 kg',name:'體重變化的曲線',tag:'f',sec:9,text:'用 7,700 kcal 計 1 kg，等於假設體重會一直直線下跌。動態模型顯示，改變飲食後，約 1 年才走到總變化的一半，之後逐漸變平（Hall 等，2011）。',art:ART.stall[1]},
  {h:'不要被一日的磅數騙倒',name:'體重的每日波動',tag:'v',sec:8,text:'水分、鹽分和腸道內的食物，都會令磅數每日跳動。固定時間量度，再看每星期平均，較易看到方向。',art:ART.stall[2]}],
 claims:[
  ['體重停了，代表新陳代謝壞了。','不符','x','體重下降後，消耗會隨之減少。額外的代謝適應可以出現，但並非必然，體重穩定後亦可能明顯減弱（ISSN，2026）。'],
  ['磅數沒有變，就是沒有進步。','不一定','m','重訓可增加去脂體重，同時減少脂肪（ACSM，2009），所以宜同時量度腰圍。']],
 bridge:'帳簿翻完了。現在寫下你自己的一頁。'},

{id:'plan',nav:'我的一星期',chip:'你的帳簿',h2:['排好你的','一星期'],cls:'finish',
 lead:'輸入資料，便會得出一星期的安排，以及各種運動的消耗。資料只在你的瀏覽器內計算，不會傳送或儲存。',
 html:`<style>#fat-loss-plan .wk,#fat-loss-plan .rk{list-style:none;margin:22px 0;padding:0}
#fat-loss-plan .wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px}
#fat-loss-plan .wk li{background:var(--bg);border-radius:14px;padding:12px 10px;min-height:104px;font-size:15px}
#fat-loss-plan .wk b{font-size:17px;margin-bottom:4px}#fat-loss-plan .wk span{display:block;font-weight:600;line-height:1.4}#fat-loss-plan .wk .off,#fat-loss-plan .wk .off span{color:var(--soft);font-weight:400}
#fat-loss-plan output h3{font-size:22px;margin-top:34px}
#fat-loss-plan .rk li{display:grid;grid-template-columns:8.6em minmax(0,1fr) 2.6em;gap:12px;align-items:center;padding:7px 0;font-size:16px}
#fat-loss-plan .rk small{display:block;font-size:13px;line-height:1.3;color:var(--soft)}#fat-loss-plan .rk b{font-size:16px;text-align:right}
#fat-loss-plan .rk i{display:block;height:14px;border-radius:7px;background:var(--fill)}#fat-loss-plan .rk i i{background:var(--ay)}#fat-loss-plan .rk i .s{background:var(--ab)}
@media(max-width:700px){#fat-loss-plan .wk{grid-template-columns:1fr}#fat-loss-plan .wk li{min-height:0;display:flex;flex-wrap:wrap;gap:2px 14px;align-items:baseline;padding:10px 14px}#fat-loss-plan .wk b{margin:0;width:1.4em}}</style>
<div class="calc"><form id="fl-form"><label>性別（公式用）<select id="fl-sex">${opt([['m','男'],['f','女']],'m')}</select></label><label>年齡<input id="fl-age" type="number" inputmode="numeric" min="19" max="78" value="35"></label><label>身高（cm）<input id="fl-cm" type="number" inputmode="decimal" min="130" max="220" value="170"></label><label>體重（kg）<input id="fl-kg" type="number" inputmode="decimal" min="35" max="250" value="75"></label><label>帶氧：每星期日數<select id="fl-cd">${opt([0,1,2,3,4,5,6,7].map(x=>[x,x+' 日']),3)}</select></label><label>帶氧：每次分鐘<input id="fl-cm1" type="number" inputmode="numeric" min="5" max="180" step="5" value="40"></label><label>重訓：每星期日數<select id="fl-ld">${opt([0,1,2,3,4,5,6].map(x=>[x,x+' 日']),2)}</select></label><label>重訓：每次分鐘<input id="fl-lm" type="number" inputmode="numeric" min="5" max="180" step="5" value="45"></label><label>喜歡的帶氧運動<select id="fl-sp">${opt(SP,'walk')}</select></label><label>帶氧目標（每星期）<select id="fl-goal">${opt([[150,'150 分鐘：起步'],[300,'300 分鐘：進階']],150)}</select></label></form><output id="fl-out" for="fl-sex fl-age fl-cm fl-kg fl-cd fl-cm1 fl-ld fl-lm fl-sp fl-goal" aria-live="polite"></output></div>
<p class="src">額外消耗 ＝（MET − 1）× 體重 × 小時，MET 取自 2024 Adult Compendium。靜止消耗用 Mifflin 公式（1990）。日程的排法為自行編排：先留休息日，再盡量把重訓和帶氧分開，並避免連續多日做同一種。結果只供學習參考，不是醫療建議，孕婦及 19 歲以下人士不適用。</p>
<div class="cols">${ic('cy',runner(0,2,1.2,1))}<h3>帶氧</h3><dl><dt>起步</dt><dd>每星期 150 分鐘中等強度</dd><dt>進階</dt><dd>逐步加至 300 分鐘</dd><dt>種類</dt><dd>揀做得長久的一種</dd></dl></div>
${ic('cb',dumb(0,0,1.15,'B',-14))}<h3>重訓</h3><dl><dt>次數</dt><dd>每星期最少 2 日</dd><dt>作用</dt><dd>減體脂，並保住去脂體重</dd><dt>蛋白質</dt><dd>每日 1.2–1.6 g/kg，配合重訓可至 2.2 g/kg</dd></dl></div>
${ic('cr',G(0,0,1.1,C(0,0,34,u('sR'))+S('M-15 0H15','#fff',8)))}<h3>會打折</h3><dl><dt>補償</dt><dd>減幅可比預計少 55–64%</dd><dt>器材讀數</dt><dd>只是估算，不宜照數食回</dd><dt>極端節食</dt><dd>長期沒有優勢</dd></dl></div></div>
<div class="sum"><h3>只靠運動，夠嗎？</h3><p>先看反方，再作決定。</p><div>
<div><h4 class="cy">運動的一方</h4><p>150 分鐘帶氧已令體脂率平均少 2.08 個百分點，腰圍和內臟脂肪亦會下降。</p></div>
<div><h4 class="cb">飲食的一方</h4><p>運動的減重較易被補償抵銷。只做運動而不理飲食，體重的變化通常不大。這個反方成立。</p></div>
<div><h4 class="cr">未解決的風險</h4><p>試驗對象多是過重或肥胖人士。體重正常而想減體脂的人，不能直接套用同樣的減幅。</p></div></div></div>`,
 mount:calc}
],

quiz:{h2:['看完了，','考考自己'],items:[
 ['計算運動的「額外」消耗，為何要用 MET 減 1？',['扣除靜止時本來會用的能量','扣除流汗的水分','扣除肌肉的重量'],0,'靜坐也有 1 MET，不能當作運動的功勞。'],
 ['跑步 75 分鐘，約等於多少分鐘的中等強度運動？',['75 分鐘','150 分鐘','300 分鐘'],1,'劇烈強度 1 分鐘，當中等強度 2 分鐘計。'],
 ['減重期間，重訓最獨特的作用是？',['每分鐘消耗最多','只減練到的部位','幫助保住去脂體重'],2,'與帶氧比較，重訓多留 0.88 kg 去脂體重。'],
 ['運動帶來的減重，為何常比預計少？',['MET 是假的','身體會補償','脂肪變成肌肉'],1,'食多了、坐多了都會抵銷，研究推算最多可少 55–64%。'],
 ['70 kg 的人，每日 1.2–1.6 g/kg 蛋白質是多少？',['35–50 g','84–112 g','150–200 g'],1,'70 × 1.2 ＝ 84，70 × 1.6 ＝ 112。']]},

footer:`
<h2>這份筆記的依據</h2>
<p>內容由文獻整理，部分只核對摘要。「帳簿」故事線、日程排法和各章比喻為自行編排，動畫為自製。</p>
<ul>
<li>帶氧時間與減幅：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11672165/">Jayedi 等，2024</a></li>
<li>運動指引：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/">世衞，2020</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/39277776/">ACSM 共識聲明，2024</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/19127177/">ACSM 立場文件，2009</a></li>
<li>運動消耗：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10818145/">2024 Adult Compendium</a>、<a href="https://pacompendium.com">數值列表</a></li>
<li>靜止消耗：<a href="https://pubmed.ncbi.nlm.nih.gov/2305711/">Mifflin 等，1990</a></li>
<li>HIIT 比較：<a href="https://pubmed.ncbi.nlm.nih.gov/28513103/">Keating 等，2017</a></li>
<li>重訓：<a href="https://pubmed.ncbi.nlm.nih.gov/34536199/">Wewege 等，2022</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12107660/">Lafontant 等，2025</a></li>
<li>局部減脂：<a href="https://doi.org/10.5114/HM.2022.110373">Ramirez-Campillo 等，2022</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10680576/">Brobakken 等，2023</a></li>
<li>空腹運動：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4242477/">Schoenfeld 等，2014</a></li>
<li>飲食與蛋白質：<a href="https://pubmed.ncbi.nlm.nih.gov/42867412/">ISSN 立場文件，2026</a></li>
<li>補償與體重變化：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4516704/">Dhurandhar 等，2015</a>、<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/">Hall 等，2011</a></li>
<li>每日三筆支出、燃料比例隨強度改變、以說話難度判斷強度、BMI 分界和體重的水分波動，屬教科書知識，沒有逐項附來源</li>
</ul><p>整理日期：2026 年 12 月 31 日。內容作學習用途，不能取代醫療意見。</p>`
});
})();
