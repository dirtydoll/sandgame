'use strict';
const T=THREE,V=T.Vector3,pi=Math.PI,{sin,cos,hypot,abs}=Math;
let seed=827;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function smooth(a,b,t){let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
const mobile=matchMedia('(pointer:coarse)').matches,canvas=document.querySelector('canvas');
// Keep clear air inside, but retain dense exterior haze through open doors.
T.ShaderChunk.fog_fragment=T.ShaderChunk.fog_fragment.replace('gl_FragColor.rgb = mix','fogFactor=max(fogFactor,smoothstep(12.,30.,vFogDepth*min(1.,fogDensity*76.))); gl_FragColor.rgb = mix');
const scene=new T.Scene(),camera=new T.PerspectiveCamera(66,1,.055,900);
const renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'high-performance'});
function resize(){
 let w=innerWidth,h=innerHeight;camera.aspect=w/h;camera.fov=w<h?78:64;camera.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((mobile?1150000:2400000)/(w*h))));
 renderer.setSize(w,h)
}
onresize=resize;resize();
scene.fog=new T.FogExp2(0xffdfb5,.0067);
const sun=new T.DirectionalLight(0xffe2be,3.8),ambient=new T.HemisphereLight(0xc8e0ff,0xc59d82,1.22);
sun.position.set(-42,27,27);scene.add(sun,ambient);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1024:1536);
Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:130});sun.shadow.radius=3;sun.shadow.normalBias=.028;sun.shadow.bias=-.00015;
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
function tex(name){let t=new T.TextureLoader().load(assets[name]);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const noise=tex('noise'),dust={value:0},wind={value:0},sky=new T.Mesh(new T.SphereGeometry(640,48,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{sandSky:{value:new T.Color()},dust,wind,n:{value:noise}},
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;uniform vec3 sandSky;uniform float dust,wind;uniform sampler2D n;
 void main(){
 vec3 d=normalize(v);float a=max(0.,dot(d,normalize(vec3(.64,.36,-.69))));
 float h=max(0.,d.y);
 vec3 c=mix(vec3(1.,.86,.68),vec3(.21,.43,.57),1.-exp(-3.9*h));
 vec2 p=d.xz/(h+.09)*vec2(.12,.27);
 float f=texture2D(n,p-vec2(wind*.00085,0.)).r;
 c+=smoothstep(.48,.95,f)*smoothstep(.01,.38,h)*.15;
 c+=vec3(.38,.28,.15)*pow(a,9.)+vec3(.28,.28,.19)*pow(a,95.)+smoothstep(.99965,.99987,a);
 float wall=texture2D(n,d.xy*vec2(.7,1.6)+d.z*.4-vec2(wind*.004,0.)).r;
 float cover=smoothstep(.04,.95,dust*1.21-.31*h-.15*d.x+.24*(wall-.5));
 vec3 air=mix(c,vec3(.78,.515,.29)+.115*(wall-.5),cover);
 gl_FragColor=vec4(mix(sandSky,air,smoothstep(.32,.78,h)*.85)+.032*(wall-.5)*smoothstep(.32,.67,h),1.);}`
}));scene.add(sky);
const site=new T.Group();scene.add(site);site.visible=false;
let oldPad=null,home=null;
let batchLayer=8,pottery;let kind=0;let centerX=0,centerZ=0,base=0,rotation=0;
function terrain(x,z){
 let r=hypot(x+2,z),v=.132*z+.067*x+1.25*sin(.065*x-.032*z)+.46*cos(.126*x+.04*z);
 let h=2.35*sin(v)+.62*sin(2*v-.7)+1.4*cos(.103*x-.058*z)+.32*sin(x*.32+.19*z+.7*sin(.3*z));
 return h*.66+1.6*sin(.041*z+.044*x)+.85*cos(.038*x-.05*z)+.08*sin(.6*x+.22*z)*cos(.44*z)
}
function height(x,z){if(typeof enclosed!=="undefined"&&enclosed)return base;
 let r=hypot(x-centerX,z-centerZ);
 let natural=terrain(x,z);
 if(home){
 let d=hypot(x-home.x,z-home.z);
 if(home.kind>=9&&d<45)return home.y+(natural-home.y)*smooth(33,45,d);
 if(home.kind===6&&d<39)return home.y+(natural-home.y)*smooth(29,39,d);
 if(d<23)return home.y+(natural-home.y)*smooth(14,23,d)
 }
 if(oldPad){
 let [ox,oz,oy]=oldPad,dist=hypot(x-ox,z-oz);
 if(oldPad[3]>=9&&dist<45)natural=oy+(natural-oy)*smooth(33,45,dist);else if(oldPad[3]===6&&dist<39)natural=oy+(natural-oy)*smooth(29,39,dist);else if(dist<23)natural=oy+(natural-oy)*smooth(14,23,dist)
 }
 return base+(natural-base)*(kind>=9?smooth(33,45,r):kind===6?smooth(29,39,r):smooth(14,23,r))
}
const ground=relief("sand",0xf7dab6,1.17);
for(let g of loadScan("sand"))g.repeat.setScalar(1/3.5);
ground.onBeforeCompile=s=>{
 s.uniforms.slotA={value:siteHole};s.uniforms.slotB={value:homeHole};
 s.vertexShader='varying vec2 sandPoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsandPoint=(modelMatrix*vec4(position,1.)).xz;');
 s.fragmentShader=`varying vec2 sandPoint;uniform vec4 slotA,slotB;
 bool gap(vec4 p){
 vec2 d=sandPoint-p.xy;
 return dot(p.zw,p.zw)>.5 && abs(dot(d,vec2(p.z,-p.w))+3.)<4.49 && abs(dot(d,p.wz)+6.)<2.99;
 }
 `+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(gap(slotA)||gap(slotB))discard;');
 s.uniforms.detailPass=microDetail; s.uniforms.grit={value:noise};s.uniforms.wind=wind;s.uniforms.amount=dust;
 s.fragmentShader='uniform sampler2D grit;uniform float wind,amount,detailPass;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 uv0=vMapUv;
 float patches=texture2D(grit,uv0*.099).r;
 float stream=texture2D(grit,uv0*vec2(.094,.55)-vec2(wind*.11,0.)).r;
 diffuseColor.rgb*=.72+.38*patches+.19*texture2D(grit,uv0*2.7).r;
 if(detailPass>.5){
 vec2 curl=vec2(.7,.3)*texture2D(grit,uv0*.26).r;
 vec3 layer=texture2D(map,uv0.yx*.423+curl).rgb;
 diffuseColor.rgb=mix(diffuseColor.rgb,layer*vec3(.94,.77,.56),.34);
 float rift=sandPoint.x*17.+sandPoint.y*3.2+sin(sandPoint.y*1.46)*1.91+patches*17.+curl.x*4.;
 float ripples=(.5+.5*sin(rift+sin(rift)*.45));
 diffuseColor.rgb*=1.+(.5-ripples)*.17*(1.-smoothstep(3.,13.,length(vViewPosition)));
 }
 diffuseColor.rgb+=vec3(.09,.072,.056)*smoothstep(.56,.88,stream)*(.19+amount);`).replace('#include <normal_fragment_maps>',`
 #include <normal_fragment_maps>
 #ifdef USE_NORMALMAP
 if(detailPass>.5){
 vec3 waveN=texture2D(normalMap,vNormalMapUv*3.13+vec2(.3,.7)).xyz*2.-1.;
 float attenuation=1.-smoothstep(2.,11.,length(vViewPosition));
 vec3 across=normalize(mat3(viewMatrix)*vec3(.96,0.,.27));
 float ridges=cos(sandPoint.x*17.+sandPoint.y*3.2+sin(sandPoint.y*1.46)*1.91+patches*17.+texture2D(grit,uv0*.26).r*2.8);
 normal=normalize(normal+attenuation*(across*.115*ridges+mat3(viewMatrix)*vec3(waveN.x,0.,waveN.y)*.36));
 }
 #endif
 `)
}
function grid(width,count,fn,mat){
 let g=new T.PlaneGeometry(width,width,count,count);g.rotateX(-pi/2);
 let p=g.attributes.position,u=g.attributes.uv;
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i);p.setY(i,fn(x,z));u.setXY(i,x,z)}
 g.computeVertexNormals();let o=new T.Mesh(g,mat);o.receiveShadow=true;scene.add(o);return o
}
const land=grid(240,mobile?168:240,height,ground);
let cellX,cellZ;
const rockMat=new T.MeshLambertMaterial({color:0x9c6647,flatShading:true});
const stones=new T.InstancedMesh(new T.DodecahedronGeometry(1),rockMat,768);
scene.add(stones);
function recenter(x,z,force=false){
 const cx=16*Math.round(x/16),cz=16*Math.round(z/16);
 if(!force&&cx===cellX&&cz===cellZ)return;
 cellX=cx;cellZ=cz;
 if(oldPad&&hypot(x-oldPad[0],z-oldPad[1])>110)oldPad=null;
 let g=land.geometry,p=g.attributes.position,u=g.attributes.uv;
 land.position.set(cx,0,cz);
 for(let i=0;i<p.count;i++){
 let a=p.getX(i)+cx,b=p.getZ(i)+cz;
 p.setY(i,height(a,b));u.setXY(i,a-7168*Math.trunc(cx/7168),b-7168*Math.trunc(cz/7168));
 }
 p.needsUpdate=u.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
 let obj=new T.Object3D();
 for(let i=0;i<stones.count;i++){
 let a=((i*43.52+sin(i*37)*26-cx)%160+160)%160-80+cx;
 let b=((i*13.53+sin(i*114)*38-cz)%160+160)%160-80+cz;
 let r=.03+.24*(.5+.5*cos(i*54))**5;
 if(hypot(a-centerX,b-centerZ)<(kind>=9?33:kind===6?29:14)||home&&hypot(a-home.x,b-home.z)<(home.kind>=9?33:home.kind===6?29:14))r=0;
 obj.position.set(a,height(a,b)-.16*r,b);obj.rotation.set(i,3*i,.2);obj.scale.set(r*1.52,r*.71,r);
 obj.updateMatrix();stones.setMatrixAt(i,obj.matrix)
 }
 stones.instanceMatrix.needsUpdate=true;stones.computeBoundingSphere()
}
// Batch fixed architectural parts by finish.
const groups=new Map(),blocks=[];
function finish(color,map){return new T.MeshLambertMaterial({color,map:map||null,side:T.DoubleSide})}
const rust=tex('rust'),red=finish(0xd05c33,rust),bone=finish(0xffebc6,rust),iron=finish(0x483a32,rust),dark=finish(0x261e19),blue=finish(0x446268,rust);
function part(g,m,x,y,z,rot){
 let o=new T.Mesh(g,m);o.position.set(x,y,z);if(rot)o.rotation.set(...rot);
 o.userData.layer=batchLayer;if(!groups.has(m))groups.set(m,[]);groups.get(m).push(o);return o
}
function box(x,y,z,w,h,d,m,rot){return part(new T.BoxGeometry(w,h,d),m,x,y,z,rot)}
function pole(a,b,r,m,r2=r,n=10){
 let v=new V(...a),d=new V(...b).sub(v),c=v.addScaledVector(d,.5);
 let o=part(new T.CylinderGeometry(r2,r,d.length(),n),m,...c);
 o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return o
}
function wire(a,b,sag){
 let c=new V(...a).lerp(new V(...b),.5);c.y-=sag;
 part(new T.TubeGeometry(new T.QuadraticBezierCurve3(new V(...a),c,new V(...b)),22,.021,5),dark,0,0,0)
}
function block(x,z,w,d){blocks.push([x,z,w/2+.29,d/2+.29])}
const bulb=new T.MeshBasicMaterial({color:0xffd17c}),gold=relief('trim',0xd1a674),lapis=relief('trim',0x9b9c94),wine=finish(0x8a3728,rust);
const layouts=[],names=['Храм солнца','Красная крепость','Зал прилива','Храм затмения','Замок сапфира','Чертог ярла','Дом летописцев'];
const lootSites=[[-5.42,.09,1.12],[4.62,3.68,-6.1],[-10.95,.09,.24],[-2.15,.09,-6.18],[3.94,3.68,5.86],[8.87,.09,.15],[-7,.86,-17.68]];
function build(kind,custom){
 const solids=[];
 const group=new T.Group(),castle=kind%3===1,nordic=kind%3===2,alt=kind>=3;
 let mirror=false;
 const reflected=new Set();
 let stone=finish(castle?0xcdbaa2:0xffd193,rust),trim=castle?iron:lapis;
 const shades=[stone,finish(castle?0xb4aa95:0xf6bb79,rust),finish(castle?0xe1caae:0xffda9c,rust)];
 if(kind>=9){
 shades[0]=relief('wall',0xe8dac9,1.22);
 shades[1]=relief('trim',0xe7d1ae,1.21);
 shades[2]=relief('floor',0xcab6a1,1.38)
 }
 stone=shades[0];function masonry(x,z,w,d,h){
 block(x,z,w,d);
 box(x,h*.23,z,w-.04,h*.46,d-.04,stone);let vertical=d>w,L=vertical?d:w;
 for(let j=0;j<h;j++){
 let start=0;
 while(start<L-.01){
 let a=Math.min(L-start,(j%2&&start===0?.54:1)*(castle?.87:1.37));
 let v=start+a/2-L/2;
 box(x+(vertical?0:v),.225+j*.46,z+(vertical?v:0),vertical?w:a-.009,.453,vertical?a-.009:d,shades[Math.floor(rand()*3)]);
 start+=a
 }
 }
 }
 function torch(x,y,z){
 pole([x,y-.62,z],[x,y,z],.055,iron,.119);
 pole([x,y,z],[x,y+.22,z],.12,bulb,.023);
 let l=new T.PointLight(0xff9b40,5.4,5);l.position.set(x,y+.17,z);group.add(l)
 }
 const plan=custom||(kind>=9?planFor(kind):null);
 if(plan)construct(plan,group,stone,shades);else if(nordic){
 const L=alt?-7.5:-12.2,R=alt?10:1.5,mid=(L+R)/2,len=R-L;
 const oak=finish(0xa86334,rust),pine=finish(0x76482d,rust),thatch=finish(alt?0x604332:0xe0a44f,rust),paint=alt?wine:lapis;

 // The buried keel and surviving clinker strakes run along the shore side.
 const keel=alt?-10.98:6.3;
 function rib(z,s,h){
 let u=z/9.5,beam=1.87*(1-.93*u*u);
 return [keel+s*beam*(.28+.72*h)+.28*h,-.52+1.82*h+1.27*u**4+.21*s*h,z]
 }
 for(let i=-9;i<=9;i++){
 let w=1.85*(1-.93*(i/9.5)**2);
 block(keel+.12,i,2*w,.99);
 for(let s of [-1,1]){
 let cut=i%4===0&&s<0?.48:1+.09*sin(i*5+s);
 pole(rib(i,s,0),rib(i,s,cut),.116,pine,.088,5);
 if(i===9)continue;
 for(let j=2;j<=6;j++){
 if(j>3&&(i+s*2)%7<2&&abs(i)<7)continue;
 pole(rib(i,s,j/6),rib(i+1,s,j/6),.164,j%2?oak:pine,.166,5)
 }
 }
 if(i%3===0)pole(rib(i,-1,.75),rib(i,1,.75),.096,pine)
 }
 for(let s of [-1,1]){
 pole([keel,.33,s*8.6],[keel+.3,3.64,s*9.83],.34,pine,.17,7);
 pole([keel+.3,3.64,s*9.83],[keel+.28,4.22,s*9.37],.19,oak,.16,7);
 pole([keel+.28,4.22,s*9.37],[keel+.2,3.89,s*8.96],.18,oak,.068,7)
 }
 pole([keel,0,0],[keel+.83,5.83,1.4],.24,pine,.148);
 wire([keel+.83,5.8,1.4],[keel+.3,3.61,9.83],1.25);
 wire([keel+.83,5.8,1.4],[keel+.3,3.61,-9.83],2.14);
 function logs(a,b,w,d){
 block(a,b,w,d);
 box(a,1.68,b,w-.046,3.36,d-.046,pine);for(let i=0;i<13;i++)box(a,.135+i*.26,b,w,.249,d,i%3===0?pine:oak)
 }
 function gable(a,door){
 if(door){
 for(let s of [-1,1])logs(a,s*1.77,.3,1.47);
 box(a,3,0,.32,.87,2.1,oak)
 }else logs(a,0,.32,5.1);
 for(let j=0;j<11;j++)box(a,3.49+j*.244,0,.23,.245,5.7-j*.498,oak);
 for(let k of [-1,1]){
 pole([a,3.08,3.04*k],[a,6.46,-.42*k],.126,iron);
 pole([a,5.85,.1*k],[a,6.62,1.12*k],.12,pine,.084);
 }
 }
 logs(mid,-2.5,len,.31);logs((L-3.29)*.5,2.5,-3.29-L,.34);logs((R-1.11)*.5,2.5,R+1.11,.34);
 gable(L,!alt);gable(R,alt);
 box(-2.2,3.06,2.52,2.3,.72,.35,pine);
 for(let s of [-1,1]){
 let w=alt?2.98:3.25;
 box(mid,4.57,1.55*s,len+1.25,.25,4.52,thatch,[s*.739,0,0]);
 for(let n=0;n<9;n++)box(mid,5.96-n*.337,s*(.18+n*.373),len+1.29,.083,.13,n%3?pine:iron);
 for(let j=0;j<=6;j++){
 let a=L+j*len/6;
 pole([a,3.02,s*3.35],[a,6.31,0],.123,iron);
 box(a,1.72,s*2.62,.21,3.57,.28,iron)
 }
 }
 box(mid,6.1,0,len+1.86,.31,.3,iron);
 for(let j=0;j<15;j++)box(mid,.025,(j-7)*.335,len,.091,.329,j%2?pine:oak);
 for(let a of [L+.27,R-.27,-3.48,-.92]){
 box(a,1.77,2.77,.29,3.65,.28,iron);
 for(let h of [.27,2.91,3.35])box(a,h,2.77,.32,.095,.34,gold)
 }
 // Projecting carved porch with a transverse gable
 for(let s of [-1,1]){
 let a=-2.2+s*1.56;
 block(a,4.39,.29,.29);
 box(a,1.67,4.39,.29,3.48,.29,iron);
 box(-2.2+s*.87,3.98,3.05,2.55,.19,3.54,pine,[0,0,-s*.79]);
 pole([a,3.23,4.68],[-2.2-.36*s,5.37,4.68],.099,oak);
 for(let y of [.57,1.65,2.85])box(a,y,4.39,.33,.11,.33,gold)
 }
 box(-2.2,3.29,4.46,3.64,.27,.29,iron);
 for(let n=0;n<8;n++)box(-2.2,3.46+n*.16,4.53,2.91-n*.33,.16,.14,oak);
 function crest(a,y,b,m){
 pole([a,y,b],[a,y,b+.11],.49,iron,.49,20);
 pole([a,y,b+.11],[a,y,b+.15],.425,m,.425,20);
 box(a,y,b+.16,.074,.85,.031,ochreWood,[0,0,.56]);
 pole([a,y,b+.19],[a,y,b+.29],.143,gold,.091,10)
 }
 const ochreWood=finish(0xffc460,rust);
 crest(-2.2,3.88,4.68,paint);
 for(let a=L+.91;a<R-.38;a+=1.42)if(abs(a+2.2)>1.86)crest(a,2.17,2.71,paint);
 for(let a of [-6.45,-4.17,.72]){
 box(a,1.69,-2.12,.18,3.6,.21,iron);
 box(a,3.45,0,.25,.23,5.16,iron)
 }
 box(-2.1,.77,-1.9,3.1,.18,.9,pine);block(-2.1,-1.9,3.1,.9);
 for(let x of [-3.44,-.76])box(x,.4,-1.9,.29,.77,.76,iron);
 box(-2.2,2.18,-2.26,1.58,2.13,.09,paint);
 crest(-2.2,2.24,-2.18,gold);
 torch(-4.24,2.07,-1.91);torch(.8,2.16,-1.86);
 let hearth=alt?5.27:-8.99;
 if(alt){
 for(let s of [-1,1])logs(1.73,1.83*s,.34,1.41);
 box(1.73,3.09,0,.42,.78,2.37,oak);
 for(let a of [2.88,7.73]){
 box(a,3.43,0,.28,.43,5,iron);
 for(let s of [-1,1]){box(a,1.62,s*1.93,.27,3.4,.23,iron);block(a,s*1.93,.27,.23)}
 }
 }
 box(hearth,.09,0,alt?5.16:3.73,.034,1.42,paint);
 box(hearth,.43,-1.72,2.22,.76,.88,iron);block(hearth,-1.72,2.22,.88);
 for(let j=-1;j<=1;j++)pole([hearth+j*.45,.81,-1.72],[hearth+j*.45,1.37-.21*abs(j),-1.72],.237,bulb,.018);
 torch(hearth,1.44,-1.75);
 for(let sign of [-1,1]){
 let a=hearth+sign*1.41;
 box(a,2.12,-2.2,.97,1.95,.075,paint);
 box(a,2.21,-2.14,.51,.51,.06,gold,[0,0,.785])
 }
 if(alt)for(let a of [3.23,6.91]){
 pole([a,5.17,-.87],[a,7.46,-.87],.36,iron,.34,8);
 pole([a,7.32,-.87],[a,7.49,-.87],.43,gold,.43,8)
 }
 }else{


 if(kind===6){
 const cedar=finish(0x9d4820,rust);
 function wall(a,b,w,d){
 block(a,b,w,d);box(a,2.07,b,w,4.14,d,stone);
 for(let h of [.33,3.37,3.64])box(a,h,b,w+.04,.11,d+.04,h===3.64?gold:lapis)
 }
 function opening(l,r,z,a){
 wall((l+a-1)/2,z,a-1-l,.31);wall((a+1+r)/2,z,r-a-1,.31);
 box(a,3.52,z,2,1.27,.33,stone);
 for(let s of [-1,1])box(a+s,1.52,z,.15,3.02,.44,lapis);
 box(a,2.99,z,2.45,.25,.46,gold)
 }
 opening(-7.5,1.5,-2.5,-5.41);
 wall(-2.2,-18.625,37.24,.31);
 for(let a of [-20.665,16.265])wall(a,-8.03,.31,21.49);
 for(let [l,r,a] of [[-20.51,-7.5,-13.5],[1.5,16.11,8]]){
 wall((l+r)/2,2.565,r-l,.31);opening(l,r,-2.5,a)
 }
 for(let a of [-11.51,-2.51,6.49])wall(a,-13.19,.31,10.59);
 const centers=[-16,-7,2,11];
 for(let [i,a] of centers.entries()){
 opening(a-4.51,i===3?16.11:a+4.49,-7.9,a);
 box(a,.084,-12.77,1.74,.02,9.78,i%2?wine:lapis);
 for(let s of [-1,1])for(let z of [-10,-16]){
 let u=a+3.4*s;
 pole([u,.08,z],[u,4.23,z],.33,stone,.25,10);block(u,z,.69,.69);
 for(let h of [.2,3.46,3.82])pole([u,h,z],[u,h+.19,z],.39,lapis,.39,10);
 pole([u,2,z+.32],[u,2.34,z+.32],.13,bulb,.02)
 }
 }
 box(-2.2,.022,-8.03,37,.075,21.24,stone);
 box(-2.2,4.29,-8.03,37.29,.34,21.54,stone);
 for(let j=0;j<10;j++)box(-2.2,4.6+j*.62,-9,28-j*1.6,.63,18-j*1.43,j%3?stone:lapis);
 pole([-2.2,10.8,-9],[-2.2,14,-9],3.12,gold,.03,4).rotation.y=pi/4;
 function table(a,z,w,d,h=.85,m=cedar){
 block(a,z,w,d);box(a,h,z,w,.14,d,m);
 for(let s of [-1,1])box(a+s*w*.38,h/2,z,.18,h,d*.91,m)
 }
 // Granary, archive, sanctuary and sleeping chamber.
 for(let i=0;i<18;i++){
 let a=-16+(i%2?2:-2),z=-10.37-Math.floor(i/2)*.84;
 block(a,z,.68,.68);pole([a,.06,z],[a,.73,z],.21,cedar,.39,9);
 pole([a,.73,z],[a,1.06,z],.39,cedar,.16,9);
 pole([a,1.06,z],[a,1.17,z],.19,gold,.19,9)
 }
 for(let a of [-9.4,-4.6]){
 block(a,-13,.75,5.2);
 for(let s of [-1,1])box(a,1.27,-13+s*2.55,.75,2.52,.11,cedar);
 for(let j=0;j<5;j++){
 box(a,.22+j*.55,-13,.74,.09,5,cedar);
 if(j<4)for(let k=0;k<13;k++)pole([a-.39,.42+j*.55,-15.29+k*.38],[a+.39,.42+j*.55,-15.29+k*.38],.142,k%3?bone:gold,.14,8)
 }
 }
 table(-7,-17.68,3,.92,.79,stone);
 table(2,-16.84,4,1,.82,lapis);
 pole([2,.91,-16.84],[2,3.55,-16.84],.93,gold,.04,4);
 for(let a of [8.72,13.28])for(let z of [-10.6,-13.44,-16.27]){
 table(a,z,1.26,2.21,.42);box(a,.56,z,1.2,.19,2.11,wine);box(a,.72,z-.73,1,.16,.51,bone)
 }
 // Refectory and stone carvers' workshop.
 for(let a of [-17.42,-10.29]){
 table(a,0,3.36,1.1);
 for(let j=-1;j<=1;j++)pole([a+j,.94,0],[a+j,1.07,0],.13,bone,.25)
 }
 for(let a of [4.63,12.79]){
 table(a,0,3.6,1.25);
 for(let j=-1;j<=1;j++)box(a+j,1.22,0,.73,.61,.82,shades[j+1],[0,j*.24,0]);
 }
 }else if(kind===3){
 masonry(-6.93,-2.5,1.14,.31,9);masonry(-1.48,-2.5,5.99,.31,9);
 box(-5.41,3.49,-2.5,1.91,1.3,.33,stone);
 for(let a of [-7.5,1.5])masonry(a,-5.13,.32,5.25,9);
 masonry(-6.95,-7.72,1.12,.33,9);masonry(-1.44,-7.72,5.87,.33,9);
 box(-5.41,3.49,-7.72,2.1,1.32,.36,stone);
 box(-3,4.21,-5.21,9.72,.31,5.83,stone);box(-3,.03,-5.11,9,.079,5.21,stone);
 for(let a of [-3.79,.51]){
 pole([a,.03,-5],[a,4.16,-5],.37,trim,.26,12);block(a,-5,.7,.7)
 }
 box(-2.1,.086,-5.04,2.12,.02,3.89,lapis);
 for(let j=0;j<10;j++)box(-3,4.62+j*.51,-2.61,9.51-j*.75,.526,10.43-j*.77,j%4===0?trim:stone);
 pole([-3,9.65,-2.61],[-3,11.04,-2.61],1.21,gold,.01,4).rotation.y=pi/4;
 torch(-3.4,2.16,-5.21)
 }else masonry(-3,-2.5,9,.31,9);
 if(kind===4){
 for(let s of [-1,1])masonry(-7.5,1.83*s,.31,1.56,9);
 box(-7.5,3.49,0,.33,1.32,2.18,stone)
 }else masonry(-7.5,0,.31,5.25,9);
 if(!castle)masonry(1.5,0,.31,5.25,9);
 else{
 for(let s of [-1,1])masonry(1.5,s*1.87,.31,1.49,9);
 box(1.5,3.51,0,.31,1.27,2.3,stone)
 }
 masonry(-5.4,2.5,4.2,.44,9);masonry(.2,2.5,2.6,.44,9);
 box(-2.2,3.48,2.5,2.22,1.32,.44,stone);
 box(-3,4.19,0,9.72,.34,5.67,stone);
 for(let i=0;i<9;i++)for(let j=0;j<5;j++)box(i-7,.027,j-2,.993,.075,.994,shades[(i+j)%3]);
 // Interior altar or trestle table
 block(-2.1,-1.9,3.1,.9);box(-2.1,.77,-1.9,3.1,.18,.9,castle?iron:stone);
 for(let x of [-3.44,-.76])box(x,.4,-1.9,.29,.77,.76,castle?iron:stone);
 for(let x of [-6.5,-4.35,.65]){
 pole([x,.06,-1.86],[x,4.05,-1.86],.34,stone,.23,castle?8:16);
 block(x,-1.86,.7,.7);
 for(let y of [.19,.42,3.29,3.65,3.91])pole([x,y,-1.86],[x,y+.14,-1.86],.39,y===3.65?gold:trim,.39,12);
 }
 torch(-4.37,2.15,-1.32);torch(.65,2.15,-1.32);
 for(let x of [-3.36,-1.04])box(x,1.5,2.8,.29,3,.4,stone);
 if(!castle){
 if(alt){
 for(let a of [-6.73,-3.92,-.51,.91]){
 for(let z of [3.34,5.7]){
 pole([a,0,z],[a,4.14,z],.34,stone,.26,12);block(a,z,.73,.73);
 for(let y of [.24,3.56,3.86])pole([a,y,z],[a,y+.19,z],.424,y===3.56?gold:trim,.42,12)
 }}
 box(-3,4.27,4.23,9.56,.46,3.82,stone);
 box(-3,4.53,4.23,9.82,.18,4.1,lapis);
 pole([-2.2,3.54,2.78],[-2.2,3.54,2.92],.48,lapis,.48,32)
 }else{
 // Two tapered sandstone pylons, gilded cornices and obelisks
 for(let s of [-1,1]){
 let x=-2.2+s*3.72;

 // Facade entirely outside the room
 block(x,3.05,4.95,.89);
 for(let j=0;j<15;j++){
 let w=4.96-j*.075;
 box(x,.24+j*.49,3.03,w,.486,.98-j*.026,shades[j%3]);
 if(j>=9)box(x,.24+j*.49,.29,w,.486,4.94,stone)
 }
 box(x,7.39,1.03,4.16,.19,5.45,lapis);
 box(x,7.58,1.03,4.46,.23,5.56,stone);
 for(let j=-1;j<=1;j++){
 let u=x+j*1.06;box(u,4,3.54,.17,4.6,.086,lapis);
 for(let y of [2.1,3.4,4.8,6.1])box(u,y,3.605,.44,.44,.096,gold,[0,0,pi/4])
 }
 let ox=-2.2+s*5.24;
 block(ox,5.44,1.34,1.34);
 box(ox,.34,5.44,1.33,.68,1.33,stone);
 pole([ox,.68,5.44],[ox,10.9,5.44],.77,stone,.42,4).rotation.y=pi/4;
 pole([ox,10.9,5.44],[ox,11.93,5.44],.42,gold,.001,4).rotation.y=pi/4;
 for(let y of [.72,1.05,9.77])box(ox,y,5.44,y>2?.71:1.17,.17,y>2?.71:1.17,trim)
 }
 box(-2.2,3.73,3.05,3.3,1.56,1.15,lapis);
 for(let z of [3.68,-2.21]){
 let y=z>0?3.79:2.36;
 pole([-2.2,y,z],[-2.2,y,z+.11],.48,gold,.48,32);
 for(let s of [-1,1])for(let j=0;j<8;j++)box(-2.2+s*(.55+j*.116),y+j*.045,z+.09,.089,.46-j*.034,.12,gold,[0,0,-s*.25])
 }
 for(let x of [-6.27,.22])for(let z of [.82]){
 block(x,z,.62,.62);pole([x,.04,z],[x,3.91,z],.33,stone,.255,12);
 for(let y of [.23,3.21,3.48])pole([x,y,z],[x,y+.17,z],.37,lapis,.38,12)
 }
 }
 }else{
 for(let x of (alt?[-7.98]:[-7.98,2.02])){
 let high=x<0?11:8;
 block(x,3.98,2.61,2.49);
 for(let j=0;j<high*2;j++)pole([x,.5*j,3.98],[x,.5*j+.494,3.98],1.37,shades[j%3],1.37,12);
 for(let j=0;j<12;j++){
 let a=j*pi/6;box(x+1.23*cos(a),high+.39,3.98+1.23*sin(a),.48,.8,.35,stone,[0,-a,0]);
 if(j%3===0)box(x+1.37*cos(a),high-2,3.98+1.37*sin(a),.1,1.15,.19,dark,[0,-a,0])
 }
 pole([x,high-.62,3.98],[x,high-.39,3.98],1.42,stone,1.51,12)
 }
 if(alt){
 pole([-7.98,11.8,3.98],[-7.98,15.97,3.98],1.87,lapis,.01,10);
 for(let a of [3.5,8.7]){
 box(a,8.91,5.01,2.67,2.92,3.03,stone);
 pole([a,10.28,5.01],[a,13.67,5.01],2.45,lapis,.01,4).rotation.y=pi/4;
 box(a,8.77,6.57,.22,1.29,.13,dark)
 }
 }else{
 pole([-8,10,4],[-8,14.2,4],.055,iron);
 box(-6.89,13.42,4,2.23,1.24,.04,wine,[0,0,-.07]);
 }
 for(let i=0;i<10;i++)box(-7.48+i,4.79,2.48,.53,.9,.55,stone);
 for(let x of [-5.5,.06,-2.2]){
 let z=x===-2.2?-2.21:2.82;
 box(x,2.47,z,1.21,2.79,.065,alt?lapis:wine);
 box(x,2.47,z+.06,.58,.58,.06,gold,[0,0,.785]);
 box(x,3.9,z,1.6,.094,.14,iron)
 }
 for(let x of [-6,-3,0])box(x,3.8,0,.32,.37,5.09,iron);
 let prior=new Set([...groups.values()].flat()),startBlock=blocks.length,startLamp=group.children.length;
 // East wing. The stair, landing and upper rooms have separate horizontal footprints.
 masonry(10.5,-2.6,.34,10.3,16);
 masonry(6.02,-7.75,9.3,.34,16);
 masonry(1.52,-5.12,.34,5.25,16);
 masonry(6.04,2.5,9.1,.34,16);
 masonry(4.58,-2.5,6.13,.32,16);
 masonry(10.1,-2.5,.85,.32,16);
 box(8.66,6.89,-2.5,2.04,1,.32,stone);
 box(6,-.03,0,9,.15,5,stone);
 box(6,7.42,-2.6,9.65,.29,10.86,stone);
 box(9.02,3.52,0,3,.22,5,stone);
 box(6.03,3.52,-5.12,9,.22,5.3,stone);
 for(let i=0;i<18;i++){
 let h=.2*(i+1);
 box(2.2+(i+.5)*.3,h*.5,0,.302,h,2.28,shades[i%3]);
 box(2.2+(i+.5)*.3,h+.017,0,.308,.034,1.16,wine);
 if(i%3===0)for(let side of [-1,1])box(2.35+i*.3,h+.49,side*1.09,.12,1.1,.12,iron)
 }
 for(let side of [-1,1]){
 pole([2.21,1.1,side*1.09],[7.62,4.7,side*1.09],.084,iron);
 block(4.56,side*1.7,6.15,1.14);
 box(4.9,3.61,side*1.62,5.44,.17,.97,iron);
 }
 for(let j=0;j<2;j++){
 let zz=j?-6.97:-3.27;
 box(6,5.37,zz,.32,3.56,1.59,stone);block(6,zz,.33,1.59)
 }
 box(6,6.97,-5.12,.38,.63,2.27,stone);
 for(let x of [2.7,4.3,5.9,7.5,9.1]){
 box(x,7.96,2.51,.86,.97,.49,stone);
 box(x,5.65,2.69,.23,1.43,.07,dark);
 box(x,7.16,2.74,1.62,.19,.25,iron)
 }
 for(let x of [3,5,7,9]){
 box(x,7.13,-5.1,.24,.29,5.2,iron)
 }
 for(let x of [3.45,8.62]){
 box(x,5.6,-7.51,1.47,2.82,.06,wine);
 box(x,5.7,-7.45,.65,.65,.12,gold,[0,0,.785])
 }
 for(let x of [3.1,8.3]){
 box(x,5.54,-3,.25,3.78,.24,iron)
 }
 torch(8.96,5.83,1.83);torch(4.84,5.68,-7.08);torch(3.31,2.82,1.46);
 box(3.12,3.66,-5.16,2.35,.05,2.06,wine);
 box(8.6,3.66,-5.16,2.13,.05,3.25,wine);
 for(let p of [3,3.58,4.16]){
 pole([p,3.64,-3.21],[p,4.48,-3.21],.28,iron,.28,12);
 block(p,-3.21,.53,.53);
 for(let h of [3.76,4.29])pole([p,h,-3.21],[p,h+.08,-3.21],.31,dark,.31,12)
 }
 if(alt){
 for(let [m,objects] of groups)for(let o of objects)if(!prior.has(o))reflected.add(o);
 for(let i=startBlock;i<blocks.length;i++)blocks[i][1]*=-1;
 for(let i=startLamp;i<group.children.length;i++)group.children[i].position.z*=-1
 }
 // Painted stairs sign above the side door
 for(let i=0;i<4;i++)box(1.27,3.19+i*.112,.32-i*.22,.08,.13,.235,gold);

 for(let i=0;i<13;i++){
 let a=pi*i/12;box(-2.2+1.19*cos(a),2.53+1.19*sin(a),2.92,.32,.29,.4,shades[i%3],[0,0,a])
 }
 }

}
for(let [mat,all] of groups)for(let layer of new Set(all.map(o=>o.userData.layer))){
 let objects=all.filter(o=>o.userData.layer===layer);
 let pos=[],uv=[],norm=[];
 for(let o of objects){
 o.updateMatrix();let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;g.applyMatrix4(o.matrix);if(reflected.has(o))g.scale(1,1,-1);g.computeBoundingBox();solids.push(g.boundingBox);
 // Project stone grain in metres, regardless of the block size.
 let {position:p,normal:n}=g.attributes;
 pos.push(...p.array);norm.push(...n.array);
 for(let i=0;i<p.count;i++){
 let j=i-i%3;
 let vertical=abs(n.getY(j))>.8;
 uv.push((vertical||abs(n.getZ(j))>abs(n.getX(j))?p.getX(i):p.getZ(i))*.34,(vertical?p.getZ(i):p.getY(i))*.34)
 }
 }
 let g=new T.BufferGeometry();
 for(let [k,d,n] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(d,n));
 let mesh=new T.Mesh(g,mat);mesh.userData.batch=layer;mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)
}
groups.clear();

 layouts[kind]={group,solids,plan,blocks:blocks.splice(0),own:castle?[...shades]:[...shades,trim].filter(m=>m!==lapis)}
}
for(let i=0;i<7;i++)build(i);
let ready=new GLTFLoader().parseAsync(Uint8Array.from(atob(assets.container),c=>c.charCodeAt(0)).buffer,'').then(({scene:model})=>{
 pottery=model;for(let {group} of layouts)for(let [a,b,c,k] of [[-1.03,.86,-1.83,1.75],[-1.49,.86,-1.93,1.06],[-3.97,0,3.85,2.2],[-4.49,0,3.85,1.5]]){
 let o=model.clone();o.position.set(a,b,c);o.scale.setScalar(k);group.add(o)
 }
})
