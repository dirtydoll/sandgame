'use strict';
const hud=document.querySelector('#hud'),act=document.querySelector('#action');
const gauze=finish(0xf5dfb2,rust),old=finish(0xb59368,rust),amber=new T.MeshBasicMaterial({color:0xff9b35});
function piece(parent,g,m,x,y,z){
 let o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
}
function mummy(){
 let body=new T.Group();site.add(body);
 function wrap(x,y,z,r,h,m,tilt=0){
 let o=piece(body,new T.CylinderGeometry(r*.94,r,h,7),m,x,y,z);o.rotation.z=tilt;return o
 }
 for(let s of [-1,1]){
 wrap(.137*s,.43,0,.108,.78,old,.06*s);
 wrap(.137*s,.34,0,.116,.22,gauze,-.09*s);
 let arm=wrap(.32*s,1.18,.24,.082,.71,gauze);arm.rotation.x=-1.24;
 wrap(.32*s,1.08,.57,.084,.19,old).rotation.x=-1.24
 }
 for(let i=0;i<6;i++)wrap(0,.78+i*.117,0,.241+.034*cos(i*1.24),.16,i%2?gauze:old,.14*sin(i*2));
 wrap(0,1.59,0,.185,.39,gauze,-.1);
 wrap(0,1.62,0,.196,.096,dark,.02);wrap(.018,1.76,0,.182,.123,old,-.15);
 for(let s of [-1,1])piece(body,new T.BoxGeometry(.046,.025,.04),amber,s*.063,1.62,.166);
 return {body,hp:2}
}
const enemies=[mummy(),mummy()];
const supplies=[[-3.14,.86,-1.81],[-5.42,.09,1.12],[.67,.1,-.77]].map(([x,y,z])=>{
 let obj=new T.Group();obj.position.set(x,y,z);site.add(obj);
 piece(obj,new T.BoxGeometry(.81,.46,.52),old,0,.23,0);
 for(let s of [-1,1])piece(obj,new T.BoxGeometry(.059,.48,.55),gold,s*.28,.24,0);
 piece(obj,new T.BoxGeometry(.126,.15,.59),amber,0,.34,0);
 let glow=piece(obj,new T.OctahedronGeometry(.088),bulb,0,.57,0);return {obj,glow}
});
for(let j=3;j<8;j++){
 let obj=supplies[1].obj.clone();site.add(obj);obj.visible=false;supplies.push({obj,glow:obj.children.at(-1)})
}
let flareCanvas=document.createElement('canvas');flareCanvas.width=flareCanvas.height=256;
let brush=flareCanvas.getContext('2d'),grad=brush.createRadialGradient(128,128,0,128,128,128);
for(let [f,c] of [[0,'#fff'],[.096,'#ffdc7a'],[.19,'#ff8815bd'],[.53,'#e367002f'],[1,'#ff610000']])grad.addColorStop(f,c);
brush.fillStyle=grad;brush.fillRect(0,0,256,256);
const beacon=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(flareCanvas),blending:T.AdditiveBlending,depthWrite:false,depthTest:true,fog:false}));
scene.add(beacon);beacon.visible=false;beacon.renderOrder=9;
let state='wait',remaining=4,visited=false,inside=false,hp=100,loot=0,attackCD=0,hurtCD=0,round=0,note='',noticeTime=0,nearest;
function local(a,b){
 let dx=a-centerX,dz=b-centerZ;
 return [dx*cos(rotation)-dz*sin(rotation),dz*cos(rotation)+dx*sin(rotation)]
}
function tell(msg,sec=1.6){note=msg;noticeTime=sec}
function signal(){if(home)return;resetRift();
 if(state==="wait"&&hypot(x-centerX,z-centerZ)<(kind>=9?45:kind===6?39:24))oldPad=[centerX,centerZ,base,kind];
 round++;rotation=yaw;
 kind=9+(round-1)%3000;prepare(kind);
 attachLayout();createRealm(((campaign+Math.imul(round,0x9e3779b1))>>>0)||1);
 let roll=Math.imul(realm.seed,1664525)>>>0;
 let range=57+((roll>>>9)%28),skew=((roll>>>5)%37)-18;
 if(abs(skew)<7)skew=skew<0?-7:7;
 if(kind<9&&kind!==6&&round>1&&hypot(x-range*sin(yaw)-centerX,z-range*cos(yaw)-centerZ)<19)range=33;
 if(home){
 let gap=kind>=9||home.kind>=9?94:kind===6||home.kind===6?80:46;
 let front=(x-home.x)*sin(yaw)+(z-home.z)*cos(yaw);
 if(hypot(x-range*sin(yaw)+2.2*cos(yaw)-home.x,z-range*cos(yaw)-2.2*sin(yaw)-home.z)<gap)range=front+gap+3
 }
 centerX=x-range*sin(yaw)+(2.2+skew)*cos(yaw);centerZ=z-range*cos(yaw)-(2.2+skew)*sin(yaw);
 base=terrain(centerX,centerZ)+3.55;
 site.position.set(centerX,base,centerZ);site.rotation.y=rotation;
 sun.target.position.copy(site.position);scene.add(sun.target);
 sun.position.copy(site.position).add(new V(-42,27,27));
 recenter(x,z,true);
 beacon.position.set(centerX-2.2*cos(rotation)+7.15*sin(rotation),Math.max(base+5.1,height(x,z)+4.6),centerZ+2.2*sin(rotation)+7.15*cos(rotation));beacon.visible=detected();
 resetPulse();state='flash';remaining=3.4;visited=false;
 noticeTime=0;showPulse();save()
}
function retire(){resetCombat();
 site.visible=beacon.visible=false;renderer.shadowMap.needsUpdate=true;
 resetPulse();state='wait';showPulse();remaining=8;visited=false;nearest=null;tell('Место исчезло');save()
}
function trigger(){
 if(hp<=0){reset();return}
 if(state==='wait'){signal();return}
 beginWarning()
}
function interact(){let gate=gateIndex();if(gate>=0)return crossingRequest(gate);if(channel){retreatCancel();return}if(hp&&home){if(vaultRange())return bindOrRest();if(nearBench())return toggleBook();return}
 if(hp<=0){reset();return}
 if(picking)return;
 let d=nearDrop();if(d){gather(d);return}
 nearest=reachableCache();
 if(nearest&&nearest.visible){
 openCache();return
 }
 strike()
}
function strike(){if(home)return;retreatCancel();cancelPick();runeCast()}
function nearbyHostiles(a,b){
 let live=enemies.filter(e=>e.hp),near=live.filter(e=>e.body.visible&&hypot(e.body.position.x-a,e.body.position.z-b)<5&&lineOpen(e.body.position,a,b,elevation([a,b],kind)+castHeight));
 return near.slice(0,2).map(e=>e.title+' '+e.hp).concat('Осталось '+live.length).join(' · ')
}
function encounter(dt){
 if(hp<=0){
 if(state==='feed')listen(dt);
 hud.textContent='Здоровье 0　·　Припасы '+loot;hint.hidden=false;
 hint.textContent=(consumed?'Червь поглотил здание · вещи потеряны':'Поражение · вещи потеряны')+(mobile?' · нажми «Заново»':' · R — возродиться');
 act.textContent='Заново';return
 }
 attackCD-=dt;hurtCD-=dt;noticeTime-=dt;
 let [a,b]=local(x,z),range=hypot(a,b);
 inside=state!=="feed"&&site.visible&&(atlas(kind)?enclosed:inRoom([a,b]));
 atHome=!!home&&inRoom(coords(x,z,home),home.kind);
 pocketStep(dt);listen(dt);compass();workUI();if(!hp){encounter(0);return}
 if(!home&&state==='wait'&&remaining<=0){signal();[a,b]=local(x,z);range=hypot(a,b)}
 
 if(state==='feed'){
 hint.hidden=noticeTime<=0;hint.textContent=note;hud.textContent='♥ '+hp+'　 Рюкзак '+weight()+'/'+capacity();return
 }
 if(state!=='wait'){
 let pulse=reduced?.8:.75+.25*sin(t*2.08);
 let life=state==='flash'?smooth(0,.64,3.4-remaining):warned?smooth(0,7,remaining):1;
 beacon.visible=detected()&&range>11&&life>0;
 beacon.scale.setScalar(Math.max(2,range*(.084+.023*pulse)));
 beacon.material.opacity=life*smooth(11,20,range)*pulse;
 if(!site.visible){site.visible=true;renderer.shadowMap.needsUpdate=true}
 }
 
 if(inside)visited=true;
 nearest=reachableCache();
 if(site.visible){
 for(let [i,{glow}] of supplies.entries()){if(!supplies[i].obj.visible)continue;
 glow.rotation.y=t*2;glow.position.y=.56+.065*sin(3*t);
 if(i===2){glow.material=hasStaff?bulb:amber;glow.scale.y=hasStaff?1:1.85}
 }
 enclosed&&fightStep(dt,a,b)
 }
 const status='♥ '+hp+'　 Рюкзак '+weight()+'/'+capacity()+'　 Доски '+boards+' · Ткань '+cloth+' · Запасы '+loot+(tool?' · Гвоздодёр':'');
 if(hud.textContent!==status)hud.textContent=status;
 hud.style.color=hurtCD>.12?'#ff8b67':'ivory';
 const drop=nearDrop();
 const msg=picking?'':drop?(mobile?'':"E · ")+itemNames[drop.type]+' × '+drop.n+(drop.type<3&&!fits([boards,cloth,loot][drop.type])?' · нет места':''):nearest?(mobile?'Вскрыть сундук':'E · вскрыть сундук за 3 с'):noticeTime>0?note:
 inside&&enemies.some(e=>e.hp)?nearbyHostiles(a,b)+(mobile?'':' · ЛКМ или J'):
 t<3.8?(mobile?'Слева ходьба · справа обзор':'Щелчок — мышь　 WASD — ходьба　 Esc — курсор'):'';
 hint.hidden=!msg;if(msg&&hint.textContent!==msg)hint.textContent=msg;
 act.textContent=home?(nearBench()?'Руны':'Склад'):drop?'Взять':nearest?'Вскрыть':'Магия';
 document.querySelector('#aim').style.transform=attackCD>.10?'scale(2.4)':''
}
act.onclick=interact;
