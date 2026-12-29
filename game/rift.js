'use strict';
// Realm ownership is independent of frame visibility and geometric containment.
let enclosed=false,entryIndex=0,crossing=null,crossFade=0;
const shroud=document.createElement('div');
shroud.style.cssText='position:fixed;inset:0;background:radial-gradient(ellipse,#4f797e,#112631 77%);opacity:0;pointer-events:none;z-index:3';
document.body.append(shroud);
const mistClock={value:0},mistSurface=new T.ShaderMaterial({
 uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),clock:mistClock},side:T.DoubleSide,depthWrite:true,transparent:false,fog:true,
 vertexShader:`varying vec2 st;
 #include <fog_pars_vertex>
 void main(){st=uv;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
 }`,
 fragmentShader:`varying vec2 st;uniform float clock;
 #include <fog_pars_fragment>
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 float cloud(vec2 p){return .55*n(p)+.28*n(p*2.14)+.14*n(p*4.45)+.07*n(p*9.3);}
 void main(){
 vec2 p=st*vec2(4.,2.8);float a=clock*.44;
 float curl=cloud(p*1.34+vec2(.3*a,-a));
 float f=cloud(vec2(2.1*p.x+curl*3.4+sin(p.y*2.+a)*.32,p.y*.85-a*1.6));
 vec2 d=min(st,1.-st);float edge=min(d.x,d.y*1.6);
 float rays=pow(abs(sin(17.*p.x+curl*5.+f*2.)),12.)*f;
 vec3 col=mix(vec3(.008,.018,.045),vec3(.29,.64,.65),smoothstep(.2,.93,f*curl+.24*f+.13*rays));
 col+=vec3(.37,.6,.51)*exp(-edge*15.)*(.42+f);
 col+=vec3(.03,.11,.14)*rays;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 #include <fog_fragment>
 }`
});
const mistPanel=new T.PlaneGeometry(2.17,2.88);
function installMist(l){
 if(!l.plan||l.gates)return;
 const p=l.plan;
 l.gates=p.exits.map((id,index)=>{
 const r=p.by[id],side=index===2?-1:1,u=r.x+(r.i===0?.8:0),v=r.z+side*3;
 const o=new T.Mesh(mistPanel,mistSurface);o.position.set(u,1.394,v);o.userData.mist=true;l.group.add(o);
 l.solids.push(new T.Box3(new V(u-1.08,-.18,v-.07),new V(u+1.08,2.81,v+.07)));
 return {u,v,side}
 })
}
function gateIndex(){
 if(home||!hp||!site.visible||state!=='open'&&state!=='flash'||deck!==0)return -1;
 let [a,b]=local(x,z);
 const index=layouts[kind]?.gates?.findIndex(g=>abs(a-g.u)<1.01&&abs(b-g.v)<1.91&&(b-g.v)*g.side*(enclosed?-1:1)>0)??-1
 if(index>=0&&enclosed&&nearDrop()){
 const toward=-cos(yaw-rotation)*layouts[kind].gates[index].side;
 if(toward<.4)return -1
 }
 return index
}
function barrier(a,b){
 if(!atlas(kind))return false;
 if(interior(a,b,atlas(kind))!==enclosed)return true;
 return layouts[kind].gates.some(g=>abs(a-g.u)<1.21&&abs(b-g.v)<.37)
}
function gatePlace(index,within){
 let {u,v,side}=layouts[kind].gates[index];
 v+=side*(within?-.69:1.03);
 x=centerX+u*cos(rotation)+v*sin(rotation);z=centerZ-u*sin(rotation)+v*cos(rotation);
 yaw=bodyYaw=rotation+((side===1)===within?0:pi);pitch=-.04;boom=deck=0;
 landHero()
}
function crossingRequest(i){
 if(crossing||crossFade>0||airborne||rushTime||picking)return;

 retreatCancel();keys.clear();release();crossing={i,age:0};crossFade=.42
}
function crossStep(dt){
 mistClock.value+=dt*(reduced?.24:1);
 if(!hp||home||state==='feed'){crossing=null;crossFade=0}
 if(crossing){
 crossing.age+=dt;
 if(crossing.age>=.16){
 const i=crossing.i;crossing=null;
 if(gateIndex()===i){
 const was=enclosed;retreatCancel();
 if(was)leaveVault();else{entryIndex=i;openVault()}
 inside=enclosed=!was;gatePlace(enclosed?0:entryIndex,enclosed);
 spellAge=1;sparks.visible=false;clearPools();for(let s of volley)s.obj.visible=false;
 renderer.shadowMap.needsUpdate=true;nearest=null;paper.hidden=true;
 tell(enclosed?'План P · бирюзовый путь к выходу':'Буря истощает ману · портал F за 700',2);
 save()
 }
 crossFade=.26
 }
 }else crossFade=Math.max(0,crossFade-dt);
 shroud.style.opacity=crossing?Math.min(1,crossing.age/.15):crossFade/.26
}
function resetRift(){releaseRealm();
 enclosed=false;entryIndex=0;crossFade=0;crossing=null;shroud.style.opacity=0
}
// Material batches 9: shared perimeter. 10: exterior only. 8: slabs and stairs.
// Suppress before the shadow pass, then restore for world updates, ray tests and saves.
const scenicRender=renderer.render.bind(renderer),riftStats={hidden:0,interior:false};
renderer.render=function(s,c){
 if(c!==camera||s!==scene||home||!site.visible||!atlas(kind))return scenicRender(s,c);
 const suppressed=[],model=layouts[kind].group;
 function omit(o){if(o.visible){o.visible=false;suppressed.push(o)}}
 try{
 if(enclosed){
 for(let o of scene.children)if(!o.isLight&&o!==site&&o!==camera&&o!==traveller&&o!==footShadow&&o!==sparks&&o!==aegis&&o!==poolShadow&&o!==chipsFx&&o!==sun.target)omit(o)
 }else{
 for(let o of site.children)if(o!==model)omit(o);
 for(let o of [lightShaft,poolShadow,chipsFx])omit(o);
 }
 for(let o of model.children){
 const k=o.userData.batch;
 if(o.userData.mist||k===9)continue;
 const outer=k===10||k===undefined&&o.position.z>3;
 if(outer===enclosed)omit(o)
 }
 riftStats.hidden=suppressed.length;riftStats.interior=enclosed;
 return scenicRender(s,c)
 }finally{for(let o of suppressed)o.visible=true}
}

