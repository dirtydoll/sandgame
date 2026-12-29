'use strict';
const H=3.8;
function planFor(id,instance=0){
 let state=Math.imul(instance||id,2654435761)>>>0;
 function pick(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state/4294967296*n)}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 let style=id%3,north=style===2,w=3+pick(2),d=north?1+pick(2):3+pick(2);
 let shape=[];
 if(instance){
 w=3+pick(3);d=(north?2:3)+pick(3);
 for(let j=0;j<d;j++){
 let lo=-1,hi=w-2;
 if(j===1)hi=1+pick(w-2);
 if(j===2)hi=1+pick(w-2);
 if(j>=3||north&&j>=1){lo=pick(3)-1;hi=1+pick(w-2)}
 if(j===d-1&&hi>1&&hi-lo===w-1)hi--;
 shape.push([north&&j===1?-1:lo,hi])
 }
 }
 let rooms=[],by={},edges=[],exits=[],seat=[],loot=[[-3.14,.86,-1.81],null,[.67,.1,-.77]];
 const key=(i,j,f)=>[i,j,f].join('/');
 const vault=!north,cut=!north&&d===4&&pick(2)?(pick(2)?-1:w-2):null;
 function link(u,v){if(!u||!v||u.links.includes(v.id))return;edges.push([u.id,v.id]);u.links.push(v.id);v.links.push(u.id)}
 const types=[['Архив','Святилище','Жилые покои','Трапезная','Кладовая','Мастерская'],['Скрипторий','Часовня','Спальня','Трапезная','Провиант','Кузница'],['Дом сказителя','Капище','Спальня','Пиршественный зал','Кладовая','Лодочная мастерская']][style];
 for(let f of north?[0]:[0,1,-1]){
 let list=[],pairs=[],palette=shuffle([0,1,2,3,4,5]);
 for(let j=0;j<d;j++)for(let i=-1;i<w-1;i++){
 if(instance&&(i<shape[j][0]||i>shape[j][1]))continue;
 if(!north&&(i===0&&j===1||!instance&&j===d-1&&i===cut))continue;
 let r={i,j,f,x:9*i-3,z:-6*j,id:key(i,j,f),links:[],type:palette[list.length%6]};
 r.label=types[r.type];if(!i&&!j&&!f)r.label='Вестибюль';
 rooms.push(r);by[r.id]=r;list.push(r);
 for(let v of [by[key(i-1,j,f)],by[key(i,j-1,f)]])if(v)pairs.push([r,v])
 }
 const roots=new Map(list.map(r=>[r,r]));
 function find(r){while(roots.get(r)!==r)r=roots.get(r);return r}
 function join(a,b){if(find(a)===find(b))return;roots.set(find(a),find(b));link(a,b)}
 if(!f){join(by[key(-1,0,0)],by[key(0,0,0)]);if(d>1)join(by[key(-1,0,0)],by[key(-1,1,0)])}
 for(let [a,b] of shuffle(pairs))join(a,b);
 for(let [a,b] of pairs)if(pick(instance?5:3)===0)link(a,b);
 for(let r of list)if(r.links.length<2&&(!instance||pick(4)===0))for(let [a,b] of pairs)if((a===r||b===r)&&r.links.length<2)link(a,b);
 if(instance&&!f&&north){for(const [a,b] of [[0,1],[1,0]])link(by[key(0,0,0)],by[key(a,b,0)])}
 if(instance&&!f)exits.push(key(0,0,0));else if(!f){exits.push(key(0,0,0),key(-1,0,0),key(cut===w-2?w-3:w-2,d-1,0))}
 }
 if(!north)for(let f of [-1,1])link(by[key(-1,1,0)],by[key(1,1,f)]);
 if(instance){
 for(const r of rooms){
 if(r.id==='0/0/0'||r.i===-1&&r.j===1||r.i===1&&r.j===1||r.id==='-1/0/0')continue;
 if(r.links.length===2){
 let [a,b]=r.links.map(id=>by[id]);
 if(a.i===b.i||a.j===b.j){r.passage=a.i===b.i?'z':'x';r.label=['Анфилада','Галерея сводов','Переход'][style]}
 }
 }
 }
 let targets=[];
 for(let f of north?[0]:[1,-1,0]){
 let candidates=shuffle(rooms.filter(r=>r.f===f&&r.id!==key(0,0,0)&&r.id!==key(-1,1,0)));
 for(let r of candidates.slice(0,north?5:2))targets.push(r)
 }
 for(let [n,r] of targets.entries()){
 let p=[r.x+2.68,.12+r.f*H,r.z+1.71,r.type];
 if(!n)loot[1]=p;else loot.push(p)
 }
 let root=key(0,0,0);
 let bonus=null;
 if(instance){
 const options=shuffle(rooms.filter(r=>!r.passage&&r.id!==root&&r.id!=='-1/0/0'&&!(r.i===-1&&r.j===1)&&!targets.includes(r)));
 const rich=options.sort((a,b)=>planRoute({by},root,b.id).length-planRoute({by},root,a.id).length)[0]||targets.at(-1);
 if(rich){bonus=rich.id;rich.label=['Сокровищница','Казна','Клад ярла'][style]}
 }
 let seen=new Set([root]),q=[root];
 for(let u of q)for(let v of by[u].links)if(!seen.has(v)){seen.add(v);q.push(v)}
 if(seen.size!==rooms.length||exits.some(id=>!seen.has(id))||!loot[1]||!rooms.every(r=>r.links.every(k=>by[k].links.includes(r.id))))throw Error('Disconnected plan '+id);
 return {id,instance,bonus,style,north,w,d,cut,vault,key,rooms,by,edges,exits,loot,seat,targets:targets.map(r=>r.id)}
}

let deck=0;
function construct(plan,group,stone,shades){
 const {w,d,north,by,key,exits,rooms,id,style}=plan,castle=style===1;
 const oak=timber,pine=edge,alt=id%2===0,paint=north?(alt?wine:lapis):castle?wine:lapis;
 const main=north?oak:stone,frame=north?pine:castle?iron:lapis,band=north?oak:gold;
 batchLayer=10;if(north&&!plan.instance){ // The buried keel and surviving clinker strakes run along the shore side.
 const keel=9*(w-2)+5.9;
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
}
 let extras=[];let level=0;
 function blockAt(a,b,width,depth,f=level){blocks.push([a,b,width/2+.285,depth/2+.285,f])}
 function wall(a,b,vertical,len,door=false,offset=0){
 const y=level*H;
 function slab(c,L){
 let u=a+(vertical?0:c),v=b+(vertical?c:0),W=vertical?.25:L,D=vertical?L:.25;
 blockAt(u,v,W,D);box(u,y+1.92,v,W,3.79,D,main);
 for(let h of [.24,3.17,3.33])box(u,y+h,v,W+.027,.115,D+.027,h===3.17?band:frame);
 if(north)for(let j=1;j<=10;j++)box(u,y+j*.304,v,W+.022,.019,D+.022,pine)
 }
 if(door){
 let low=len/2+offset-1.06,high=len/2-offset-1.06;
 slab((low-len)/2,low);slab((len-high)/2,high);
 let u=a+(vertical?0:offset),v=b+(vertical?offset:0);
 box(u,y+3.29,v,vertical?.26:2.12,1.02,vertical?2.12:.26,main);
 box(u,y+2.8,v,vertical?.37:2.54,.2,vertical?2.54:.37,frame);
 for(let s of [-1,1])box(u+(vertical?0:s*1.067),y+1.39,v+(vertical?s*1.067:0),vertical?.38:.16,2.78,vertical?.16:.38,frame)
 }else slab(0,len)
 }
 function objects(r){
 let {x:a,z:b,f,type:k}=r,y=f*H;
 let l=a-2.77,z=b-1.86;
 function table(u,v,m=oak,h=.77){
 blockAt(u,v,2.04,.88);
 box(u,y+h,v,2.04,.17,.88,m);
 for(let s of [-1,1])box(u+.81*s,y+h/2,v,.18,h,.77,m)
 }
 if(r.passage){
 const along=r.passage==='x';
 for(let s of [-1,1])for(let end of [-1,1]){
 const u=a+(along?end*2.14:s*1.48),v=b+(along?s*1.48:end*1.86);
 blockAt(u,v,.46,.46);pole([u,y+.12,v],[u,y+3.64,v],.21,frame,.17);
 for(let h of [.28,3.34])box(u,y+h,v,.58,.28,.58,band);
 box(u,y+3.52,v,along?.5:3.42,.39,along?3.42:.5,main)
 }
 for(let s of [-1,1])plan.seat.push([a+(along?s*2.75:3.35),b+(along?2.27:s*1.8),f,2]);
 return
 }
 if(!r.i&&!r.j&&!f){
 table(north?-.29:-2.15,-1.81,north?oak:stone);
 plan.seat.push(...places.slice(0,4).map(([u,v])=>[u,v,0]));
 for(let s of [-1,1]){
 let u=-2.2+s*1.4;
 pole([u,1.52,2.66],[u,2.03,2.66],.07,iron);
 pole([u,2.03,2.66],[u,2.29,2.66],.14,bulb,.03)
 }
 return
 }
 if(!north&&r.i===1&&r.j===1&&f){
 plan.seat.push([a-1.8,b+1.89,f]);table(a+2.78,z);
 for(let s of [-1,0,1])pole([a+2.78+.62*s,y+.86,z],[a+2.78+.62*s,y+1.32,z],.18,gold,.1);
 box(a-2.5,y+1.95,b-2.81,2.4,2.56,.044,paint);return
 }
 plan.seat.push([l,b+1.82,f]);
 if(k===0){
 blockAt(l,z,2.39,.78);
 for(let i=0;i<5;i++){
 box(l,y+.26+i*.55,z,2.4,.087,.72,pine);
 if(i<4)for(let j=-3;j<=3;j++)pole([l+j*.31,y+.46+i*.55,z-.39],[l+j*.31,y+.46+i*.55,z+.33],.136,j%2?bone:oak,.136,7)
 }
 for(let s of [-1,1])box(l+s*1.17,y+1.38,z,.13,2.65,.81,pine)
 }else if(k===1){
 table(l,z,main);pole([l,y+.86,z],[l,y+2.63,z],.57,gold,.01,4);
 for(let s of [-1,1])pole([l+s*.82,y+.86,z],[l+s*.82,y+1.44,z],.081,bulb)
 }else if(k===2){
 for(let u of [l,a+2.73]){
 table(u,z,oak,.44);box(u,y+.58,z,2.09,.21,.87,paint);box(u+.72,y+.74,z,.55,.17,.76,bone)
 }
 }else if(k===3){
 table(l,z);for(let s of [-1,0,1])pole([l+s*.62,y+.86,z],[l+s*.62,y+1,z],.115,bone,.232)
 }else if(k===4){
 for(let u of [l-.61,l+.42,a+2.87]){
 extras.push([u,z,f,u===a+2.87?3:u<l?1:2])
 }
 }else{
 table(l,z);box(l,y+1.05,z,1.03,.32,.46,iron);box(l+.23,y+1.26,z,1.24,.12,.57,iron);
 box(l-.7,y+.94,z,.081,.11,.65,band)
 }
 if(k!==2&&k!==4)for(let s of [-1,1]){
 let u=a+2.8+s*.42;extras.push([u,z,f,s>0?4:2+(k%2)])
 }
 }
 for(let r of rooms){
 let {x:a,z:b,i,j,f}=r;level=f;batchLayer=f;
 let y=f*H;
 if(plan.instance){batchLayer=8;box(a,y-.034,b,9,.19,6,north?pine:shades[2]);
 if(north||f===1)box(a,y+H-.05,b,9.04,.18,6.04,main);}
 batchLayer=f;for(let [di,dj] of [[-1,0],[1,0],[0,-1],[0,1]]){
 let other=by[key(i+di,j+dj,f)];
 if(other&&(di<0||dj<0))continue;
 let stair=!north&&i+di===0&&j+dj===1;
 if(!plan.instance&&(other||stair||f<0))continue;
 let exit=!f&&!di&&((dj===-1&&j===0&&exits.slice(0,2).includes(r.id))||(dj===1&&j===d-1&&exits[2]===r.id));
 let door=exit||other&&r.links.includes(other.id)||stair&&((i===-1&&!f)||(i===1&&f));
 let offset=exit&&i===0?.8:stair&&i===1?-f*1.4:0;
 batchLayer=!other&&!stair&&f>=0?9:f;wall(a+di*4.5,b-dj*3,!!di,di?6:9,door,offset);batchLayer=f;
 if(exit){
 let z=b-dj*2.33;
 box(a+offset,.071,z,1.85,.018,1.15,lapis);
 for(let s of [-1,1])box(a+offset+s*.22,.083,z,.62,.014,.122,bone,[0,s*dj*.62,0])
 }
 }
 if(!plan.instance)continue;
 // A central path and corner furnishings leave all door axes clear.
 if(f>=0&&([1,2,3].includes(r.type)||(!i&&!j&&!f))&&!(j===1&&i===-1&&!f)){
 const w=r.type===3?4.1:3.15,d=2.21;
 box(a,y+.071,b,w,.014,d,paint);
 for(let s of [-1,1]){
 box(a+s*(w/2-.12),y+.083,b,.04,.01,d-.2,band);
 box(a,y+.083,b+s*(d/2-.12),w-.2,.01,.04,band)
 }
 box(a,y+.087,b,.62,.01,.62,band,[0,pi/4,0]);box(a,y+.095,b,.48,.01,.48,paint,[0,pi/4,0])
 }
 for(let s of [-1,1]){
 let u=a+s*4.14,v=b-2.67;
 box(u,y+1.91,v,.34,3.73,.35,frame);
 box(u,y+2.22,v+.19,.18,.49,.16,bulb)
 }
 if(!north&&j===1&&i===-1&&!f){
 r.label="Галерея";
 for(let s of [-1,1])for(let q of [-1,1]){
 let u=a+q*1.74,v=b+s*1.43;
 pole([u,y+.07,v],[u,y+3.72,v],.146,frame,.129,8);blockAt(u,v,.31,.31);
 box(u,y+3.46,v,.4,.33,.4,band)
 }
 box(a,y+3.51,b,8.88,.18,2.77,frame)
 }else objects(r)
 }
 batchLayer=8;
 if(!north&&plan.instance){
 // Shared west landing. North flight climbs, south flight descends.
 box(-3,-3.834,-6,9,.19,6,main);
 box(-3,7.55,-6,9.06,.22,6.12,main);
 box(-6.65,-.034,-6,1.7,.19,6,main);
 box(-2.13,1.79,-6,7.3,11.3,.195,frame);
 for(let f of [-1,0,1])blockAt(-2.13,-6,7.3,.195,f);
 for(let s of [-1,1]){
 let z=-6-1.4*s;
 for(let i=0;i<20;i++){
 let u=-5.8+(i+.5)*.28,h=(i+.5)*H/20*s;
 box(u,h-.061,z,.287,.25,2.72,main);
 box(u,h+.074,z,.286,.024,1.36,s===1?wine:lapis);
 if(i%4===0)box(u,h+.65,z-s*1.21,.072,1.28,.073,iron)
 }
 box(.65,s*H-.034,z,1.7,.19,2.8,main);
 pole([-5.8,1.22,z-s*1.21],[-.2,1.22+s*H,z-s*1.21],.063,band);
 box(-5.95,.079,z,.44,.016,1.48,s===1?wine:lapis)
 }
 }
 if(plan.instance){plan.seat.push(...extras);batchLayer=8;return}
 batchLayer=10; // Projecting gatehouse with a deep lintel over each front entry.
 for(let u of [-12,-2.2]){
 for(let s of [-1,1]){
 let q=u+s*1.64;
 if(north){
 box(q,1.87,4.68,.29,3.8,.29,pine);blockAt(q,4.68,.29,.29,0);
 pole([q,3.29,4.7],[u-.38*s,5.3,4.7],.13,pine);
 box(u+.87*s,4.09,3.91,2.86,.23,2.37,oak,[0,0,-s*.76])
 }else{
 box(q,1.95,3.9,.64,3.92,1.86,main);blockAt(q,3.9,.64,1.86,0);
 for(let h of [.34,3.38,3.85])box(q,h,3.9,.83,.22,1.96,frame);
 pole([q,2,4.91],[q,2.52,4.91],.089,iron);pole([q,2.53,4.91],[q,2.92,4.91],.154,bulb,.022);
 if(castle)for(let j=0;j<7;j++){
 let a=j*pi/6;box(u+1.31*cos(a),2.77+1.29*sin(a),4.79,.48,.68,.42,shades[j%3],[0,0,a])
 }
 }
 }
 if(!north){box(u,4.21,4,4.26,.57,2.16,main);box(u,4.56,4,4.43,.19,2.31,frame)}
 }
 // Silhouette is constructed from the footprint of occupied bays.
 for(let i=-1;i<w-1;i++){
 let a=i*9-3;
 if(north){
 let mid=-3*(d-1);
 for(let s of [-1,1]){
 box(a,4.83,mid+s*d*1.62,9.18,.28,3.79*d,alt?pine:oak,[s*.55/d,0,0]);
 box(a+s*4.28,1.98,3.14,.33,4.21,.37,pine);
 pole([a+s*2.67,2,3.14],[a+s*2.67,2,3.29],.57,paint,.57,14);
 pole([a+s*2.67,2,3.29],[a+s*2.67,2,3.41],.152,iron,.13,8)
 }
 for(let n=0;n<9;n++)box(a,3.85+n*.225,mid,8.97,.228,(5.98-.62*n)*d,pine);
 for(let u of [a-4.37,a+4.37])for(let s of [-1,1])pole([u,3.64,mid+s*d*3.46],[u,6.36,mid-s*.78],.135,pine)
 }else if(castle){
 for(let s of [-1,1]){
 box(a+s*4.17,3.94,3.32,.62,7.81,.63,shades[1]);blockAt(a+s*4.17,3.32,.62,.63,0);
 for(let j=0;j<5;j++)box(a+s*4.17,1.46*j+.37,3.43,.68,.21,.68,frame);
 box(a+s*1.02,6.41,3.14,.36,1.39,.061,dark)
 }
 for(let j=-4;j<=4;j++)box(a+j,8.02,2.96,.57,.87,.54,stone);
 if(i===-1||i===w-2||i===1&&alt){
 const high=9.5+(id%4)*.42;
 pole([a,7.64,.1],[a,high,.1],2.29,stone,2.26,8);
 pole([a,high,.1],[a,high+3.16,.1],2.65,paint,.02,8);
 pole([a,high+3,.1],[a,high+4.32,.1],.055,iron);
 box(a+.67,high+4,.1,1.34,.63,.04,paint)
 }
 for(let s of [-1,1]){box(a+s*2.87,5.21,3.22,1.06,3.44,.09,paint);box(a+s*2.87,5.78,3.28,.82,.13,.06,gold)}
 }else{
 sanctuary(a,i,stone,shades[1],frame,wine);
 }
 }
 for(let u of [-3.52,-.88]){
 pole([u,0,3.31],[u,3.43,3.31],.25,frame,.19);
 blockAt(u,3.31,.46,.46,0)
 }
 box(-2.2,3.5,3.28,3.45,.29,.84,frame);
 box(-2.2,3.56,3.73,3.39,.09,.05,band);
 plan.seat.push(...extras);batchLayer=8
}
function atlas(k){return layouts[k]?.plan}
function prepare(k){
 if(!Number.isInteger(k)||k<0||k>3008)return false;
 if(layouts[k])return true;
 if(k<9)return false;
 build(k);
 let p=atlas(k);
 names[k]=['Дом писцов','Пограничный замок','Зал мореходов'][p.style]+' · '+(k-8);
 for(let [a,b,c,m] of [[-4,0,4,2.4],[-4.44,0,4,1.7]]){
 let o=pottery.clone();o.position.set(a,b,c);o.scale.setScalar(m);layouts[k].group.add(o)
 }
 return true
}
function attachLayout(){
 for(let key of Object.keys(layouts)){
 let k=+key,l=layouts[k];site.remove(l.group);
 if(k<9||k===kind||home?.kind===k||pocket?.kind===k)continue;
 for(let o of l.group.children)if(o.userData.batch!==undefined)o.geometry.dispose();
 for(let m of l.own)m.dispose();
 delete layouts[k];delete names[k]
 }
 installMist(layouts[kind]);site.add(layouts[kind].group)
}
function shaft(a,b,p){return p&&!p.north&&a>=-7.5&&a<=1.5&&b>=-9&&b<=-3}
function cell(a,b,p,f=deck){
 return p.by[p.key(Math.floor((a+7.5)/9),Math.floor((3-b)/6),f)]
}
function interior(a,b,p){return shaft(a,b,p)||!!cell(a,b,p,0)}
function stairHeight(a,b,p){
 if(shaft(a,b,p))return Math.min(1,Math.max(0,(a+5.8)/5.6))*H*(b<-6?1:-1);
 return interior(a,b,p)?deck*H:0
}
function occupied(a,b,k){
 let p=atlas(k);
 if(!p)return false;
 let c=cell(a,b,p);
 return !!c||shaft(a,b,p)
}
function syncDeck(){
 for(let h of [home,site.visible?{kind}:null]){
 if(!h||!atlas(h.kind))continue;
 let [a,b]=h===home?coords(x,z,h):local(x,z),p=atlas(h.kind);
 if(shaft(a,b,p)){deck=Math.round(stairHeight(a,b,p)/H);return}
 if(cell(a,b,p))return
 }
 deck=0
}
const siteHole=new T.Vector4(0,0,0,0),homeHole=siteHole.clone();
function holeAt(v,h){
 if(!h||!atlas(h.kind)?.vault){v.set(0,0,0,0);return}
 v.set(h.x,h.z,cos(h.r),sin(h.r))
}
function floorView(){
 holeAt(homeHole,home);
 holeAt(siteHole,site.visible?{x:centerX,z:centerZ,r:rotation,kind}:null);
 let msg='',live=state!=='feed'&&site.visible;
 for(let owner of [house,site]){
 let k=owner===house?home?.kind:kind,p=atlas(k);
 if(!p||!owner.visible)continue;
 let [a,b]=owner===house?coords(x,z,home):local(x,z);
 let here=interior(a,b,p),u=cell(a,b,p);
 let near=shaft(a,b,p)||abs(a+3)<9.12&&abs(b+6)<6.1;
 for(let o of (owner===house?homeBodies:bodies))if(o.children[0])o.children[0].visible=abs(o.position.y-.088-deck*H)<.25&&hypot(a-o.position.x,b-o.position.z)<(fine?29:18);
 let root=owner===house?house.children[0]:layouts[k].group;
 for(let o of root.children){
 let f=o.userData.batch;
 if(f===undefined||f>=8)continue;
 o.visible=f===deck||near||(f>=0&&!here)||(!live&&owner===site)
 }
 if(here&&hp&&(owner===house||live))msg=shaft(a,b,p)?'Лестница · красная ↑   синяя ↓':(deck<0?'Подвал':deck?'II этаж':'I этаж')+' · '+(u?.label||'');
 }
 for(let [i,s] of supplies.entries()){
 if(!s.obj.visible)continue;
 let p=s.obj.position;
 let visible=(!atlas(kind)||abs(p.y-deck*H)<1.23)&&hypot(local(x,z)[0]-p.x,local(x,z)[1]-p.z)<27;
 for(let child of s.obj.children)child.visible=visible
 }
 if(where.textContent!==msg)where.textContent=msg
}
function treasures(k){return atlas(k)?.loot||[[-3.14,.86,-1.81],lootSites[k],[.67,.1,-.77]]}
function placeLoot(){
 let points=treasures(kind);
 for(let [i,s] of supplies.entries()){
 s.obj.visible=!!points[i]&&i===chestIndex(atlas(kind));if(points[i])s.obj.position.set(...points[i].slice(0,3))
 }
}
const where=document.querySelector('#place');
window.addEventListener('keydown',e=>{
 if(e.code==='KeyN'&&e.shiftKey&&!e.repeat&&confirm('Новая игра? Текущее сохранение будет заменено.')){
 localStorage.setItem(storeKey,'{}');reset()
 }
});

// Map is intentionally available only after crossing a threshold.
const paper=document.createElement('canvas'),ctxPlan=paper.getContext('2d'),mapToggle=document.createElement('button');
paper.width=900;paper.height=662;paper.hidden=true;paper.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(86vw,82vh,590px);height:auto;z-index:5;border:1px solid #b98e58;border-radius:12px';
document.body.append(paper);mapToggle.textContent=mobile?'План':'План · P';mapToggle.hidden=true;document.querySelector('#effects').append(mapToggle);
function switchMap(){if(!mapToggle.hidden)paper.hidden=!paper.hidden}
paper.onclick=mapToggle.onclick=switchMap;
window.addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat)switchMap();if(e.code==='Escape')paper.hidden=true});
function chart(plan,a,b,f,live){
 const c=ctxPlan,W=780/plan.w,D=Math.min(114,452/plan.d);
 function point(i,j){return [60+W*(i+1.5),116+D*(plan.d-j-.5)]}
 function ink(txt,x,y,size,color='#ffedc6',align='center'){
 c.font='500 '+size+'px Arial';c.fillStyle=color;c.textAlign=align;c.fillText(txt,x,y)
 }
 c.fillStyle='#201d1a';c.fillRect(0,0,900,662);
 ink(names[plan.id]+'  /  '+plan.instance.toString(36).toUpperCase(),56,56,26,'#ffc983','left');ink(f===1?'Верхний этаж':f?'Подвал':'Первый этаж',840,56,27,'#ffeecc','right');
 ink('Бирюзовый путь к выходу   /   Время идёт',58,91,19,'#bbab97','left');
 const path=planRoute(plan,cell(a,b,plan,f)?.id||plan.key(f?1:-1,1,f),plan.exits[0]);
 for(let r of plan.rooms)if(r.f===f){
 let [u,v]=point(r.i,r.j);c.fillStyle=path.includes(r.id)?'#215458':r.id===plan.bonus?'#754926':'#594530';c.fillRect(u-W/2+5,v-D/2+5,W-10,D-10);
 ink(r.label,u,v+4,plan.w>=5?16:18);
 let idx=plan.targets.indexOf(r.id);
 let cache=idx===0?1:idx+2;
 if(idx>=0&&(live?cargo:home.cargo)?.slot===cache&&((live?supplies[cache].obj.visible:home.left[cache])||(live?cargo:home.cargo).drops.some(d=>d.id.includes('/chest/'))))ink('◆',u+W*.28,v+D*.31,22,'#ffcf70');
 if(live&&enemies.some(e=>e.hp&&(e.post===r||!e.post&&r.id==='0/0/0')))ink('✦',u-W*.31,v+D*.31,25,'#ffa287');
 for(let id of r.links){
 let n=plan.by[id];if(n.f!==f)continue;
 let [h,l]=point(n.i,n.j);
 c.fillStyle='#9f8860';c.fillRect((u+h)/2-12,(v+l)/2-12,24,24)
 }
 if(!f&&plan.exits.includes(r.id))ink('ВЫХОД',u,v+D*.5-10,17,'#9ae1cd')
 }
 if(!plan.north){
 let [u,v]=point(0,1);c.fillStyle='#23484d';c.fillRect(u-W/2+5,v-D/2+5,W-10,D-10);
 ink(f?'На I этаж':'II этаж / подвал',u,v+6,20);
 c.fillStyle='#a5d7c7';c.fillRect(u+(f?1:-1)*W/2-12,v-12,24,24)
 }
 let [u,v]=point((a+3)/9,-b/6);
 c.fillStyle='#98ffff';c.beginPath();c.arc(u,v,10,0,pi*2);c.fill();
 ink('●  Вы      ◆  Сундук      ✦  Страж      /      Нажмите, чтобы закрыть',450,623,21,'#eed5a4')
}
function drawPlan(){
 let p=atHome?atlas(home.kind):inside?atlas(kind):null;
 mapToggle.hidden=!p||!hp;
 if(mapToggle.hidden)paper.hidden=true;
 if(!paper.hidden)chart(p,...(atHome?coords(x,z,home):local(x,z)),deck,!atHome)
}
function compactFixture(frame){
 const g=new T.BufferGeometry(),pos=[],rgb=[];
 for(let child of frame.children){
 child.updateMatrix();let a=child.geometry.toNonIndexed();a.applyMatrix4(child.matrix);
 pos.push(...a.attributes.position.array);
 for(let j=0;j<a.attributes.position.count;j++)rgb.push(...child.material.color.toArray())
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
 let uv=[];for(let j=0;j<pos.length;j+=3)uv.push(pos[j]+pos[j+2],pos[j+1]);g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));return new T.Mesh(g,woodFinish)
}
let chairMesh;
const lamp=new T.PointLight(0xffbf76,0,7);
scene.add(lamp);
function details(){
 drawPlan();
 lamp.position.set(x-.53*sin(yaw),height(x,z)+floorAt(x,z)+2.57,z-.53*cos(yaw));
 lamp.intensity=inside||atHome?5.4:0
}

