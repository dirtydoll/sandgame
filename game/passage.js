'use strict';
const carved=makeCask();
let fine=!mobile;
const quality=document.createElement('button');document.querySelector('#effects').append(quality);
function qualityMode(value){
 fine=value;microDetail.value=fine?1:0;renderer.shadowMap.enabled=fine;
 renderer.shadowMap.needsUpdate=true;quality.textContent=(fine?'Ultra':'Легко')+(mobile?'':' · H');
 resize();if(!fine)renderer.setPixelRatio(Math.min(.85,renderer.getPixelRatio()));
 for(let m of photoMaterials)m.needsUpdate=true
}
quality.onclick=()=>{qualityMode(!fine);quality.blur()};
window.addEventListener('keydown',e=>{if(!e.repeat&&e.code==='KeyH')qualityMode(!fine)});
qualityMode(fine);
let boneMix,boneFigure;
ready=Promise.all([ready,new GLTFLoader().parseAsync(ancientRig,'').then(model=>{
 let o=model.scene;o.updateMatrixWorld(true);let bounds=new T.Box3().setFromObject(o,true);
 let factor=1.84/(bounds.max.y-bounds.min.y);
 o.scale.multiplyScalar(factor);o.position.y=-bounds.min.y*factor;
 o.traverse(m=>{if(m.isSkinnedMesh){m.frustumCulled=false;m.receiveShadow=true;m.material.map=rust;m.material.needsUpdate=true}});
 boneMix=new T.AnimationMixer(o);boneMix.clipAction(model.animations.find(a=>a.name==='look_around')).play();
 figures.hex.figure.children[0].visible=false;figures.hex.figure.add(o);boneFigure=o
})]);
const archLight=new T.PointLight(0xffbf78,0,6.8,1.6);scene.add(archLight);
const hazeCard=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
 transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{flow:wind,grainMap:{value:noise}},
 vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 q;uniform sampler2D grainMap;uniform float flow;
 void main(){float haze=texture2D(grainMap,q*vec2(.39,1.)+vec2(-flow*.008,0.)).r;
 float c=(1.-smoothstep(.05,.5,abs(q.x-.5)))*(1.-smoothstep(.16,.5,abs(q.y-.5)));
 gl_FragColor=vec4(1.,.76,.49,c*(.035+.081*haze));}`
}));
const lightShaft=new T.Group();scene.add(lightShaft);
for(let i=0;i<6;i++){
 let o=hazeCard.clone();o.rotation.x=-.86;o.scale.set(2.36+i*.16,4.8,1);o.position.set(.13,1.32,.91-i*.43);lightShaft.add(o)
}
const flecks=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),relief('trim',0xb49e84,.6),380);
flecks.frustumCulled=false;flecks.receiveShadow=true;scene.add(flecks);
let lastPlace=null,lastCode;
function polish(dt){
 if(boneMix&&ranger.body.visible&&ranger.type==='hex')boneMix.update(dt);
 let h=home&&hypot(x-home.x,z-home.z)<29?home:site.visible?site:null;
 let k=h===site?kind:h?.kind;
 let active=!!h&&k>=9&&k%3===0;
 archLight.intensity=active&&fine&&deck===0?9.2:0;
 lightShaft.visible=active&&fine&&deck===0&&state!=='feed'&&hypot(x-(h===site?centerX:h.x),z-(h===site?centerZ:h.z))<14;
 flecks.visible=active;
 if(!active)return;
 let r=h===site?rotation:h.r;
 let offset=h===site?site.position:house.position;
 if(lastPlace!==h||lastCode!==k||!offset.equals(flecks.position)||r!==flecks.rotation.y){
 lastPlace=h;lastCode=k;flecks.position.copy(offset);flecks.rotation.y=r;
 archLight.position.set(-2.18,2.48,3.15).applyAxisAngle(axisY,r).add(offset);
 lightShaft.position.set(-2.2,0,1.63).applyAxisAngle(axisY,r).add(offset);lightShaft.rotation.y=r;
 const tmp=new T.Object3D();
 for(let i=0;i<flecks.count;i++){
 let a=-16+31*(i*.618034%1),b=3.86+16*(.5+.5*sin(i*17))**2;
 let q=(.019+.12*(.5+.5*cos(i*45))**4)*((abs(a+2.2)<1.5||abs(a+12)<1.5)?.3:1);
 tmp.position.set(a,-q*.13,b);tmp.rotation.set(i,i*3,i*.25);tmp.scale.set(q*1.7,q*.68,q);tmp.updateMatrix();flecks.setMatrixAt(i,tmp.matrix)
 }
 flecks.instanceMatrix.needsUpdate=true
 }
}
// Travel-worn seams follow the stitched cloth and a curved leather flap.
const thread=new T.MeshStandardMaterial({color:0xb79b69,roughness:.87});
const flap=piece(knapsack,new T.SphereGeometry(1,24,16),hide,0,.089,.116);
flap.scale.set(.187,.108,.048);
for(let sign of [-1,1]){
 binding(knapsack,[[.128*sign,.196,.084],[.121*sign,.149,.146],[.118*sign,.058,.156],[.124*sign,-.13,.151]],.014,hem);
 binding(headRig,[[0,.411,.03],[.118*sign,.356,.117],[.176*sign,.24,.169],[.15*sign,.095,.211],[.149*sign,-.035,.235]],.004,thread)
}
binding(knapsack,[[-.165,.057,.139],[-.116,.012,.151],[0,-.006,.148],[.12,.012,.151],[.168,.058,.14]],.006,thread);
let clothFace=mantle.geometry.attributes.color;
for(let j=0;j<33;j++)for(let i=0;i<23;i++){
 let idx=i*33+j,v=i/22,c=new T.Color().setHex(i===20||j===2||j===30?0x8f8265:i===19||i===21||j===1||j===31?0x383532:0x615448);
 c.multiplyScalar((.73+v*.35)*(.91+.14*sin(i*17+j*7)));
 clothFace.setXYZ(idx,c.r,c.g,c.b)
}
for(let part of [knapsack,fpHand.children.at(-1)]){
 let v=part.geometry.attributes.position,uv=[];
 for(let i=0;i<v.count;i++)uv.push((v.getX(i)+v.getZ(i))*1.9,v.getY(i)*1.9);
 part.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 part.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.81,map:weave,bumpMap:mobile?null:weave,bumpScale:.005});
}
const staticLighting=new T.PointLight(0xffae6e,0,6.4,1.65);scene.add(staticLighting);
const poolShadow=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:mistMap,depthWrite:false,transparent:true,color:0x180e08,opacity:.68}),72);
poolShadow.frustumCulled=false;scene.add(poolShadow);
function contact(){
 const insidePlace=inside||atHome,owner=atHome?home:site.visible?site:null;
 const k=atHome?home.kind:kind,p=atlas(k);
 staticLighting.intensity=0;poolShadow.visible=false;
 if(!owner||!p||!fine||state==='feed')return;
 let root=atHome?house:site,[u,v]=atHome?coords(x,z,home):local(x,z),h=root.position.y;
 let room=cell(u,v,p),count=0;
 if(room&&insidePlace){
 staticLighting.position.set(room.x+3.2,deck*H+2.2,room.z-1.69).applyAxisAngle(axisY,root.rotation.y).add(root.position);
 staticLighting.intensity=12.6
 }
 function foot(a,b,y,w,d){
 if(count>=72||hypot(a-u,b-v)>17)return;
 grain.position.set(a,y,b).applyAxisAngle(axisY,root.rotation.y).add(root.position);
 grain.rotation.set(-pi/2,root.rotation.y,0,'YXZ');grain.scale.set(w,d,1);grain.updateMatrix();poolShadow.setMatrixAt(count++,grain.matrix)
 }
 for(let f of atHome?homeBodies:bodies)if(f.visible&&abs(f.position.y-deck*H)<.2)foot(f.position.x,f.position.z,f.position.y+.014,1.96,1.58);
 for(let e of enemies)if(!atHome&&e.hp&&e.body.visible)foot(e.body.position.x,e.body.position.z,(e.post?.f||0)*H+.112,1.43,1.07);
 if(deck===0&&k%3===0){
 for(let i=-1;i<p.w-1;i++)for(let s of [-1,1]){
 foot(9*i-3+s*3.66,3.44,.037,3.8,2.84);
 if(i<=0)foot(9*i-3+(i===0?.8:0)+s*1.43,3.61,.03,2.46,2.15)
 }
 }
 poolShadow.count=count;poolShadow.visible=count>0;poolShadow.instanceMatrix.needsUpdate=true
}
