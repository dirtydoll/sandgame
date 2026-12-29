'use strict';
const kindsOfGoods=['Стул','Бочка','Амфора','Кувшин','Ящик','Лавка','Стол','Этажерка'];
const goodsCache=new Map();
function artifact(n){
 if(goodsCache.has(n))return goodsCache.get(n);
 const group=new T.Group();
 function slab(x,y,z,w,h,d,m=edge){return piece(group,new T.BoxGeometry(w,h,d),m,x,y,z)}
 const clay=finish(n===2?0xbb6545:0x306367);
 if(n===2||n===3||n===1){
 let pot=n!==1;
 let path=n===1?[[0,0],[.324,0],[.385,.43],[.33,.91],[0,.91]]:n===2?
 [[0,0],[.17,0],[.14,.08],[.31,.54],[.32,.75],[.265,.85],[.116,.94],[.12,1.14],[.175,1.16],[.17,1.205],[.115,1.2],[.1,1.11],[0,1.08]]:
 [[0,0],[.21,.015],[.3,.13],[.34,.41],[.29,.53],[.15,.61],[.13,.73],[.18,.78],[.17,.81],[.12,.8],[.105,.71],[0,.67]];
 piece(group,new T.LatheGeometry(path.map(([a,b])=>new T.Vector2(a,b)),20),pot?clay:timber,0,0,0);
 for(let a of n===1?[.09,.23,.68,.84]:n===2?[.54,.58,.74,.8,1.14]:[.395,.437,.55,.75]){
 let j=path.findIndex(p=>p[1]>=a),[r,h]=path[j-1],q=path[j];
 let w=r+(q[0]-r)*(a-h)/(q[1]-h);
 piece(group,new T.TorusGeometry(w,pot?.013:.028,6,20),pot?(a<.6?bone:gold):iron,0,a,0).rotation.x=pi/2
 }
 if(pot)for(let s of [-1,1]){
 let o=piece(group,new T.TorusGeometry(.136,.034,6,16),clay,s*(n===2?.225:.258),n===2?.93:.588,0);o.scale.y=1.27
 }
 else for(let i=0;i<16;i++){let a=pi*i/8;
 for(let s of [-1,1]){let o=slab(.361*sin(a),.46+s*.22,.361*cos(a),.013,.45,.013);o.rotation.order='YXZ';o.rotation.y=a;o.rotation.x=-s*.13}}
 }else if(n===4){
 for(let j=0;j<5;j++)slab(0,.09+j*.147,0,.74,.136,.72,timber);
 for(let s of [-1,1]){
 slab(0,.39,.38*s,.94,.1,.05).rotation.z=.72;
 for(let v of [-1,1])slab(.34*s,.39,.37*v,.075,.8,.07)
 }
 }else{
 let w=n===5?1.26:1.39,h=n===5?.43:n===6?.78:1.7;
 for(let s of [-1,1])for(let q of [-1,1])slab(s*w*.424,h*.5,q*.24,.102,h,.108);
 for(let j=1;j<=(n===7?4:1);j++){
 let y=n===7?h*j/4:h;
 for(let s of [-1,0,1])slab(0,y,.21*s,w,.083,.204,timber);
 slab(0,y-.09,0,w-.08,.126,.12)
 }
 }
 let mesh=compactFixture(group);mesh.material=n===2||n===3?glaze:woodFinish;
 for(let o of group.children)o.geometry.dispose();clay.dispose();
 if(n===1){let lod=new T.LOD();lod.addLevel(carved.clone(),0);lod.addLevel(mesh,12,.14);mesh=lod} goodsCache.set(n,mesh);return mesh
}
const chipsFx=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.87}),24);
chipsFx.frustumCulled=false;chipsFx.visible=false;scene.add(chipsFx);
let splinterAge=2,splinterAt=new V(),clayBurst=false;
function fracture(f,n){
 splinterAge=0;clayBurst=n===2||n===3;f.getWorldPosition(splinterAt);
 chipsFx.material.color.setHex(n===3?0x387380:n===2?0xc66b43:0x996038);
 if(!fx||muted)return;
 let ctx=fx.ctx;
 for(let i=0;i<4;i++){
 let osc=ctx.createOscillator(),gain=ctx.createGain(),begin=ctx.currentTime+i*.026;
 osc.type=clayBurst?'sine':'triangle';
 osc.frequency.setValueAtTime((clayBurst?1150:141)*(1+i*.39),begin);
 osc.frequency.exponentialRampToValueAtTime(clayBurst?540:42,begin+.115);
 gain.gain.setValueAtTime(.0001,begin);gain.gain.exponentialRampToValueAtTime(.085,begin+.006);gain.gain.exponentialRampToValueAtTime(.0001,begin+.21);
 osc.connect(gain).connect(fx.roof);osc.onended=()=>{osc.disconnect();gain.disconnect()};osc.start(begin);osc.stop(begin+.22)
 }
}
function debris(dt){
 splinterAge+=dt;chipsFx.visible=splinterAge<.88;
 if(!chipsFx.visible)return;
 let u=splinterAge;
 for(let i=0;i<24;i++){
 let f=i*.624%1,a=i*2.4,r=(.18+u*(.6+f*.43))*(reduced?.55:1);
 grain.position.set(cos(a)*r,Math.max(.035,.52+(.84+f*1.75)*u-5.85*u*u),sin(a)*r).add(splinterAt);
 grain.rotation.set(a+u*7,i+u*3,i*.33);grain.scale.set(clayBurst?.105:.18,.025,.067).multiplyScalar(smooth(.88,.55,u));
 grain.updateMatrix();chipsFx.setMatrixAt(i,grain.matrix)
 }
 chipsFx.instanceMatrix.needsUpdate=true
}
function goodsText(n){
 return kindsOfGoods[n]+' · '+(n===2?'запасы +1':n===3?'ткань +1':'доски +'+(tool?3:1))
}
function salvage(){
 if(!hp)return;
 let f=closestWood();if(!f)return tell('Подойди к предмету с подсказкой X');
 let n=f.userData.goods||0,c=n===2||n===3?1:tool?3:1;
 retreatCancel();cancelPick();
 let h=currentRoom()[2],data=h?home.cargo:cargo;
 let p=f.position;
 data.drops.push({id:data.id+'/wood/'+f.userData.index,type:n===2?2:n===3?1:0,n:c,a:p.x,b:p.z,y:p.y+.058});
 f.visible=false;
 if(!save()){data.drops.pop();f.visible=true;return}
 drawDrops(h);
 fracture(f,n);disturb(n===2||n===3?.73:tool?.28:1);tell(goodsText(n),2.2)
}
