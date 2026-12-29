'use strict';
// realm.shell is the actual facade. realm.inner owns separate collision,
// stairs, batches and coordinates. Only one group is attached to site at once.
let campaign=0,realm=null,erosion=0;
function flow(){
 if(!hp||crossing||crossFade>0)return 0;
 if(home||enclosed)return mana<1000?(home?4:1)+heritage.rank[3]*.5:0;
 return mana>(channel?700:0)?(-2+heritage.rank[3]*.5):0
}
function drain(dt){
 const rate=flow();if(!rate)return;
 erosion+=rate*dt;
 let delta=Math.trunc(erosion+Math.sign(erosion)*1e-8);
 erosion-=delta;
 mana=Math.min(1000,Math.max(channel?700:0,mana+delta))
}
function mount(model){
 const previous=layouts[kind];if(previous)site.remove(previous.group);
 layouts[kind]=model;installMist(model);site.add(model.group);renderer.shadowMap.needsUpdate=true;
}
function clearContent(){
 for(const e of enemies){e.hp=0;e.body.visible=false;e.ring.visible=false}
 for(const s of supplies)s.obj.visible=false;
 const furniture=site.getObjectByName('furniture');if(furniture)site.remove(furniture);
 bodies=[];cargo=null;drawDrops(false);nearest=picking=null;resetCombat()
}
function createRealm(seed,record=null){
 clearContent();
 realm={shell:layouts[kind],inner:null,seed,record,kind};
}
function snapshot(){
 return {cargo,broken:lost(bodies),health:enemies.map(e=>e.hp),left:supplies.map(s=>s.obj.visible)}
}
function openVault(){
 const v=realm.record;
 if(!realm.inner){
 const plan=planFor(kind,realm.seed);
 build(kind,plan);realm.inner=layouts[kind];layouts[kind]=realm.shell
 }
 mount(realm.inner);
 dressFoes();furnish(site,kind,v?.broken||[]);
 for(const [i,e] of enemies.entries()){
 if(v)e.hp=Math.min(e.maxLife,v.health[i]??0);
 placeFoe(e,i)
 }
 cargo=v?.cargo||freshCargo(kind,realm.seed);
 drawDrops(false);placeLoot();
 if(v)for(const [i,s] of supplies.entries())s.obj.visible=!!v.left[i]&&i===cargo.slot;
}
function leaveVault(){
 realm.record=snapshot();clearContent();mount(realm.shell)
}
function releaseRealm(){
 if(!realm)return;
 const {inner,shell,kind:k}=realm;
 if(inner){
 site.remove(inner.group);layouts[k]=shell;
 for(const mesh of inner.group.children)if(mesh.userData.batch!==undefined)mesh.geometry.dispose();
 for(const mat of inner.own)mat.dispose()
 }
 realm=null
}
function returnToShell(){
 if(enclosed&&realm){leaveVault();site.updateWorldMatrix(true,true)}
}
function planRoute(plan,from,to){
 const q=[from],parent=new Map([[from,null]]);
 for(const a of q){
 if(a===to)break;
 for(const b of plan.by[a].links)if(!parent.has(b)){parent.set(b,a);q.push(b)}
 }
 if(!parent.has(to))return [];
 let path=[];for(let r=to;r;r=parent.get(r))path.push(r);
 return path.reverse()
}
function retreatGuide(){
 if(!enclosed)return '';
 const p=atlas(kind),[a,b]=local(x,z),r=cell(a,b,p);
 if(!r)return 'К выходу  /  I этаж';
 const path=planRoute(p,r.id,p.exits[0]),next=p.by[path[1]];
 if(!next)return 'Выход  /  Пелена';
 if(next.f!==r.f)return 'К выходу  /  Лестница на I этаж';
 const angle=Math.atan2(r.x-next.x,r.z-next.z)+rotation-yaw;
 return 'Выход  '+['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(angle*4/pi)+8)%8]+'  ·  '+(path.length-1)
}

