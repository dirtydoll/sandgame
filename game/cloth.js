// Radial dressmaking profiles (height, half width, half depth, trailing offset).
const clothMaterial=new T.MeshStandardMaterial({map:weave,vertexColors:true,side:T.DoubleSide,roughness:.93,bumpMap:mobile?null:weave,bumpScale:.008});
function drape(parent,profile,col,fold,hood=false){
 let p=[],c=[],uv=[],tri=[],n=mobile?36:64,m=profile.length;
 for(let i=0;i<m;i++)for(let j=0;j<=n;j++){
 let a=2*pi*j/n,[y,w,d,z]=profile[i],u=i/(m-1),flute=sin(13*a+2*u)+.6*cos(7*a-3*u)+.39*cos(23*a+u);
 let r=1+fold*flute+(hood?.012:.018)*cos(a*6+u*13);
 let q=new T.Color(col).multiplyScalar((.88+.1*flute)*(i%2?.96:1));
 if(i===1||hood&&i===3)q.setHex(0xb0956b);
 p.push(w*r*sin(a),y+.013*cos(3*a+3*u)+.007*sin(a*7+u),z+d*r*cos(a));
 c.push(q.r,q.g,q.b);uv.push(j/n*3,y*2);
 if(j<n&&i<m-1&&!(hood&&i<9&&Math.abs((j+.5)/n-.5)<(i<7?.159:i===7?.121:.077))){let k=i*(n+1)+j;tri.push(k,k+1,k+n+1,k+n+1,k+1,k+n+2)}
 }
 let g=new T.BufferGeometry();g.setIndex(tri);
 for(let [k,a,s] of [['position',p,3],['color',c,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,s));
 g.computeVertexNormals();let o=new T.Mesh(g,clothMaterial);parent.add(o);o.receiveShadow=true;return o
}
const habit=drape(bodyRig,[[-.72,.373,.32,.025],[-.697,.374,.323,.024],[-.682,.376,.321,.023],[-.617,.379,.316,.024],[-.53,.362,.32,.021],[-.31,.32,.25,.016],[-.14,.276,.214,.008],[-.012,.222,.17,0],[.02,.207,.164,0]],0x445054,.058);
drape(bodyRig,[[.315,.316,.205,0],[.334,.324,.214,0],[.367,.342,.228,0],[.409,.382,.248,0],[.45,.367,.25,.007],[.49,.324,.246,.011],[.527,.248,.205,.03]],0xad8665,.041);
drape(headRig,[[-.113,.282,.245,.029],[-.097,.294,.252,.028],[-.08,.288,.249,.039],[-.028,.265,.244,.037],[.02,.249,.243,.036],[.09,.219,.238,.032],[.16,.207,.23,.012],[.235,.202,.223,.005],[.293,.18,.213,.005],[.344,.146,.169,.018],[.385,.094,.115,.031],[.405,.054,.069,.042],[.41,0,0,.04]],0xb4997b,.038,true);
let hem=new T.MeshStandardMaterial({color:0x392f23,roughness:.68});
function binding(parent,points,r,material){
 let curve=new T.CatmullRomCurve3(points.map(v=>new V(...v)));
 return piece(parent,new T.TubeGeometry(curve,24,r,7),material,0,0,0)
}
binding(headRig,[[-.178,.01,-.164],[-.164,.186,-.197],[-.105,.298,-.203],[0,.336,-.207],[.124,.283,-.206],[.166,.164,-.207],[.175,.01,-.15]],.026,hem);
function clothBand(){return new T.MeshStandardMaterial({color:0x554435,map:weave,roughness:1})}
let hide=new T.MeshStandardMaterial({color:0x6e4a32,map:weave,roughness:.67});
knapsack.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.68});
for(let s of [-1,1]){
 binding(bagRig,[[.162*s,.155,.106],[.182*s,.04,.125],[.162*s,-.118,.121],[.106*s,-.198,.09]],.018,hide);
 let o=piece(bagRig,new T.SphereGeometry(.1,12,10),hide,.203*s,-.069,.048);o.scale.set(.78,1.19,.83);
 let buckle=piece(bagRig,new T.TorusGeometry(.037,.007,6,12),gold,.133*s,.055,.161);buckle.scale.x=.79
}

mantle.material=clothMaterial;
