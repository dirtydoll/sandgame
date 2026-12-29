'use strict';
const stains=[0,1].map(()=>({mesh:fieldMesh(),orb:new T.Mesh(new T.IcosahedronGeometry(.185,2),new T.MeshBasicMaterial({color:0xd673ff})),start:new V(),end:new V()}));
for(let s of stains){site.add(s.orb);s.orb.visible=false}
let curseDelay=0,tickDelay=0;
function dropPool(s){s.mesh.visible=s.orb.visible=false;s.owner=null;s.phase=0}
function clearPools(){if(mired)warning.hidden=true;for(let s of stains)dropPool(s);mired=false}
function prime(e,a,b){
 if(e.type!=='hex'||curseDelay>0||shaft(a,b,atlas(kind))||abs(elevation([a,b],kind)-deck*H)>.1)return;
 let s=stains.find(s=>!s.phase);if(!s||!lineOpen(e.body.position,a,b,deck*H+.23))return;
 curseDelay=3.8;s.owner=e;s.phase=1;s.age=0;s.f=deck;s.end.set(a,deck*H+.23,b);
 field(s.mesh,a,b,deck,1.44,2,0xeb87ff)
}
function pools(dt,a,b){
 mired=false;curseDelay-=dt;tickDelay-=dt;
 if(!inside||atHome||!hp){clearPools();return}
 for(let s of stains){
 if(!s.phase)continue;
 s.age+=dt;let u=s.mesh.material.uniforms;u.age.value=s.age;
 let p=s.end;
 if(s.phase===1){if(!s.owner.hp||!s.owner.prep)dropPool(s);continue}
 if(s.phase===2){
 s.orb.position.lerpVectors(s.start,p,Math.min(1,s.age/s.flight));
 if(s.age>=s.flight){s.phase=3;s.age=0;s.orb.visible=false;u.mode.value=3;u.tone.value.setHex(0xca49fb)}
 continue
 }
 if(s.age>=4.6){dropPool(s);continue}
 if(s.f!==deck||rushTime>0||abs(elevation([a,b],kind)+leap-p.y+.23)>.29||hypot(a-p.x,b-p.z)>1.44||castLayout(kind,p.x,p.y,p.z,a-p.x,0,b-p.z,.034)<.999)continue;
 mired=true;
 if(s.age>.38&&tickDelay<=0){takeHit({hit:5,title:'Проклятие'});tickDelay=.8}
 }
}
