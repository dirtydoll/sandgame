'use strict';
const dashButton=document.querySelector('#dash'),warning=document.querySelector('#danger');
let rushTime=0,dashCD=0,driftX=0,driftZ=0;
function dash(){if(crossing)return;
 if(!hp||state==="feed"&&showBreach||dashCD>1e-6||airborne)return;
 retreatCancel();cancelPick();let f=moveY+Number(keys.has('KeyW'))-Number(keys.has('KeyS')),r=moveX+Number(keys.has('KeyD'))-Number(keys.has('KeyA'));
 if(hypot(f,r)<.08)f=1;
 let len=hypot(f,r);
 driftX=(r*cos(yaw)-f*sin(yaw))/len;driftZ=(-f*cos(yaw)-r*sin(yaw))/len;
 rushTime=.22;dashCD=1.24;disturb(.48)
}
dashButton.onpointerdown=e=>{e.preventDefault();dash()};
function stepRush(dt,dx,dz){
 dashCD=Math.max(0,dashCD-dt);
 dashButton.textContent='Рывок'+(dashCD>.001?' '+(Math.ceil(dashCD*10)/10).toFixed(1):mobile?'':' · Z');
 dashButton.style.opacity=dashCD>.001?.6:1;
 let span=Math.min(dt,rushTime),old=rushTime;
 rushTime-=span;
 if(span){
 let d=3.04*(smooth(0,.22,old)-smooth(0,.22,rushTime));
 dx=dx*(1-span/dt)+driftX*d;dz=dz*(1-span/dt)+driftZ*d
 }
 return [dx,dz]
}
const roster={
 hex:{title:'Костяной маг',color:0xca8cff,hit:12,wind:.54,delay:.72,speed:10},
 axe:{title:'Метатель',color:0xff9246,hit:15,wind:.49,delay:.71,speed:11},
 bow:{title:'Лучник',color:0x96ffb2,hit:10,wind:.42,delay:.58,speed:13},
 bolt:{title:'Арбалетчик',color:0x92caff,hit:17,wind:.59,delay:.84,speed:15}
};
const ranger={body:new T.Group(),ranged:true,hp:0},figures={},shot=new T.Group();
site.add(ranger.body,shot);enemies.push(ranger);shot.visible=false;
for(let j=0;j<9;j++){
 const body=new T.Group();site.add(body);
 const src=enemies[0];
 let wraps=src.wraps.clone(),guard=src.guard.clone(),bones=src.bones.clone();
 body.add(wraps,guard,bones);body.visible=false;
 enemies.push({body,wraps,guard,bones,extra:j+1,hp:0})
}
const trace=new T.MeshBasicMaterial({color:0xffffff}),aura=new T.MeshBasicMaterial({color:0xffba5a});
for(let e of enemies){
 e.ring=piece(e.body,new T.TorusGeometry(.25,.021,5,20),e.ranged?trace:aura,0,2.27,0);
 e.ring.visible=false
}
for(let type of Object.keys(roster)){
 let magic=type==='hex',north=type==='axe',arch=type==='bow',boneHead=magic||north;
 let cloth=magic?0x492459:north?0x913521:arch?0x225438:0x324b76,skin=boneHead?0xffe6bb:0xae6c4a,metal=0x89939c;
 let figure=new T.Group();ranger.body.add(figure);
 joint(figure,0,0,0,(box,oval,tube)=>{
 for(let s of [-1,1]){
 tube(.88,.139*s,.49,0,.079,.79,.08,boneHead?skin:sole,s*.063);
 box(.154*s,.09,.039,.16,.18,.29,leather);
 oval(.26*s,1.33,0,.18,.16,.21,north?0x684938:cloth);
 tube(.9,.325*s,1.19,.135,.064,.44,.07,skin,0,-.74);
 oval(s*.32,1.023,.289,.086,.106,.093,skin)
 }
 tube(.71,0,magic?.82:1.09,0,magic?.405:.31,magic?1.31:.77,.232,cloth);
 tube(1,0,.92,0,.292,.104,.25,sole);box(0,.92,.252,.13,.106,.04,ochre);
 tube(.96,0,1.436,0,.317,.102,.26,magic?ochre:leather);
 oval(0,1.686,0,.231,.246,.226,skin);
 box(0,1.56,.086,.233,.144,.162,skin);
 if(boneHead){
 for(let s of [-1,1])oval(.085*s,1.704,.16,.074,.07,.056,ink);
 for(let j=-2;j<=2;j++)box(.037*j,1.56,.173,.012,.058,.014,sole);
 for(let j=0;j<4;j++)tube(.98,0,1.055+j*.077,0,.265,.028,.207,skin)
 }else{
 box(0,1.604,.166,.26,.145,.068,sole);
 box(0,1.712,.184,.291,.049,.045,ink)
 }
 if(magic||arch){
 oval(0,1.78,-.07,.333,.369,.297,cloth);
 tube(.17,0,1.985,-.063,.265,magic?.56:.29,.235,cloth,.24);
 for(let s of [-1,1])box(.226*s,1.667,0,.089,.39,.25,cloth);
 }else{
 tube(.5,0,1.887,0,.26,.195,.244,metal);
 tube(1,0,1.805,0,north?.258:.35,.057,north?.25:.34,sole);
 if(north)for(let j=0;j<6;j++)oval((j-2.5)*.125,1.424,.04,.146,.123,.174,0x695845)
 }
 });
 let focus=joint(figure,0,1.105,.36,(box,oval,tube)=>{
 if(magic){
 tube(1,-.39,.028,0,.041,2.05,.042,leather);
 for(let s of [-1,1])box(-.39+s*.112,.833,0,.052,.35,.052,ochre,-s*.54);
 oval(-.39,1.045,0,.14,.219,.14,roster[type].color)
 }else if(north){
 box(-.38,.37,0,.084,1.18,.087,leather,.21);
 box(-.53,.827,0,.49,.216,.12,metal,.23);box(-.727,.79,0,.13,.425,.144,linen,.23)
 }else if(arch){
 for(let s of [-1,1]){
 box(-.281,s*.352,.081,.067,.79,.077,ochre,s*.38);
 box(-.39,s*.35,.066,.019,.71,.023,linen,-s*.12)
 }
 box(-.26,0,.15,.058,.063,.78,leather)
 }else{
 box(0,.046,.106,1.083,.121,.14,metal);
 box(0,0,.079,.161,.179,.86,leather);
 for(let s of [-1,1])box(s*.513,.044,.036,.095,.138,.314,ochre)
 }
 });
 let missile=new T.Group();shot.add(missile);
 if(magic)piece(missile,new T.IcosahedronGeometry(.169),trace,0,0,0);
 else if(north){
 piece(missile,new T.BoxGeometry(.073,.64,.069),dark,0,0,0);
 piece(missile,new T.BoxGeometry(.365,.156,.121),trace,0,.229,0)
 }else piece(missile,new T.OctahedronGeometry(1),trace,0,0,0).scale.set(.061,.061,arch?.392:.265);
 figures[type]={figure,focus,missile}
}
// A fixed pool keeps posts deterministic. Three pooled shots with staggered windups.
const scouts=[];
for(let i=0;i<3;i++){
 let body=new T.Group(),models={};site.add(body);
 for(let [k,{figure}] of Object.entries(figures)){
 let copy=figure.clone();body.add(copy);models[k]=copy
 }
 let ring=ranger.ring.clone();body.add(ring);ring.visible=body.visible=false;
 let e={body,models,ring,hp:0,ranged:true,watch:i+1};enemies.push(e);scouts.push(e)
}
function posts(p){
 let rooms=p.rooms.filter(r=>r.label!=='Вестибюль'&&r.label!=='Галерея'&&!(r.i===1&&r.j===1&&r.f));
 let melee=[],archers=[];
 for(let floor of p.north?[0]:[1,-1,0]){
 let list=rooms.filter(r=>r.f===floor);
 const rank=r=>Math.imul((p.instance^Math.imul(37*r.i+137*r.j+31*r.f,1103515245)),2654435761)>>>0;
 list.sort((a,b)=>rank(a)-rank(b));
 if(list.length>=2)archers.push(list.pop());
 let count=p.north?Math.min(3,Math.ceil(list.length/2)):p.w>=4?3:2;
 melee.push(...list.slice(0,count))
 }
 return {melee,archers}
}
function distributeArchers(){
 let p=atlas(kind),arr=p?posts(p).archers:[];
 for(let [i,e] of scouts.entries()){
 e.post=arr[i];e.body.visible=!!e.post;e.hp=e.post?ranger.hp:0;
 let type=ranger.type;
 if(type!=='hex'&&i===2&&p){
 e.post=p.by['-1/0/0'];e.body.visible=true;e.hp=2;type='hex'
 }
 Object.assign(e,roster[type],{type,delayAfter:roster[type].delay,delay:.29,aim:new V()});
 for(let [k,o] of Object.entries(e.models))o.visible=k===type
 }
}
const volley=[shot,shot.clone(),shot.clone()].map(o=>{site.add(o);return {obj:o,v:new V()}});
let nextVolley=0;
const vector=new V(),nextPoint=new V(),aimPoint=new V(),rayStep=new V();
function resetCombat(){
 for(let h of volley)h.obj.visible=false;warning.hidden=true;
 clearPools();nextVolley=curseDelay=tickDelay=0;wave.visible=false;for(let o of arcs)o.visible=false;
 for(let e of enemies)e.burn=e.iced=0;
 for(let e of enemies){e.ring.visible=false;e.prep=0;e.delay=.17;e.body.rotation.x=0}
}
function deploy(){
 resetCombat();
 let type=['hex','bow','axe','hex','bolt','axe','hex'][kind>=9?(kind-9)%6:kind];
 Object.assign(ranger,roster[type],{type,delayAfter:roster[type].delay,delay:.23,hp:kind>=9?(atlas(kind).w===4?3:2):kind>=3?3:2});
 trace.color.setHex(ranger.color);
 for(let [key,f] of Object.entries(figures)){
 f.figure.visible=f.missile.visible=key===type;f.focus.rotation.x=0
 }
}
function placeFoe(e,i){
 if(e.extra||e.watch){e.body.visible=!!e.hp;if(e.post)e.body.position.set(e.post.x+1.18,.09+e.post.f*H,e.post.z+.62);return}
 e.body.position.set(i===2?-6.42:i?-5.7:-2.15,.09,i===2?.37:i?-.75:.02);e.body.visible=!!e.hp
}
function takeHit(e){
 if(!inside||atHome||hp<=0||hurtCD>0)return;
 let block=Math.min(wardHP,e.hit);wardHP-=block;let loss=e.hit-block;if(loss){cancelPick();retreatCancel()}
 loss=absorbHit(loss);hp=Math.max(0,hp-loss);if(!hp)abandon();hurtCD=.32;tell(loss?e.title+' · −'+loss:'Щит · '+wardHP,.51)
}
function lineOpen(p,a,b,h){
 return castLayout(kind,p.x,p.y+1.25,p.z,a-p.x,h-(p.y+1.25),b-p.z,.035)>.999
}
function launch(e){
 let p=e.body.position;
 let pool=stains.find(s=>s.phase===1&&s.owner===e);
 if(pool){
 let g=pool.end;if(!lineOpen(p,g.x,g.z,g.y)){dropPool(pool);return}
 pool.phase=2;pool.age=0;pool.orb.visible=true;pool.start.copy(p);pool.start.y+=1.25;pool.orb.position.copy(pool.start);pool.flight=.32+pool.start.distanceTo(g)/22;return
 }
 let h=volley.find(h=>!h.obj.visible);if(!h)return;
 let shot=h.obj,vector=h.v;h.source=e;
 shot.children.forEach((o,i)=>o.visible=Object.keys(figures)[i]===e.type);
 shot.visible=true;shot.position.set(p.x,p.y+1.25,p.z);
 vector.subVectors(e.aim||aimPoint,shot.position).normalize().multiplyScalar(e.speed);
 shot.rotation.set(0,Math.atan2(vector.x,vector.z),0);shot.userData.life=1.15
}
function projectile(a,b,dt){
 for(let h of volley)if(h.obj.visible)advanceShot(h,a,b,dt)
}
function advanceShot({obj:shot,source:shooter,v:vector},a,b,dt){
 let p=shot.position;
 if(!inside||atHome||!shooter.hp||(shot.userData.life-=dt)<=0){shot.visible=false;return}
 let n=Math.ceil(dt*shooter.speed/.1)||1;
 for(let i=0;i<n;i++){
 rayStep.copy(vector).multiplyScalar(dt/n);nextPoint.copy(p).add(rayStep);
 if(castLayout(kind,p.x,p.y,p.z,rayStep.x,rayStep.y,rayStep.z,.026)<1||!inRoom([nextPoint.x,nextPoint.z])){shot.visible=false;break}
 p.copy(nextPoint);
 let dy=p.y-elevation([a,b],kind)-leap;
 if(hypot(a-p.x,b-p.z)<.39&&dy>0&&dy<stature){
 shot.visible=false;
 if(lineOpen(shooter.body.position,a,b,p.y))takeHit(shooter);
 break
 }
 }
 if(shooter.type==='axe')shot.rotation.z+=dt*15
}
function fightStep(dt,a,b){
 warning.hidden=true;projectile(a,b,dt);pools(dt,a,b);nextVolley-=dt;
 for(let [i,e] of enemies.entries()){
 e.ring.visible=false;
 if(!e.hp){e.body.visible=false;continue}
 let p=e.body.position,u=a-p.x,v=b-p.z,d=hypot(u,v);
 e.body.visible=deck===(e.post?.f||0)&&d<23;
 e.body.rotation.y=Math.atan2(u,v);e.body.rotation.z=.044*sin(t*4+i);p.y=(e.post?.f||0)*H+.09+.023*sin(t*6+i);
 let head=.82+leap+elevation([a,b],kind);
 let clear=inside&&!atHome&&deck===(e.post?.f||0)&&d<(e.ranged?10:1.54)&&lineOpen(p,a,b,head);
 let delta=dt*(e.iced>t?.46:1);
 e.delay=Math.max(0,e.delay-delta);
 if(e.type==='hex'&&clear&&d<3.35&&d>.1&&!e.prep&&deck===(e.post?.f||0)){
 let nx=p.x-u/d*delta*1.65,nz=p.z-v/d*delta*1.65;
 if(inRoom([nx,nz])&&!shaft(nx,nz,atlas(kind))&&!obstruction([nx,nz],kind)&&!woodBlock([nx,nz],false)&&lineOpen(p,nx,nz,p.y+1.25)&&(!e.post?nx>=-7&&abs(nz)<1.94:cell(nx,nz,atlas(kind))===e.post)){p.x=nx;p.z=nz}
 }
 if(e.ranged)(e.watch?e.models[e.type].children[1]:figures[e.type].focus).rotation.x=.08;
 e.body.rotation.x=0;
 if(!clear){e.prep=0}
 if(!inside||atHome||deck!==(e.post?.f||0))continue;
 if(!e.ranged&&d>1.16&&!e.prep&&(e.post?cell(a,b,atlas(kind))===e.post:a<1.55&&abs(b)<3)){
 let f=Math.min(delta*e.speed*(e.type==="raider"&&d<3?1.28:1),d-1.1)/d;
 let nx=T.MathUtils.clamp(p.x+u*f,e.post?e.post.x-3.5:-7,e.post?e.post.x+3.5:1),nz=T.MathUtils.clamp(p.z+v*f,e.post?e.post.z-2:-1.04,e.post?e.post.z+2:1.86);
 if(lineOpen(p,nx,nz,p.y+1.25)&&!obstruction([nx,nz],kind)&&!woodBlock([nx,nz],false)){p.x=nx;p.z=nz}
 continue
 }
 if(!clear||e.delay>0)continue;
 if(!e.prep){
 if(e.ranged){if(nextVolley>0)continue;nextVolley=.29;prime(e,a,b)}
 e.prep=e.ranged?e.wind:.34;
 if(e.ranged)(e.aim||aimPoint).set(a,head,b)
 }else{
 e.prep-=delta;
 if(e.prep<=1e-6){
 e.prep=0;e.delay=e.ranged?e.delayAfter:.43;
 if(e.ranged){let g=e.aim||aimPoint;if(lineOpen(p,g.x,g.z,g.y))launch(e)}
 else if(d<1.5)takeHit(e);
 continue
 }
 }
 let progress=1-e.prep/(e.ranged?e.wind:.34);
 e.ring.visible=true;e.ring.scale.setScalar(1-.74*progress);
 if(e.ranged)(e.watch?e.models[e.type].children[1]:figures[e.type].focus).rotation.x=-.64*progress;
 else e.body.rotation.x=-.26*progress;
 warning.hidden=false;warning.textContent=stains.some(s=>s.phase===1)?'Проклятие · рывок Z':e.title+(e.ranged?' · выстрел':' · удар');
 warning.style.color=e.ranged?'#'+trace.color.getHexString():'#ffbf61'
 }
}

