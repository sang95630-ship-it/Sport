// 主題：Pre-workout 訓練前補充品。欄位說明見 topics/template.js
// 用色：藍＝平日累積，黃＝即日見效，紅＝警示
(()=>{
const {f2,L,cl,k,sin,cos,PI,abs,arr,INK,SO,TY,TR,TB,AY,AR,AB,ED,u,G,R,C,E,S,F,T,shd,glow,ring,flow,arrow,badge,pill,muscle,ball,H,tube,liquid,sponge,press,runner}=Notes.parts;

// ===== 本主題專用部件 =====
const LN='var(--ln)',SL='var(--slot)',DK='#1d1d1f';
// 補充品罐
const jar=(x,y,s=1,c='K',t='',o=1)=>G(x,y,s,shd(0,47,36)+R(-30,-32,60,78,10,u('g'+c))+R(-34,-45,68,18,6,u('gK'))+R(-28,-43,56,5,2.5,'#fff',.25)+R(-25,-14,50,36,5,'#fff',.94)+T(0,9,t,{z:14,c:DK}),o);
// 量匙，v 為粉末份量
const scoop=(x,y,v=1,r=0,c='Y',o=1)=>G(x,y,1,R(14,-9,58,8,4,u('gM'))+(v>.03?E(0,-10,17,11*v,u('g'+c)):'')+F('M-20 -10H20V8Q20 16 12 16H-12Q-20 16 -20 8Z',u('gK'))+R(-15,-7,30,5,2.5,'#fff',.22),o,r);
// 搖杯
const cup=(id,x,y,s,v,ph,c='Y')=>G(x,y,s,shd(0,44,30)+R(-25,-38,50,82,10,SL)+(v>.01?liquid(id,-22,-35,44,76,v*.85,ph,c,8):'')+R(-25,-38,50,82,10,'none',1,`stroke="${ED}" stroke-width="2"`)+R(-29,-50,58,15,5,u('gK'))+R(-8,-58,16,9,3,u('gM')));
// 時鐘，h 為小時
const clock=(x,y,r,h,c=INK)=>C(x,y+2,r+4,'var(--slot)')+C(x,y,r+2,u('shell'),1,`stroke="${ED}" stroke-width="2"`)+arr(12,i=>S(`M${f2(x+r*.84*sin(i*PI/6))} ${f2(y-r*.84*cos(i*PI/6))}L${f2(x+r*.94*sin(i*PI/6))} ${f2(y-r*.94*cos(i*PI/6))}`,SO,1.8))+S(`M${x} ${y}L${f2(x+r*.48*sin(h*PI/6))} ${f2(y-r*.48*cos(h*PI/6))}`,c,r*.12)+S(`M${x} ${y}L${f2(x+r*.74*sin(h*2*PI))} ${f2(y-r*.74*cos(h*2*PI))}`,c,r*.07)+C(x,y,r*.08,c);
const moon=(x,y,s=1,o=1)=>G(x,y,s,C(0,0,34,u('gb'),.6)+F('M9 -20A21 21 0 1 0 9 20A16 16 0 1 1 9 -20Z',u('gB')),o);
// 血管：h 為半闊度
const vessel=(x,y,w,h,ph,n=6)=>R(x,y-h-7,w,2*h+14,12,u('gMu'),.55)+R(x,y-h,w,2*h,8,'var(--o2)',.85)+arr(n,i=>{const t=((ph+i/n)%1+1)%1;return E(x+10+(w-20)*t,y+sin(i*2.4)*Math.max(0,h-9),8,5.5,u('gMu'),sin(t*PI))});
// 標籤紙
const panel=(x,y,w,h)=>shd(x+w/2,y+h+5,w*.5)+R(x,y,w,h,10,u('shell'),1,`stroke="${ED}" stroke-width="1.6"`);
// 範圍條：在 0–max 的軌道上標出 a 至 b
const span=(x,y,w,a,b,max,c,q)=>R(x,y,w,18,9,SL)+(q>.01?R(x+w*a/max,y,w*(b-a)/max*q,18,9,u('g'+c)):'');
const days=(x,y,n,d,cols=7)=>arr(n,i=>R(x+i%cols*24,y+Math.floor(i/cols)*30,19,24,5,i<d?u('gB'):SL));
const qm=(x,y,o=1)=>G(x,y,1,C(0,0,16,u('gN'))+T(0,7,'?',{z:21,c:'var(--on)'}),o);

// ===== 動畫：f(p)，p 由 0 到 1，輸出 400×300 的 SVG 內容 =====
const ART={
intro:p=>{const P=[['平日','儲備',TB],['前 2–4 小時','鋪路',TY],['前 60 分鐘','提神',TY],['訓練','發揮',INK],['睡前','未退場',TR]],q=k(p,.03,.95)*4,i=Math.min(4,Math.round(q)),X=j=>44+j*78,v=j=>cl(1-abs(q-j)*1.5);
 return S('M44 214H356',LN,6)+S(`M44 214H${f2(X(q))}`,AY,6)+P.map((a,j)=>C(X(j),214,8,q>=j-.02?AY:SL,1,`stroke="${ED}"`)).join('')+glow(X(q),214,30,'y')
 +G(200,112,1,arr(5,j=>G(-52+j*26,0,1,R(-10,-34*(.5+j*.12),20,34*(.5+j*.12)+30,6,u('gB')))),v(0))
 +G(0,0,1,vessel(110,112,180,L(12,30,v(1)),p*6),v(1))+cup('pwi',200,116,1.15,1-v(2)*.55,p,'Y').replace('<g ',`<g opacity="${f2(v(2))}" `)+G(200,118,1.25,press(0,0,.5+.5*sin(p*70)),v(3))+G(0,0,1,moon(172,108,1.4)+C(250,108,30,u('gy'))+ball(250,108,17,'Y','咖',1,16),v(4))
 +T(200,42,P[i][0],{z:26,c:P[i][2]})+T(200,250,P[i][1],{z:21})+T(200,280,'一杯 Pre-workout 的完整時間線',{c:SO,z:15})},
store:[
p=>{const d=k(p,.08,.85),n=Math.floor(d*28);return R(18,24,176,236,22,u('shell'),1,`stroke="${ED}"`)+R(206,24,176,236,22,u('shell'),1,`stroke="${ED}"`)+T(106,56,'儲備型',{z:21,c:TB})+T(294,56,'即日型',{z:21,c:TY})+R(66,76,80,120,14,SL)+liquid('pw1',69,79,74,114,.08+.86*d,p,'B',12)+T(106,222,'第 '+n+' 日',{z:18})+T(106,246,'逐日填滿',{c:SO,z:15})
 +clock(294,136,48,10+d*4)+glow(294,136,80,'y',sin(p*18)*.3+.35)+T(294,222,'前約 60 分鐘',{z:18})+T(294,246,'當日見效',{c:SO,z:15})+T(200,286,'同一罐產品，兩種時間表',{z:17,o:k(p,.75,.9)})},
p=>{const a=k(p,.08,.4),b=k(p,.45,.8),h=100+a*0,t=L(0,40,b);return muscle(96,132,1.35,.3*b)+T(96,206,'肌肉',{z:18})+R(204,40,86,204,16,SL)+R(208,244-110*a-4,78,110*a,8,u('gB'))+R(208,240-110*a-L(0,44,b),78,L(0,44,b),6,u('gB'),.62)+S('M196 130H298',INK,2.4,a,'stroke-dasharray="6 6"')+T(306,136,'平時存量',{a:'start',z:15,o:a})+T(302,100,'+20–40%',{a:'start',z:18,c:TB,o:k(p,.6,.8)})+arr(5,i=>{const q=(p*3+i/5)%1;return p<.8?C(L(150,204,q),L(130,150,q),4,u('sB'),sin(q*PI)):''})+scoop(82,58,1,0,'B')+T(150,40,'每日 3–5 g',{a:'middle',z:18,c:TB})+T(200,282,'柱高按 20–40% 的範圍示意',{c:SO,z:14})},
p=>{const o=[['Creatine Monohydrate','單水肌酸',1],['Creatine Ethyl Ester','乙酯',0],['Buffered Creatine','緩衝型',0],['Creatine Nitrate','硝酸肌酸',0]];return T(200,36,'標籤上的不同形式',{z:19})+o.map((a,i)=>{const q=k(p,.06+i*.13,.22+i*.13),z=k(p,.62,.75),y=52+i*54;return G(L(-40,0,q),0,1,R(24,y,352,44,12,u('shell'),1,`stroke="${a[2]&&z>.5?AB:ED}" stroke-width="${a[2]&&z>.5?3:1.4}"`)+T(40,y+20,a[0],{a:'start',z:16})+T(40,y+37,a[1],{a:'start',z:13,c:SO})+(a[2]?badge(346,y+22,1,z):T(358,y+28,'未見更好',{a:'end',z:15,c:SO,o:z})),q)}).join('')+T(200,290,'選最普通的一種就夠',{z:17,c:TB,o:k(p,.8,.92)})},
p=>{const d=Math.floor(k(p,.04,.86)*28),v=d/28;return T(108,44,'第 '+d+' 日',{z:21})+days(26,62,28,d)+T(108,206,'每日 4–6 g',{z:19,c:TB})+T(108,230,'最少 2–4 星期',{z:15,c:SO})+sponge(300-L(38,66,v),L(116,78,v),L(76,132,v),L(50,118,v))+T(300,44,'肌肽海綿',{z:21,c:TB})+T(300,230,'愈鋪愈厚',{z:18,o:v})+T(200,280,'大小為示意，非實測',{c:SO,z:14})},
p=>{const a=k(p,.1,.35),q=k(p,.42,.78);return T(200,36,'連續服用最少 7 日',{z:20,c:TB})+arr(7,i=>R(107+i*27,50,21,26,5,i<a*7-.02?u('gB'):SL))+[['下肢力量',.49,1],['上肢力量',0,0],['肌耐力',0,0]].map((r,i)=>T(108,122+i*48,r[0],{a:'end',z:17})+R(122,104+i*48,204,28,14,SL)+(r[2]?tube(122,104+i*48,204,28,.6*q,'B'):T(224,124+i*48,'未見顯著效果',{z:16,c:SO,o:q}))+(r[2]?T(384,124+i*48,'有改善',{a:'end',z:16,c:TB,o:q}):'')).join('')+T(200,274,'標準化差異 0.49，屬小至中等',{z:15,c:SO,o:q})}],
road:[
p=>{const a=k(p,.05,.3),b=k(p,.35,.6),c=k(p,.65,.92),w=L(11,30,c);return[['Nitrate','硝酸鹽',a],['Nitrite','亞硝酸鹽',b],['NO','一氧化氮',c]].map((r,i)=>{const x=70+i*130;return G(x,82,L(.85,1,r[2]),C(0,0,40,u('gy'),r[2])+C(0,0,31,u(r[2]>.5?'sY':'sN'))+T(0,5,r[0],{z:14,c:r[2]>.5?'var(--oy)':'var(--on)'}),L(.35,1,r[2]))+T(x,140,r[1],{z:17,o:L(.4,1,r[2])})}).join('')+arrow(106,82,162,82,b,INK)+arrow(236,82,292,82,c,INK)+T(134,64,'口腔細菌',{z:13,c:SO,o:b})+vessel(30,210,340,w,p*7,9)+T(200,282,c>.5?'路闊了，血流較易通過':'平時的血管',{z:18,c:c>.5?TY:INK})},
p=>{const a=k(p,.08,.35),b=k(p,.4,.65),X=v=>40+v*18;return T(40,38,'每次份量（mmol 硝酸鹽）',{a:'start',z:17})+[[ '國際奧委會 2018',5,9,a,'5–9'],['專家共識 2022',8,16,b,'8–16']].map((r,i)=>T(40,72+i*62,r[0],{a:'start',z:16,c:SO})+span(40,82+i*62,324,r[1],r[2],18,'Y',r[3])+T(X((r[1]+r[2])/2),96+i*62,r[4],{z:14,c:'var(--oy)',o:r[3]})).join('')+S(`M${X(8)} 78V170M${X(9)} 78V170`,INK,1.6,k(p,.68,.8),'stroke-dasharray="4 4"')+T(X(9)+8,124,'重疊只有 8–9',{a:'start',z:14,o:k(p,.68,.8)})+clock(78,226,32,1+k(p,.7,.95)*2)+T(126,214,'2018：運動前 2–3 小時',{a:'start',z:17,o:a})+T(126,242,'2022：運動前 2–4 小時',{a:'start',z:17,o:b})+T(200,290,'兩份文件不一致，所以並列',{z:15,c:TR,o:k(p,.8,.92)})},
p=>{const a=k(p,.08,.45),b=k(p,.5,.75),r=Math.floor(a*10);return T(104,40,'做到力竭的次數',{z:18})+T(296,40,'最大力量',{z:18})+S('M200 28V252',LN,2)+press(104,98,abs(sin(p*32))*(p<.5?1:0))+R(76,164,56,82,10,SL)+R(80,242-74*a,48,74*a,8,u('gY'))+T(104,272,'0.64',{z:22,c:TY,o:a})+press(296,98,.15+.25*abs(sin(p*18))*(p>.5&&p<.8?1:0))+R(268,164,56,82,10,SL)+R(272,242-8*b,48,8*b,4,u('gN'))+T(296,272,'0.07',{z:22,c:SO,o:b})+T(200,293,'標準化效果量；證據確定性由極低至中等',{z:13,c:SO})},
p=>{const n=Math.floor(k(p,.06,.62)*19.99),z=k(p,.7,.85);return T(200,38,'19 項即時補碳水的研究',{z:19})+arr(19,i=>{const x=52+i%7*49,y=82+Math.floor(i/7)*50,yes=i<6;return i<n?G(x,y,1,C(0,0,18,u(yes?'sY':'sN'))+S(yes?'M-7 .5l5 5 9-11':'M-6 0H6',yes?'var(--oy)':'var(--on)',3)):C(x,y,18,SL)})+T(110,242,'6 項有幫助',{z:19,c:TY,o:z})+T(290,242,'13 項沒有',{z:19,c:SO,o:z})+T(200,276,'有幫助的多是空腹，或每肌群超過 10 組',{z:15,o:k(p,.82,.94)})},
p=>{const a=k(p,.06,.35),b=k(p,.45,.8);return T(200,36,'Sodium Bicarbonate 0.3 g/kg',{z:18})+vessel(24,112,226,30,p*5,5)+arr(5,i=>{const q=k(p,.1+i*.09,.3+i*.09),x=52+i*42;return H(x,L(98,112,q),1-q,.8)+(q>.6?ball(x,112,11,'N','',(q-.6)*2.5):'')+(q>0&&q<1?C(x+4,L(66,112,q),6,u('sW')):'')})+T(137,170,'在血液中和酸',{z:17,o:a})+G(322,112,1,F('M-14 -48C-14 -26 -42 -22 -40 10C-38 42 0 48 24 32C44 18 40 -14 22 -20C6 -26 4 -34 4 -48Z',u('gO'))+arr(4,i=>{const t=(p*4+i/4)%1;return C(-20+i*14,24-34*t,3+3*t,'none',b*sin(t*PI),'stroke="#fff" stroke-width="2"')}))+T(322,170,'腸胃不適常見',{z:16,c:TR,o:b})+R(30,212,340,14,7,SL)+R(30+340*60/240,212,340*120/240*b,14,7,u('gY'))+T(115,250,'60 分鐘',{z:15})+T(285,250,'180 分鐘',{z:15})+T(200,280,'運動前服用的時段',{z:15,c:SO})}],
caf:[
p=>{const z=k(p,.42,.62);return T(200,36,z>.5?'座位被咖啡因佔住':'腺苷坐下，人就覺得睏',{z:20,c:z>.5?TY:INK})+arr(4,i=>{const x=70+i*87,a=k(p,.05+i*.05,.22+i*.05),b=k(p,.4+i*.06,.58+i*.06),c=k(p,.66+i*.05,.8+i*.05);return shd(x,214,32)+F(`M${x-30} 164H${x-19}Q${x-19} 184 ${x} 184Q${x+19} 184 ${x+19} 164H${x+30}V200Q${x+30} 210 ${x+20} 210H${x-20}Q${x-30} 210 ${x-30} 200Z`,u('gK'))+(b<1?ball(x-b*36,L(L(70,164,a),70,b),18,'N','睏',1-b,17):'')+(b>0?glow(x,164,34,'y',b*.8)+ball(x,L(64,164,b),18,'Y','咖',b,17):'')+(c>0?ball(x+8,L(66,122+sin(p*30+i)*3,c),15,'N','睏',.55*c,15):'')})+T(200,240,'大腦的腺苷受體',{z:16,c:SO})+T(200,276,z>.5?'睏意還在，只是坐不下':'收到訊號：該休息了',{z:19,o:1})},
p=>{const X=v=>36+v*32.8,m=9*k(p,.05,.55)-6*k(p,.75,.92);return T(200,40,'70 kg 的人',{z:18})+T(200,82,Math.round(m*70)+' mg',{z:38,c:m>8?TR:m>=2.9&&m<=6.1?TY:INK})+R(X(0),122,328,26,13,SL)+R(X(3),122,X(6)-X(3),26,13,u('gY'))+R(X(8.6),122,X(10)-X(8.6),26,13,u('gR'),.9)+S(`M${f2(X(m))} 112V158`,INK,4)+[[2,'2'],[3,'3'],[6,'6'],[9,'9']].map(a=>T(X(a[0]),176,a[1],{z:17})).join('')+T(364,198,'mg/kg',{z:14,c:SO,a:'end'})+T(X(4.5),198,'常用有效範圍',{z:16,c:TY})+T(X(4.5),236,'3–6 mg/kg ＝ 210–420 mg',{z:19,o:k(p,.35,.45)})+T(200,270,'9 mg/kg 副作用多，亦無必要',{z:17,c:TR,o:k(p,.5,.6)})},
p=>{const q=k(p,.05,.85)*150,X=m=>44+m*2.1,Y=m=>220-150*(m<=60?1-(1-m/60)**2.4:1-.28*((m-60)/90)**1.4);let d='';for(let i=0;i<=40;i++){const m=q*i/40;d+=(i?'L':'M')+f2(X(m))+' '+f2(Y(m))}return R(X(30),56,X(120)-X(30),164,8,AY,.14)+T((X(30)+X(120))/2,46,'到頂時間：30–120 分鐘',{z:16,c:TY})+S('M44 220H370',LN,3)+(q>1?F(d+`L${f2(X(q))} 220H44Z`,u('fy'))+S(d,AY,4.5)+glow(X(q),Y(q),22,'y')+C(X(q),Y(q),5,AY):'')+[0,30,60,120].map(m=>T(X(m),244,m?m+' 分':'飲下',{z:15,c:SO})).join('')+S(`M${X(60)} 62V220`,INK,2,k(p,.42,.5),'stroke-dasharray="5 5"')+T(X(60)+8,206,'最常用',{a:'start',z:15,o:k(p,.42,.5)})+T(200,282,'血中濃度曲線為示意',{z:14,c:SO})},
p=>{const a=k(p,.08,.4),b=k(p,.5,.8);return R(16,30,176,214,22,u('shell'),1,`stroke="${ED}"`)+R(208,30,176,214,22,u('shell'),1,`stroke="${ED}"`)+T(104,60,'60 項研究合併',{z:17})+T(296,60,'12 項：推舉速度',{z:17})+[['少飲',.8],['常飲',.8]].map((r,i)=>R(46+i*66,92,50,104,10,SL)+R(50+i*66,192-96*r[1]*a,42,96*r[1]*a,8,u('gY'))+T(71+i*66,220,r[0],{z:16})).join('')+[['少飲',.87],['常飲',.21]].map((r,i)=>R(238+i*66,92,50,104,10,SL)+R(242+i*66,192-96*r[1]*b,42,Math.max(0,96*r[1]*b),8,u('gY'))+T(263+i*66,220,r[0],{z:16})+T(263+i*66,84,String(r[1]),{z:16,c:TY,o:b})).join('')+T(104,84,'沒有分別',{z:16,c:TY,o:a})+T(200,280,'飲慣仍然有效，但幅度未有定論',{z:18,o:k(p,.82,.94)})},
p=>{const a=k(p,.08,.45),b=k(p,.55,.8),n=Math.round(a*51),m=Math.round(b*3);return T(200,38,'Citrulline Malate 6–8 g',{z:19})+arr(54,i=>{const x=38+i%18*19.2,y=62+Math.floor(i/18)*32,on=i<n||(i>50&&i-51<m);return R(x,y,14,24,4,on?u(i>50?'gY':'gN'):SL)})+T(200,192,'安慰劑平均 51 下',{z:18,o:a})+T(200,226,'多 3 下（6.4%）',{z:26,c:TY,o:b})+T(200,256,'多組加起來的總數，不是每組',{z:15,c:SO,o:b})+T(200,282,'個別差異大：3 ± 5 下',{z:15,c:TR,o:k(p,.82,.94)})}],
feel:[
p=>{const a=k(p,.05,.3)*(1-k(p,.6,.85)),b=k(p,.45,.6),hd=[[200,58],[170,96],[230,96],[150,136],[250,136],[186,120],[216,132]];return G(200,0,1,shd(0,236,60)+C(0,62,27,u('gF'))+R(-38,94,76,92,26,u('gF'))+R(-62,98,20,82,10,u('gF'))+R(42,98,20,82,10,u('gF'))+R(-32,178,27,58,11,u('gF'))+R(5,178,27,58,11,u('gF')))+arr(16,i=>{const h=hd[i%7],t=(p*9+i*.31)%1;return S(`M${h[0]-10+i*7%20} ${h[1]+i*5%16}l3 -5l3 5l3 -5`,AY,2.4,a*sin(t*PI))})+T(80,92,'> 800 mg',{z:19,c:TY})+T(80,116,'開始針刺',{z:16})+T(320,92,'60–90 分鐘',{z:19,o:b})+T(320,116,'自行消退',{z:16,o:b})+G(0,0,1,pill(200,270,'針刺感 ≠ 有效','R',160),k(p,.75,.9))},
p=>{const a=k(p,.08,.4),b=k(p,.55,.8);return T(104,42,'看得見的「泵」',{z:19})+muscle(104,118,L(1,1.5,a)+.04*sin(p*30)*a,a*.6)+vessel(32,200,144,L(9,20,a),p*7,5)+arrow(196,130,236,130,b,INK)+T(304,42,'表現提升？',{z:19})+C(304,122,46,u('shell'),1,`stroke="${ED}"`)+T(304,140,'?',{z:52,c:TR,o:L(.3,1,b)})+T(304,206,'結果不一致',{z:19,c:TR,o:b})+T(200,266,'血流增加只是理論上的好處',{z:18,o:k(p,.78,.9)})},
p=>{const r=[['L-Tyrosine','酪胺酸','耐力：無效',.02,'N'],['Taurine','牛磺酸','耐力：有改善',.40,'Y'],['Alpha-GPC','','結果不一',null,'N']];return T(200,34,'三個常見配角',{z:19})+r.map((a,i)=>{const q=k(p,.08+i*.24,.28+i*.24),y=50+i*76;return R(20,y,360,66,16,u('shell'),L(.5,1,q),`stroke="${ED}"`)+T(38,y+(a[1]?28:39),a[0],{a:'start',z:19})+(a[1]?T(38,y+50,a[1],{a:'start',z:15,c:SO}):'')+(a[3]==null?qm(196,y+33,q):R(166,y+25,70,16,8,SL)+R(166,y+25,Math.max(4,70*a[3]*1.6)*q,16,8,u('g'+a[4])))+T(364,y+39,a[2],{a:'end',z:16,c:i==1?TY:SO,o:q})}).join('')+T(200,293,'條長按效果量：0.02 與 0.40',{z:13,c:SO})},
p=>{const n=['亮','異','纈'],a=k(p,.06,.35),b=k(p,.45,.7);return T(200,38,'砌蛋白質要 9 種必需胺基酸',{z:18})+arr(9,i=>{const x=92+i%3*74,y=62+Math.floor(i/3)*48,ok=i<3,q=ok?k(p,.06+i*.09,.22+i*.09):1;return ok?R(x,L(y-50,y,q),68,42,8,u('gY'),q)+T(x+34,L(y-50,y,q)+28,n[i],{z:19,c:'var(--oy)',o:q}):R(x,y,68,42,8,SL,1,`stroke="${b>.5?AR:ED}" stroke-width="2" stroke-dasharray="5 5"`)+T(x+34,y+28,'欠',{z:18,c:TR,o:b})})+T(200,238,'BCAA 只有 3 種',{z:21,c:TY,o:a})+T(200,268,'餘下 6 種要靠食物或完整蛋白質',{z:16,o:k(p,.72,.86)})}],
work:[
p=>{const n=Math.min(12,Math.floor(p/.82*12.99)),r=p/.82*12.99%1;return press(200,82,p<.82?abs(sin(r*PI)):0,n>10?'Y':'K')+arr(12,i=>R(30+i*28.8,160,23,34,6,i<n?u(i>9?'gY':'gN'):SL)+T(41.5+i*28.8,183,i+1,{z:14,c:i<n?(i>9?'var(--oy)':'var(--on)'):SO}))+T(200,226,'力竭前的次數：可能增加',{z:19,c:TY,o:k(p,.7,.82)})+T(200,256,'最大力量和爆發力：結果不一',{z:17,c:SO,o:k(p,.82,.92)})+T(200,286,'多出的格數為示意',{z:14,c:SO})},
p=>{const a=k(p,.1,.4),b=k(p,.5,.8),g=(x,v,t,c)=>{const w=PI*(1-v);return S(`M${x-50} 208A50 50 0 0 1 ${x+50} 208`,SL,14)+S(`M${x-50} 208A50 50 0 0 1 ${f2(x+50*cos(w))} ${f2(208-50*sin(w))}`,c,14)+S(`M${x} 208L${f2(x+34*cos(w))} ${f2(208-34*sin(w))}`,INK,4)+C(x,208,6,INK)+T(x,240,t,{z:18})};return press(104,100,.5+.5*sin(p*26))+press(296,100,.5+.5*sin(p*26),'Y')+T(104,34,'沒有咖啡因',{z:18})+T(296,34,'有咖啡因',{z:18,c:TY})+g(104,.85*a,'感覺吃力',u('gN'))+g(296,.85*a-.25*b,'感覺較輕',AY)+T(200,276,'同一重量，主觀吃力程度可以不同',{z:17,o:k(p,.8,.92)})+T(200,295,'指針為示意',{z:13,c:SO})},
p=>{const n=['咖啡因','碳水','牛磺酸','維他命 B','酪胺酸','膽鹼','人參','肉鹼'],z=k(p,.5,.72);return T(200,36,'能量飲品常見成分，誰有份出力？',{z:18})+n.map((t,i)=>{const q=k(p,.04+i*.05,.16+i*.05),x=62+i%4*92,y=100+Math.floor(i/4)*80,on=i<2;return G(x,y,L(.7,1,q)*(on?1+.14*z:1-.12*z),(on?C(0,0,56,u('gy'),z):'')+C(0,0,33,u(on&&z>.3?'sY':'sN'))+T(0,5,t,{z:t.length>3?13:15,c:on&&z>.3?'var(--oy)':'var(--on)'}),q*(on?1:1-.55*z))}).join('')+T(200,248,'主要靠咖啡因和碳水',{z:21,c:TY,o:z})+T(200,278,'其他成分的額外好處仍未確定',{z:16,o:k(p,.75,.88)})}],
sleep:[
p=>{const q=k(p,.05,.85),h=q*10,v=Math.pow(.5,h/5),hr=17+h;return clock(86,104,52,hr)+T(86,186,(Math.floor(hr)%24)+':'+String(Math.floor(hr%1*60)).padStart(2,'0'),{z:24})+cup('pw2',224,122,1.35,v,p,'Y')+T(224,212,Math.round(200*v)+' mg',{z:24,c:TY})+moon(334,104,1.25,L(.15,1,k(p,.45,.7)))+T(334,186,'23:00 後',{z:16,c:TB,o:k(p,.45,.7)})+T(200,254,'17:00 飲 200 mg，22:00 仍剩約 100 mg',{z:17,o:k(p,.55,.7)})+T(200,284,'按半衰期 5 小時推算，個人差異很大',{z:14,c:SO})},
p=>{const a=k(p,.08,.55),z=k(p,.6,.85);return moon(44,42,.8)+T(76,49,'咖啡因令當晚睡眠：',{a:'start',z:19})+R(28,78,344,54,14,SL)+R(32,82,336*(1-.12*a),46,11,u('gB'))+R(32+336*(1-.12*a),82,336*.12*a,46,8,u('gR'),.9)+T(180,112,'總睡眠時間',{z:18,c:'#fff'})+T(372,160,'少 45 分鐘',{a:'end',z:24,c:TR,o:a})+[['睡眠效率','−7%'],['入睡','遲 9 分鐘'],['半夜醒來','多 12 分鐘']].map((r,i)=>R(24+i*120,186,112,72,16,u('shell'),1,`stroke="${ED}"`)+T(80+i*120,212,r[0],{z:15,c:SO})+T(80+i*120,241,r[1],{z:18,c:TR,o:z})).join('')+T(200,286,'24 項研究的平均值',{z:14,c:SO})},
p=>{const X=h=>368-h*23,r=[['107 mg 咖啡',8.8,'統合分析'],['217.5 mg 一份',13.2,'統合分析'],['100 mg',4,'2025 試驗'],['400 mg',12,'2025 試驗']];return moon(372,30,.55)+T(350,36,'睡覺',{a:'end',z:16})+S(`M368 48V250`,AB,2.5,1,'stroke-dasharray="5 5"')+r.map((a,i)=>{const q=k(p,.06+i*.18,.24+i*.18),y=68+i*46;return T(20,y-3,a[0],{a:'start',z:15})+R(X(a[1]*q),y+3,368-X(a[1]*q),18,9,u(i==2?'gY':'gR'),i<2?1:.8)+T(362,y+17,(i==2?'4 小時前仍可':i==3?'12 小時內有影響':'相隔 '+a[1]+' 小時'),{a:'end',z:13,c:i==2?'var(--oy)':'#fff',o:q})}).join('')+[0,4,8,12].map(h=>T(X(h),270,h?'−'+h+' 小時':'0',{z:14,c:SO})).join('')+T(200,293,'兩份研究方法不同，所以並列',{z:14,o:k(p,.8,.92)})}],
label:[
p=>{const r=[['Serving Size','1 scoop (20 g)','每份份量'],['Caffeine Anhydrous','200 mg','無水咖啡因'],['Beta-Alanine','3.2 g','β-丙氨酸'],['Citrulline Malate 2:1','6 g','瓜胺酸蘋果酸'],['Proprietary Blend','5 g','專有配方']],q=p*5.6,i=Math.min(4,Math.floor(q));return panel(16,18,232,252)+T(30,46,'Supplement Facts',{a:'start',z:19})+S('M28 56H236',INK,4)+r.map((a,j)=>(j==i&&p<.97?R(22,65+j*40,220,34,8,u(j==4?'gR':'gY'),.35):'')+T(30,81+j*40,a[0],{a:'start',z:14.5})+T(30,96+j*40,a[1],{a:'start',z:12.5,c:SO})+S(`M28 ${102+j*40}H236`,LN,1.2)).join('')+arr(5,j=>{const v=p>=.97?1:j<=i?1:.0;return G(324,82+j*40,1,T(0,6,r[j][2],{z:17,c:j==4?TR:j==i?TY:INK}),v)})+arrow(252,82+i*40,268,82+i*40,p<.97?1:0,INK)+T(200,293,'示範標籤，並非真實產品',{z:13,c:SO})},
p=>{const n=Math.floor(k(p,.05,.6)*100),z=k(p,.65,.8);return T(130,36,'100 款熱賣產品',{z:18})+arr(100,i=>R(34+i%10*19.6,50+Math.floor(i/10)*19.6,16,16,4,i<n?u(i<58?'gR':'gN'):SL))+T(312,92,'58 款',{z:34,c:TR,o:z})+T(312,120,'有專有配方',{z:17,o:z})+panel(256,146,112,84)+T(312,170,'Blend 5 g',{z:15})+arr(3,i=>R(270,182+i*14,84-i*16,8,4,u('gK'),.75))+T(200,276,'只寫總重量，不寫每種有多少',{z:18,o:k(p,.8,.92)})},
p=>{const r=[['Beta-Alanine',2,4,6,'g',7],['Creatine',2.1,3,5,'g',7]];return T(200,34,'產品平均份量，對比每日建議',{z:18})+r.map((a,i)=>{const q=k(p,.08+i*.25,.3+i*.25),y=62+i*92,X=v=>30+v*48;return T(30,y+8,a[0],{a:'start',z:18})+R(30,y+18,340,30,15,SL)+R(X(a[2]),y+18,(a[3]-a[2])*48,30,15,'none',1,`stroke="${AB}" stroke-width="3" stroke-dasharray="6 5"`)+R(30,y+18,a[1]*48*q,30,15,u('gB'))+T(30+a[1]*24,y+39,a[1].toFixed(1)+' g',{z:16,c:'#fff',o:q})+T(X((a[2]+a[3])/2),y+39,a[2]+'–'+a[3]+' g',{z:16,c:TB})}).join('')+T(200,254,'單靠一份，兩者都不夠',{z:20,c:TR,o:k(p,.65,.8)})+T(200,284,'咖啡因平均 254 mg，反而不少',{z:16,o:k(p,.82,.94)})},
p=>{const a=k(p,.08,.4),b=k(p,.5,.85);return T(200,38,'標示 200 mg，實際可能是',{z:19})+[[84,.59,'118 mg','59%',a,'Y'],[200,1,'200 mg','標示',1,'N'],[316,1.76,'352 mg','176%',b,'R']].map(r=>R(r[0]-34,62,68,176,14,SL)+R(r[0]-30,234-94*r[1]*r[4],60,94*r[1]*r[4],10,u('g'+r[5]))+T(r[0],256,r[2],{z:18,o:r[4]})+T(r[0],277,r[3],{z:14,c:SO,o:r[4]})).join('')+S('M40 140H360',INK,2.4,1,'stroke-dasharray="7 6"')+T(200,295,'按 59–176% 的實測範圍換算',{z:13,c:SO})},
p=>{const a=k(p,.05,.3),b=k(p,.35,.5),c=k(p,.58,.9);return R(16,24,176,224,22,u('shell'),1,`stroke="${ED}"`)+R(208,24,176,224,22,u('shell'),1,`stroke="${ED}"`)+T(104,54,'乾吞粉末',{z:20,c:TR})+scoop(L(140,98,a),L(104,120,a),1-b,L(0,-24,b),'R')+arr(12,i=>C(84+i*3.6%40,L(128,190,(p*3+i*.13)%1),2.6,AR,b*(p<.6?1:.5)))+badge(104,204,0,b)+T(296,54,'按標籤加水',{z:20,c:TB})+cup('pw3',296,140,1.25,c,p,'B')+badge(296,222,1,k(p,.85,.95))+T(200,282,'個案報告：食道潰瘍、心肌梗塞',{z:17,c:TR,o:k(p,.5,.65)})}]
};

// ===== 計算器 =====
function calc(el){
const q=s=>el.querySelector(s),f=q('#pw-form'),out=q('#pw-out');
const mins=v=>{const m=/^(\d\d?):(\d\d)/.exec(v);return m?m[1]*60+ +m[2]:null},hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const draw=()=>{
 const kg=+q('#pw-kg').value,r=+q('#pw-r').value,had=Math.max(0,+q('#pw-had').value||0),tr=mins(q('#pw-tr').value),bed=mins(q('#pw-bed').value);
 if(!(kg>=30&&kg<=250)||!(r>=1&&r<=6)||tr===null||bed===null){out.innerHTML='<p>請輸入體重（30–250 kg）、咖啡因比例（1–6 mg/kg）和兩個時間。</p>';return}
 const raw=Math.round(kg*r),mg=Math.max(0,Math.min(raw,400-had)),take=tr-60,gap=((bed-take)%1440+1440)%1440/60;
 const need=mg<=107?8.8:13.2,w=[];
 if(raw>mg)w.push(`按比例計是 ${raw} mg，已按每日 400 mg 的參考上限${had?'（扣除今日已攝取的 '+had+' mg）':''}調低。`);
 if(mg>200)w.push('超過 EFSA 單次 200 mg 的安全參考。');
 const late=mg>0&&gap<need;
 out.innerHTML=`<b>${mg} mg</b><p>約 ${hm(take)} 服用，即訓練前 60 分鐘，距離睡覺 ${gap.toFixed(1)} 小時。</p>`
 +(mg>0?`<p>保守計，${mg>217.5?'最遲也不應晚於':'最遲'} ${hm(bed-need*60)}（統合分析：${need===8.8?'107 mg 相隔 8.8':'217.5 mg 相隔 13.2'} 小時）。${mg>217.5?'這個份量高於該分析的例子，應更早。':''}</p>`:'')
 +w.map(x=>`<p class="warn">${x}</p>`).join('')
 +(late?`<p class="warn">這個時間可能影響睡眠。可考慮不含咖啡因的產品，或減至 100 mg：2025 年試驗中，這個份量在睡前 4 小時未見影響。</p>`:'');
};
f.addEventListener('input',draw);f.addEventListener('submit',e=>e.preventDefault());draw();
}
const ic=(c,h)=>`<div class="${c}"><svg viewBox="-60 -56 120 112" aria-hidden="true">${h}</svg>`;

Notes.topic({
id:'pre-workout',
title:'Pre-workout',
lead:'由平日儲備，到睡前退場。沿着一杯訓練前補充品的時間線，看每種成分何時有用、要多少。',
labels:{c:'常見宣稱',chk:'常見宣稱準不準？'},
intro:{name:'一杯的時間線',text:'由平日、訓練前 2 至 4 小時、前 60 分鐘、訓練，到睡前的五個階段。',sec:11,art:ART.intro},
chapters:[
{id:'store',nav:'平日',chip:'平日',h2:['有些成分，','要預先儲'],
 lead:'很多人在訓練前才飲一杯，期望樣樣即時見效。但標籤上有幾種成分像存款：今日存入，幾星期後才用得着。',
 scenes:[
  {h:'先分清兩種時間表',name:'儲備型與即日型',tag:'v',sec:7,text:'儲備型要每日服用，填滿肌肉的倉庫才見效。即日型在血液中發揮作用，當日就有感覺。兩者常常放在同一罐。',art:ART.store[0]},
  {h:'Creatine：每日填倉',name:'肌酸存量',tag:'f',sec:7,text:'肌酸每日 3–5 g，肌肉存量可提高約 20–40%（ISSN，2017；IOC，2018）。想快一點，可先每日約 20 g，分 4 次，連續 5–7 日。',alt:['c','訓練前飲肌酸，當日就會更有力。'],art:ART.store[1]},
  {h:'認住 Monohydrate',name:'肌酸形式',tag:'f',sec:7,text:'標籤上有很多新形式，但乙酯、緩衝型和硝酸肌酸，都未證實比單水肌酸更能增加存量（ISSN，2017）。',art:ART.store[2]},
  {h:'Beta-Alanine：逐日鋪海綿',name:'β-丙氨酸累積',tag:'f',sec:7,text:'β-丙氨酸會合成肌肽，幫忙緩衝酸。要每日 4–6 g，最少 2–4 星期；1–4 分鐘的運動最明顯（ISSN，2015）。',alt:['f','IOC（2018）的方案較長：每日約 65 mg/kg，分次服用，連續 10–12 星期。'],art:ART.store[3]},
  {h:'Betaine：最少 7 日',name:'甜菜鹼',tag:'f',sec:7,text:'甜菜鹼連續服用最少 7 日，下肢力量有改善，上肢力量和肌耐力未見顯著效果（Zawieja 等，2024）。',alt:['f','較早的綜述引述，每日 1.25–2.5 g 可增加重訓次數（Harty 等，2018），兩者並不一致。'],art:ART.store[4]}],
 note:'有腎病、長期服藥或懷孕者，補充前應先問醫生。',
 claims:[
  ['肌酸一定要在訓練前飲。','證據不足','q','它靠每日累積。直接比較訓練前和訓練後服用的研究只有 19 人（Antonio 與 Ciccone，2013），不足以定出必須的時間。'],
  ['β-丙氨酸飲完即日更耐力。','不符','x','單次大劑量未見表現效果，要連續服用最少 2–4 星期（ISSN，2015）。'],
  ['新型肌酸吸收更好，值得付多些錢。','不符','x','現有臨床證據未顯示其他形式比單水肌酸更能增加存量（ISSN，2017）。']],
 bridge:'倉庫填好了。到了訓練那日，最早出場的，其實不是咖啡因。'},

{id:'road',nav:'前 2–4 小時',chip:'訓練前 2–4 小時',h2:['提早出門，','先把路擴闊'],
 lead:'硝酸鹽（Nitrate）常見於紅菜頭（Beetroot）。身體要花時間把它轉換，才能變成擴張血管的訊號，所以要比其他成分早。',
 scenes:[
  {h:'兩次變身，才能開路',name:'硝酸鹽途徑',tag:'v',sec:8,text:'硝酸鹽先由口腔細菌變成亞硝酸鹽，再變成一氧化氮（NO）。一氧化氮令血管放鬆，血流較易通過。',art:ART.road[0]},
  {h:'要多少？專家也有分歧',name:'硝酸鹽份量',tag:'f',sec:8,text:'IOC（2018）建議 5–9 mmol，約 310–560 mg，運動前 2–3 小時。專家共識（Shannon 等，2022）則是 8–16 mmol，約 496–992 mg，運動前 2–4 小時。',art:ART.road[1]},
  {h:'多做幾下，未必推得更重',name:'硝酸鹽與重訓',tag:'f',sec:8,text:'21 項研究合併：來自紅菜頭的硝酸鹽，有助增加力竭前的次數，但最大力量未見明顯好處（Lin 等，2026）。',art:ART.road[2]},
  {h:'訓練前一定要食碳水？',name:'碳水化合物',tag:'f',sec:8,text:'19 項即時補充的研究，13 項沒有改善，6 項有。若已進食，而且每肌群不超過 10 組，額外碳水未必有幫助（Henselmans 等，2022）。',alt:['c','不食碳水就沒有力。'],art:ART.road[3]},
  {h:'Sodium Bicarbonate：有效，但肚子要受得了',name:'碳酸氫鈉',tag:'f',sec:8,text:'碳酸氫鈉即小蘇打，0.3 g/kg，運動前 60–180 分鐘。適合 30 秒至 12 分鐘的高強度運動。常見副作用是胃脹、噁心、嘔吐和腹痛（ISSN，2021）。',art:ART.road[4]}],
 note:'有高血壓、心臟病、腎病，或正服用降血壓或擴張血管藥物者，使用硝酸鹽或碳酸氫鈉前應先問醫生。水分方面，ACSM（2007）建議有需要時提早數小時開始補充，不要臨開始才大量飲水。',
 claims:[
  ['紅菜頭粉等同硝酸鹽，飲了就有效。','視乎份量','m','研究按硝酸鹽的 mmol 計算，不是按紅菜頭粉的克數。標籤沒有寫硝酸鹽含量，就無法判斷。'],
  ['硝酸鹽對任何人都有同樣幫助。','不符','x','攝氧量高於 60 ml/kg/min 的人，效果似乎較小（Shannon 等，2022）。']],
 bridge:'路擴闊了。距離訓練還有一小時，輪到主角上場。'},

{id:'caf',nav:'前 60 分鐘',chip:'訓練前 60 分鐘',h2:['咖啡因，','搶走睏意的座位'],
 lead:'Caffeine 是整罐產品中，即日效果證據最強的成分。它沒有給你能量，只是令大腦暫時收不到「累了」的訊號。',
 scenes:[
  {h:'睏意還在，只是坐不下',name:'腺苷受體',tag:'v',sec:8,text:'腺苷像睏意的乘客，坐上受體，你就覺得累。咖啡因形狀相近，先佔了座位。睏意沒有消失，等咖啡因離座便會回來。',art:ART.caf[0]},
  {h:'3–6 mg/kg，不是愈多愈好',name:'咖啡因份量',tag:'f',sec:8,text:'常用有效範圍是 3–6 mg/kg；最低有效量未明，可能低至 2 mg/kg。9 mg/kg 副作用多，亦似乎沒有必要（ISSN，2021）。',alt:['f','EFSA（2015）的安全參考是單次 200 mg、每日 400 mg；孕婦每日 200 mg。3 mg/kg 對 70 kg 的人已是 210 mg。'],art:ART.caf[1]},
  {h:'為何是 60 分鐘？',name:'咖啡因到頂時間',tag:'f',sec:8,text:'血中濃度在服用後 30–120 分鐘到頂，研究最常用運動前 60 分鐘（ISSN，2021）。香口膠等形式可能較快。',art:ART.caf[2]},
  {h:'飲慣咖啡，還有用嗎？',name:'慣性攝取',tag:'f',sec:8,text:'60 項研究合併，平日飲多少並不影響效果（Carvalho 等，2022）。',alt:['f','較新的 12 項研究合併，少飲的人在推舉速度上得益較大：0.87 對 0.21（Xiao 等，2025）。兩者並列，未有定論。'],art:ART.caf[3]},
  {h:'Citrulline：全場多 3 下',name:'瓜胺酸蘋果酸',tag:'f',sec:8,text:'瓜胺酸蘋果酸 6–8 g，運動前 40–60 分鐘，總次數平均多 3 下，即 6.4%，效果屬小（Vårvik 等，2021）。',alt:['f','另一篇綜述認為結果不一致，部分產品的瓜胺酸與蘋果酸比例亦有品質問題（Gough 等，2021）。'],art:ART.caf[4]}],
 note:'有心臟病、高血壓、焦慮、失眠，正在服藥，懷孕或餵哺母乳者，使用咖啡因前應先問醫生。計算時要加上當日的咖啡、茶和能量飲品。',
 claims:[
  ['咖啡因是能量來源。','不符','x','它主要作用於中樞神經系統，阻擋腺苷受體（ISSN，2021），本身不是供能的燃料。'],
  ['想有效，要先戒咖啡一段時間。','證據不支持','m','慣性攝取量沒有影響咖啡因的整體效果（Carvalho 等，2022）。'],
  ['L-Citrulline 和 Citrulline Malate 可以直接比較克數。','不符','x','後者包含蘋果酸。若標示 2:1，6 g 中約有 4 g 瓜胺酸；這是按重量比例推算。']],
 bridge:'一杯飲下，皮膚開始針刺，手臂開始脹。這代表它有效嗎？'},

{id:'feel',nav:'感覺',chip:'開始之前',h2:['有感覺，','不等於有效果'],
 lead:'針刺、發熱、泵感，都是產品最易令人相信的部分。它們像警示燈：亮了，只代表有事發生，不代表車會跑得更快。',
 scenes:[
  {h:'針刺感只是副作用',name:'感覺異常',tag:'f',sec:7,text:'一次服用超過 800 mg 的普通 β-丙氨酸，常會出現針刺感，多數在 60–90 分鐘內消退（ISSN，2015）。每次減至約 1.6 g 或用緩釋型可以減輕。',alt:['c','愈刺代表愈有效。'],art:ART.feel[0]},
  {h:'泵感好看，表現未必好',name:'泵感',tag:'f',sec:7,text:'精胺酸（L-Arginine）和瓜胺酸主打增加血流。理論上有助表現，但文獻結果不一致（Harty 等，2018）。',art:ART.feel[1]},
  {h:'三個常見配角',name:'配角成分',tag:'f',sec:8,text:'酪胺酸對耐力無效（Solon-Júnior 等，2023）。牛磺酸 1–6 g 對耐力有改善（Waldron 等，2018）。Alpha-GPC 只有小型研究：一項跳躍有改善但力量沒有，另一項下肢力量有改善。',art:ART.feel[2]},
  {h:'BCAA：九塊磚只有三塊',name:'支鏈胺基酸',tag:'f',sec:8,text:'砌新的肌肉蛋白質，九種必需胺基酸都要齊。BCAA 只有亮胺酸、異亮胺酸和纈胺酸三種。截至該綜述，沒有人體研究量度過單獨口服 BCAA 對肌肉合成的作用（Wolfe，2017）。',art:ART.feel[3]}],
 claims:[
  ['有針刺感，證明產品夠份量。','不符','x','超過 800 mg 已可引起針刺，遠低於每日 4–6 g 的建議量（ISSN，2015）。'],
  ['L-Arginine 能提升訓練表現。','未能核實','q','這次沒有找到足以下結論的運動表現統合分析，暫不評定。'],
  ['Tyrosine 令人更專注。','未完整核實','q','有綜述指它對認知有幫助，但這裡只核實了耐力表現，結果是無效。']],
 bridge:'感覺放在一旁。真正拿起槓鈴，差別在哪裡？'},

{id:'work',nav:'訓練中',chip:'訓練中',h2:['多做幾下，','不是變成超人'],
 lead:'整杯加起來，最合理的期望是：同樣的訓練，做得稍為多一點，感覺稍為輕鬆一點。它像順風，路仍然要自己跑。',
 scenes:[
  {h:'較可能多做幾下',name:'混合產品的表現',tag:'f',sec:8,text:'混合配方可能有助肌耐力和情緒，但對力量和爆發力的即時效果，研究結果不一（Harty 等，2018）。',art:ART.work[0]},
  {h:'同一重量，感覺較輕',name:'主觀吃力',tag:'v',sec:8,text:'咖啡因作用於神經系統，可能改變主觀吃力程度和肌肉痛感（ISSN，2021）。槓鈴沒有變輕，只是你較願意推下去。',art:ART.work[1]},
  {h:'十幾種成分，誰在出力？',name:'主要成分',tag:'f',sec:8,text:'能量飲品的立場文件認為，主要靠咖啡因和碳水，其他成分的額外好處仍未確定（ISSN，2023）。這是能量飲品的結論，混合型 Pre-workout 未必完全相同。',art:ART.work[2]}],
 note:'訓練期間如有胸口痛、心跳異常、暈眩或呼吸困難，應立即停止並求醫。',
 claims:[
  ['不飲 Pre-workout，訓練效果會差很多。','證據不支持','m','單一成分的平均效果多屬小，例如瓜胺酸蘋果酸平均多 3 下（Vårvik 等，2021）。'],
  ['成分愈多，效果愈強。','未能核實','q','100 款產品平均有 18.4 種成分，但接近一半沒有公開份量（Jagim 等，2019），無法判斷各自的作用。']],
 bridge:'訓練完了，但那杯咖啡因還未下班。'},

{id:'sleep',nav:'睡前',chip:'睡前',h2:['燈關了，','咖啡因未退場'],
 lead:'晚上訓練的人，最大代價往往不在健身室，而在床上。睡少了，便抵銷了多做的那幾下。',
 scenes:[
  {h:'五小時後，還剩一半',name:'咖啡因半衰期',tag:'f',sec:9,text:'咖啡因的平均半衰期約 4–6 小時，個人可由 1.5 至 10 小時不等（ISSN，2021）。',art:ART.sleep[0]},
  {h:'少睡 45 分鐘',name:'對睡眠的影響',tag:'f',sec:7,text:'24 項研究合併：咖啡因令總睡眠時間平均少 45 分鐘，睡眠效率低 7%，入睡遲 9 分鐘（Gardiner 等，2023）。',alt:['c','我飲完照樣睡得着，所以沒有影響。'],art:ART.sleep[1]},
  {h:'最遲幾點飲？',name:'截止時間',tag:'f',sec:8,text:'統合分析建議，217.5 mg 的一份要在睡前最少 13.2 小時服用，107 mg 咖啡則是 8.8 小時（Gardiner 等，2023）。',alt:['f','2025 年試驗：100 mg 在睡前 4 小時未見影響，400 mg 在 12 小時內會影響睡眠（Gardiner 等，2025）。'],art:ART.sleep[2]}],
 claims:[
  ['睡前 6 小時停咖啡因就足夠。','視乎份量','m','100 mg 相隔 4 小時未見影響，400 mg 相隔 12 小時仍有影響（Gardiner 等，2025）。份量比單一時限更重要。']],
 bridge:'時間線走完了。最後一步，是在付款之前看懂標籤。'},

{id:'label',nav:'看標籤',chip:'付款之前',h2:['罐身寫甚麼，','不如看背面'],
 lead:'正面的字是廣告，背面的 Supplement Facts 才是線索。看標籤像看食材表：有甚麼、有多少，以及有甚麼沒有告訴你。',
 scenes:[
  {h:'五個要認得的英文字',name:'標籤導讀',tag:'v',sec:10,text:'先看 Serving Size，再看每份份量。有些產品一份等於兩匙。看到 Proprietary Blend，就要提高警覺。',art:ART.label[0]},
  {h:'Proprietary Blend：不告訴你有多少',name:'專有配方',tag:'f',sec:8,text:'100 款熱賣產品中，58 款有專有配方，只列總重量，不列每種成分的份量（Jagim 等，2019）。',art:ART.label[1]},
  {h:'有寫，不代表足夠',name:'份量差距',tag:'f',sec:8,text:'產品平均只有 β-丙氨酸 2.0 g、肌酸 2.1 g，低於每日建議；咖啡因則平均有 254 mg（Jagim 等，2019）。只計有公開份量的產品。',art:ART.label[2]},
  {h:'寫 200，未必是 200',name:'標示準確度',tag:'f',sec:8,text:'測試 15 款澳洲產品，咖啡因實際含量為標示的 59–176%，每份 91–387 mg；只有 6 款標明咖啡因含量（Desbrow 等，2019）。',art:ART.label[3]},
  {h:'不要乾吞',name:'乾吞粉末',tag:'f',sec:8,text:'Dry scooping 即不加水直接吞粉。已有食道潰瘍（2023）和心肌梗塞（2024）的個案報告。個案不能證明因果，但沒有必要冒險。',art:ART.label[4]}],
 note:'看到 Yohimbine（育亨賓）建議避開，亦要留意標籤沒有列出的刺激劑：12 款標示含 Eria jarensis 的產品，沒有一款標示準確，4 款含未申報的刺激劑（Cohen 等，2025）。49 款育亨賓產品中，多數沒有標明份量；有標明的，實際含量為 23–147%（Cohen 等，2016）。運動員應選有第三方檢測的產品，因為混合配方可能含有禁用物質。',
 claims:[
  ['大品牌、熱賣，標示就可信。','未能保證','m','熱賣產品中亦有 58% 使用專有配方（Jagim 等，2019）；標示準確度因產品和批次而異（Desbrow 等，2019）。'],
  ['Pre-workout 很安全，沒有副作用。','不符','x','54% 使用者自報試過副作用，包括皮膚反應、心臟異常和噁心（Jagim 等，2019 問卷）。安全研究大多少於 8 星期（Harty 等，2018）。']],
 bridge:'知道份量、時間和標籤，就可以計自己的一杯。'},

{id:'plan',nav:'計算器',chip:'你的一杯',h2:['計好份量，','再計睡覺時間'],cls:'finish',
 lead:'預設 3 mg/kg，是常用有效範圍的下限。結果只供學習參考，不是醫療建議。',
 html:`<div class="calc"><form id="pw-form"><label>體重（kg）<input id="pw-kg" type="number" inputmode="decimal" min="30" max="250" value="70"></label><label>咖啡因（mg/kg）<input id="pw-r" type="number" inputmode="decimal" min="1" max="6" step="0.5" value="3"></label><label>今日已攝取咖啡因（mg）<input id="pw-had" type="number" inputmode="numeric" min="0" max="1000" value="0"></label><label>訓練時間<input id="pw-tr" type="time" value="18:30"></label><label>睡覺時間<input id="pw-bed" type="time" value="23:30"></label></form><output id="pw-out" for="pw-kg pw-r pw-had pw-tr pw-bed" aria-live="polite"></output></div>
<p class="src">上限參考 EFSA（2015）：單次 200 mg、每日 400 mg，適用於非懷孕的健康成人；18 歲以下、孕婦及病患者不適用這個計算器。睡眠相隔時間按 Gardiner 等（2023）的兩個例子：不超過 107 mg 用 8.8 小時，以上用 13.2 小時，屬保守取法。</p>
<div class="cols">${ic('cb',jar(0,6,1,'B','每日'))}<h3>平日儲備</h3><dl><dt>Creatine Monohydrate 單水肌酸</dt><dd>每日 3–5 g</dd><dt>Beta-Alanine β-丙氨酸</dt><dd>每日 4–6 g，最少 2–4 星期</dd><dt>Betaine 甜菜鹼</dt><dd>證據有限，最少 7 日</dd></dl></div>
${ic('cy',clock(0,0,46,10.17))}<h3>即日見效</h3><dl><dt>Caffeine 咖啡因</dt><dd>3–6 mg/kg，前 60 分鐘</dd><dt>Nitrate 硝酸鹽</dt><dd>5–9 或 8–16 mmol，前 2–4 小時</dd><dt>Citrulline Malate 瓜胺酸蘋果酸</dt><dd>6–8 g，前 40–60 分鐘，效果小</dd></dl></div>
${ic('cr',jar(0,6,1,'R','小心'))}<h3>要小心</h3><dl><dt>Proprietary Blend 專有配方</dt><dd>不知道每種有多少</dd><dt>Yohimbine 育亨賓</dt><dd>標示常不準確</dd><dt>Dry Scooping 乾吞粉末</dt><dd>不要做</dd></dl></div></div>
<div class="sum"><h3>值得買嗎？</h3><p>先看反方，再作決定。</p><div>
<div><h4 class="cb">較划算的做法</h4><p>一杯咖啡加每日肌酸，已涵蓋證據最強的兩種成分，份量亦較易控制。</p></div>
<div><h4 class="cy">仍然可以買</h4><p>重視方便和味道，而且標籤列明每種份量、咖啡因適合自己，也不影響睡眠。</p></div>
<div><h4 class="cr">未解決的風險</h4><p>混合配方的長期安全未明；實際咖啡因含量可能與標示不同。</p></div></div></div>
<div class="sum"><h3>標籤中英對照</h3><dl class="gloss">${[['Caffeine Anhydrous','無水咖啡因'],['Beta-Alanine','β-丙氨酸'],['Creatine Monohydrate','單水肌酸'],['L-Citrulline','L-瓜胺酸'],['Citrulline Malate','瓜胺酸蘋果酸'],['L-Arginine','L-精胺酸'],['Betaine Anhydrous','無水甜菜鹼'],['Taurine','牛磺酸'],['L-Tyrosine','L-酪胺酸'],['BCAA','支鏈胺基酸'],['Beetroot / Nitrate','紅菜頭／硝酸鹽'],['Sodium Bicarbonate','碳酸氫鈉（小蘇打）'],['Yohimbine','育亨賓'],['Proprietary Blend','專有配方'],['Serving Size','每份份量'],['Stim-Free','不含刺激劑']].map(x=>`<div><dt lang="en">${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div>`,
 mount:calc}
],

quiz:{h2:['看完了，','考考自己'],items:[
 ['哪一種成分要每日服用，靠累積見效？',['咖啡因','β-丙氨酸','碳酸氫鈉'],1,'每日 4–6 g，最少 2–4 星期，肌肽才明顯增加。'],
 ['皮膚針刺感代表甚麼？',['產品份量足夠','正在燃脂','β-丙氨酸的副作用'],2,'超過 800 mg 已可引起，與效果無關。'],
 ['70 kg 的人，3 mg/kg 咖啡因是多少？',['70 mg','210 mg','420 mg'],1,'70 × 3 ＝ 210 mg，已略高於 EFSA 單次 200 mg 的安全參考。'],
 ['硝酸鹽最適合何時服用？',['運動前 2–4 小時','運動前 5 分鐘','睡前'],0,'身體要時間把它轉成一氧化氮。'],
 ['標籤寫 Proprietary Blend 5 g，最大問題是？',['5 g 太少','不知道每種成分有多少','一定含禁藥'],1,'只列總重量，無法判斷份量是否有效或過量。']]},

footer:`
<h2>這份筆記的依據</h2>
<p>內容由文獻整理，部分只核對摘要。「常見宣稱」指市場上常見的說法，沒有引用個別產品。「一杯的時間線」和各章比喻為自行編排，動畫為自製。</p>
<ul>
<li>咖啡因：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7777221/">ISSN 立場文件，2021</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/35536449/">Carvalho 等，2022</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/41127092/">Xiao 等，2025</a>、<a href="https://efsa.europa.eu/en/efsajournal/pub/4102">EFSA，2015</a></li>
<li>咖啡因與睡眠：<a href="https://pubmed.ncbi.nlm.nih.gov/36870101/">Gardiner 等，2023</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/39377163/">2025</a></li>
<li>肌酸：<a href="https://pubmed.ncbi.nlm.nih.gov/28615996/">ISSN 立場文件，2017</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/23919405/">Antonio 與 Ciccone，2013</a></li>
<li>β-丙氨酸：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4501114/">ISSN 立場文件，2015</a></li>
<li>多種成分份量：<a href="https://pubmed.ncbi.nlm.nih.gov/29540367/">IOC 共識聲明，2018</a></li>
<li>硝酸鹽：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9474378">Shannon 等，2022</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/43157291/">Lin 等，2026</a></li>
<li>碳酸氫鈉：<a href="https://pubmed.ncbi.nlm.nih.gov/34503527/">ISSN 立場文件，2021</a></li>
<li>碳水與水分：<a href="https://pubmed.ncbi.nlm.nih.gov/35215506/">Henselmans 等，2022</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/17277604/">ACSM，2007</a></li>
<li>瓜胺酸蘋果酸：<a href="https://pubmed.ncbi.nlm.nih.gov/34010809/">Vårvik 等，2021</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/34417881/">Gough 等，2021</a></li>
<li>其他成分：<a href="https://pubmed.ncbi.nlm.nih.gov/39514262/">甜菜鹼，Zawieja 等，2024</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/29546641/">牛磺酸，Waldron 等，2018</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/38290812/">酪胺酸，Solon-Júnior 等，2023</a>、Alpha-GPC：<a href="https://pubmed.ncbi.nlm.nih.gov/29042830/">Marcus 等，2017</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/26582972/">Bellar 等，2015</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/28852372/">BCAA，Wolfe，2017</a></li>
<li>混合配方：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6083567">Harty 等，2018</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/36862943/">ISSN 能量飲品立場文件，2023</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/31014016/">Jagim 等，2019（使用者問卷）</a></li>
<li>標籤：<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6413194">Jagim 等，2019（成分分析）</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/30196576/">Desbrow 等，2019</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/26391406/">育亨賓，Cohen 等，2016</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/40679500/">未申報刺激劑，Cohen 等，2025</a></li>
<li>乾吞個案：<a href="https://pubmed.ncbi.nlm.nih.gov/37758968/">食道潰瘍，2023</a>、<a href="https://pubmed.ncbi.nlm.nih.gov/38881969/">心肌梗塞，2024</a></li>
<li>必需胺基酸種類、一氧化氮放鬆血管等屬教科書知識，沒有逐項附來源</li>
</ul><p>整理日期：2026 年 12 月 31 日。內容作學習用途，不能取代醫療意見。</p>`
});
})();
