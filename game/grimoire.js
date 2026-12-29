'use strict';
const schools=['Огонь','Лёд','Молния','Песок'],pigments=[0xff772b,0x69ddff,0xc49bff,0xffda78];
const incantations=['Огненный шар','Ледяная волна','Цепная молния','Песчаный щит'];
const spellRules=['2 урона в цель и 1 в радиусе 2,6 м','Веер до 8 м замедляет на 3 с','До трёх целей с шагом 4,5 м','Поглощает до 26 урона за 3,5 с'];
const recast=[.86,1.55,1.35,6],wandRules=['Ещё 1 урона при повторном попадании за 1,5 с','Замедление на 1,4 с','Искра бьёт вторую цель в пределах 2,7 м'];
let attune=0,tiers=[0,0,0],selectedRune=0,knownRunes=1,libraryRunes=1,staffWait=0,wardTime=0,wardHP=0,mired=false;
function spellRange(){return useStaff?(selectedRune===1?8:12):9+tiers[2]*1.5}
function magicRecord(){return {attune,tiers:tiers.slice(),selectedRune,knownRunes,libraryRunes,staffWait}}
function readRunes(v={}){
 const valid=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n?x:0;
 attune=valid(v.attune,2);tiers=[0,1,2].map(i=>valid(v.tiers?.[i],i?2:1));
 libraryRunes=1|valid(v.libraryRunes,15);knownRunes=libraryRunes|valid(v.knownRunes,15);
 selectedRune=valid(v.selectedRune,3);if(!(knownRunes>>selectedRune&1))selectedRune=0;
 staffWait=Math.min(6,Math.max(0,Number(v.staffWait)||0));wardTime=wardHP=0
}
function nearBench(){
 if(!hp||!built||!home||!atHome||deck!==0||!station?.visible)return false;
 const [a,b]=coords(x,z,home);
 const edge=Math.max(1,abs(a-3.88)/.99,abs(b)/.65);
 return inRoom([a,b],home.kind)&&hypot(a-3.88,b)<=2.05&&canTouch(a,b,3.88+(a-3.88)/edge,b/edge,1.26,home.kind)
}
const runeHud=document.createElement('button'),book=document.createElement('dialog');
runeHud.id='runeHud';book.id='runeBook';document.body.append(runeHud,book);
runeHud.onclick=()=>toggleBook();
const runeStyle=document.createElement('style');document.head.append(runeStyle);
runeStyle.textContent=`
#runeHud{top:auto;bottom:72px;right:24px;font-size:13px;letter-spacing:.15px;box-shadow:inset 3px 0 var(--gem);border-color:#f5deb94d;z-index:2}
#wood:not([hidden])~#runeHud{bottom:120px}
#runeBook{max-height:82vh;width:min(540px,86vw);padding:20px 23px;color:#f8e8cb;background:linear-gradient(130deg,#29241ffb,#141719fc);border:1px solid #bfa272;border-radius:8px;box-shadow:0 12px 60px #0007;font:14px system-ui;touch-action:pan-y}
#runeBook *{touch-action:pan-y}
#runeBook::backdrop{background:#17120e65}
#runeBook h2{font:25px Georgia;margin:0 0 6px}
#runeBook h3{font:18px Georgia;color:#e9c087;margin:16px 0 7px}
#runeBook p{margin:7px 0 9px;color:#cfbfa8;font-size:13px}
#runeBook button{position:static;display:block;width:100%;padding:9px 11px;text-align:left;margin-top:5px;color:#ffebca;font:14px system-ui;line-height:1.35}
#runeBook button small{color:#cec5b9;margin-top:3px;display:block}
#runeBook button:disabled{opacity:.55;cursor:default}
#runeBook button.chosen{border-color:var(--gem);box-shadow:inset 3px 0 var(--gem)}
#runeBook .split{display:flex;gap:6px}
#runeBook .split button{text-align:center}
#runeBook #leaveBook{width:auto;float:right;margin:0}
#runeBook output{color:#f9d480;font-size:13px}
#wardVeil{position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 60px #ebb2548c;border:2px solid #ffdf9280}
@media(max-height:520px),(pointer:coarse){#wood:not([hidden])~#runeHud{bottom:auto}#runeHud{top:12px;bottom:auto;right:176px;font-size:10px;padding:7px;max-width:33vw}#runeBook{padding:12px 16px}#runeBook button{padding:6px 9px;font-size:12px}}
@media(max-width:610px){#runeHud{right:auto;left:12px;top:65px;max-width:49vw}}
`;
const wardVeil=document.createElement('div');wardVeil.id='wardVeil';wardVeil.hidden=true;document.body.append(wardVeil);
function hudRunes(){
 let wait=useStaff?staffWait:attackCD;
 let title=(useStaff?incantations[selectedRune]:'Палочка · '+schools[attune])+(wait>.22?'  '+wait.toFixed(1)+' с':'');
 title+=(wardHP>0?'  ◇ '+wardHP:'')+(mired?' · Выйди из лужи':'')+(nearBench()?' · Верстак':'')+(mobile?' · Руны':' · Y');
 if(title!==runeHud.textContent)runeHud.textContent=title;
 runeHud.hidden=!hp||state==='feed'&&showBreach;runeHud.style.setProperty('--gem','#'+pigments[useStaff?selectedRune:attune].toString(16));
 wardVeil.hidden=!hp||!wardHP;
 if(mired&&hp&&!warning.hidden)warning.textContent='Лужа · Z  /  '+warning.textContent;
 if(mired&&hp&&warning.hidden){warning.hidden=false;warning.style.color='#f6b6ff';warning.textContent='Проклятая лужа · выйди из зоны'}
 if(book.open&&(!hp||showBreach&&state==='feed'))book.close()
}
function toggleBook(){
 if(book.open){book.close();return}
 if(!hp||state==='feed'&&showBreach)return;
 if(document.pointerLockElement)document.exitPointerLock();
 keys.clear();release();paper.hidden=true;showBook();book.showModal()
}
function chooseRune(i){
 if(!hp||!hasStaff||i<0||i>3||!(knownRunes>>i&1))return 'Нужны посох и открытая руна';
 const old=selectedRune;selectedRune=i;if(!save()){selectedRune=old;return 'Не удалось сохранить'}
 return incantations[i]+(useStaff?'':' · возьмите посох клавишей Q')
}
function upgradeCost(i){
 return [[3,1],[1+tiers[1],1],[2+tiers[2],0]][i]
}
function workRune(op,i){
 if(!nearBench())return 'Подойдите к своему верстаку на первом этаже';
 let old=magicRecord(),stockpile=[boards,planksHeld,cloth,fabricHeld],message='';
 if(op==='school'&&[0,1,2].includes(i)){attune=i;message='Палочка · '+schools[i]}
 else if(op==='inscribe'){
 libraryRunes|=knownRunes;message='Знания записаны на базе'
 }else if(op==='level'&&[0,1,2].includes(i)){
 if(tiers[i]>=(i?2:1))return 'Уже на пределе';
 let [b,c]=upgradeCost(i);
 if(boards+planksHeld<b||cloth+fabricHeld<c)return 'Недостаточно материалов';
 let x1=Math.min(b,planksHeld),x2=Math.min(c,fabricHeld);
 planksHeld-=x1;boards-=b-x1;fabricHeld-=x2;cloth-=c-x2;tiers[i]++;message='Палочка улучшена'
 }else return 'Недоступно';
 if(!save()){
 [boards,planksHeld,cloth,fabricHeld]=stockpile;attune=old.attune;tiers=old.tiers;libraryRunes=old.libraryRunes;
 return 'Сохранение недоступно'
 }
 hudRunes();return message
}
function showBook(note=''){
 const bench=nearBench(),scroll=book.scrollTop;
 book.innerHTML='<button id="leaveBook">Закрыть ×</button><h2>Книга рун</h2><p>Время идёт · Q меняет оружие</p><output></output>';
 book.querySelector('#leaveBook').onclick=()=>book.close();
 book.querySelector('output').textContent=note;
 function add(title,desc,fn,off,active=false,col=0,parent=book){
 let b=document.createElement('button');b.type='button';b.textContent=title;b.disabled=off;
 if(desc){let d=document.createElement('small');d.textContent=desc;b.append(d)}
 if(active)b.className='chosen';b.style.setProperty('--gem','#'+pigments[col].toString(16));
 b.onclick=()=>showBook(fn());parent.append(b)
 }
 function line(tag,s){let n=document.createElement(tag);n.textContent=s;book.append(n)}
 line('h3','Палочка · '+schools[attune]);line('p',wandRules[attune]);
 if(bench){
 let box=document.createElement('div');box.className='split';book.append(box);
 for(let i=0;i<3;i++)add(schools[i],'',()=>workRune('school',i),false,i===attune,i,box);
 line('p','Рюкзак и склад · доски '+(boards+planksHeld)+' · ткань '+(cloth+fabricHeld));
 for(let i=0;i<3;i++){
 let top=tiers[i]>=(i?2:1),[b,c]=upgradeCost(i);
 add(['Сила','Темп','Дальность'][i]+'   '+tiers[i]+'/'+(i?2:1)+'   ·   '+(top?'предел':b+' дос. '+(c?' + ткань':' ')),['+1 урона','−0,03 с между ударами','+1,5 м'][i],()=>workRune('level',i),top)
 }
 add('Записать все найденные руны','Выученные рецепты остаются в убежище после гибели',()=>workRune('inscribe'),libraryRunes===knownRunes)
 }else line('p','Смена стихии, улучшения и запись рун доступны у своего верстака.');
 line('h3','Посох · один слот');
 for(let i=0;i<4;i++){
 let known=knownRunes>>i&1;
 add((i+1)+'   '+incantations[i]+'   ·   '+recast[i]+' с · '+staffCost[i]+' маны',spellRules[i]+(!known?' · ищите в сундуках':i?(libraryRunes>>i&1?' · записано':' · с собой'):''),()=>chooseRune(i),!hasStaff||!known,selectedRune===i,i)
 }
 if(!hasStaff)line('p','Янтарный посох лежит в запертом сундуке.');
 book.scrollTop=scroll
}
window.addEventListener('keydown',e=>{
 if(bagPanel.open)return;
 if(e.code==='KeyY'||/^Digit[1-4]$/.test(e.code)||book.open){
 if(e.code==='Escape'&&book.open){book.close();e.preventDefault()}
 else if(!e.repeat&&e.code==='KeyY')toggleBook();
 else if(!e.repeat&&/^Digit[1-4]$/.test(e.code)){
 let m=chooseRune(Number(e.code.at(-1))-1);if(book.open)showBook(m);else tell(m)
 }
 e.stopImmediatePropagation()
 }
},true);

