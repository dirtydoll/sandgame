'use strict';
function newLegacy(){return {rank:[0,0,0,0,0],suit:0,dur:0,recipes:0,scroll:0,calm:0,heal:0,jam:0}}
let heritage=newLegacy();
const coats=['Без брони','Чешуя','Панцирь'],lifeMax=[0,36,66],wardRate=[0,.25,.4];
const shells=[null];
for(let i of [1,2]){
 let suit=new T.Group(),plate=new T.MeshStandardMaterial({color:i===1?0xb06c36:0x597477,roughness:.49,metalness:.64});
 shells.push(suit);bodyRig.add(suit);
 for(let {s,arm} of limbs){
 let shoulder=new T.Group();arm.add(shoulder);suit.userData[s]=shoulder;
 for(let j=0;j<i+1;j++){
 let cap=piece(shoulder,new T.SphereGeometry(.181-j*.009,14,7,0,pi*2,0,1.57),plate,.04*s,-j*.079,0);cap.scale.y=.69;
 piece(shoulder,new T.TorusGeometry(.18-j*.009,.012,5,16),gold,.04*s,-j*.079,0).rotation.x=pi/2
 }
 for(let j=0;j<3;j++)piece(shoulder,new T.SphereGeometry(.015,6,4),gold,s*.16,.046,(j-1)*.079);
 }
 for(let j=0;j<4;j++){
 let ring=piece(suit,new T.CylinderGeometry(.273-j*.008,.29-j*.008,.1,16),plate,0,.078+j*.083,0);
 ring.scale.z=.91
 }
 piece(suit,new T.BoxGeometry(.14,.14,.044),gold,0,.21,-.248).rotation.z=pi/4
}
function absorbHit(n){
 if(!n)return 0;
 heritage.calm=0;heritage.heal=0;
 const saved=Math.min(heritage.dur,Math.round(n*wardRate[heritage.suit]));
 heritage.dur-=saved;if(!heritage.dur)heritage.suit=0;
 return n-saved
}
function legacyStep(dt){
 const h=heritage;
 h.jam=home||enclosed?0:Math.max(0,h.jam-dt);
 if(h.jam<1e-8)h.jam=0;
 let active=Math.max(0,Math.min(dt,h.calm+dt-6));h.calm=Math.min(6,h.calm+dt);
 if(hp>0&&hp<100&&!home&&h.rank[4]){
 h.heal+=active*h.rank[4]*.4;
 if(h.heal>=1){hp=Math.min(100,hp+Math.floor(h.heal));h.heal%=1}
 }
 for(let i of [1,2]){
 const g=shells[i];g.visible=g.userData[1].visible=g.userData[-1].visible=h.suit===i
 }
 if(!home&&lodge.open)lodge.close()
}
function radiusNow(){return 64+12*heritage.rank[0]}
function detected(){return !home&&!!hp&&!enclosed&&!!realm&&(state==='flash'||state==='open')&&hypot(x-beacon.position.x,z-beacon.position.z)<=radiusNow()}
function heading(){
 let a=yaw+Math.atan2(beacon.position.x-x,z-beacon.position.z);
 return Math.atan2(sin(a),cos(a))
}
const lodge=document.createElement('dialog'),dial=document.createElement('div'),post=document.createElement('button'),kit=document.createElement('div'),etch=document.createElement('style');
lodge.id='lodge';dial.id='needle';post.id='guild';kit.id='coat';
document.head.append(etch);document.body.append(lodge);
document.querySelector('#onyx').append(dial,post,kit);
post.textContent='N　 Наследие';post.onclick=showLodge;
dial.innerHTML='<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="31" stroke="#fff8" stroke-dasharray="1 5.087"/><path d="M36 2L40 6L44 2" /><g><path fill="currentColor" stroke="none" d="M40 10L49 46L40 39L31 46Z"/><path d="M35 45L40 63L45 45"/></g></svg><small></small>';
etch.textContent=`
#onyx #needle, #onyx #guild{position:absolute;top:1.3vh;left:50%;transform:translateX(-50%);color:#ffdc94;text-align:center}
#onyx #guild{top:4vh;border-bottom:1px solid #efcc84;letter-spacing:.08em}
#onyx #needle svg{width:clamp(52px,9vh,92px);height:auto;display:block;margin:auto;background:radial-gradient(#12131bb3,transparent 69%)}
#onyx #needle small,#coat{font:600 11px Arial;letter-spacing:.1em;color:#ffe3a5}
#coat{position:absolute;left:var(--edge);top:calc(var(--edge) + 3.5em)}
#lodge{width:min(960px,94vw);max-height:92vh;overflow:auto;box-sizing:border-box;margin:auto;padding:clamp(14px,3vw,40px);background:linear-gradient(120deg,#182126f7,#11171af7);color:#fff6df;border:0;border-top:2px solid #ffc676;font:clamp(12px,1.12vw,17px) Arial}
#lodge::backdrop{background:#06090cb8}
#lodge section{display:grid;grid-template-columns:1.5fr 1fr;gap:4vw}
#lodge h2{font:1.8em Georgia;margin:.3em 0}
#lodge h3{color:#ffd48b;font-size:.86em;letter-spacing:.18em}
#lodge button{position:static!important;display:block!important;background:none;border:none;border-bottom:1px solid #aec7c531;padding:.85em 0;cursor:pointer;color:inherit;width:100%;text-align:left;font:inherit;border-radius:0;box-shadow:none}
#lodge button b{float:right;color:#ffda95}
#lodge small{display:block;color:#b3dcd7;margin-top:.36em;font-size:.9em}
#lodge button:disabled{opacity:.63;cursor:default}
#lodge button[data-action="exit"]{float:right;width:auto;color:#ffdc94}
@media(max-width:670px){#lodge section{display:block}#onyx #guild{top:12vh}#onyx #needle{top:11vh}}
`;
function bearingUI(){
 post.hidden=!home;dial.hidden=!!home||enclosed||!hp||!!crossing;
 kit.textContent=[heritage.suit?coats[heritage.suit]+'  '+heritage.dur+'/'+lifeMax[heritage.suit]:'',heritage.scroll?'Чертёж · донеси в приют':''].filter(Boolean).join('   /   ');
 if(dial.hidden)return;
 const jam=heritage.jam,ok=detected(),angle=ok?heading():0;
 const arrow=dial.querySelector('g');
 arrow.style.visibility=ok||jam?'visible':'hidden';
 arrow.setAttribute('transform','rotate('+((angle+jam*pi*(reduced?1:3))*180/pi)+' 40 40)');
 dial.style.color=jam?'#91efff':ok?'#ffda83':'#d5cab7';
 dial.lastChild.textContent=jam?'РАЗРЯД':ok?'':'ПОИСК'
}
const branches=['Чутьё','Тихий шаг','Трофеи','Поток','Живучесть'];
function effect(i,n){return [64+n*12+' м','−'+12*n+'%',2+n+' шт.','+'+(1+.5*n)+'/с','+'+(n*.4).toFixed(1)+'/с'][i]}
function choices(){
 const h=heritage;
 const rows=h.rank.map((n,i)=>[branches[i]+'　'+n+'/3',['Радиус сигнала','Шум действий','Ткань и припасы','Мана в разломе','После 6 с без урона'][i]+'　'+effect(i,n)+(n<3?' → '+effect(i,n+1):''),[1,3,6][n]||0,0,()=>h.rank[i]++]);
 for(let i of [1,2]){
 const known=h.recipes&(1<<(i-1)),same=i===h.suit;
 rows.push([coats[i],known?(same?'Починить':'Создать и надеть')+' · '+100*wardRate[i]+'% · '+lifeMax[i]+' защиты':'Доставьте чертёж из сундука',!known||same&&h.dur===lifeMax[i]?0:same?1:i*2-1,same?0:i,()=>{h.suit=i;h.dur=lifeMax[i]}])
 }
 return rows
}
function showLodge(){
 if(!home||!hp||obsidian.paused||book.open||bagPanel.open)return;
 keys.clear();release();if(document.pointerLockElement)document.exitPointerLock();
 const rows=choices().map(([title,desc,c,f],i)=>'<button data-action="'+i+'" '+(!c||c>stock||f>fabricHeld?'disabled':'')+'><b>'+(c?c+' прип.'+(f?' + '+f+' тк.':''):'')+'</b>'+title+'<small>'+desc+'</small></button>');
 lodge.innerHTML='<button data-action="exit">Закрыть　Esc</button><h3>СКАЛЬНЫЙ ПРИЮТ　 /　 N</h3><h2>Наследие добытчика</h2>Склад　 '+stock+' припасов　 /　 '+fabricHeld+' ткани<section><div><h3>НАВЫКИ</h3>'+rows.slice(0,5).join('')+'</div><div><h3>ДОСПЕХИ</h3>'+rows.slice(5).join('')+'<p>'+coats[heritage.suit]+'　'+(heritage.dur||'')+'</p><small>Новый комплект заменяет старый. При гибели теряется броня, рецепт остаётся.</small><p>Сдайте добычу у склада слева на F.</p></div></section>';
 if(!lodge.open)lodge.showModal()
}
lodge.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.action==='exit')return lodge.close();
 if(!home||!hp||!lodge.open)return;
 const [,,c,f,buy]=choices()[+b.dataset.action];if(!c||stock<c||fabricHeld<f)return;
 const old=JSON.stringify(heritage);stock-=c;fabricHeld-=f;buy();
 if(!save()){stock+=c;fabricHeld+=f;heritage=JSON.parse(old)}
 showLodge();lodge.querySelector('[data-action="'+b.dataset.action+'"]').focus()
}
