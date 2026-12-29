'use strict';
const fieldMesh=()=>{
 const g=new T.BufferGeometry(),n=65;
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(3*(n+1)),3));
 g.setAttribute('uv',new T.BufferAttribute(new Float32Array(2*(n+1)),2));
 const ix=[];for(let i=1;i<n;i++)ix.push(0,i,i+1);g.setIndex(ix);
 const m=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
 uniforms:{tone:{value:new T.Color()},age:{value:0},mode:{value:0}},
 vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 q;uniform vec3 tone;uniform float age,mode;
 void main(){
 float r=length(q),a=atan(q.y,q.x),w=sin(q.x*17.+age*6.)*cos(q.y*21.-age*4.)+.4*sin(r*35.-age*5.);
 float rim=smoothstep(.88,.97,r),v=.5+.5*cos(36.*r+w*2.-age*6.);
 if(mode<1.5){
 float f=1.-smoothstep(.04,.21,abs(r-age*1.4+.025*w));
 float rays=pow(abs(sin(a*23.+w*.22)),8.);
 gl_FragColor=vec4(tone*(1.+f+v),(.36+rays*.5+f*.62)*(1.-smoothstep(.5,1.,age))*(1.-smoothstep(age*1.4,age*1.4+.06,r)));
 }else if(mode<2.5)gl_FragColor=vec4(tone,.12+.7*rim+.26*v);
 else gl_FragColor=vec4(mix(vec3(.092,.009,.15),tone,clamp(.12+rim+.36*v+.15*w,0.,1.)),.86*(1.-smoothstep(4.,4.6,age)));
 }`});
 let o=new T.Mesh(g,m);site.add(o);o.frustumCulled=false;o.visible=false;return o
};
function field(o,a,b,f,r,mode,color,angle=0,half=pi){
 let g=o.geometry,p=g.attributes.position,uv=g.attributes.uv,y=f*H;
 o.position.set(a,y+.142,b);o.visible=true;
 for(let i=0;i<=64;i++){
 let h=angle+half*(i/32-1),u=-sin(h),v=-cos(h);
 let k=castLayout(kind,a,y+.23,b,u*r,0,v*r,.034);
 p.setXYZ(i+1,u*r*k,0,v*r*k);uv.setXY(i+1,u*k,v*k)
 }
 p.needsUpdate=uv.needsUpdate=true;
 let m=o.material.uniforms;m.tone.value.setHex(color);m.age.value=0;m.mode.value=mode
}
const wave=fieldMesh(),arcs=[0,1].map(()=>{
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(48),3));
 let o=new T.Line(g,new T.LineBasicMaterial({color:0xe1caff,transparent:true}));site.add(o);o.visible=false;o.frustumCulled=false;return o
});
const aegis=new T.Mesh(new T.IcosahedronGeometry(1.18,2),new T.MeshBasicMaterial({color:0xffcc66,wireframe:true,transparent:true,depthWrite:false,opacity:.21}));
scene.add(aegis);aegis.visible=false;
function arc(i,p,q){
 let o=arcs[i],a=o.geometry.attributes.position;
 for(let j=0;j<16;j++){let k=j/15;a.setXYZ(j,p.x+(q.x-p.x)*k,p.y+1.12+.139*sin(j*34),p.z+(q.z-p.z)*k)}
 a.needsUpdate=true;o.visible=true;o.userData.life=.32
}
function wound(e,n){
 e.lastHit=t;e.hp=Math.max(0,e.hp-n);e.body.visible=!!e.hp;
 if(!e.hp){manaDrop(e);e.ring.visible=false;e.prep=0}
}
function nearLink(p,q,r){return hypot(p.x-q.x,p.z-q.z)<=r&&lineOpen(p,q.x,q.z,q.y+1.25)}
function runeCast(){
 if(crossing||!hp||attackCD>0||useStaff&&staffWait>1e-5||state==='feed'&&showBreach||book.open)return;
 let j=useStaff?selectedRune:attune,[a,b]=local(x,z);
 let cost=useStaff?staffCost[j]:10;
 if(mana<cost)return tell('Мало маны · удар вблизи K');
 meleeStroke=false;mana-=cost;
 attackCD=useStaff?.21:.21-.03*tiers[1];disturb(useStaff?1:.92);
 if(useStaff)staffWait=recast[j];
 if(j===3){wardTime=3.5;wardHP=26;casts++;save();tell('Песчаный щит · 26');return}
 let active=enclosed&&site.visible&&state!=='feed'&&!atHome;
 let e=active?spellTarget(a,b):null;castMagic(e);
 let live=active?enemies.filter(h=>h.hp&&(h.post?.f||0)===deck):[];
 if(useStaff&&j===1){
 if(active&&inside)field(wave,a,b,deck,8,1,pigments[1],yaw-rotation,.72);
 for(let h of live){
 let p=h.body.position,u=p.x-a,v=p.z-b,d=hypot(u,v);
 if(d<8&&(-(u*sin(yaw-rotation)+v*cos(yaw-rotation))>d*cos(.72)||h===e)&&muzzleClear(p.x,p.y+1.19,p.z)&&lineOpen(p,a,b,height(x,z)+floorAt(x,z)+leap+castHeight-base)){
 h.iced=t+3;wound(h,1)
 }}
 }else if(e){
 let n=useStaff?2:1+tiers[0];
 if(!useStaff&&j===0){if(e.burn>t){n++;e.burn=0}else e.burn=t+1.5}
 if(!useStaff&&j===1)e.iced=t+1.4;
 wound(e,n);
 let p=e.body.position;
 if(!j&&useStaff){
 field(wave,p.x,p.z,deck,2.6,0,pigments[0]);
 for(let h of live)if(h!==e&&nearLink(p,h.body.position,2.6))wound(h,1)
 }
 if(j===2){
 let hit=new Set([e]);
 for(let i=0;i<(useStaff?2:1);i++){
 let h=live.filter(h=>!hit.has(h)&&nearLink(p,h.body.position,useStaff?4.5:2.7)).sort((l,r)=>l.body.position.distanceTo(p)-r.body.position.distanceTo(p))[0];
 if(!h)break;hit.add(h);arc(i,p,h.body.position);p=h.body.position;wound(h,1)
 }}
 }
 if(e)tell(e.title+' · '+(e.hp?e.hp+' ♥':'повержен'),.52);
 save()
}
function magicStep(dt){
 staffWait=Math.max(0,staffWait-dt);wardTime=Math.max(0,wardTime-dt);
 if(!wardTime||!hp)wardHP=0;
 aegis.visible=!!wardHP;aegis.position.set(x,height(x,z)+floorAt(x,z)+leap+.68,z);aegis.scale.setScalar(.75);aegis.rotation.y=t*.4;
 if(wave.visible&&(wave.material.uniforms.age.value+=dt/.56)>1)wave.visible=false;
 for(let o of arcs)if(o.visible){o.userData.life-=dt;o.material.opacity=Math.max(0,o.userData.life/.32);o.visible=o.userData.life>0}
 if(!inside||!hp||atHome||state==='feed')clearPools();
 hudRunes()
}
