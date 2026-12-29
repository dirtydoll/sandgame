'use strict';
const refuge={kind:-1,x:0,y:0,z:0,r:0},vaultDoor=new T.Group(),mineral=new T.MeshStandardMaterial({color:0x4a968c,emissive:0x0c383b,flatShading:true,roughness:.28,metalness:.3});
function makeRefuge(){
 const solids=[],blocks=[],rock=relief('wall',0x877565,1.6),ashlar=relief('trim',0xc0a78b,1.32),floor=relief('floor',0xc1af94,1.44);
 const bins=new Map(),cube=new T.BoxGeometry(),crag=new T.DodecahedronGeometry(1,0),shard=new T.CylinderGeometry(.23,.49,1,5),obj=new T.Object3D();
 let rng=233;
 function r(){rng=Math.imul(48271,rng)>>>0;return (rng%1000)/1000}
 function put(m,x,y,z,a,b,c,angle=0,geo=cube){
 obj.position.set(x,y,z);obj.scale.set(a,b,c);obj.rotation.set(geo===crag?r()*.6:0,geo===crag?r()*6:0,angle);obj.updateMatrix();
 if(!bins.has(m))bins.set(m,new Map());let bin=bins.get(m);
 if(!bin.has(geo))bin.set(geo,[]);bin.get(geo).push(obj.matrix.clone())
 }
 function solid(a,b,w,d,h=7){
 blocks.push([a,b,w*.5+.29,d*.5+.29]);solids.push(new T.Box3(new V(a-w*.5,0,b-d*.5),new V(a+w*.5,h,b+d*.5)))
 }
 for(let j=-5;j<6;j++)for(let i=-5;i<5;i++)put(floor,i*1.25+.625,.045,j*1.19,1.244,.08,1.182);
 for(let s of [-1,1]){
 solid(s*6.3,0,.78,15);solid(s*3.96,-5.85,4.86,.94);
 for(let h=0;h<7;h++)for(let j=0;j<9;j++)put(rock,6.61*s,h*.91+.43,(j-4)*1.59+(h%2)*.79,1.37,.90,1.575);
 for(let i=0;i<29;i++){
 let a=4.9+r()*7;
 put(rock,s*a,r()*6,-8-r()*3,1.2+r()*2,3.3+r()*6,2.1,s*r()*.35,crag)
 }
 for(let j of [-4.6,-1.55,2.4,5.45]){
 solid(s*5.43,j,.83,.88);
 for(let h=0;h<7;h++)put(ashlar,s*5.43,h*.65+.37,j,.83,.64,.89);
 for(let h of [.25,3.68,4.43])put(gold,s*5.43,h,j,1.01,.2,1.04)
 }
 for(let j=0;j<8;j++)for(let i=0;i<4;i++)put(rock,s*(i*1.15+2.29),.44+j*.83,-5.96,1.14,.819,1.16);
 for(let h=0;h<5;h++)put(ashlar,s*1.76,h*.6+.33,-5.46,.63,.592,1.32);
 for(let j=0;j<13;j++){
 let u=s*(2.54+r()*2.15),v=-4.7+r()*.41,k=1.21+3*r();
 let width=.46+r()*.57,tilt=(r()-.5)*.55;
 put(mineral,u,k*.39,v,width,k,.73,tilt,shard);
 put(mineral,u-.505*k*sin(tilt),.39*k+.505*k*cos(tilt),v,width*.26,.29,.2,tilt,crag);
 put(rock,u,.24,v+.3,.68,.41+r()*.34,.68,0,crag)
 }
 solid(3.55*s,-4.44,2.74,1.23,3.4);
 for(let i=0;i<6;i++)put(rock,s*(6+r()*6),-2,-24-i*5,5,7+r()*13,5.6,s*.3,crag);
 for(let j of [-3.2,3.5]){
 put(iron,4.65*s,1.95,j,.18,.23,.21);
 put(bulb,4.65*s,2.27,j,.13,.57,.13);
 put(gold,4.65*s,2.64,j,.26,.11,.25)
 }
 for(let z of [-4.8,-1.5,2.4,5.45]){
 for(let i=0;i<11;i++){let a=(i+.5)*pi/22;put(ashlar,s*5.35*cos(a),4.12+2.46*sin(a),z,.46,.46+.31*sin(a),.59,s*Math.atan2(2.46*cos(a),5.35*sin(a))-pi/2)}
 }
 for(let j=0;j<9;j++)put(gold,s*1.14,.102,-5+j*1.2,.054,.018,1.18)
 }
 solid(0,6.11,14,1);
 for(let j=0;j<6;j++)for(let i=-5;i<6;i++)put(rock,i*1.32,.58+j*1.12,6.11,1.31,1.11,1);
 for(let i=0;i<17;i++){
 let a=(i+.5)*pi/17;put(i===8?gold:ashlar,1.77*cos(a),3+1.77*sin(a),-5.46,.33,i===8?.85:.65,1.32,a-pi/2)
 }
 for(let j=0;j<4;j++)put(rock,0,5.3+j*.76,-5.7,4.2,.75,1.2);
 put(rock,0,7.18,0,14,.76,14);
 for(let s of [-1,1]){
 let a=3.88*s;
 solid(a,0,1.87,1.18,1.2);
 put(ashlar,a,.18,0,2.22,.23,1.35);
 put(edge,a,.53,0,1.82,.62,.91);put(timber,a,.89,0,2.02,.13,1);
 for(let u of [-.69,.69])put(gold,a+u,.56,0,.081,.69,.95);
 if(s===-1){
 put(gold,a,.6,.47,.2,.21,.07);put(timber,a,1.115,0,1.65,.29,.78);
 for(let j of [-.62,.62])put(iron,a+j,1.11,0,.096,.32,.83);
 for(let j of [-1,1]){let c=artifact(1).clone();c.position.set(a+j*.72,.1,-1.64);house.add(c);solid(c.position.x,-1.64,.71,.71,1.24)}
 }else{
 station=benchModel.clone();station.position.set(a, .256,0);house.add(station);
 for(let j=-1;j<=1;j++)put(mineral,a-.72,1.27,j*.23,.21,.64,.24,.1*j,shard)
 }
 }
 for(let [m,bin] of bins)for(let [g,list] of bin){
 let o=new T.InstancedMesh(g,m,list.length);list.forEach((a,i)=>o.setMatrixAt(i,a));o.castShadow=o.receiveShadow=true;house.add(o)
 }
 for(let s of [-1,1]){
 let lamp=new T.PointLight(0xffae60,29,9,1.68);lamp.position.set(s*3.85,2.53,1.17);house.add(lamp);
 let cold=new T.PointLight(0x66eaff,9,6,1.6);cold.position.set(s*3.1,1.9,-3.4);house.add(cold)
 }
 let seal=piece(house,new T.PlaneGeometry(3.9,3.9),new T.MeshBasicMaterial({map:sealTexture,transparent:true,depthWrite:false,opacity:.75,color:0x8affe2}),0,.118,-2.44);seal.rotation.x=-pi/2;
 layouts[-1]={solids,blocks,group:house};names[-1]='Скальный приют';
 house.add(vaultDoor);vaultDoor.position.set(0,.1,-5.62);
 for(let s of [-1,1])piece(vaultDoor,new T.BoxGeometry(.034,3,.055),bulb,s*1.44,1.5,0);
 piece(vaultDoor,new T.TorusGeometry(1.44,.024,6,42,pi),bulb,0,3,0);
}
const escapeGate=new T.Group();scene.add(escapeGate);escapeGate.visible=false;
const portalFilm=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{progress:{value:0},age:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;uniform float age,progress;
 void main(){float r=length(v),a=atan(v.y,v.x);float ripple=sin(a*8.+r*17.-age*4.)*.018+sin(a*15.+age*3.)*.012;
 float rim=exp(-abs(.88-r+ripple)*32.);float arc=step((a+3.14159)/6.28319,progress)*exp(-abs(.97-r)*84.);
 float flow=.5+.5*sin(r*33.+age*5.+sin(a*4.-age*1.6)*2.);
 gl_FragColor=vec4(.11+rim*.54+.87*arc,.78+rim,.88+rim,.86*rim+arc+(.08+.18*flow)*(1.-smoothstep(.7,.94,r)));}`});
piece(escapeGate,new T.PlaneGeometry(1.95,2.67),portalFilm,0,0,0);
const startMana=250,gatePrice=700,manaCap=1000,staffCost=[40,50,50,60];
let mana=startMana,channel=null,failed=false,returns=0;
const energy=document.createElement('div'),gateBtn=document.createElement('button'),bashBtn=document.createElement('button'),ridgeCss=document.createElement('style');
energy.id='energy';gateBtn.id='passage';bashBtn.id='bash';document.body.append(energy,gateBtn,bashBtn);document.head.append(ridgeCss);
ridgeCss.textContent=`
#energy{position:fixed;top:129px;left:24px;background:#171a19cc;padding:8px 12px;border:1px solid #d4ceab52;border-radius:5px;color:#abf4ef;font-size:13px;pointer-events:none}
#energy i{display:block;width:100%;height:4px;border-radius:0;margin:6px 0 1px;background:linear-gradient(to right,#6edfcf var(--mana),#fff2 var(--mana))}
#passage{top:78px;color:#acf8ed;border-color:#97e1dc88}
#bash{left:18px;right:auto;top:auto;bottom:143px}
#goal{max-width:39vw}
@media(max-width:820px),(pointer:coarse){#energy{top:151px;left:auto;right:12px;max-width:45%;font-size:11px}#passage{top:91px;right:12px}#bash{left:auto;right:16px;bottom:195px}#goal{max-width:44vw}}
@media(max-height:520px){#sense{bottom:54px}#energy{top:55px;left:auto;right:12px;font-size:10px;padding:4px 6px}#passage{top:99px;right:12px}#bash{bottom:103px;left:14px;right:auto}}
`;
function retreatCancel(){
 if(!channel)return;
 channel=null;escapeGate.visible=false;tell('Портал прерван · мана сохранена',1.2)
}
function portal(){
 if(enclosed||crossing)return tell("Выйди через пелену · затем F за 700",2);
 if(!hp||home||channel||state==='feed'&&showBreach||picking||rushTime||airborne)return;
 if(mana<gatePrice)return tell('Для портала нужно ещё '+(gatePrice-mana)+' маны',2);
 channel={x,z,time:0};disturb(.68);noticeTime=0
}
function staffBash(){
 if(home||attackCD>0||!hp||state==='feed'&&showBreach)return;
 retreatCancel();cancelPick();attackCD=.21;disturb(.65);
 meleeStroke=true;let foe=site.visible?spellTarget(...local(x,z)):null;
 if(!foe)return tell('Удар · подойди ближе',.54);
 let [a,b]=local(x,z),p=foe.body.position;
 if(hypot(p.x-a,p.z-b)>2.12)return tell('Удар · до 2 м',.54);
 wound(foe,1);save();tell(foe.title+' · '+(foe.hp?foe.hp+' ♥':'повержен'),.6)
}
function manaDrop(e){
 if(e.type!=='hex'||!cargo)return;
 let id=cargo.id+'/mage/'+enemies.indexOf(e);if(cargo.drops.some(d=>d.id===id))return;
 let p=e.body.position;
 cargo.drops.push({id,type:8,n:700,a:p.x,b:p.z,y:(e.post?.f||0)*H+.15});
 drawDrops(false)
}
gateBtn.onclick=portal;bashBtn.onclick=staffBash;
function cleanTravel(){resetRift();clearStatic();
 keys.clear();release();resetCombat();resetWeather();resetPulse();picking=channel=null;escapeGate.visible=false;lockHud.hidden=true;
 nearest=null;wardTime=wardHP=0;spellAge=1;sparks.visible=false;airborne=false;inside=visited=consumed=showBreach=false;
 state='wait';remaining=.7;worm.visible=site.visible=beacon.visible=false;site.scale.setScalar(1);enemies.forEach(e=>{e.hp=0;e.body.visible=false});
 cargo=null;drawDrops(false);burst=foot=loud=quake=deck=rushTime=dashCD=attackCD=hurtCD=0;
 yaw=bodyYaw=pitch=boom=rotation=kind=base=centerX=centerZ=0;oldPad=null;
 renderer.shadowMap.needsUpdate=true;bagPanel.close();book.close()
}
function toRock(){
 cleanTravel();home=refuge;atHome=house.visible=true;built=true;failed=false;
 hp=100;x=0;z=4.02;pitch=-.08;
 sun.target.position.copy(house.position);sun.position.set(-40,30,24);scene.add(sun.target);
 recenter(x,z,true);landHero();equipUI();showPulse()
}
function depart(){
 if(!home||!hp)return;
 cleanTravel();home=null;atHome=house.visible=false;x=0;z=24;pitch=.04;
 recenter(x,z,true);landHero();signal();tell('Двигайся вперёд до сигнала компаса',2)
}
function abandon(){
 if(failed)return;
 heritage.scroll=heritage.suit=heritage.dur=0;failed=true;mana=boards=loot=cloth=0;large=hasStaff=tool=useStaff=false;readRunes({libraryRunes});
 channel=picking=null;escapeGate.visible=false;resetCombat();equipUI();save()
}
function vaultRange(){return !!home&&hypot(x+3.88,z)<2.15}
function showRidge(dt){
 if(hp<=0&&!failed)abandon();
 if(home&&abs(x)<1.22&&z< -5.12)depart();
 if(channel){
 if(enclosed||crossing||!hp||airborne||rushTime>0||moveY||moveX||['KeyW','KeyS','KeyA','KeyD'].some(k=>keys.has(k))||hypot(x-channel.x,z-channel.z)>.09||state==='feed'&&showBreach||mana<gatePrice)retreatCancel();
 else{
 channel.time+=dt;let f=channel.time/2.4;
 escapeGate.visible=true;escapeGate.rotation.y=yaw;
 let y=groundAt()+1.27,dist=Math.min(1.45,1.45*cameraLimit(y,-1.45*sin(yaw),0,-1.45*cos(yaw)));
 escapeGate.position.set(x-dist*sin(yaw),y,z-dist*cos(yaw));
 escapeGate.scale.setScalar(.53+.47*smooth(0,.74,f));portalFilm.uniforms.progress.value=f;portalFilm.uniforms.age.value=t;
 if(f>=1-1e-7){
 mana-=gatePrice;heritage.recipes|=heritage.scroll;heritage.scroll=0;returns++;toRock();save();tell('Эвакуация завершена · разгрузи рюкзак слева',3)
 }}
 }
 energy.hidden=!hp;
 let info='Мана '+mana+'/'+manaCap+'　·　'+(home?'Портал '+gatePrice:(useStaff?'Посох −'+staffCost[selectedRune]:'Палочка −10'));
 if(energy.dataset.key!==info){energy.dataset.key=info;energy.textContent=info;energy.append(document.createElement('i'));energy.style.setProperty('--mana',mana/manaCap*100+'%')}
 gateBtn.hidden=bashBtn.hidden=!!home||!hp||state==='feed'&&showBreach;
 gateBtn.textContent=channel?'Переход · '+Math.max(0,2.4-channel.time).toFixed(1)+' с':'Портал · '+gatePrice+(mobile?'':' · F');
 bashBtn.textContent='Удар'+(mobile?'':' · K');
 if(home){
 where.textContent='Скальный приют';hint.hidden=false;
 hint.textContent=noticeTime>0?note:vaultRange()?'F · сдать добычу　 G · забрать':nearBench()?'Y · руны и улучшения　 C · инструмент':'Пройди через арку к пескам';
 }else if(channel){hint.hidden=false;hint.textContent='Стой на месте · переход через '+Math.max(0,2.4-channel.time).toFixed(1)+' с'}
}
