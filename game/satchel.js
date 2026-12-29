'use strict';
const bundleLimit=5,itemNames=['Доски','Ткань','Припасы','Печать солнца','Янтарный посох',...incantations.slice(1),'Мана','Чертёж · чешуя','Чертёж · панцирь'];
function stackSlots(n){return Math.ceil(n/bundleLimit)}
function weight(){return stackSlots(boards)+stackSlots(cloth)+stackSlots(loot)}
function fits(n){return Math.max(0,bundleLimit*(capacity()-weight()+stackSlots(n))-n)}
function chestIndex(p){
 if(!p)return 1;
 const options=p.targets.map((id,n)=>[p.by[id],n?n+2:1]).filter(([r])=>p.north||r.f!==0);
 return options[(Math.imul(p.instance||p.id,1103515245)>>>8)%options.length][1]
}
let cargo=null,picking=null;
const chestShell=new T.Group();
for(let s of [-1,1]){
 piece(chestShell,new T.BoxGeometry(.81,.26,.054),timber,0,.14,s*.234);
 piece(chestShell,new T.BoxGeometry(.054,.28,.48),edge,s*.38,.14,0);
 for(let v of [-1,1])piece(chestShell,new T.BoxGeometry(.04,.29,.071),gold,v*.31,.14,s*.233)
}
piece(chestShell,new T.BoxGeometry(.79,.06,.49),edge,0,.028,0);
const lid=new T.Group();chestShell.add(lid);lid.position.set(0,.269,.235);lid.rotation.x=1.68;
piece(lid,new T.BoxGeometry(.812,.066,.49),timber,0,0,-.24);
for(let s of [-1,1])piece(lid,new T.BoxGeometry(.048,.085,.5),gold,s*.31,0,-.24);

function freshCargo(k,id,old){
 let p=atlas(k),i=chestIndex(p),data={id:'place-'+id,slot:i,drops:[]};
 if(!old&&p){
 for(let f of p.north?[0]:[0,1,-1]){
 let room=p.rooms.slice().sort((a,b)=>((a.i*19+a.j*71+p.instance)%103)-((b.i*19+b.j*71+p.instance)%103)).find(r=>r.f===f&&r.id!==p.targets[i===1?0:i-2]&&r.id!=='0/0/0'&&r.id!=='-1/1/0');
 if(room)data.drops.push({id:data.id+'/floor/'+f,type:(k+f)&1,n:1,a:room.x+.88,b:room.z-.44,y:f*H+.14})
 }}
 if(p?.bonus&&!old){const r=p.by[p.bonus];data.drops.push({id:data.id+'/cache',type:2,n:3,a:r.x-.92,b:r.z+.6,y:r.f*H+.15},{id:data.id+'/crystal',type:8,n:150,a:r.x+.98,b:r.z+.6,y:r.f*H+.15})}
 return data
}
function adoptCargo(data){
 if(!data||data.cargo)return;
 data.cargo=freshCargo(data.kind,data.id||data.kind,true);
 data.left=data.left.map((v,i)=>!!v&&i===data.cargo.slot)
}
const dropRoots=[new T.Group(),new T.Group()],models=[];
site.add(dropRoots[0]);
const canvasTan=new T.MeshStandardMaterial({color:0x38adab,roughness:.94,map:weave}),shine=new T.MeshStandardMaterial({color:0xffcb62,metalness:.44,emissive:0xa75609});
function lootModel(i){
 if(models[i])return models[i].clone();
 let g=new T.Group();
 let box=(x,y,z,w,h,d,m)=>piece(g,new T.BoxGeometry(w,h,d),m,x,y,z);
 let bar=(x,y,z,r,h,m)=>piece(g,new T.CylinderGeometry(r,r,h,16),m,x,y,z);
 if(i===0){
 for(let j=0;j<3;j++)box(0,.048+j*.078,0,.62,.076,.21,timber).rotation.y=j*.085;
 for(let s of [-1,1])box(.17*s,.124,0,.036,.252,.238,edge)
 }else if(i===1){
 for(let j=0;j<3;j++)box(0,.047+j*.085,0,.37,.082,.28,canvasTan).rotation.y=-.08*j;
 box(0,.13,0,.052,.27,.32,gold)
 }else if(i===2){
 bar(0,.17,0,.158,.32,edge);bar(0,.35,0,.105,.067,timber);bar(0,.251,0,.165,.038,gold)
 }else if(i===3){
 piece(g,new T.TorusGeometry(.158,.029,8,32),shine,0,.29,0);
 piece(g,new T.OctahedronGeometry(.106),amber,0,.29,0);
 for(let j=0;j<8;j++){let a=j*pi/4;box(.214*sin(a),.29+.214*cos(a),0,.046,.091,.044,shine).rotation.z=-a}
  }else if(i>=9){
 let vellum=new T.MeshStandardMaterial({color:0xffe2ac,roughness:.84});
 box(0,.245,0,.36,.4,.024,vellum);
 for(let side of [-1,1])bar(0,.245+side*.198,0,.042,.46,vellum).rotation.z=pi/2;
 for(let j=0;j<4;j++)box(0,.165+j*.06,.019,.14+j*.03,.036,.012,i===9?canvasTan:edge);
 piece(g,new T.TorusGeometry(.12,.014,6,24),shine,0,.61,0);
 box(0,.61,0,.082,.082,.048,shine).rotation.z=pi/4
 }else if(i===8){
 piece(g,new T.OctahedronGeometry(.18),mineral,0,.38,0).scale.y=1.74;
 let glow=new T.MeshBasicMaterial({color:0x72fff6});
 for(let j of [-1,1])piece(g,new T.TorusGeometry(.237,.014,6,28),glow,0,.38,0).rotation.x=j*.96;
 piece(g,new T.OctahedronGeometry(.064),glow,0,.77,0)
 }else if(i===4){
 bar(0,.568,0,.032,1.12,edge);bar(0,1.06,0,.052,.16,shine);
 piece(g,new T.OctahedronGeometry(.11),amber,0,1.22,0).scale.y=1.56;
 for(let s of [-1,1])bar(.10*s,1.17,0,.018,.25,shine).rotation.z=-.45*s
 }else{
 let mat=new T.MeshStandardMaterial({color:pigments[i-4],emissive:pigments[i-4],emissiveIntensity:.42});
 piece(g,new T.OctahedronGeometry(.152),mat,0,.24,0).scale.y=1.4;
 piece(g,new T.TorusGeometry(.165,.015,6,16),shine,0,.24,0).rotation.x=1.28
 }
 models[i]=g;return g.clone()
}
function drawDrops(isHome){
 let root=dropRoots[+isHome],data=isHome?home?.cargo:cargo;
 root.clear();if(!data)return;
 if(isHome&&root.parent!==house)house.add(root);
 if(data.opened){
 let shell=chestShell.clone();shell.position.fromArray(data.opened);shell.name='opened';root.add(shell)
 }
 for(let d of data.drops){
 let o=lootModel(d.type);o.position.set(d.a,d.y,d.b);o.userData.item=d;root.add(o)
 }
}
function nearDrop(){
 let room=currentRoom();if(!room)return;
 let [[a,b],,h]=room,k=h?home.kind:kind,choice,best=1e3;
 for(let o of dropRoots[+h].children){
 if(!o.userData.item)continue;let d=o.userData.item,r=hypot(a-d.a,b-d.b);
 if(r>1.76||abs(elevation([a,b],k)-d.y)>.61||!canTouch(a,b,d.a,d.b,d.y+.34,k))continue;
 let blocked=d.type===8&&mana>=manaCap||d.type<3&&!fits([boards,cloth,loot][d.type]);
 let rank=r+(blocked?20:d.type<3?4:0);
 if(rank<best){best=rank;choice=d}
 }
 return choice
}
function gather(d){
 const h=currentRoom()?.[2],data=h?home.cargo:cargo;
 if(!data?.drops.includes(d))return;
 let old=[boards,cloth,loot,charm,hasStaff,knownRunes,mana,heritage.scroll],n=d.n;
 if(d.type<3){
 n=Math.min(n,fits(old[d.type]));if(!n)return tell('Рюкзак полон · предмет остался на земле');
 if(!d.type)boards+=n;else if(d.type===1)cloth+=n;else loot+=n
 }else if(d.type===3){if(home||pocket||charm)return;charm=true}
 else if(d.type===8){n=Math.min(manaCap-mana,d.n);if(!n)return tell('Мана полна');mana+=n}
 else if(d.type>=9)heritage.scroll|=1<<(d.type-9);else if(d.type===4)hasStaff=true;
 else knownRunes|=1<<(d.type-4);
 let index=data.drops.indexOf(d);d.n-=n;if(!d.n)data.drops.splice(index,1);
 if(!save()){
 [boards,cloth,loot,charm,hasStaff,knownRunes,mana,heritage.scroll]=old;
 if(!d.n)data.drops.splice(index,0,d);d.n+=n;return
 }
 if(d.type===2)hp=Math.min(100,hp+12);
 equipUI();drawDrops(h);tell(itemNames[d.type]+'  +'+n+(d.n?' · осталось '+d.n:''),.8)
}
function openCache(){
 if(channel||picking||airborne||rushTime>0||!nearest||!hp)return;
 let h=currentRoom()[2];picking={h,o:nearest,x,z,elapsed:0,health:hp};
 noticeTime=0
}
function spill({h,o}){
 const data=h?home.cargo:cargo,slot=data.slot;
 if(!o.visible||o!==reachableCache())return;
 let goods=[];
 
 if(!hasStaff)goods.push(4);
 let page=[1,2,3].find(i=>!(knownRunes>>i&1));
 if(page)goods.push(4+page);
 goods.push(1,2);
 if((realm.seed%4===3||round%4===0)&&heritage.recipes!==3&&!heritage.scroll)goods.push(heritage.recipes===1?10:9);
 const p=o.position,prior=data.drops.length;
 let offsets=[[0,-.54],[-.59,-.19],[.56,-.17],[-.53,-.74],[.43,-.75]];
 for(let [j,type] of goods.entries()){
 let [u,v]=offsets[j],a=p.x+u,b=p.z+v,k=h?home.kind:kind;
 if(!inRoom([a,b],k)||!canTouch(p.x,p.z,a,b,p.y+.4,k)){a=p.x;b=p.z}
 data.drops.push({id:data.id+'/chest/'+type,type,n:type<3?2+heritage.rank[2]:1,a,b,y:elevation([a,b],k)+.148})
 }
 data.opened=p.toArray();o.visible=false;if(h)home.left[slot]=false;
 if(!save()){delete data.opened;o.visible=true;if(h)home.left[slot]=true;data.drops.length=prior;return}
 drawDrops(h);let shell=dropRoots[+h].getObjectByName('opened');shell.userData.start=t;nearest=null;disturb(.32);tell('Замок открыт · подберите добычу',1)
}
function cancelPick(){
 if(!picking)return;
 picking=null;lockHud.hidden=true;tell('Вскрытие прервано',.95)
}
function cargoStep(dt){
 if(picking){
 let r=picking;
 if(!hp||keys.has("KeyW")||keys.has("KeyS")||keys.has("KeyA")||keys.has("KeyD")||airborne||rushTime>0||hp<r.health||r.o!==reachableCache()||hypot(x-r.x,z-r.z)>.3||state==='feed'&&!r.h)cancelPick();
 else{
 r.elapsed+=dt;
 if(r.elapsed>=3-1e-7){picking=null;spill(r)}
 else{lockHud.firstChild.textContent='Вскрытие   '+(Math.floor(r.elapsed*10+.00001)/10).toFixed(1).replace('.',',')+' / 3 с';lockHud.lastChild.style.width=(100*r.elapsed/3)+'%'}
 }}
 lockHud.hidden=!picking;
 for(let [i,root] of dropRoots.entries()){
 if(!root.parent||!root.parent.visible||i&&!home)continue;
 let [a,b]=i?coords(x,z,home):local(x,z);
 for(let obj of root.children){
 let d=obj.userData.item;if(!d){obj.visible=abs(obj.position.y-deck*H)<.62;if(obj.userData.start!==undefined)obj.children.at(-1).rotation.x=1.68*smooth(0,.42,t-obj.userData.start);continue}
 obj.visible=abs(d.y-deck*H)<.65&&hypot(d.a-a,d.b-b)<20;
 if(obj.visible&&d.type>=3)obj.rotation.y=d.type===3?yaw-(i?home.r:rotation):t*.73
 }}
 if(bagPanel.open&&(!hp||state==='feed'&&showBreach))bagPanel.close();
 if(bagPanel.open)showBag()
}
const bagPanel=document.createElement('dialog'),bagToggle=document.createElement('button'),lockHud=document.createElement('div'),redVeil=document.createElement('div');
bagPanel.id='bagPanel';redVeil.id='redVeil';bagToggle.textContent=mobile?'Рюкзак':'Рюкзак · I';lockHud.id='lockHud';lockHud.hidden=true;lockHud.innerHTML='<span></span><div></div>';
document.querySelector('#effects').append(bagToggle);
document.body.append(redVeil,lockHud,bagPanel);
const bagCss=document.createElement('style');document.head.append(bagCss);
bagCss.textContent=`
@media(min-width:821px) and (pointer:fine){
 #effects{max-width:51%;gap:4px}
 #effects button{font-size:11px;padding:6px 8px}
 #dash{bottom:94px}
 #hint{bottom:22%}
 #runeHud{right:174px}
}
@media(max-height:520px) and (min-width:821px){#runeHud{right:178px}}
@media(max-width:610px){#effects{top:102px;max-width:40vw}#effects button{padding:5px;font-size:10px}}
#alarm,#gauge{padding-bottom:5px;background:linear-gradient(to right,var(--bar) var(--fill),#ffffff29 var(--fill)) bottom / 100% 3px no-repeat;min-width:86px;font-variant-numeric:tabular-nums}
#alarm{--bar:#ff3838;color:#ffae9e!important}#gauge{--bar:#9ee2cf}
#alarm.counting{padding-bottom:6px;color:white!important;background-color:#91211ecf}
#sense{z-index:4}
#redVeil{position:fixed;inset:0;background:radial-gradient(ellipse,#ec141425 12%,#df10105c 75%,#b500009b);opacity:0;transition:opacity .65s;pointer-events:none;z-index:1}
#lockHud{position:fixed;bottom:24%;left:50%;transform:translateX(-50%);background:#181812da;border:1px solid #e6bc786b;color:#ffe9bc;width:210px;text-align:center;font:15px system-ui;padding-top:9px;z-index:4;pointer-events:none}
#lockHud div{height:4px;margin-top:9px;background:#ffc266}
#bagPanel{color:#f9e9ce;background:linear-gradient(125deg,#2d261ffc,#13191afc);border:1px solid #cfad72;width:min(540px,93vw);max-height:79vh;overflow:auto;padding:20px 23px;font:14px system-ui;box-shadow:0 15px 50px #0007;border-radius:7px}
#bagPanel,#bagPanel *{touch-action:pan-y}
#bagPanel::backdrop{background:#0f101141}
#bagPanel h2{font:26px Georgia;margin:0 0 7px}
#bagPanel button{position:static;float:right;padding:7px 11px}
#bagPanel section{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:14px 0}
#bagPanel article{height:89px;border:1px solid #ffe7b222;border-radius:4px;background:#0d121259;position:relative;text-align:center;color:#beac91;font-size:12px}
#bagPanel article.full{background:linear-gradient(160deg,#6a513750,#1f1c19);border-color:#b49360aa;color:#fff1ce}
#bagPanel article span{position:absolute;top:6px;left:7px;color:#c5b1979e;font:11px system-ui}
#bagPanel svg{display:block;width:54px;height:49px;margin:10px auto 4px}
#bagPanel p{margin:9px 0;color:#d8bc8e;line-height:1.55}
#bagPanel aside{background:#13131588;border-left:3px solid #d9a762;padding:9px 12px;line-height:1.65}
#bagPanel footer{color:#eec46b;min-height:20px;margin-top:10px}
@media(max-width:520px),(max-height:500px){#bagPanel{padding:12px;font-size:12px}#bagPanel article{height:68px;font-size:10px}#bagPanel svg{height:32px;width:40px}}
`;
const bagArt=['<g transform="rotate(-28 30 30)" fill="#bf8653" stroke="#764727"><rect x="5" y="15" width="50" height="10"/><rect x="5" y="26" width="50" height="10"/><rect x="5" y="37" width="50" height="10"/><path d="M15 14v34M44 14v34" stroke="#ffdd94" stroke-width="4"/></g>','<path d="M4 39l12-26 38 5-6 28z" fill="#488d87"/><path d="M4 39l6-18 40 5-2 20z" fill="#75b8af"/><path d="M32 16l-9 27" stroke="#e5be73" stroke-width="5"/>','<path d="M20 8h20l-3 10q16 10 6 32H17q-10-22 6-32z" fill="#b97443"/><path d="M16 30h28M19 14h22" stroke="#f7c880" stroke-width="5"/>'];
let bagKey='';
function showBag(){
 let key=[boards,cloth,loot,large,hasStaff,tool,charm,knownRunes,atHome,stock,planksHeld,fabricHeld].join();
 if(key!==bagKey){
 bagKey=key;let cells=[],special=['Палочка · '+schools[attune]];
 for(let [i,total] of [boards,cloth,loot].entries())for(let n=total;n>0;n-=bundleLimit)cells.push('<svg viewBox="0 0 60 60">'+bagArt[i]+'</svg>'+itemNames[i]+' × '+Math.min(bundleLimit,n));
 if(charm)special.push(itemNames[3]);if(hasStaff)special.push(itemNames[4]);if(tool)special.push('Гвоздодёр');
 for(let i=1;i<=3;i++)if(knownRunes>>i&1)special.push(incantations[i]);
 bagPanel.innerHTML='<button>Закрыть ×</button><h2>Рюкзак　'+weight()+' / '+capacity()+'</h2><p>До 5 в ячейке · время идёт</p><section>'+Array.from({length:capacity()},(_,j)=>'<article class="'+(cells[j]?'full':'')+'"><span>'+(j+1)+'</span>'+(cells[j]||'')+'</article>').join('')+'</section><p>Снаряжение и руны · вне ячеек</p><aside>'+special.join('　·　')+'</aside>'+(atHome?'<p>Склад　'+planksHeld+' дос.　'+fabricHeld+' тк.　'+stock+' прип.</p>':'')+'<footer></footer>';
 bagPanel.querySelector('button').onclick=()=>bagPanel.close()
 }
 bagPanel.querySelector('footer').textContent='♥ '+hp+'　Мана '+mana+'　'+gauge.textContent+'　'+alarm.textContent;
 bagPanel.querySelector('footer').style.color=warned?'#ff7871':'#eec46b'
}
function toggleBag(){
 if(bagPanel.open){bagPanel.close();return}
 if(!hp||book.open||showBreach&&state==='feed')return;
 if(document.pointerLockElement)document.exitPointerLock();
 keys.clear();release();paper.hidden=true;bagKey='';showBag();bagPanel.showModal()
}
bagToggle.onclick=toggleBag;
window.addEventListener('keydown',e=>{
 if(e.code==='KeyI'||bagPanel.open){
 if(!e.repeat&&e.code==='KeyI')toggleBag();
 if(e.code==='Escape'&&bagPanel.open){bagPanel.close();e.preventDefault()}
 e.stopImmediatePropagation()
 }
},true);
