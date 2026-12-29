'use strict';
let chargedTime=0,sparkDelay=0;
const crackle=new T.LineBasicMaterial({color:0xc1fbff,transparent:true,opacity:.95});
const staticBrush=new T.LineBasicMaterial({color:0x335972});
const staticMist=new T.SpriteMaterial({color:0x49baff,map:mistMap,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending});
for(let [i,o] of thorns.entries()){
 o.userData.live=i%3===1;
 if(!o.userData.live)continue;
 o.material=staticBrush;
 const a=[];
 for(let j=0;j<5;j++){
 let u=i*1.81+j*2.4,prev;
 for(let k=0;k<=12;k++){
 let b=u+k*.17,r=.46+.068*sin(k*37+j*32+i),v=sin(u*2+.3*k)*.84;
 let curr=[r*cos(v)*cos(b),r*sin(v),r*cos(v)*sin(b)];
 if(prev)a.push(...prev,...curr);
 prev=curr
 }}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));
 o.add(new T.LineSegments(g,crackle));
 let mist=new T.Sprite(staticMist);mist.scale.setScalar(1.73);o.add(mist)
}
function clearStatic(){
 chargedTime=sparkDelay=0;
 for(let o of thorns){o.visible=false;o.userData.touch=false;o.userData.prev=false}
}
function stepPace(dt){
 const span=Math.min(dt,chargedTime);chargedTime=Math.max(0,chargedTime-dt);sparkDelay=Math.max(0,sparkDelay-dt);
 return .5*span+(dt-span)*(mired?.58:1)
}
function touchStatic(o){
 let data=o.userData;
 if(!data.live)return;
 const pos=o.position,dx=x-pos.x,dz=z-pos.z,r=.28+.4*o.scale.x;
 let feet=groundAt()+leap,dy=feet-pos.y;
 if(!o.visible||!hp||home||inside||state==='feed'||site.visible&&inRoom(local(x,z))){
 data.touch=data.prev=false;return
 }
 let f=1;
 if(data.prev){
 let u=dx-data.a,v=dz-data.b;
 if(hypot(u,v)<6)f=T.MathUtils.clamp(-(data.a*u+data.b*v)/(u*u+v*v||1),0,1)
 }
 let ax=f===1?dx:data.a+(dx-data.a)*f,az=f===1?dz:data.b+(dz-data.b)*f;
 data.a=dx;data.b=dz;data.prev=true;
 if(data.touch){if(hypot(dx,dz)>r+.22||dy>r+.15)data.touch=false;return}
 if(hypot(ax,az)>r||dy>.375*o.scale.x||dy< -stature-.38*o.scale.x)return;
 if(site.visible){
 let [a,b]=local(x,z),[u,v]=local(pos.x,pos.z);
 if(castLayout(kind,a,feet+.72-base,b,u-a,pos.y-feet-.72,v-b,.022)<.999)return
 }
 data.touch=true;
 if(sparkDelay>0)return;
 heritage.jam=2;sparkDelay=.48;chargedTime=.30;
 let blocked=Math.min(6,wardHP);wardHP-=blocked;
 if(blocked<6){retreatCancel();cancelPick();heritage.calm=0;hp=Math.max(0,hp-(6-blocked))}
 tell('Разряд · −'+(6-blocked)+' ♥ · шаг ×½',1);
 if(!hp)abandon();else save()
}
