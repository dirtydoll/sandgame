'use strict';
// Filtered turbulent noise plus a separately scheduled rolling thunder impulse.
function weatherBus(ctx){
 let seed=47051,rate=ctx.sampleRate;
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1);
 const master=ctx.createGain(),room=ctx.createGain(),roof=ctx.createBiquadFilter();
 master.gain.value=0;roof.type='lowpass';roof.frequency.value=12000;
 roof.connect(room).connect(master).connect(ctx.destination);
 function sample(sec,fn){
 let b=ctx.createBuffer(1,Math.ceil(rate*sec),rate),v=b.getChannelData(0),peak=.001;
 for(let i=0;i<v.length;i++){v[i]=fn(i/rate);peak=Math.max(peak,abs(v[i]))}
 for(let i=0;i<v.length;i++)v[i]/=peak;
 return b
 }
 let slow=0,fast=0;
 const windNoise=sample(9,()=>{slow+=.025*(noise()-slow);fast+=.23*(noise()-fast);return slow+.18*fast});
 function layer(type,hz,q,offset){
 let s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
 s.buffer=windNoise;s.loop=true;f.type=type;f.frequency.value=hz;f.Q.value=q;g.gain.value=0;
 s.connect(f).connect(g).connect(roof);s.start(0,offset);return {f,g}
 }
 let deepBass=layer('lowpass',107,2,1.6),gravel=layer('bandpass',945,.66,3.8);
 let low=layer('lowpass',230,.35,0),air=layer('bandpass',850,.64,2.35),whistle=layer('bandpass',510,14,5.9);
 function thunder(close){
 let a=0,b=0,c=0;
 return sample(4.35,t=>{
 a+=.012*(noise()-a);b+=.041*(noise()-b);c+=.32*(noise()-c);
 let roll=(a*2.3+b*.51)*(.64+.22*sin(t*10)+.1*sin(t*23))*Math.exp(-t*1.04);
 let crack=(b+c*.54)*Math.exp(-t*8.6)*(close?1.05:.16);
 return (roll+crack)*smooth(0,close?.012:.08,t)*(1-smooth(3.6,4.34,t))
 })
 }
 const near=thunder(true),far=thunder(false),active=new Set();
 const aim=(param,val,at,d=.22)=>param.setTargetAtTime(val,at,d);
 function adjust(s,time,inRoom,at=ctx.currentTime){
 aim(deepBass.g.gain,.54*quake,at,.13);aim(gravel.g.gain,.23*quake,at,.11);
 let gust=(.5+.5*sin(time*1.32+1.7*sin(time*.46)))**3;
 let howl=(.5+.5*sin(time*.87+sin(time*.44)))**5;
 aim(low.g.gain,.15+s*.31+gust*.071,at);
 aim(low.f.frequency,185+480*s+110*gust,at);
 aim(air.f.frequency,460+940*s+240*gust,at);
 aim(air.g.gain,.06+.25*s+.14*gust,at);
 aim(whistle.g.gain,(.024+.34*howl)*s,at,.4);
 aim(whistle.f.frequency,370+158*s+64*sin(time*.83)+19*sin(time*2.2),at,.29);
 aim(roof.frequency,inRoom?480:11500,at,.12);aim(room.gain,inRoom?.32:1,at,.17)
 }
 function rumble(distance,at=ctx.currentTime){
 let source=ctx.createBufferSource(),gain=ctx.createGain(),when=at+distance/343;
 source.buffer=distance<85?near:far;gain.gain.value=distance<85?.74:.35;
 source.connect(gain).connect(roof);
 active.add(source);
 source.onended=()=>{source.disconnect();gain.disconnect();active.delete(source)};
 source.start(when);return when
 }
 function clear(){
 for(let s of active){try{s.stop()}catch{}}
 active.clear()
 }
 function volume(value,at=ctx.currentTime){aim(master.gain,value,at,.047)}
 return {ctx,adjust,rumble,clear,volume,master,low,air,room,roof,active}
}
const soundButton=document.getElementById('sound'),lightButton=document.getElementById('light');
let fx=null,muted=false,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function syncFx(){
 soundButton.textContent=muted?'Звук выкл':fx?'Звук вкл':'Включить звук';
 lightButton.textContent=reduced?'Свет мягкий':'Свет обычный';
 fx?.volume(muted||document.hidden?0:.64)
}
function unlock(e){
 if(muted||e?.target===soundButton||e?.code==='KeyM')return;
 try{
 if(!fx){fx=weatherBus(new AudioContext());syncFx()}
 if(fx.ctx.state==='suspended')fx.ctx.resume().catch(()=>{})
 }catch{muted=true;syncFx()}
}
function muteSound(){
 if(!fx&&!muted){unlock();return}
 muted=!muted;if(!muted)unlock();syncFx()
}
function reduceLight(){reduced=!reduced;syncFx()}
soundButton.onclick=muteSound;lightButton.onclick=reduceLight;
window.addEventListener('pointerdown',unlock,true);
window.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.code==='KeyM'){if(!fx){muted=!muted;syncFx()}else muteSound()}
 else{unlock(e);if(e.code==='KeyL')reduceLight()}
},true);
document.addEventListener('visibilitychange',syncFx);syncFx();
// One short pulse per strike. Reuse one buffer for the trunk and branches.
let boltGeo=new T.BufferGeometry(),boltPos=new T.BufferAttribute(new Float32Array(220*18),3);
boltGeo.setAttribute('position',boltPos);
const bolt=new T.Mesh(boltGeo,new T.MeshBasicMaterial({color:0xe3f4ff,transparent:true,fog:false,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));
bolt.frustumCulled=false;bolt.visible=false;bolt.renderOrder=5;scene.add(bolt);
let nextStrike=10,strikeAge=10,nearStrike=false,strikeIndex=0,lastThunder=null;
function flash(distance,offset,at){
 const angle=yaw+offset,nx=cos(angle),nz=-sin(angle),u=x-distance*sin(angle),v=z-distance*cos(angle);
 const foot=distance>120?camera.position.y-distance*.039:height(u,v);
 let count=0;
 function point(h,dx){return [u+nx*dx,foot+h,v+nz*dx]}
 function line(a,b,w){
 let p=point(a[0],a[1]-w),q=point(a[0],a[1]+w),r=point(b[0],b[1]-w*.89),s=point(b[0],b[1]+w*.89);
 for(let vec of [p,q,r,q,s,r])boltPos.setXYZ(count++,...vec)
 }
 let scale=distance>120?distance*1.08:45,w=Math.max(.055,distance*.00203);
 let tip=[0,0];
 for(let i=1;i<=55;i++){
 let b=[i*scale/55,tip[1]+(rand()-.47)*scale*.046];
 line(tip,b,w);
 if(i%6===3&&i>4){
 let h=b,sign=rand()<.5?-1:1;
 for(let j=0;j<8;j++){
 let d=[h[0]-scale*.017*rand(),h[1]+sign*(rand()-.14)*scale*.029];
 line(h,d,w*.53*(1-j/10));h=d
 }}
 tip=b
 }
 boltPos.needsUpdate=true;boltGeo.setDrawRange(0,count);
 strikeAge=0;nearStrike=distance<85;
 const range=hypot(distance,camera.position.y-foot);
 if(fx&&!muted){let begin=at??fx.ctx.currentTime;lastThunder={range,delay:fx.rumble(range,begin)-begin}}
}
function resetWeather(){
 fx?.clear();strikeAge=10;nextStrike=10;strikeIndex=0;bolt.visible=false;lastThunder=null
}
function weatherStep(dt){
 let shelter=inside||atHome;
 fx?.adjust(storm,t,shelter);
 strikeAge+=dt;nextStrike-=dt;
 if(nextStrike<=0&&state!=='flash'&&!shelter&&hp>0){
 let close=strikeIndex++%3===1;
 flash(close?25+rand()*18:175+rand()*115,(rand()<.5?-1:1)*(mobile?.19:.43));
 nextStrike=12+rand()*12-3*storm
 }
 let pulse=(1-smooth(.045,.51,strikeAge))**2;
 bolt.visible=pulse>.001&&!shelter;
 bolt.material.opacity=pulse*(reduced?.16:nearStrike?.91:.70);
 let light=pulse*(nearStrike?1.9:.58)*(reduced?0:1)*(shelter?.04:1);
 ambient.intensity+=light*.56;sun.intensity+=light
}
