'use strict';
const worm=new T.Group(),maw=new T.Group(),grain=new T.Object3D();
scene.add(worm);worm.visible=false;worm.add(maw);
function grit(mode){
 const n=256,data=new Uint8Array(n*n*4);
 let s=7;
 for(let i=0;i<n*n;i++){
 let a=2*pi*(i%256)/256,b=2*pi*(i>>8)/256;
 s=(Math.imul(s,1664525)+1013904223)>>>0;
 let c=mode===0?116+41*sin(9*b+.58*cos(a*8)) +18*sin(22*a+4*cos(9*b))+46*(s/4294967296-.5):
 mode===1?141+25*sin(47*a+2*sin(3*b))+19*cos(51*b)+41*(s/4294967296-.5):130+53*sin(15*a+sin(b*2)+.4*cos(7*b))+20*cos(56*a+3*sin(b));
 data.set([c,c,c,255],4*i)
 }
 let m=new T.DataTexture(data,n,n);m.wrapS=m.wrapT=T.RepeatWrapping;m.generateMipmaps=true;m.minFilter=T.LinearMipMapLinearFilter;m.magFilter=T.LinearFilter;m.needsUpdate=true;return m
}
const weave=grit(1),grainWood=grit(2);
const glaze=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,side:T.DoubleSide});
const woodFinish=relief('wood',0xffffff,.98);woodFinish.vertexColors=true;
const chitin=grit(0);chitin.repeat.set(4,6);
const shell=new T.MeshStandardMaterial({color:0x966044,map:rust,bumpMap:mobile?null:chitin,bumpScale:.34,vertexColors:true,roughness:.81,side:T.DoubleSide});
const throat=new T.MeshStandardMaterial({color:0x401e20,roughness:.31,bumpMap:mobile?null:chitin,bumpScale:.14,side:T.DoubleSide});
const ridge=finish(0xb48259,rust),fang=finish(0xebcc91,rust);
const N=mobile?40:72,L=mobile?88:166,skin=new T.BufferGeometry(),verts=new T.BufferAttribute(new Float32Array((N+1)*(L+1)*3),3),uvs=[],indices=[],tones=[];
function widthAt(i,a){
 let u=i/L;
 return 3.92+.39*Math.exp(-u*10)+.16*cos(34*pi*u+.42*sin(6*a))+.1*sin(9*a+u*8)+.051*cos(19*a-u*13)-1.65*u*u
}
for(let i=0;i<=L;i++)for(let j=0;j<=N;j++){
 let n=i*(N+1)+j,a=2*pi*j/N;
 if(i<L&&j<N)indices.push(n,n+1,n+N+1,n+1,n+N+2,n+N+1);
 let v=.65+.24*cos(34*pi*i/L+.42*sin(6*a))+.09*cos(13*a+i*.03);
 tones.push(v,v*.95,v*.84);uvs.push(j/N,i/L)
}
skin.setAttribute('position',verts);skin.setAttribute('color',new T.Float32BufferAttribute(tones,3));skin.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));skin.setIndex(indices);
const trunk=new T.Mesh(skin,shell);worm.add(trunk);trunk.frustumCulled=false;
const lips=new T.Group();maw.add(lips);
let palate=new T.LatheGeometry([new T.Vector2(0,-3.1),new T.Vector2(1.3,-2.5),new T.Vector2(2.7,-1.2),new T.Vector2(3.65,-.32),new T.Vector2(4.46,.03)],64);
piece(lips,palate,throat,0,0,0).rotation.x=pi/2;
const teeth=new T.InstancedMesh(new T.ConeGeometry(1,1,7),fang,144);teeth.frustumCulled=false;lips.add(teeth);
for(let j=0;j<4;j++){
 let r=4.15-j*.88;
 piece(lips,new T.TorusGeometry(r,j?.21:.39,10,64),j?throat:ridge,0,0,.04-j*.64)
}
const shade=piece(worm,new T.CircleGeometry(7.7,54),new T.MeshBasicMaterial({color:0x301708,transparent:true,opacity:0,depthWrite:false}),0,.09,0);
shade.rotation.x=-pi/2;
const chips=new T.InstancedMesh(new T.BoxGeometry(.18,.12,.09),ridge,52);
const plume=new T.InstancedMesh(new T.DodecahedronGeometry(.09),finish(0xd5a064),240);
let mistMap=(()=>{
 let c=document.createElement('canvas');c.width=c.height=96;let p=c.getContext('2d'),g=p.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');p.fillStyle=g;p.fillRect(0,0,96,96);return new T.CanvasTexture(c)
})();
shade.material.map=mistMap;
const mist=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:mistMap,color:0xe0a968,transparent:true,opacity:.44,depthWrite:false,side:T.DoubleSide}),84);
for(let m of [chips,plume,mist]){m.frustumCulled=false;worm.add(m)}
function devour(){
 const s=6-remaining,rise=smooth(.22,2.15,s),bend=smooth(1.65,3.47,s),bite=smooth(3.17,4.19,s),fall=smooth(4.21,5.89,s);
 let y=-5.8+rise*14.78-bend*2.2-bite*6.92-fall*15,z=-8.55*(1-bend),angle=-.79*(1-smooth(.38,1.99,s))+pi*.5*bend;
 let open=.48+.52*smooth(.79,2.75,s)-.64*smooth(4.17,5.09,s);
 maw.position.set(0,y,z);maw.rotation.x=angle;lips.scale.set(open,open,1);
 // Each cross section follows the normal of a cubic centreline in the YZ plane.
 let curve=new T.CubicBezierCurve3(maw.position,new V(0,y+sin(angle)*10,z-10*cos(angle)),new V(0,10*rise-6*fall-4*(1-bend),-14),new V(0,-13,-13));
 for(let i=0;i<=L;i++){
 let u=i/L,p=curve.getPoint(u),d=curve.getTangent(u),w=open+(1-open)*smooth(0,.23,u);
 for(let j=0;j<=N;j++){
 let a=2*pi*j/N,r=w*widthAt(i,a);
 verts.setXYZ(i*(N+1)+j,r*cos(a)+.36*sin(pi*u)*sin(4*u+s),p.y-r*sin(a)*d.z,p.z+r*sin(a)*d.y)
 }
 }
 verts.needsUpdate=true;skin.computeVertexNormals();
 for(let i=0;i<144;i++){
 let l=Math.floor(i/48),a=(i%48)*pi/24+l*.08,r=4.14-l*.87;
 let h=.76+.29*sin(i*13)+.14*cos(i*5),m=.83-.49*open+.09*l;
 grain.position.set((r-.32)*cos(a),(r-.32)*sin(a),.17-.63*l);
 grain.quaternion.setFromUnitVectors(axisY,new V(-cos(a)*m,-sin(a)*m,.71-l*.18).normalize());
 grain.scale.set(.19-l*.024,h,.14);grain.updateMatrix();teeth.setMatrixAt(i,grain.matrix)
 }
 teeth.instanceMatrix.needsUpdate=true;
 if(bend===1&&y<=.025&&site.visible){site.visible=false;renderer.shadowMap.needsUpdate=true}
 shade.material.opacity=.8*smooth(.4,3.6,s)*(1-fall);shade.position.z=z;
 grain.rotation.set(0,0,0);
 for(let i=0;i<240;i++){
 let a=i*2.4,f=(s*.77+i*.618)%1,r=4.55+f*3.9;
 grain.position.set(cos(a)*r,sin(pi*f)*(.35+i%4)*.69-.1,sin(a)*r+z);
 grain.scale.setScalar((.38+i%5*.23)*sin(pi*f)*smooth(0,.44,s)*(1-fall));grain.updateMatrix();plume.setMatrixAt(i,grain.matrix);
 if(i<84){
 let h=sin(pi*f)*smooth(0,.73,s)*smooth(6,4.88,s);
 grain.position.y*=.57;grain.position.x+=f*.8;grain.scale.set(5*h,3*h,1);grain.updateMatrix();mist.setMatrixAt(i,grain.matrix)
 }
 }
 for(let i=0;i<52;i++){
 let u=smooth(2.82+(i%9)*.074,4.14,s),a=i*2.4,r=(2.2+i%6*.34)*(1-u*.75);
 grain.position.set(cos(a)*r,.15+u*Math.max(.1,y),sin(a)*r);
 grain.rotation.set(i+u*5,i*.6+u*7,i+u*3);grain.scale.setScalar(sin(pi*u));grain.updateMatrix();chips.setMatrixAt(i,grain.matrix)
 }
 mist.instanceMatrix.needsUpdate=chips.instanceMatrix.needsUpdate=plume.instanceMatrix.needsUpdate=true
}
