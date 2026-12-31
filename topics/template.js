// ===== 主題範本 =====
// 用法：
// 1. 複製成 topics/<id>.js，把下面的 id 改成同一個名稱。
// 2. 在 topics/list.js 加一項（或刪去該項的 plan:true）。
// 3. 逐項取代「」內的示範文字。不需要的欄位可整行刪去。
// 預覽這個範本：index.html#template
(()=>{
const {k,L,sin,PI,arr,G,T,C,TY,TR,TB,AY,shd,glow,arrow,pill,bat,muscle,runner,H,sponge,tube,badge}=Notes.parts;

// ===== 動畫 =====
// 每個動畫是 p=>SVG 字串：p 由 0 到 1，畫布 400×300。
// k(p,a,b)：p 由 a 到 b 時，數值由 0 平滑升到 1；L(甲,乙,t)：甲乙之間取值。
// 停在 p=1 的畫面要能單獨看懂，因為開啟「減少動態」的人只看到這一格。
const ART={
intro:p=>runner(L(60,330,p),150,p*40,1.3)+T(200,250,'首屏動畫：一眼看出主題',{z:19}),
move:p=>{const t=k(p,.15,.7),u=k(p,.7,.9);
 return bat(20,94,1.3,1,1,1-k(p,.1,.25))+muscle(312,130,1,u,u*.9)+glow(L(150,300,t),130,26,'y',sin(t*PI))+arrow(180,130,240,130,t)+T(90,216,'起點',{z:19})+T(312,216,u>.5?'結果':'目標',{z:19,c:u>.5?TY:undefined})},
compare:p=>[['甲',.35,'y',TY],['乙',.6,'r',TR],['丙',.9,'b',TB]].map((r,i)=>T(60,86+i*62,r[0],{z:19,c:r[3]})+tube(90,66+i*62,260,28,r[1]*k(p,.1+i*.15,.5+i*.15),r[2])).join('')+T(200,270,'長度為示意',{z:15}),
absorb:p=>sponge(120,130,160,80,k(p,.5,.8)*4)+arr(4,i=>{const t=k(p,.1+i*.1,.5+i*.1);return H(140+i*40,L(40,165,t),1-k(p,.45+i*.1,.55+i*.1))})+badge(320,100,1,k(p,.85,1))+T(200,255,'比喻物件',{z:19})
};

Notes.topic({
id:'template',
title:'主題名稱',
lead:'「一至兩句：這個主題講甚麼，用甚麼故事串起來。」',

// 來源不是影片時，改這三個標籤，例如 v:'產品宣稱'、chk:'宣稱說得準嗎？'
labels:{v:'來源說法',f:'核實結果',chk:'來源說得準嗎？'},

// 首屏動畫。sec 為播放秒數
intro:{name:'首屏動畫',text:'「供讀屏軟件讀出的描述」',sec:6,art:ART.intro},

chapters:[
// ---- 標準章節：建議每章 3–5 個 scenes，一個 scene 只講一件事 ----
{id:'basics',nav:'第一章',chip:'「時間點或階段」',h2:['「短句一，','短句二」'],
 lead:'「章節引言：用一個日常比喻帶出重點。」',
 at:'「來源位置，例如影片 0:50」',
 scenes:[
  // tag：v 為來源說法，f 為核實結果
  {h:'「小標題：一句說完重點」',name:'「動畫名稱」',tag:'v',sec:6,
   text:'「解說，兩至三句。」',
   art:ART.move},
  {h:'「有數字的比較」',name:'「比較」',tag:'f',sec:6,
   text:'「經核實的數字，連來源（作者，年份）。」',
   // alt：同一點的另一種說法，可省略
   alt:['v','「來源的原本說法。」'],
   art:ART.compare}],
 // note：安全提示，可省略。補充品主題必須保留就醫提示
 note:'「注意事項。」',
 // claims：[來源說法, 判斷, 顏色, 核實結果]
 // 顏色：y 相符（藍）、m 部分相符（黃）、x 不符（紅）、q 未能核實（黑）
 claims:[
  ['「說法一」','大致相符','y','「依據（作者，年份）。」'],
  ['「說法二」','未能核實','q','「找不到可靠來源，如實寫明。」']],
 bridge:'「承上啟下的一句，引出下一章。」'},

{id:'mechanism',nav:'第二章',chip:'「下一階段」',h2:['「短句一，','短句二」'],
 lead:'「引言。」',
 scenes:[
  {h:'「用比喻講機制」',name:'「機制」',tag:'v',sec:6,text:'「解說。」',art:ART.absorb}],
 bridge:'「帶出總結。」'},

// ---- 自訂章節：總結、圖表、計算器 ----
// html 放任何內容；需要互動時加 mount:(el,ctx)=>清理函式，做法見 energy-systems.js 的 compare
{id:'summary',nav:'總結',chip:'總結',h2:['「一句總結」'],cls:'finish',
 html:`<div class="cols"><div class="cy"><h3>甲</h3><dl><dt>項目</dt><dd>「內容」</dd></dl></div><div class="cr"><h3>乙</h3><dl><dt>項目</dt><dd>「內容」</dd></dl></div><div class="cb"><h3>丙</h3><dl><dt>項目</dt><dd>「內容」</dd></dl></div></div>`}
],

// items：[問題, 選項, 正確答案的位置（由 0 起）, 解釋]
quiz:{h2:['看完了，','考考自己'],items:[
 ['「問題」',['「選項一」','「選項二」','「選項三」'],1,'「解釋。」']]},

footer:`<h2>這份筆記的依據</h2>
<p>「來源名稱、作者、整理方式。」</p>
<ul>
<li><a href="https://pubmed.ncbi.nlm.nih.gov/">「作者，年份」</a>：「用途」</li>
</ul><p>整理日期：「年月日」。內容作學習用途，不能取代醫療意見。</p>`
});
})();
