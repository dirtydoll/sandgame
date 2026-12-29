'use strict';
const surfaces={},photoMaterials=new Set();
function loadScan(k){
 if(!surfaces[k])surfaces[k]=scans[k].map((url,i)=>{
 let tex=new THREE.TextureLoader().load(url);
 tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=4;
 if(!i)tex.colorSpace=THREE.SRGBColorSpace;return tex
 });
 return surfaces[k]
}
function relief(k,color=0xffffff,n=1,r=.95){
 const [map,normalMap,roughnessMap]=loadScan(k);
 const m=new THREE.MeshStandardMaterial({color,map,normalMap,normalScale:new THREE.Vector2(n,n),roughnessMap,roughness:r,side:THREE.DoubleSide});
 if(["wall","trim","floor"].includes(k))patina(m,k);photoMaterials.add(m);m.addEventListener('dispose',()=>photoMaterials.delete(m));return m
}
function makeCask(){
 let geo=new THREE.BufferGeometry();
 const arr=scans.vat.map(s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer);
 for(let [i,name] of ['position','normal','uv'].entries())geo.setAttribute(name,new THREE.BufferAttribute(new Float32Array(arr[i]),i===2?2:3));
 geo.setIndex(new THREE.BufferAttribute(new Uint16Array(arr[3]),1));
 let m=relief('barrel');for(let t of loadScan('barrel'))t.flipY=false;
 let vat=new THREE.Mesh(geo,m);vat.receiveShadow=true;return vat
}
function sanctuary(a,i,stone,trim,frame,paint){
 // Stepped corbels, block courses and weathered recesses frame two gateways.
 let x=i===0?a+.8:a;
 let portal=i===-1||i===0;
 for(let j=0;j<4;j++){
 let u=a+(.14*sin(j*2+i)),v=7.67+j*.49;
 box(u,v,-3,9.17-j*.55,.51,12.88-j*.57,j===1?frame:trim)
 }
 for(let s of [-1,1]){
 let u=a+s*3.66;
 block(u,3.29,.83,.59);
 for(let j=0;j<13;j++){
 let k=.5+.5*sin(17*i+3.1*j+s*9);
 box(u, .33+j*.66,3.22,1.28-.029*j,.675,.91+k*.135,j%5?trim:stone,[0,.045*k,0]);
 }
 for(let j of [0,1,7,12])box(u,.18+j*.66,3.32,1.39,.21,1.14,j===7?frame:trim);
 for(let j=0;j<4;j++)box(u,8.56+.21*j,3.25,1.13+.23*j,.24,1.24+.2*j,trim);
 for(let j=0;j<(i+s===0?3:1);j++)box(u+.1*j,9.48+.36*j,3.24,1.38-.21*j,.38,1.33,stone,[0,.14*j,.028*j]);
 for(let j=0;j<10;j++){
 let h=.25+.24*sin(j*18+s*6);
 box(u+s*(.31+.48*cos(j*7)),.03,3.66+.38*sin(j*4),.36,h,.46,trim,[.16*j,j*.41,.31*j])
 }
 }
 if(portal){
 for(let s of [-1,1]){
 let u=x+s*1.43;
 for(let j=0;j<8;j++)box(u,j*.45+.225,3.37,.54,.453,1.15+.21*cos(j*4),trim,[0,.021*j,0]);
 for(let j of [0,1,7])box(u,j*.45+.14,3.43,.71,.242,1.49,frame);
 pole([u,1.88,4.02],[u,2.32,4.12],.088,iron,.18);
 pole([u,2.32,4.12],[u,2.5,4.12],.112,bulb,.035)
 }
 box(x,3.68,3.41,3.96,.41,1.58,frame);
 for(let j=0;j<4;j++)box(x,3.96+j*.135,3.46,4.04+.21*j,.139,1.6+.08*j,trim);
 for(let j=-7;j<=7;j++)box(x+.254*j,3.73,4.235,.131,.22,.091,j%2?trim:gold)
 }else{
 for(let s of [-1,1]){
 box(a+1.66*s,2.54,3.42,.62,5.06,.86,trim);
 box(a+1.66*s,.54,3.45,.92,1.07,1.08,frame)
 }
 box(a,2.51,3.16,2.76,4.97,.16,frame)
 }
 let cx=portal?x:a,cy=5.88;
 for(let j=0;j<25;j++){
 let v=j*2*pi/25;
 box(cx+1.136*cos(v),cy+1.136*sin(v),3.24,.44,.275,.45,j%4?trim:frame,[0,0,v])
 }
 pole([cx,cy,3.12],[cx,cy,3.51],.923,frame,.88,32);
 pole([cx,cy,3.51],[cx,cy,3.56],.57,gold,.53,32);
 pole([cx,cy,3.56],[cx,cy,3.62],.445,frame,.39,32);
 for(let s of [-1,1]){
 let u=a+s*2.36;
 pole([u-.55,7.21,3.61],[u+.55,7.21,3.61],.05,iron);
 let g=new THREE.PlaneGeometry(.84,3.95,12,18),p=g.attributes.position;
 for(let j=0;j<p.count;j++){
 let vx=p.getX(j),vy=p.getY(j),f=.5-vy/3.95;
 p.setXYZ(j,vx+.16*f*f,vy-(f>.998?.75*(.5+.5*sin(38*vx+i)):0),.056*sin(vx*19+f*4)+f*.08*sin(vy*4))
 }
 g.computeVertexNormals();part(g,paint,u,5.21,3.58);
 }
 box(a,7.52,3.32,9,.22,1.11,trim);
 for(let j=-10;j<=10;j++)box(a+j*.397,7.21,3.25,.256,.32,.67,frame);
}
const microDetail={value:1};
// Geometry is batched in local metres, so dust respects the floor and ledges
// even when the entire sanctuary is moved to a new place or rotated.
function patina(m,k){
 m.customProgramCacheKey=()=> 'weathered-masonry-v4';
 m.onBeforeCompile=s=>{
 s.uniforms.detailPass=microDetail;
 s.vertexShader='varying vec3 surfaceXYZ;varying vec3 facadeN;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurfaceXYZ=position;facadeN=normal;');
 s.fragmentShader='uniform float detailPass;varying vec3 surfaceXYZ;varying vec3 facadeN;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 if(detailPass>.5){
 vec3 rockP=surfaceXYZ;
 vec2 driftUV=rockP.xz+rockP.yy*vec2(.31,.8);
 float cloud=texture2D(map,driftUV*.073+vec2(.37,.28)).r;
 float strata=texture2D(map,vMapUv*.371+vec2(.32,.22)).g;
 float high=clamp(facadeN.y,0.,1.);
 float edgeDust=1.-smoothstep(.0,.59+1.9*cloud,abs(rockP.y-.08));
 float powder=high*(.10+.55*cloud)+edgeDust*(.28+strata);
 float footOcclusion=.66+.34*smoothstep(0.,.55,abs(rockP.y-.075));
 vec3 surfaceBase=diffuseColor.rgb*(.76+.9*cloud+.43*strata);
 diffuseColor.rgb=mix(surfaceBase,vec3(.42,.294,.172)*(.6+strata+cloud),clamp(powder,0.,.62));
 diffuseColor.rgb*=mix(footOcclusion,1.,high);
 }
 `)
 }
}
