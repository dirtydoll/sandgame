'use strict';
// Joint-local strips of wrapped linen. Combine the seams into the same buffer as the underlying limb.
const linenWrap=new T.MeshStandardMaterial({vertexColors:true,map:weave,bumpMap:mobile?null:weave,bumpScale:.009,roughness:.96,side:T.DoubleSide});
const hammered=new T.MeshStandardMaterial({vertexColors:true,map:rust,roughness:.52,metalness:.29,bumpMap:mobile?null:rust,bumpScale:.019});
const patinated=new T.MeshStandardMaterial({vertexColors:true,map:rust,roughness:.78,bumpMap:mobile?null:rust,bumpScale:.018});
function stitched(parent,x,y,z,draw,mat=linenWrap){
 const xyz=[],nrm=[],color=[],uv=[];
 function add(g,c,x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0){
 g.scale(sx,sy,sz);g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);
 let col=new T.Color(c).multiplyScalar(mat===linenWrap?1.07:1.13);
 if(g.index)g=g.toNonIndexed();
 let {position:p,normal:n,uv:q}=g.attributes;
 xyz.push(...p.array);nrm.push(...n.array);
 for(let i=0;i<p.count;i++){
 color.push(col.r,col.g,col.b);
 uv.push(q.getX(i)*.84+p.getX(i)*.33,q.getY(i)*.42+p.getY(i)*.72)
 }
 }
 function oval(c,x,y,z,a,b,d,rx=0,rz=0){add(new T.SphereGeometry(1,12,9),c,x,y,z,a,b,d,rx,rz)}
 function band(c,x,y,z,a,b,d,rx=0,rz=0,taper=.99){
 let g=new T.CylinderGeometry(taper,1,1,16,2);
 let p=g.attributes.position;
 for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.046*sin(4*p.getX(i)+y*22)*p.getZ(i));
 add(g,c,x,y,z,a,b,d,rx,rz)
 }
 draw(oval,band,add);
 let g=new T.BufferGeometry();
 for(let [key,v,m] of [['position',xyz,3],['normal',nrm,3],['color',color,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(v,m));
 let o=piece(parent,g,mat,x,y,z);o.receiveShadow=true;return o
}
function revenant(parent,v){
 const torso=new T.Group();parent.add(torso);torso.position.y=.91;
 let pale=v?0xaa987d:0xbeb29d,mid=v?0x8b7859:0x968774,shade=0x504132,skin=0x443328,accent=v?0x643c2e:0x2e454b;
 stitched(torso,0,0,0,(oval,band,add)=>{
 oval(skin,0,.265,0,.23,.333,.138);oval(mid,0,.017,0,.212,.14,.138);
 for(let i=0;i<13;i++){
 let u=i/12,r=.185+.098*Math.exp(-((u-.79)**2)/.048)+.036*cos(u*6.28);
 band(i%4===1?mid:pale,0,-.045+i*.047,0,r,.081,.146+.034*u,.04*cos(i),.18*sin(i*2.2))
 }
 band(shade,0,.025,0,.232,.075,.18,.05,.08);
 band(accent,0,.045,0,.234,.029,.184,.06,.09);
 for(let s of [-1,1]){
 band(mid,.159*s,.416,0,.172,.111,.171,.07,s*.22);
 band(accent,.123*s,.412,.132,.044,.389,.039,0,s*.76);
 for(let j=0;j<4;j++)band(j%2?pale:mid,s*(.1+.026*j),-.105,.152-j*.04,.047,.26+j*.058,.023,.16,s*.093)
 }
 band(skin,0,.561,0,.096,.194,.09);band(mid,0,.549,0,.17,.068,.142,.17,.06);
 band(accent,0,.505,0,.233,.045,.19,.08,.03);
 add(new T.TorusGeometry(.049,.009,6,20),0xbc9754,0,.365,.211);
 oval(0x866037,0,.363,.21,.034,.045,.015)
 });
 let head=stitched(torso,0,.655,.032,(oval,band,add)=>{
 oval(0x211812,0,.053,.016,.146,.189,.14);
 oval(skin,0,-.031,.039,.117,.122,.114);
 for(let i=0;i<6;i++)band(i%2?mid:pale,0,.11+i*.024,0,.165-.0029*i*i,.051,.174-.002*i*i,.008,.099*sin(i*3+v));
 oval(mid,0,.189,0,.135,.064,.139);
 for(let i=0;i<5;i++)band(i===2?mid:pale,0,-.089+i*.025,.048,.108+.011*i,.044,.127+.006*i,.15,.13*cos(i*2));
 for(let s of [-1,1]){
 oval(0x21160f,.057*s,.065,.148,.047,.035,.018);
 oval(shade,.072*s,.094,.149,.077,.018,.026,0,.18*s);
 band(mid,.147*s,.054,-.04,.043,.278,.09,.24,.16*s)
 }
 if(v){band(accent,0,.161,0,.172,.041,.179,0,.05);oval(0xb59254,0,.16,.178,.034,.043,.014)}
 });
 for(let s of [-1,1])piece(head,new T.SphereGeometry(.011,7,5),amber,s*.058,.064,.166);
 let parts=[];
 for(let s of [-1,1]){
 const limb=(length,width,thick)=> (oval,band)=>{
 oval(skin,0,-length*.51,0,width*.87,length*.63,width*.83);
 for(let i=0;i<7;i++){
 let r=width*(.77+.28*cos(i*.32)+.04*sin(i*4));
 band(i%3===0?mid:pale,0,-i*length/7,0,r,length*.22,r,.11*sin(i),.14*cos(i))
 }
 if(thick)band(accent,0,-.087,0,width*1.07,.053,width*1.07)
 };
 let upper=stitched(torso,s*.274,.449,0,limb(.348,.091,v));
 let lower=stitched(upper,0,-.319,0,(oval,band)=>{
 limb(.31,.076,true)(oval,band);oval(skin,0,-.317,.011,.061,.09,.039);
 for(let j=-2;j<=1;j++)oval(mid,j*.024,-.409+.008*j*j,.028,.013,.062-.003*j*j,.013,.27)
 });
 let hip=stitched(parent,s*.125,.902,0,limb(.443,.107,false));
 let shin=stitched(hip,0,-.425,0,(oval,band)=>{
 limb(.405,.078,false)(oval,band);
 oval(shade,0,-.415,.051,.082,.053,.143);
 for(let i=0;i<3;i++)band(mid,0,-.398,.042*i,.081,.052,.064,.19,.04)
 });
 parts.push({s,upper,lower,hip,shin})
 }
 return {parts,torso,head}
}
function surfaceUV(o,mat){
 let p=o.geometry.attributes.position,a=[];
 for(let j=0;j<p.count;j++)a.push(p.getX(j)*.9+p.getZ(j)*.62,p.getY(j)*.81);
 o.geometry.setAttribute('uv',new T.Float32BufferAttribute(a,2));o.material=mat;o.receiveShadow=true
}
const revenants=[new T.Group(),new T.Group()].map((g,i)=>{revenant(g,i);return g});
function cloneDress(i){
 let g=revenants[i%2].clone(),torso=g.children[0],head=torso.children[1];
 return {g,torso,head,parts:[0,1].map(k=>{let hip=g.children[k+1],upper=torso.children[k+2];return {s:k?1:-1,hip,shin:hip.children[0],upper,lower:upper.children[0]}})}
}
for(let [i,e] of enemies.entries()){
 if(e.ranged)continue;
 e.dress=cloneDress(i);e.wraps.add(e.dress.g);e.dress.g.visible=false;
 surfaceUV(e.guard,hammered);surfaceUV(e.bones,patinated);
 const knightShield=i===0?.31:.32;
 for(let [unit,north] of [[e.guard,false],[e.bones,true]]){
 let r=north?(i===1?.397:.271):knightShield;
 let disk=stitched(unit,north?.352:.31,north?1.05:1.032,north?.565:.526,(oval,band,add)=>{
 for(let j=0;j<16;j++){
 let a=j*pi/8;
 oval(0xdbc69b,cos(a)*r*.91,sin(a)*r*(north?.91:1.11),0,.014,.014,.017)
 }
 add(new T.TorusGeometry(r*.98,.013,6,36),0xa68a5e,0,0,0,1,north?1:1.2,1);
 oval(0xe2c59a,0,0,.025,.092,.092,.062);
 for(let s of [-1,1]){band(0xab9472,-.695,-.04*s,-.112,.036,.39,.036,0,0);band(0x735438,-.695,.28*s,-.112,.041,.076,.041)}
 },hammered);
 e[north?'roundDetails':'plateDetails']=disk
 }
 e.phase=0;e.stride=0;e.lastPoint=new V()
}
for(let [k,obj] of Object.entries(figures))if(k!=='hex')surfaceUV(obj.figure.children[0],patinated);
function closeGuard(dt){
 for(let [i,e] of enemies.entries()){
 if(!e.dress||!e.body.visible||!e.hp||!site.visible)continue;
 const p=e.body.position,dist=hypot(x-centerX-p.x*cos(rotation)-p.z*sin(rotation),z-centerZ+p.x*sin(rotation)-p.z*cos(rotation));
 const close=dist<(fine?13:7);
 e.plateDetails.visible=e.roundDetails.visible=close;
 if(!e.wraps.visible){if(close)march(e,dt,p);continue}
 let {g,head,torso,parts}=e.dress;
 for(let o of e.wraps.children)o.visible=o===g?close:!close;
 if(!close)continue;
 let step=Math.min(.19,hypot(e.lastPoint.x-p.x,e.lastPoint.z-p.z));e.lastPoint.copy(p);
 e.phase+=step*6.4;e.stride+=(Math.min(1,step/Math.max(dt,.001))-e.stride)*(1-Math.exp(-12*dt));
 let a=e.stride,w=e.phase,threat=e.prep>0?1-e.prep/.34:0,stroke=Math.max(0,(e.delay-.21)/.22);
 torso.rotation.set(.113+.071*a+.22*threat,.123*a*sin(w),.03*sin(t*2+i));
 head.rotation.set(-.12+.052*sin(t*3+i),.079*sin(t*2.1+i),.09*(i%2?1:-1));
 for(let {s,hip,shin,upper,lower} of parts){
 let q=s*sin(w);
 hip.rotation.x=-q*.46*a;shin.rotation.x=Math.max(0,-s*cos(w))*.56*a;
 upper.rotation.set(-.82+.23*s+.3*q*a-.3*threat-.71*stroke,0,s*(.28+.06*cos(t*3)));
 lower.rotation.set(-.59+.14*sin(2*t+s)-.33*threat+.2*stroke,.17*s,-.08*s)
 }
 }
}
// Keep the staff planted at the moving hand. The combat volume stays on the original actor.
const palmPoint=new V();
function grip(){
 if(!boneFigure||ranger.type!=='hex'||!ranger.body.visible)return;
 const hand=boneFigure.getObjectByName('hand_R'),focus=figures.hex.focus;
 hand.getWorldPosition(palmPoint);figures.hex.figure.worldToLocal(palmPoint);
 focus.position.x=palmPoint.x+.39;focus.position.z=palmPoint.z+.047;
 focus.position.y=palmPoint.y+.148
}
// Animate the two lower limb islands of a batched guard, retaining one draw.
function march(e,dt,p){
 const o=e.guard.visible?e.guard:e.bones;
 if(!o.userData.gait){
 o.geometry=o.geometry.clone();
 let a=o.geometry.attributes.position,idx=[];
 for(let i=0;i<a.count;i++)if(a.getY(i)<.77&&abs(a.getX(i))<.305&&abs(a.getZ(i))<.23)idx.push(i);
 o.userData.gait={idx,src:a.array.slice()}
 }
 let step=Math.min(.34,hypot(e.lastPoint.x-p.x,e.lastPoint.z-p.z));e.lastPoint.copy(p);
 e.phase+=step*4.4;e.stride+=(Math.min(1,step/Math.max(dt,.001))-e.stride)*(1-Math.exp(-16*dt));
 let {idx,src}=o.userData.gait,a=o.geometry.attributes.position;
 for(let i of idx){
 let s=src[i*3]<0?-1:1,y=src[i*3+1],w=Math.max(0,.74-y)*e.stride;
 a.setY(i,y+w*.15*Math.max(0,s*cos(e.phase)));
 a.setZ(i,src[i*3+2]+w*.45*s*sin(e.phase))
 }
 a.needsUpdate=true
}
