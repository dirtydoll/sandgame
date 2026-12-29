'use strict';
const hint=document.querySelector('#hint'),button=document.querySelector('#weather'),pad=document.querySelector('#pad'),stick=pad.firstChild;
let x=0,z=24,yaw=0,pitch=.04,bob=0,t=0,storm=0,moveX=0,moveY=0,drag=null,thumb=null;
const keys=new Set();
function reset(){resetRift();clearStatic();picking=null;cargo=null;drawDrops(false);bagPanel.close();lockHud.hidden=true;book.close();clearPools();
 if(shimmer.length)restoreFinish();marked=null;arrival=0;splinterAge=2;
 worm.visible=false;site.scale.setScalar(1);site.rotation.set(0,0,0);foot=burst=loud=quake=0;deck=0;consumed=false;resetPulse();resetCombat();rushTime=dashCD=0;resetWeather();spellAge=1;boom=0;sparks.visible=false;
 hp=100;loot=round=t=attackCD=hurtCD=noticeTime=0;visited=inside=false;nearest=null;
 kind=0;oldPad=null;centerX=centerZ=base=rotation=0;site.visible=beacon.visible=false;state="wait";remaining=.65;
 renderer.shadowMap.needsUpdate=true;recenter(0,24,true)
 x=0;z=24;yaw=0;pitch=.04;bob=storm=0;keys.clear();wind.value=0;release();restore();landHero();bodyYaw=yaw;equipUI()
}
function toggle(){if(!home)trigger()}
button.onclick=()=>{toggle();button.blur()};
onkeydown=e=>{
 if(e.repeat)return;
 keys.add(e.code);if(e.code==='KeyK')staffBash();if(e.code==='KeyZ'||e.code==='ShiftLeft'||e.code==='ShiftRight')dash();if(e.code==='KeyX')dismantle();if(e.code==='KeyC')craft();if(e.code==='KeyV')sew();if(e.code==='KeyF')bindOrRest();if(e.code==='KeyG')withdraw();if(e.code==='KeyE')interact();if(e.code==='Space'){e.preventDefault();jump()}if(e.code==='KeyJ')strike();if(e.code==='KeyB')toggle();if(e.code==='KeyR'){save();reset()}
 if(e.code==='Escape'&&document.pointerLockElement)document.exitPointerLock()
};
onkeyup=e=>keys.delete(e.code);
function look(dx,dy){yaw-=dx*.00255;pitch=Math.max(-1.45,Math.min(1.46,pitch-dy*.00255))}
function release(){moveX=moveY=0;thumb=drag=null;stick.style.transform=''}
onblur=()=>{keys.clear();release()};
document.onpointerlockchange=()=>{keys.clear();drag=null};
document.onmousemove=e=>{if(document.pointerLockElement===canvas&&abs(e.movementX)<360&&abs(e.movementY)<360)look(e.movementX,e.movementY)};
canvas.oncontextmenu=e=>e.preventDefault();canvas.onpointerdown=e=>{
 if(e.pointerType==='mouse'&&((document.pointerLockElement&&e.button===0)||e.button===2))direct(e.button===2);hint.hidden=true;
 if(e.pointerType==='mouse'&&canvas.requestPointerLock&&!document.pointerLockElement){
 try{canvas.requestPointerLock()?.catch(()=>{})}catch{}
 }
 drag=[e.pointerId,e.clientX,e.clientY];if(e.pointerType!=='mouse')canvas.setPointerCapture(e.pointerId)
};
canvas.onpointermove=e=>{
 if(drag&&e.pointerId===drag[0]&&!document.pointerLockElement){
 let k=e.pointerType==='touch'?1.9:1;
 look(k*(e.clientX-drag[1]),k*(e.clientY-drag[2]));drag=[e.pointerId,e.clientX,e.clientY]
 }};
pad.onpointerdown=e=>{thumb=e.pointerId;pad.setPointerCapture(thumb);pad.onpointermove(e)};
pad.onpointermove=e=>{
 if(e.pointerId!==thumb)return;
 const b=pad.getBoundingClientRect(),dx=e.clientX-b.x-56,dy=e.clientY-b.y-56,k=Math.max(36,hypot(dx,dy));
 moveX=dx/k;moveY=-dy/k;stick.style.transform='translate('+moveX*36+'px,'+(-moveY*36)+'px)'
};
onpointerup=onpointercancel=e=>{
 if(e.pointerId===thumb){thumb=null;moveX=moveY=0;stick.style.transform=''}
 if(drag&&drag[0]===e.pointerId)drag=null
};
function clearAt(a,b){
 if(fade>0&&pocket&&inRoom(coords(a,b,pocket),pocket.kind))return false;
 if(home&&obstruction([a,b],-1))return false;if(!site.visible||state==="feed")return true;[a,b]=local(a,b);if(barrier(a,b))return false;return !enemies.some(e=>deck===(e.post?.f||0)&&e.hp&&hypot(a-e.body.position.x,b-e.body.position.z)<.83&&hypot(a-e.body.position.x,b-e.body.position.z)<=hypot(local(x,z)[0]-e.body.position.x,local(x,z)[1]-e.body.position.z))&&!obstruction([a,b],kind)&&!woodBlock([a,b],false)
}
// Camera-relative sand streamers drift across the scene in world coordinates.
const count=mobile?480:1150;
let sandGeo=new T.BufferGeometry(),seeds=new Float32Array(count*3);
for(let i=0;i<seeds.length;i++)seeds[i]=rand();
sandGeo.setAttribute('position',new T.BufferAttribute(seeds,3));
let grains=new T.Points(sandGeo,new T.ShaderMaterial({
 uniforms:{wind,dust},transparent:true,depthWrite:false,
 vertexShader:`uniform float wind,dust;varying float strength;
 void main(){
 vec3 p=position*vec3(19.,8.,19.)+vec3(wind*(.7+position.z*.33),.25*sin(position.x*130.+wind),.17*wind);
 vec3 d=mod(p-cameraPosition,vec3(19.,8.,19.))-vec3(9.5,4.,9.5);
 vec4 v=viewMatrix*vec4(cameraPosition+d,1.);
 strength=dust*(1.-smoothstep(3.,9.,length(d)))*smoothstep(.2,1.3,length(d));
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(24./max(.3,-v.z),2.,11.);}`,
 fragmentShader:`varying float strength;void main(){vec2 q=gl_PointCoord-.5;q.y*=3.;gl_FragColor=vec4(1.,.84,.6,strength*.52*(1.-smoothstep(.1,.5,length(q))));}`
}));grains.frustumCulled=false;scene.add(grains);
const veil=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 transparent:true,depthTest:false,depthWrite:false,uniforms:{dust,wind,n:{value:noise},angle:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D n;uniform float dust,wind,angle;varying vec2 v;
 void main(){
 vec2 uv=vec2(v.x*.55-angle*.47,v.y+.045*v.x);
 float s=wind*.039*cos(angle);
 float haze=texture2D(n,uv*vec2(.65,1.4)-vec2(s*.39,.013*wind)).r;
 float flow=texture2D(n,uv*vec2(.94,4.)-vec2(s,.0)+haze*.044).r;
 float edge=dot(v-.5,v-.5);
 gl_FragColor=vec4(mix(vec3(.15,.06,.02),vec3(.89,.73,.52),dust),edge*.38+dust*(.24*haze+.27*flow*flow));}`
}));veil.frustumCulled=false;veil.renderOrder=10;scene.add(veil);
let clearColor=new T.Color(0xd4d3c9),sandColor=new T.Color(0xb09b88);
function update(dt){
 t+=dt;legacyStep(dt);drain(dt);
 encounter(dt);crossStep(dt);magicStep(dt);cargoStep(dt);closeGuard(dt);polish(dt);grip();contact();hud.style.setProperty("--life",hp+"%");debris(dt);floorView();details();showRidge(dt);obsidian.sync();
 if(home){
 let d=hypot(x-home.x,z-home.z);
 house.visible=d<120;
 let target=(!site.visible||d<hypot(x-centerX,z-centerZ))?house:site;
 if(!sun.target.position.equals(target.position)){
 sun.target.position.copy(target.position);sun.position.copy(target.position).add(new V(-42,27,27));
 renderer.shadowMap.needsUpdate=true
 }
 }
 let swell=.5-.5*cos((t-6)*.17);
 storm=(.57+.38*swell)*((inside||atHome)?.13:1);
 dust.value=storm;wind.value+=dt*(.59+storm*(6+.7*sin(t*2)));
 veil.material.uniforms.angle.value=yaw%(2*pi);
 scene.fog.color.copy(clearColor).lerp(sandColor,storm);
 let nearRange=Math.min(state==='wait'?100:hypot(x-centerX,z-centerZ),home?hypot(x-home.x,z-home.z):100);
 let haze=smooth(8,30,nearRange);
 scene.fog.density=inside||atHome?.011:.017+.026*storm+.071*haze+.003*sin(t*1.6);
 if(state==='feed'&&!atHome&&(consumed||nearRange<42)){
 let k=worm.scale.x;
 let soften=showBreach?1:smooth(0,1.4,6-remaining)*smooth(0,1.4,remaining);
 scene.fog.density+=((.010/k)-scene.fog.density)*soften
 }
 sky.material.uniforms.sandSky.value.copy(scene.fog.color).convertLinearToSRGB();
 sun.intensity=4.6-2.88*storm;ambient.intensity=(inside||atHome?.96:1.26)+.32*storm;
 weatherStep(dt);if(home)ambient.intensity=1.23;
 let label=state==='open'?(!warned?'Вызвать червя'+(mobile?'':' · B'):'Червь'):state==='feed'?'Червь':'Разлом'+(mobile?'':' · B');button.hidden=!!home||state==='feed'||state==='open'&&warned;
 if(button.textContent!==label)button.textContent=label;
 if(state==='feed'&&showBreach){
 devour();swallowedView();dashCD=Math.max(0,dashCD-dt);return
 }
 if(!hp)return;
 const k=code=>+keys.has(code);
 if(crossing){keys.clear();release()}
 let fw=moveY+k('KeyW')-k('KeyS'),rt=moveX+k('KeyD')-k('KeyA');
 yaw+=dt*1.7*(k('ArrowLeft')-k('ArrowRight'));
 look(0,dt*480*(k('ArrowDown')-k('ArrowUp')));
 let len=hypot(fw,rt),ds=stepPace(dt)*(k('KeyU')?6.6:4.6)/Math.max(1,len);
 let dx=(rt*cos(yaw)-fw*sin(yaw))*ds,dz=(-fw*cos(yaw)-rt*sin(yaw))*ds;
 const oldX=x,oldZ=z;
 [dx,dz]=stepRush(dt,dx,dz);let n=Math.max(1,Math.ceil(hypot(dx,dz)/.083));
 for(let i=0;i<n;i++){
 if(clearAt(x+dx/n,z))x+=dx/n;
 if(clearAt(x,z+dz/n))z+=dz/n;syncDeck();gravity(dt/n)
 }
 foot=airborne?0:hypot(x-oldX,z-oldZ)>.0001?(k("KeyU")?.74:.105):0;bob+=len*ds*3;
 followHero(dt,x-oldX,z-oldZ);renderSpell(dt);if(!reduced&&rushTime>0)camera.rotation.z+=.022*sin(pi*rushTime/.22);windRoll(dt);
 recenter(x,z);
 sky.position.copy(camera.position);
 bearingUI();if(!detected())beacon.visible=false;
 if(beacon.visible){
 // Depth testing clips individual pixels. These two rays also suppress the
 // entire halo when the centre is occluded from the eye or the shoulder.
 const clear=(eye)=>{
 let aim=beacon.position.clone().sub(eye);
 let ray=new T.Raycaster(eye,aim.clone().normalize(),.01,aim.length()-.04);
 for(let root of [house,site]){
 if(!root.visible||!root.children.length)continue;
 const model=root===house?root.children[0]:layouts[kind].group;
 model.updateWorldMatrix(true,true);
 if(ray.intersectObject(model,true).length)return false
 }
 return true
 };
 beacon.visible=clear(camera.position)&&(!traveller.visible||clear(new V(x,height(x,z)+floorAt(x,z)+leap+eyeLevel,z)))
 }
}
let last;
function frame(now){
 let dt=last===undefined?0:Math.min(.32,(now-last)/1000);last=now;
 if(document.hidden||obsidian.paused){requestAnimationFrame(frame);return}update(dt);renderer.render(scene,camera);requestAnimationFrame(frame)
}
ready.then(()=>{
 hint.textContent=mobile?'Слева ходьба · справа обзор':'Щелчок — обзор мышью　 WASD — ходьба　 Esc — курсор　 R — возродиться';
 makeRefuge();reset();obsidian.start();requestAnimationFrame(frame)
}).catch(e=>{hint.textContent='Ошибка загрузки. Распакуйте архив целиком.';console.error(e)})
