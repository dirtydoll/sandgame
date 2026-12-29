'use strict';
// One vertex-coloured mesh per joint, and a flexible, double-sided mantle.
const traveller=new T.Group(),bodyRig=new T.Group(),headRig=new T.Group(),bagRig=new T.Group();
scene.add(traveller);traveller.add(bodyRig);bodyRig.add(headRig,bagRig);
const wool=new T.MeshLambertMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide});
const oxblood=0x493831,brick=0x8d6952,linen=0xc6b597,ochre=0xa88656,leather=0x553825,sole=0x302427,ink=0x142536,petrol=0x404845;
function joint(parent,x,y,z,design){
 let pos=[],rgb=[];
 function add(g,x,y,z,w,h,d,c,r=0,l=0){
 if(g.index)g=g.toNonIndexed();
 g.scale(w,h,d);g.rotateX(l);g.rotateZ(r);g.translate(x,y,z);
 let col=new T.Color(c);
 pos.push(...g.attributes.position.array);
 for(let i=0;i<g.attributes.position.count;i++)rgb.push(col.r,col.g,col.b)
 }
 design((...a)=>add(new T.BoxGeometry(),...a),(...a)=>add(new T.IcosahedronGeometry(1,1),...a),
 (top,...a)=>add(new T.CylinderGeometry(top,1,1,18),...a));
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
 let o=new T.Mesh(g,wool);o.position.set(x,y,z);parent.add(o);return o
}
joint(bodyRig,0,0,0,(box,oval,tube)=>{
 tube(1.2,0,.225,0,.192,.5,.142,petrol);
 tube(.99,0,.063,0,.217,.098,.163,leather);
 box(0,.06,-.163,.106,.079,.028,ochre);
 tube(.64,0,.45,0,.345,.193,.246,brick,-.04);
 tube(.7,0,.537,0,.268,.121,.208,oxblood,.06);
 for(let s of [-1,1])box(s*.124,.305,-.153,.048,.338,.035,leather,s*-.178);
 box(.215,.04,0,.124,.158,.182,leather);
 box(.222,.077,-.088,.092,.053,.03,ochre)
});
headRig.position.y=.565;
joint(headRig,0,0,0,(box,oval,tube)=>{
 oval(0,.16,-.153,.165,.195,.103,0x211b18);
 tube(.79,0,.078,-.114,.16,.146,.142,0x4b3e36,.055);
});
bagRig.position.set(0,.241,.244);
const knapsack=joint(bagRig,0,0,0,(box,oval,tube)=>{
 box(0,0,0,.363,.381,.181,leather);
 box(0,.105,.083,.39,.17,.068,0x98512a,-.015);
 box(0,-.095,.121,.26,.134,.048,0x834222);
 for(let s of [-1,1]){
 box(s*.128,0,.114,.039,.388,.042,sole);
 box(s*.128,.034,.145,.054,.049,.022,ochre);
 box(s*.128,.034,.158,.026,.022,.004,sole)
 }
 box(0,.104,.124,.069,.069,.012,ochre,pi/4)
});
const bedroll=joint(bagRig,0,0,0,(box,oval,tube)=>{
 tube(1,0,.291,0,.092,.541,.092,petrol,pi/2);
 for(let s of [-1,1]){
 tube(1,.16*s,.291,0,.097,.043,.097,leather,pi/2);
 tube(1,.257*s,.291,0,.087,.02,.087,linen,pi/2);
 box(s*.239,-.081,0,.102,.191,.141,0x99552e);
 box(s*.239,-.031,.079,.108,.051,.027,ochre)
 }
});
const limbs=[];
for(let s of [-1,1]){
 let thigh=joint(traveller,.118*s,.88,0,(box,oval,tube)=>{
 tube(1.22,0,-.199,0,.108,.422,.105,ink)
 });
 let calf=joint(thigh,0,-.399,0,(box,oval,tube)=>{
 tube(1.24,0,-.177,0,.074,.37,.076,0x4c3d36);
 tube(1.17,0,-.267,0,.084,.253,.092,leather);
 tube(1,0,-.167,0,.106,.049,.106,0x98532b);
 box(0,-.398,-.047,.168,.123,.282,leather);
 box(0,-.459,-.051,.172,.049,.292,sole)
 });
 let arm=joint(bodyRig,.283*s,.428,0,(box,oval,tube)=>{
 tube(1.37,0,-.12,0,.089,.29,.095,oxblood);
 tube(1,0,-.232,0,.102,.041,.102,ochre);
 oval(0,-.012,0,.124,.116,.129,brick)
 });
 let fore=joint(arm,0,-.266,0,(box,oval,tube)=>{
 tube(1.35,0,-.125,0,.06,.26,.068,linen);
 tube(1.2,0,-.211,0,.07,.122,.071,leather);
 oval(0,-.311,0,.077,.101,.079,sole)
 });
 limbs.push({s,thigh,calf,arm,fore})
}
const mantle=(()=>{
 let g=new T.BufferGeometry(),id=[],rgb=[],p=new T.BufferAttribute(new Float32Array(33*23*3),3);
 for(let i=0;i<23;i++)for(let j=0;j<33;j++){
 let k=i*33+j,c=new T.Color(i===21||j===1||j===31?ochre:0x9b7454);
 rgb.push(c.r,c.g,c.b);if(i<22&&j<32)id.push(k,k+33,k+1,k+1,k+33,k+34)
 }
 g.setIndex(id);g.setAttribute('position',p);g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 let u=[];for(let i=0;i<23;i++)for(let j=0;j<33;j++)u.push(j/16,i/11);g.setAttribute("uv",new T.Float32BufferAttribute(u,2));let o=new T.Mesh(g,wool);o.frustumCulled=false;bodyRig.add(o);return o
})();
const footShadow=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({color:0x431c0d,transparent:true,opacity:.29,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
footShadow.rotation.x=-pi/2;footShadow.scale.set(.41,.31,1);scene.add(footShadow);
let stepAngle=0,pace=0,bodyYaw=0,third=false,boom=0;
const wrapAngle=a=>Math.atan2(sin(a),cos(a));
function animateWalker(dt,mx,mz,groundY){
 let len=hypot(mx,mz),speed=Math.min(7,len/Math.max(.0001,dt)),moving=smooth(.02,1.65,speed);
 let dir=len>.00001?Math.atan2(-mx,-mz):yaw;
 let diff=wrapAngle(dir-yaw),back=abs(diff)>2.12;
 let target=yaw+T.MathUtils.clamp(wrapAngle(diff+(back?pi:0)),-.91,.91);
 bodyYaw+=wrapAngle(target-bodyYaw)*(1-Math.exp(-12*dt));
 pace+=(moving-pace)*(1-Math.exp(-14*dt));
 let run=smooth(4,6.6,speed);
 stepAngle+=len*(back?-1:1)*(5.35-run*1.54);
 let phase=stepAngle;
 traveller.position.set(x,groundY+leap+.018-.014*pace*cos(2*phase),z);
 traveller.rotation.y=bodyYaw;
 bodyRig.position.y=.485+.005*sin(t*2.1);
 bodyRig.rotation.set(-.24*sin(pi*rushTime/.22)-.057-.118*run,-.095*pace*sin(phase),.034*pace*cos(phase));
 if(picking){bodyRig.rotation.x=-.57;bodyRig.position.y-=.093}
 headRig.rotation.set(pitch*.5+.04,wrapAngle(yaw-bodyYaw)*.78,0);
 knapsack.scale.setScalar(large?1.19:1);bedroll.visible=large;
 bagRig.rotation.x=.063*sin(phase*2)*pace;
 for(let {s,thigh,calf,arm,fore} of limbs){
 let swing=s*sin(phase),lift=Math.max(0,s*cos(phase)*(back?-1:1));
 let kick=pace*lift*(.59+.45*run);
 thigh.rotation.x=pace*swing*(.61+.29*run)+kick*.44;
 let tuck=smooth(0,.72,leap);thigh.rotation.x+=tuck*(.58+s*.37);calf.rotation.x=-.08-kick-tuck*(.94+s*.2);
 arm.rotation.z=s*(s===1?.32:.16);arm.rotation.x=-pace*swing*(.49+.2*run)-.08;
 fore.rotation.x=.3+run*.61;
 if(s===1){arm.rotation.x=.38-.16*swing*pace+.12*run;arm.rotation.z=.19;fore.rotation.x=.78+.095*pace*cos(phase)}
 if(airborne){arm.rotation.z+=.34*s;arm.rotation.x+=.15*s}
 if(rushTime){arm.rotation.x-=.38*sin(pi*rushTime/.22);thigh.rotation.x+=s*.31*sin(pi*rushTime/.22)}
 if(picking){arm.rotation.x=.88+s*.14*sin(11*t);fore.rotation.x=.45+.18*cos(11*t);thigh.rotation.x=.65;calf.rotation.x=-1.16}
 if(s===1&&attackCD>0){let punch=sin(pi*attackCD/.21);arm.rotation.x+=(meleeStroke?1.15:.67)*punch;fore.rotation.x-=.39*punch;arm.rotation.z-=(meleeStroke?.62:.22)*punch;bodyRig.rotation.y+=(meleeStroke?.35:.12)*punch}
 }
 beardRig.rotation.x=.039*sin(t*3)+pace*.08*sin(phase);habit.rotation.x=.09*pace+.035*storm*sin(t*2);habit.rotation.z=.045*pace*sin(phase);let p=mantle.geometry.attributes.position;
 for(let i=0;i<23;i++)for(let j=0;j<33;j++){
 let a=j/16-1,v=i/22;
 p.setXYZ(i*33+j,a*(.31+v*.155)+v*v*(.06+storm*.14+.046*sin(4*t+v*7)),
 .485-v*(1.18+.024*sin(j*1.78))+.06*v*pace*sin(phase*2+a),
 .184+.19*v+.064*sin(pi*v)+.049*sin(j*1.1+v*2+sin(t*3)*v)*v-.069*a*a+v*v*(.115+.34*pace+.071*sin(phase+a*3)))
 }
 p.needsUpdate=true;mantle.geometry.computeVertexNormals();
 footShadow.position.set(x,groundY+leap+.035,z);
 footShadow.rotation.set(-pi/2+Math.atan((height(x,z+.13)-height(x,z-.13))/.26),0,0);
}


// Save a local AABB for each architectural piece before geometry batching.
// Intersect a finite segment with expanded boxes. A value of one means clear.
function castLayout(which,a,h,b,da,dh,db,pad=0){
 let limit=1,ix=1/(da||1e-10),iy=1/(dh||1e-10),iz=1/(db||1e-10);
 for(let {min:l,max:r} of layouts[which].solids){
 let x0=(l.x-pad-a)*ix,x1=(r.x+pad-a)*ix;
 if(Math.min(x0,x1)>limit||Math.max(x0,x1)<0)continue;
 let z0=(l.z-pad-b)*iz,z1=(r.z+pad-b)*iz;
 let start=Math.max(0,Math.min(x0,x1),Math.min(z0,z1)),end=Math.min(limit,Math.max(x0,x1),Math.max(z0,z1));
 if(end<start)continue;
 let y0=(l.y-pad-h)*iy,y1=(r.y+pad-h)*iy;
 start=Math.max(start,Math.min(y0,y1));
 if(start<=Math.min(end,Math.max(y0,y1)))limit=start
 }
 return limit
}
function canTouch(a,b,tx,tz,ty,which){
 const feet=elevation([a,b],which),top=feet+eyeLevel;
 if(abs(feet-elevation([tx,tz],which))>1.08)return false;
 return castLayout(which,a,top,b,tx-a,ty-top,tz-b,.008)>.995
}
function reachableCache(){
 let room=currentRoom();if(!room||room[2])return null;
 let [[a,b],,isHome]=room,choice=null,dist=1.63;
 for(let i=0;i<supplies.length;i++){
 let obj=isHome?house.getObjectByName('cache'+i):supplies[i].obj;
 let p=obj.position,d=hypot(a-p.x,b-p.z);
 if(obj.visible&&(!atlas(isHome?home.kind:kind)||abs(p.y-deck*H)<1.1)&&d<dist&&canTouch(a,b,p.x,p.z,p.y+.26,isHome?home.kind:kind)){choice=obj;dist=d}
 }
 return choice
}
function cameraLimit(h,dx,dy,dz){
 let limit=1;
 function test(a,b,r,y,which){
 if(abs(a)>36||abs(b)>36)return;
 let c=cos(r),s=sin(r);
 limit=Math.min(limit,castLayout(which,a,h-y,b,dx*c-dz*s,dy,dz*c+dx*s,.147))
 }
 if(site.visible&&state!=="feed")test(...local(x,z),rotation,base,kind);
 if(home)test(...coords(x,z,home),home.r,home.y,home.kind);
 for(let n=1;n<=30&&n/30<=limit+.034;n++){
 let k=Math.min(n/30,limit),u=x+dx*k,v=z+dz*k;
 if(h+dy*k<height(u,v)+floorAt(u,v)+.26){limit=Math.max(0,k-.04);break}
 }
 return Math.max(0,limit-.007)
}
const viewSwitch=document.querySelector('#viewSwitch'),sight=document.querySelector('#aim');
function toggleView(){
 third=!third;boom=0;bodyYaw=yaw;
 viewSwitch.textContent=(third?'От 1-го':'От 3-го')+(mobile?'':' · T');
 viewSwitch.blur()
}
viewSwitch.onclick=toggleView;
viewSwitch.textContent='От 3-го'+(mobile?'':' · T');
window.addEventListener('keydown',e=>{if(!e.repeat&&e.code==='KeyT')toggleView()});
let viewDistance=0;
function followHero(dt,mx,mz){
 const groundY=height(x,z)+floorAt(x,z),eye=groundY+leap+eyeLevel;
 let over=false;
 if(third){
 animateWalker(dt,mx,mz,groundY);
 const portrait=keys.has('KeyO')&&attackCD<=0&&!mx&&!mz;
 const r=portrait?-.182:pitch-.222,span=portrait?1.48:mobile?2.97:2.66;
 const behind=span*cos(r),side=(camera.aspect<.85?.39:.64);
 let dx=behind*sin(yaw)+side*cos(yaw),dz=behind*cos(yaw)-side*sin(yaw),dy=-span*sin(r);
 if(portrait){dx=-behind*sin(yaw+.18);dz=-behind*cos(yaw+.18);dy=.016}
 let max=cameraLimit(eye,dx,dy,dz);
 boom=Math.min(max,boom+(max-boom)*(1-Math.exp(-11*dt)));
 viewDistance=span*boom;
 over=viewDistance>.77;
 if(over){
 camera.position.set(x+dx*boom,eye+dy*boom,z+dz*boom);
 if(portrait)camera.lookAt(x,eye-.39,z);else camera.rotation.set(r,yaw,0,'YXZ')
 }
 }else viewDistance=0;
 traveller.visible=footShadow.visible=over;
 if(!over){
 camera.position.set(x,eye+.021*sin(bob),z);camera.rotation.set(pitch,yaw,0,'YXZ')
 }
 const swing=picking?.45+.18*sin(t*10):attackCD>0?sin(pi*attackCD/.21):0;
 fpHand.visible=!over;
 fpHand.position.set((camera.aspect<1?.093:.237)-swing*.23,-.206+.012*sin(bob)+swing*.08,-.435-.083*swing);
 fpHand.rotation.set(-.92-(meleeStroke?.92:.39)*swing,-.09+.54*swing,.08+.75*swing);
 handFocus.scale.setScalar(useStaff?.84:.96);
 handFocus.rotation.set(-1.19-(meleeStroke?.98:.21)*swing+.38*pitch,.03,-.17-.08*swing);
 // Project the interaction marker from the player's space, independent of boom distance.
 let point=new V(x-4*sin(yaw)*cos(pitch),eye+4*sin(pitch),z-4*cos(yaw)*cos(pitch));
 let focus=nearest||nearWood;
 if(focus&&focus.visible){focus.updateWorldMatrix(true,false);point.set(0,nearest?.39:.91,0).applyMatrix4(focus.matrixWorld)}
 else if(!atHome&&site.visible&&state!=="feed"){
 let [a,b]=local(x,z),e=spellTarget(a,b);
 if(e){e.body.updateWorldMatrix(true,false);point.set(0,1.26,0).applyMatrix4(e.body.matrixWorld)}
 }
 camera.updateMatrixWorld();
 point.project(camera);
 let mark=over&&point.z<1&&abs(point.x)<.96&&abs(point.y)<.96;
 sight.style.left=(mark?50+point.x*50:50)+'%';sight.style.top=(mark?50-point.y*50:50)+'%'
}
function spellTarget(a,b){if(!enclosed&&atlas(kind))return null;
 let best=null,nearestDist=spellRange();
 for(let e of enemies){
 if(!e.hp||!site.visible||deck!==(e.post?.f||0))continue;
 let p=e.body.position,u=p.x-a,v=p.z-b,d=hypot(u,v);
 let eye=height(x,z)+floorAt(x,z)+leap+castHeight-base,goalY=(e.post?.f||0)*H+1.19;
 if(Math.hypot(d,goalY-eye)>=nearestDist||Math.abs(eye-goalY)>2.1)continue;
 if(castLayout(kind,a,eye,b,u,goalY-eye,v,.034)<.999||!muzzleClear(p.x,goalY,p.z))continue;
 let aim=-(u*sin(yaw-rotation)+v*cos(yaw-rotation))/Math.max(.001,d);
 if((aim>(d>2.35?.87:.36)&&abs(pitch-Math.atan2(goalY-eye,d))<.95)||d<1.21){best=e;nearestDist=d}
 }
 return best
}
let hasStaff=false,useStaff=false,casts=0,spellAge=1;
const equipButton=document.querySelector('#equip');
function equipUI(){
 equipButton.hidden=!hasStaff;
 equipButton.textContent=(useStaff?'Взять палочку':'Взять посох')+(mobile?'':' · Q')
}
function equip(){
 if(!hasStaff||!hp)return;
 useStaff=!useStaff;
 if(!save()){useStaff=!useStaff;return}
 equipUI();tell(useStaff?incantations[selectedRune]:'Палочка · '+schools[attune])
}
equipButton.onclick=equip;
window.addEventListener('keydown',e=>{if(e.code==='KeyQ'&&!e.repeat)equip()});
function arcana(parent){
 let rig=new T.Group();parent.add(rig);
 let wand=joint(rig,0,0,0,(box,oval,tube)=>{
 tube(.51,0,.18,0,.028,.564,.028,0x824221);
 for(let y of [-.077,.109,.359,.421])tube(1,0,y,0,.03,.028,.03,ochre);
 oval(0,.448,0,.045,.068,.045,petrol)
 });
 let staff=joint(rig,0,0,0,(box,oval,tube)=>{
 tube(.93,0,-.094,0,.041,1.524,.041,leather);
 for(let y of [-.83,-.29,.28,.535,.606])tube(1,0,y,0,.054,.053,.054,ochre);
 for(let sign of [-1,1]){
 box(.072*sign,.693,0,.04,.219,.05,ochre,-sign*.625);
 box(.112*sign,.853,0,.032,.166,.043,ochre,sign*.39)
 }
 });
 let crystal=piece(rig,new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0x75f7ff}),0,0,0);
 function show(){
 wand.visible=!useStaff;staff.visible=useStaff;
 crystal.position.y=useStaff?.82:.484;
 crystal.scale.setScalar(useStaff?.082:.027);crystal.scale.y*=1.56;
 crystal.rotation.y=t;
 crystal.material.color.setHex(pigments[useStaff?selectedRune:attune])
 }
 return {rig,crystal,show}
}
const handMagic=arcana(limbs[1].fore),handFocus=handMagic.rig;
handFocus.position.set(.02,-.32,-.086);
const fpHand=new T.Group();scene.add(camera);camera.add(fpHand);
const fpMagic=arcana(fpHand);
joint(fpHand,0,0,0,(box,oval,tube)=>{
 oval(0,0,0,.079,.089,.079,leather);
 tube(.88,0,-.144,.078,.084,.253,.091,petrol,0,-.63);
 tube(1,0,-.092,.042,.089,.039,.09,ochre,0,-.63)
});
const impact=new V(),origin=new V(),path=new V(),sparks=new T.Group();
const spellMaterial=new T.MeshBasicMaterial({color:0x87ffff,transparent:true,depthWrite:false});
let mote=piece(sparks,new T.IcosahedronGeometry(.095,1),spellMaterial,0,0,0);
let halo=piece(sparks,new T.TorusGeometry(1,.045,5,18),spellMaterial,0,0,0);
scene.add(sparks);sparks.visible=false;
const trail=piece(sparks,new T.CylinderGeometry(.008,.036,1,6),spellMaterial,0,0,0);
const axisY=new V(0,1,0),dirSpell=new V();
function castMagic(e){
 casts++;spellAge=0;origin.copy(muzzlePoint());
 spellMaterial.color.setHex(pigments[useStaff?selectedRune:attune]);
 if(e){
 impact.copy(e.body.position);impact.y=(e.post?.f||0)*H+1.19;site.localToWorld(impact)
 }else{
 let range=spellRange(),dx=-sin(yaw)*cos(pitch)*range,dz=-cos(yaw)*cos(pitch)*range,dy=sin(pitch)*range;
 let h=height(x,z)+floorAt(x,z)+leap+castHeight;
 let k=cameraLimit(h,dx,dy,dz);
 impact.set(x+k*dx,h+k*dy,z+k*dz);
 if(site.visible&&state!=='feed'){
 let [u,v]=local(origin.x,origin.z),[a,b]=local(impact.x,impact.z);
 let f=castLayout(kind,u,origin.y-base,v,a-u,impact.y-origin.y,b-v,.026);
 if(f<1)impact.lerp(origin,1-f+.002)
 }
 }
}
function renderSpell(dt){
 handMagic.show();fpMagic.show();
 spellAge+=Math.min(dt,.13);
 if(spellAge>=.36){sparks.visible=false;return}
 sparks.visible=true;
 
 let f=smooth(0,.172,spellAge);
 dirSpell.subVectors(impact,origin);
 let tail=Math.min(1.03,dirSpell.length()*Math.min(f,1-f));
 trail.visible=tail>.001;
 if(trail.visible){
 dirSpell.normalize();trail.quaternion.setFromUnitVectors(axisY,dirSpell);
 trail.scale.y=tail;trail.position.copy(dirSpell).multiplyScalar(-tail*.5)
 }
 path.lerpVectors(origin,impact,f);sparks.position.copy(path);
 halo.quaternion.copy(camera.quaternion);
 halo.scale.setScalar(.076+smooth(.135,.36,spellAge)*.31);
 mote.scale.setScalar(1.42-.68*f);
 spellMaterial.opacity=(1-smooth(.18,.36,spellAge))*(reduced?.48:.92)
}

function knight(parent){
 const unit=joint(parent,0,0,0,(box,oval,tube)=>{
 const plate=0x627181,rim=0xbac2bd,black=0x28313e,red=0x8c1921;
 for(let sign of [-1,1]){
 tube(1.12,.139*sign,.38,0,.103,.73,.108,black);
 tube(1.2,.139*sign,.27,0,.104,.35,.116,plate);
 oval(.139*sign,.481,.064,.14,.135,.112,rim);
 box(.139*sign,.077,.035,.211,.155,.308,black);
 tube(1.25,.335*sign,1.17,.051,.09,.48,.12,black,sign*.11);
 oval(.326*sign,1.382,0,.211,.164,.229,plate);
 tube(.89,.335*sign,1.35,0,.18,.054,.215,ochre);
 tube(1,.348*sign,1.119,.229,.102,.433,.107,plate,0,1.24)
 }
 tube(.71,0,.831,0,.354,.37,.208,black);
 tube(1.4,0,1.18,0,.242,.475,.166,plate);
 box(0,1.01,.197,.22,.792,.033,red);
 box(0,1.277,.226,.134,.134,.04,ochre,pi/4);
 tube(1,0,.96,0,.306,.09,.234,leather);
 tube(.91,0,1.606,0,.222,.368,.201,plate);
 oval(0,1.788,0,.216,.145,.213,plate);
 tube(1,0,1.65,0,.23,.073,.227,black);
 tube(1,0,1.702,0,.231,.03,.224,ochre);
 for(let i=-2;i<=2;i++)box(i*.048,1.546,.205,.019,.101,.022,black);
 box(0,1.618,.228,.032,.213,.024,rim);
 oval(0,1.944,-.026,.073,.205,.119,red);
 oval(0,2.015,-.145,.058,.084,.192,red);
 tube(.98,.31,1.032,.421,.346,.085,.422,ochre,0,pi/2);
 tube(.99,.31,1.032,.468,.314,.066,.386,red,0,pi/2);
 box(.31,1.032,.512,.21,.21,.039,ochre,pi/4)
 });
 const eyes=piece(unit,new T.BoxGeometry(.243,.029,.024),new T.MeshBasicMaterial({color:0x7eefff}),0,1.65,.219);

 return unit
}
for(let e of enemies){
 let wrappings=e.body;
 site.remove(wrappings);e.body=new T.Group();e.body.add(wrappings);site.add(e.body);
 e.wraps=wrappings;e.guard=knight(e.body);e.guard.visible=false;e.bones=skeleton(e.body,e===enemies[1]);e.bones.visible=false
}
function skeleton(parent,heavy){
 const boneTone=0xffe9bf,rustIron=0x554941,metal=heavy?0x769299:0x635348;
 let o=joint(parent,0,0,0,(box,oval,tube)=>{
 for(let s of [-1,1]){
 tube(.92,.142*s,.271,0,.046,.392,.054,boneTone);
 tube(1.11,.124*s,.66,0,.061,.388,.059,boneTone,s*.09);
 oval(.145*s,.454,0,.074,.082,.081,boneTone);
 box(.15*s,.07,.064,.158,.12,.28,leather);
 tube(.94,.332*s,1.205,0,.05,.366,.054,boneTone,s*.29);
 tube(1,.39*s,1.062,.209,.049,.461,.047,boneTone,0,1.34);
 oval(.39*s,1.01,.427,.075,.088,.092,boneTone);
 oval(.275*s,1.401,0,.165,.131,.18,heavy?metal:leather);
 }
 tube(1.23,0,1.104,-.057,.049,.698,.05,boneTone);
 for(let j=0;j<5;j++)tube(1.04,0,1.03+j*.072,0,.188+j*.018,.039,.14,boneTone);
 box(0,1.207,0,.049,.43,.299,boneTone);
 tube(.83,0,.884,0,.289,.2,.179,leather);
 box(0,.866,.19,.12,.12,.043,ochre,pi/4);
 tube(.88,0,1.443,0,.309,.136,.231,heavy?0x863724:petrol);
 oval(0,1.706,0,.232,.227,.213,boneTone);
 box(0,1.566,.08,.242,.114,.169,boneTone);
 for(let s of [-1,1])oval(.087*s,1.716,.168,.078,.068,.059,ink);
 box(0,1.633,.191,.039,.044,.04,ink,pi/4);
 for(let i=-2;i<=2;i++)box(i*.039,1.562,.17,.011,.044,.011,sole);
 tube(1,0,1.817,0,.239,.079,.224,metal);
 tube(.47,0,1.918,0,.231,.14,.215,metal);
 tube(.3,0,2.004,0,.103,.05,.103,metal);
 tube(1,0,1.8,0,.24,.024,.226,heavy?ochre:rustIron);
 if(heavy){
 box(0,1.758,.235,.04,.19,.036,metal);
 for(let s of [-1,1])box(s*.195,1.704,.06,.049,.241,.172,metal);
 for(let j=0;j<7;j++)oval((j-3)*.096,1.39,-.002,.118,.16,.162,0x493a32);
 }
 let r=heavy?.467:.31;
 tube(1,.352,1.05,.477,r,.075,r,metal,0,pi/2);
 tube(1,.352,1.05,.524,r*.891,.042,r*.891,heavy?0x952a20:0x165272,0,pi/2);
 for(let s of [-1,1])box(.352,1.05,.551,.056,r*1.74,.016,ochre,s*.55);
 tube(.67,.352,1.05,.58,r*.27,.119,r*.27,metal,0,pi/2)
 });
 let glow=new T.MeshBasicMaterial({color:heavy?0xffb248:0x99ffee});
 for(let s of [-1,1])piece(o,new T.OctahedronGeometry(.025),glow,s*.084,1.705,.212);
 return o
}
function foeData(k,i){
 if(k%3===2){
 const strong=i===1;
 return {title:strong?'Страж кургана':'Дружинник',type:strong?'warden':'raider',hp:(strong?4:2)+(k===5?1:0),hit:(strong?19:14)+(k===5?2:0),speed:strong?2.65:3.8,scale:strong?1.06:.94}
 }
 if(k%3===1)return {title:'Рыцарь',type:'knight',hp:k===4||k>=9&&atlas(k).w===4?4:3,hit:k===4?22:20,speed:3.36,scale:1.1};
 return {title:'Мумия',type:'mummy',hp:k===6?4:k===3||k>=9&&atlas(k).d===4?3:2,hit:k===6?19:k===3?16:14,speed:2.42,scale:1}
}
function dressFoes(){
 for(let [i,e] of enemies.entries()){
 if(e.ranged){if(e===ranger)deploy();continue}let data=foeData(kind,i);
 Object.assign(e,data);
 if(e.extra){
 let plan=atlas(kind);e.post=null;
 if(plan){
 let spots=posts(plan);e.post=spots.melee[e.extra-1]
 }
 if(!e.post)e.hp=0
 }
 e.wraps.visible=kind%3===0;e.guard.visible=kind%3===1;e.bones.visible=kind%3===2;
 e.body.scale.setScalar(data.scale)
 }
 distributeArchers();placeLoot();for(let e of enemies){e.lastHit=-2;e.hp=e.maxLife=Math.round(e.hp*(e.type==='warden'||e.type==='knight'?1.55:e.ranged?1.35:1.45))}
}
