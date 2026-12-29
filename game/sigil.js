'use strict';
const sealTexture=(()=>{
 let c=document.createElement('canvas');c.width=c.height=mobile?512:1536;
 let g=c.getContext('2d');g.translate(c.width/2,c.width/2);g.scale(c.width/1024,c.width/1024);
 g.strokeStyle='#acfff5';g.shadowColor='#00ffda';g.shadowBlur=c.width*.008;g.lineWidth=3;
 for(let radius of [386,391,412,481,486,499]){
 g.beginPath();g.arc(0,0,radius,0,pi*2);g.stroke()
 }
 for(let i=0;i<72;i++){
 g.rotate(pi/36);g.beginPath();g.moveTo(0,425);g.lineTo(0,467);
 g.moveTo(-11,438);g.lineTo(0,429);g.lineTo(11,439);g.lineTo(0,449);
 if(i%3)g.lineTo(i%2?11:-11,460);else{g.moveTo(-12,454);g.lineTo(12,454)}
 g.stroke();if(i%6===0){g.beginPath();g.moveTo(-59,400);g.lineTo(0,336);g.lineTo(59,400);g.closePath();g.stroke()}
 }
 return new T.CanvasTexture(c)
})();
const sealGround=new T.Mesh(new T.PlaneGeometry(1,1,48,48),new T.MeshBasicMaterial({map:sealTexture,transparent:true,blending:T.NormalBlending,depthWrite:false,color:0x5effed,fog:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));
sealGround.frustumCulled=false;sealGround.visible=false;scene.add(sealGround);
let marked=null,arrival=0,form={value:1},shimmer=[],auraBox;
const embers=new T.InstancedMesh(new T.PlaneGeometry(.28,.28),new T.MeshBasicMaterial({color:0x7bffff,transparent:true,map:mistMap,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),160);
embers.frustumCulled=false;embers.visible=false;scene.add(embers);
function markGround(h){
 marked=h;
 let bounds=new T.Box3();for(let b of layouts[h.kind].solids)bounds.union(b);
 let m=bounds.getCenter(new V()),r=bounds.getSize(new V());auraBox={m,r};
 let p=sealGround.geometry.attributes.position;
 for(let i=0;i<p.count;i++){
 let u=m.x+(i%49/48-.5)*(r.x+13)*1.17,v=m.z+(Math.floor(i/49)/48-.5)*(r.z+12)*1.17;
 let a=h.x+cos(h.r)*u+sin(h.r)*v,b=h.z-sin(h.r)*u+cos(h.r)*v;
 p.setXYZ(i,a,height(a,b)+.07,b)
 }
 p.needsUpdate=true
}
function restoreFinish(){
 let drop=new Set();
 for(let [o,m,sh] of shimmer){drop.add(o.material);o.material=m;o.castShadow=sh}
 for(let m of drop)m.dispose();
 shimmer=[];renderer.shadowMap.needsUpdate=true
}
function enchant(h){
 let cache=new Map();
 house.traverse(o=>{
 if(!o.isMesh||Array.isArray(o.material))return;
 const original=o.material;
 if(!cache.has(original)){
 let mat=original.clone();
 mat.customProgramCacheKey=()=> 'vanish-v2';
 mat.onBeforeCompile=s=>{
 s.uniforms.slice=form;s.uniforms.level={value:h.y};
 s.vertexShader='varying vec3 runePos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nrunePos=(modelMatrix*vec4(transformed,1.)).xyz;');
 s.fragmentShader='uniform float slice, level; varying vec3 runePos;\n'+s.fragmentShader.replace('#include <dithering_fragment>',`
 vec3 pSpell=runePos;
 float lineSpell=(pSpell.y-level)+.42*sin(pSpell.x*1.84+sin(pSpell.z*3.))+.29*cos(pSpell.z*1.58)+.075*sin(pSpell.x*9.+pSpell.z*8.);
 float dSpell=slice*17.-1.45-lineSpell;
 if(dSpell<0.)discard;
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.55,.94,.87),1.-smoothstep(0.,.21,dSpell));`)
 };
 cache.set(original,mat)
 }
 shimmer.push([o,original,o.castShadow]);o.material=cache.get(original);o.castShadow=false
 });renderer.shadowMap.needsUpdate=true
}
function sigilStep(dt){
 let h=home||(fade>0?pocket:null);
 if(!h){marked=null;arrival=0;sealGround.visible=embers.visible=false;if(shimmer.length)restoreFinish();return}
 if(marked!==h)markGround(h);
 if(arrival)arrival=Math.max(0,arrival-dt/1.65);
 let progress=home?1-arrival:fade;
 form.value=smooth(0,1,progress);
 sealGround.visible=house.visible;sealGround.material.opacity=.89*Math.min(1,progress*2);
 embers.visible=false;
 if(arrival||fade){
 if(!shimmer.length)enchant(h);
 if(!reduced){
 embers.visible=house.visible;let {r,m}=auraBox;
 for(let j=0;j<160;j++){
 let a=2*pi*(j*.618%1),f=(t*.65+j*.37)%1,q=.56/Math.max(abs(cos(a)),abs(sin(a)));
 grain.position.set(m.x+r.x*q*cos(a),Math.max(0,form.value*17-1.45)+f*2,m.z+r.z*q*sin(a)).applyAxisAngle(axisY,h.r).add(house.position);
 grain.quaternion.copy(camera.quaternion);grain.scale.setScalar(1.8*sin(pi*f));grain.updateMatrix();embers.setMatrixAt(j,grain.matrix)
 }
 embers.instanceMatrix.needsUpdate=true
 }
 }else if(shimmer.length)restoreFinish()
}
