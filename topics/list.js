// 主題清單：次序即分頁按鈕次序。
// id：英文小寫、數字、連字號，須與 topics/<id>.js 檔名相同。
// tab：按鈕文字；icon：主頁卡片圖示（用 Notes.parts 繪製，範圍約 -60 -44 120 88）。
// plan:true 代表籌備中，不會載入主題檔；內容完成後刪去這項。
Notes.site={title:'我的研究筆記',lead:'把學過的知識，拆成看得明白的動畫和經核實的筆記。'};
Notes.list=[
{id:'energy-systems',tab:'供能系統',title:'三大供能系統',desc:'由起跑第 0 秒到跑足 15 分鐘，看身體怎樣一直充電。',icon:p=>p.dock(0,12,1,1.75)},
{id:'pre-workout',tab:'Pre-workout',title:'Pre-workout',desc:'由平日儲備到睡前退場，看每種成分何時有用、要多少，附咖啡因計算器。',icon:p=>p.muscle(0,0,.85,.6)},
{id:'fat-loss',tab:'減脂',title:'減脂運動',desc:'把身體當成一本帳簿：每種運動用多少、一星期要多少分鐘，附個人一星期計劃。',icon:p=>p.runner(0,5,1.2,.72)}
];
