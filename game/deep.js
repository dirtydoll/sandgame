'use strict';
let pocket=null,cooldown=0,entered=false,fade=0,clockSave=0,foot=0,burst=0,loud=0,quake=0;
const gauge=document.querySelector('#gauge'),alarm=document.querySelector('#alarm');
function digital(n){let s=Math.ceil(Math.max(n-1e-7,0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function pocketStep(dt){clockSave+=dt;if(clockSave>=1){clockSave%=1;save()}}
function disturb(power){if(!atHome)burst=Math.max(burst,power)}
const warningSeconds=20,noiseBudget=10;
let spent=0;
let activity=0,warned=false;
function capacityTime(){return kind>=9&&kind%3!==2?120:kind===6?120:75}
function resetPulse(){spent=0;activity=0;warned=false;quake=0}
function beginWarning(){
 if(home||warned||state!=='open')return;
 spent=0;activity=capacityTime();warned=true;remaining=warningSeconds;
 tell('Червь близко · шум ускоряет отсчёт',4);
 showPulse();save()
}
function showPulse(){
 let danger=state==='feed'?1:activity/capacityTime();
 alarm.style.setProperty('--fill',100*danger+'%');gauge.style.setProperty('--fill',100*loud+'%');
 redVeil.style.opacity=warned?(reduced?.43:.58+.38*(1-remaining/20)):0;
 gauge.textContent='Шум мага '+Math.round(loud*100)+'%';
 alarm.textContent=state==='feed'?'Червь на поверхности':warned?'Червь '+digital(remaining)+'  ·  −'+spent.toFixed(1).replace('.',',')+' из 10 с':
 (state==='open'||state==='flash')?'Червь '+Math.min(99,Math.floor(100*danger+1e-8))+'%':'Червь —';
 alarm.classList.toggle('counting',warned);
 alarm.style.color=danger>=1?'#ffe6a2':'ivory'
}
function listen(dt){if(home){loud=burst=foot=0;showPulse();return}
 loud=Math.max(foot,burst)*(1-heritage.rank[1]*.12);burst*=Math.exp(-dt*1.72);
 if(state==='open'||state==='flash'){
 const nearby=enclosed||hypot(x-centerX,z-centerZ)<=(kind>=9||kind===6?36:22);
 if(warned){
 const rate=nearby&&!atHome?Math.min(1,1.8*loud):0;
 const extra=Math.min(noiseBudget-spent,rate*Math.min(dt,remaining/(1+rate)));
 spent=Math.min(noiseBudget,spent+extra);
 remaining-=dt+extra;
 if(remaining<=1e-7)swallow()
 }else{
 activity=Math.min(capacityTime(),activity+dt*(1+(!nearby||atHome?0:2.8*loud)));
 if(state==='flash'){remaining-=dt;if(remaining<=0){state='open';remaining=0}}
 if(activity>=capacityTime()-1e-7)beginWarning()
 }
 }else if(state==='feed'){
 remaining-=dt;
 if(remaining<=0){worm.visible=false;site.scale.setScalar(1);site.rotation.set(0,rotation,0);site.position.y=base;retire()}
 }else remaining-=dt;
 quake=state==='feed'?Math.sin(pi*Math.min(1,remaining/6)):warned?smooth(warningSeconds,0,remaining)*.28:0;
 if(atHome){quake=0;burst=0}
 showPulse()
}
let consumed=false,showBreach=false;
function swallowedView(){
 let scale=worm.scale.x;
 traveller.visible=footShadow.visible=fpHand.visible=sparks.visible=false;
 camera.position.set(10.2*scale,5.2*scale,(camera.aspect<1?24:10.8)*scale).applyAxisAngle(axisY,rotation).add(worm.position);
 camera.lookAt(worm.position.x,base+scale*4.25,worm.position.z);
 sky.position.copy(camera.position)
}
function swallow(){returnToShell();
 resetCombat();rushTime=0;resetPulse();state='feed';remaining=6;beacon.visible=false;nearest=null;
 // Fit a circular mouth over the projected diagonal, including ship or towers.
 let bounds=new T.Box3();
 for(let b of layouts[kind].solids)bounds.union(b);
 let size=bounds.getSize(new V()),mid=bounds.getCenter(new V());
 let scale=Math.max(2.45,1.12*hypot(size.x,size.z)/8.26);
 worm.scale.setScalar(scale);
 worm.position.set(mid.x,0,mid.z).applyAxisAngle(axisY,rotation).add(new V(centerX,base,centerZ));
 worm.rotation.y=rotation;worm.visible=true;
 enemies.forEach(e=>{e.hp=0;e.body.visible=false});
 consumed=(inside||enclosed)&&!atHome;resetRift();
 showBreach=consumed||(!atHome&&hypot(x-centerX,z-centerZ)<(kind>=9||kind===6?39:26));
 if(showBreach)keys.clear();
 if(consumed){
 boards=cloth=loot=0;
 hasStaff=useStaff=large=tool=charm=false;readRunes({libraryRunes});
 equipUI();
 hp=0;abandon();inside=false;keys.clear();release();boom=0;foot=burst=loud=0;
 if(document.pointerLockElement)document.exitPointerLock();
 swallowedView()
 }else if(!atHome)tell('Червь поглощает здание',3);
 save()
}
// Fixed pool of rolling thorn balls, no allocations when crossing a tile.
const thorns=[],twig=[];
for(let i=0;i<62;i++){
 let a=i*2.4,b=i*.93;
 for(let j=0;j<3;j++){
 let f=.12+j*.113;twig.push(cos(a)*cos(b)*f,sin(b)*f,sin(a)*cos(b)*f);
 a+=.31;b+=.29;f+=.118;twig.push(cos(a)*cos(b)*f,sin(b)*f,sin(a)*cos(b)*f)
 }
}
const thornGeo=new T.BufferGeometry();thornGeo.setAttribute('position',new T.Float32BufferAttribute(twig,3));
const thornMat=new T.LineBasicMaterial({color:0x57361e});
for(let i=0;i<17;i++){let o=new T.LineSegments(thornGeo,thornMat);scene.add(o);thorns.push(o)}
function windRoll(dt){
 if(home||enclosed)return;
 crackle.opacity=reduced?.81:.83+.14*sin(5*t);
 for(let [i,o] of thorns.entries()){
 let u=x+((i*8.43+wind.value*.55-x+22)%44+44)%44-22,v=z+((i*15.53+sin(t+i)-z+22)%44+44)%44-22;
 if((i===1||i===7||i===13)&&realm&&site.visible&&state!=='feed'){
 const index=(i-1)/6,offset=18+index*15,side=sin(t*.77+index*2.3)*6.5;
 u=centerX+(-2.2+side)*cos(rotation)+offset*sin(rotation);v=centerZ-(-2.2+side)*sin(rotation)+offset*cos(rotation)
 }
 let size=.78+.19*(i%4);
 o.visible=!(site.visible&&obstruction(local(u,v),kind)||inRoom(local(u,v))&&site.visible||home&&(inRoom(coords(u,v,home),home.kind)||obstruction(coords(u,v,home),home.kind)));
 o.position.set(u,height(u,v)+.37*size+.21*abs(sin(t*4+i)),v);
 o.rotation.set(.26*sin(t+i),i,-wind.value*1.34/size);o.scale.setScalar(size);touchStatic(o)
 }
 if(state==='feed')devour();
 if(!reduced&&quake>0){camera.rotation.z+=.009*quake*sin(t*23);camera.position.y+=.038*quake*sin(t*32)}
}
window.addEventListener('pagehide',()=>save());
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();last=undefined});

let airborne=false,airY=0,speedY=0,leap=0;
function groundAt(){return height(x,z)+floorAt(x,z)}
function landHero(){airborne=false;airY=groundAt();speedY=leap=0}
function jump(){if(crossing)return;
 if(!hp||airborne||rushTime>0||state==="feed"&&showBreach)return;
 airborne=true;airY=groundAt();speedY=5.1;disturb(.27)
}
function gravity(dt){
 if(!airborne)return;
 const g=groundAt();
 let roof=g+5;
 function cap([a,b],y,k){
 if(abs(a)>30||abs(b)>30)return;
 const dy=castLayout(k,a,g-y+stature,b,0,3,0,.105)*3;
 roof=Math.min(roof,g+dy)
 }
 if(home)cap(coords(x,z,home),home.y,home.kind);
 if(site.visible&&state!=='feed')cap(local(x,z),base,kind);
 airY+=speedY*dt-6.7*dt*dt;speedY-=13.4*dt;
 if(airY>roof){airY=roof;speedY=Math.min(0,speedY)}
 if(airY<=g+.00001&&speedY<=0){landHero();disturb(.38)}
 leap=Math.max(0,airY-g)
}
document.querySelector('#jump').onpointerdown=e=>{e.preventDefault();jump()};
