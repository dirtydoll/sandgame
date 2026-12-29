'use strict';
// The hips, shoulders and head each have a different rest transform.
const stature=1.28,eyeLevel=1.075,castHeight=.94;
let meleeStroke=false;
bodyRig.scale.set(.99,.735,.97);
headRig.position.set(0,.544,-.038);
headRig.scale.set(.94,1.142,.96);
bagRig.position.set(0,.216,.272);
bagRig.scale.set(1.04,1.13,.94);
habit.scale.set(.92,.727,.96);
mantle.scale.set(.91,.87,.93);
fpHand.scale.setScalar(.84);
for(let {thigh,calf,arm,fore,s} of limbs){
 thigh.position.set(s*.128,.485,0);thigh.scale.set(1.01,.545,1);
 calf.scale.set(1.12,1.005,.967);
 arm.position.set(.292*s,.414,.012);arm.scale.set(1.14,1.018,1.08);
 fore.scale.set(1.13,1,1.05);
 joint(calf,0,0,0,(box,oval,tube)=>{
  tube(1,0,-.32,0,.094,.06,.105,oxblood);
  box(s*.082,-.32,-.046,.023,.078,.062,ochre);
  box(0,-.394,-.155,.161,.083,.079,0x554137)
 });
 joint(arm,0,0,0,(box,oval,tube)=>{
  tube(.73,0,-.067,0,.133,.122,.14,0x583f32);
  tube(.99,0,-.129,0,.134,.023,.141,0xc09152);
  for(let j=-1;j<2;j++)oval(.114*s,-.09,j*.052,.014,.017,.017,ochre)
 });
}
const flesh=0xb57952,sunburn=0x965535,brow=0x583830;
joint(headRig,0,0,0,(box,oval,tube)=>{
 oval(0,.151,-.156,.158,.187,.128,flesh);
 oval(0,.147,-.283,.044,.076,.053,flesh);
 oval(0,.11,-.314,.059,.041,.043,0xbc7750);
 for(let s of [-1,1]){
  oval(.088*s,.118,-.248,.057,.047,.039,sunburn);
  oval(.067*s,.183,-.278,.045,.021,.014,0x39211b);
  oval(.067*s,.183,-.291,.031,.012,.009,0xd4b89c);
  oval(.061*s,.182,-.298,.012,.014,.007,0x211911);
  oval(.065*s,.187,-.304,.0038,.004,.003,0xffe9bf);
  oval(.073*s,.212,-.28,.073,.023,.026,brow,.22*s);
  oval(.078*s,.222,-.284,.061,.012,.021,0xb29978,.25*s);
  oval(.045*s,.102,-.313,.01,.006,.006,0x54291d);
  for(let j=0;j<3;j++)oval(s*(.095+j*.011),.188-j*.008,-.264+j*.005,.018,.003,.008,0x78412c,s*.21)
 }
 for(let j=0;j<2;j++)oval(0,.256+j*.022,-.264+j*.011,.081-j*.012,.004,.01,0x985934)
});
const beardRig=new T.Group();headRig.add(beardRig);
joint(beardRig,0,0,0,(box,oval,tube)=>{
 const strands=[0x51372c,0x674536,0x9c7656,0xb59776,0x49322a];
 oval(0,.009,-.221,.175,.148,.093,0x443025);
 for(let j=-11;j<=11;j++){
  let u=j/11,w=abs(u),c=strands[(j+12)%5];
  oval(.137*u,.015+w*.053,-.282+.051*w,.025,.12-w*.04,.035,c,-.26*u);
  oval(.077*u,-.106+w*.064,-.269+.026*w,.018,.115-w*.044,.03,c,-.39*u)
 }
 for(let s of [-1,1]){
  for(let k=0;k<4;k++)oval(s*(.065+k*.004),.065-k*.011,-.329+.004*k,.079,.014,.017,strands[k],-.39*s);
  for(let j=0;j<8;j++)oval(s*(.093+.012*sin(j*2)),.02-j*.027,-.31+.009*cos(j*2),.034,.036,.024,strands[j%4],s*.49);
  for(let y of [-.014,-.142])tube(.95,.094*s,y,-.311,.04,.026,.033,0xc28c49);
  oval(.098*s,-.19,-.312,.021,.055,.019,0x684132)
 }
 tube(.99,0,-.191,-.278,.042,.024,.037,ochre);
 oval(0,-.228,-.282,.031,.054,.026,brow)
});
joint(bodyRig,0,0,0,(box,oval,tube)=>{
 tube(.89,0,.204,0,.255,.281,.183,0x425251);
 tube(.97,0,.095,0,.251,.12,.194,leather);
 box(0,.097,-.194,.124,.098,.028,ochre);
 box(0,.097,-.213,.086,.056,.017,sole);
 for(let s of [-1,1]){
 box(s*.214,.098,-.106,.116,.163,.127,0x815439);
 box(s*.214,.134,-.177,.12,.067,.029,0x996445);
 oval(s*.214,.113,-.197,.014,.016,.01,ochre);
 }
});
joint(bagRig,0,0,0,(box,oval,tube)=>{
 for(let s of [-1,1]){
  tube(.99,s*.195,-.103,.097,.057,.155,.058,0x76533a);
  tube(.99,s*.195,-.05,.097,.059,.021,.061,ochre)
 }
 box(0,-.016,.146,.108,.108,.009,ochre,pi/4);
 box(0,-.016,.155,.076,.076,.01,0x213f3b,pi/4);
 oval(0,-.016,.17,.025,.03,.017,0x91c3ad);
});
function dryShot(a,b,h){
 const u=a-x,v=b-z;
 let limit=1;
 if(site.visible&&state!=='feed'){
 const [ox,oz]=local(x,z),[tx,tz]=local(a,b);
 limit=castLayout(kind,ox,groundAt()+leap+castHeight-base,oz,tx-ox,h-groundAt()-leap-castHeight,tz-oz,.022)
 }
 return limit
}
const muzzle=new V(),castRoot=new V();
function muzzlePoint(){
 handMagic.show();fpMagic.show();
 const tip=fpHand.visible?fpMagic.crystal:handMagic.crystal;
 tip.getWorldPosition(muzzle);
 castRoot.set(x,groundAt()+leap+castHeight,z);
 if(muzzle.distanceTo(castRoot)>1.32)muzzle.copy(castRoot);
 let k=dryShot(muzzle.x,muzzle.z,muzzle.y);
 if(k<1)muzzle.lerpVectors(castRoot,muzzle.clone(),Math.max(0,k-.08));
 return muzzle
}
function muzzleClear(u,h,v){
 let q=muzzlePoint(),[a,b]=local(q.x,q.z);
 return castLayout(kind,a,q.y-base,b,u-a,h-q.y+base,v-b,.025)>.999
}
