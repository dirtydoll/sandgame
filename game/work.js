'use strict';
let boards=0,tool=false,built=false,bodies=[],homeBodies=[],station=null,pending=null,nearWood=null;
const woodButton=document.querySelector('#wood'),craftButton=document.querySelector('#craft');
const timber=relief("wood",0xe7c397),edge=relief("wood",0x9c7455);
function fixture(a,b,workbench=false){
 let frame=new T.Group();
 frame.position.set(a,b<-3?3.68:.088,b);
 let w=workbench?1.11:.69,d=.56;
 function plank(x,y,z,l,h,t,m){piece(frame,new T.BoxGeometry(l,h,t),m,x,y,z)}
 for(let i=-1;i<=1;i++)plank(0,.69,.185*i,w,.092,.179,timber);
 for(let s of [-1,1]){
 for(let v of [-1,1])plank(s*w*.38,.35,v*.2,.09,.7,.089,edge);
 plank(0,.23,s*.21,w*.86,.074,.084,timber);
 }
 if(workbench){
 plank(.25,.81,0,.27,.1,.24,iron);
 plank(.25,.9,0,.44,.08,.21,dark);
 plank(-.25,.81,0,.08,.07,.43,edge);plank(-.25,.82,.18,.21,.1,.09,iron)
 }else{
 for(let s of [-1,1])plank(.26*s,.97,.235,.073,.63,.085,edge);
 plank(0,1.17,.24,w,.16,.09,timber)
 }
 return frame
}
const places=[[-6.88,1.84],[-5.44,1.87],[-4.12,1.83],[-.51,1.89],[2.49,-6.99],[5.26,-6.99],[9.67,-6.99]];
const seats=places.map(([a,b])=>fixture(a,b));
const benchModel=fixture(.78,1.87,true);
function furnish(parent,which,missing=[]){
 let old=parent.getObjectByName('furniture');if(old)parent.remove(old);
 let set=new T.Group();set.name='furniture';parent.add(set);
 let positions=atlas(which)?.seat||[places.slice(0,4),places,
 [...places.slice(0,4),[-8,1.8],[-10.47,1.8]],
 [[-6.9,1.83],[-4.73,1.84],[-.49,1.85],[-6.85,-5.33],[-.48,-6.94],[-3.51,-6.94]],
 [[-6.75,1.83],[-4.19,1.84],[-.49,1.85],[2.33,6.5],[5.25,7.03],[9.5,6.81]],
 [[-6.91,1.83],[-4.72,1.84],[-.49,1.85],[3.81,1.89],[5.37,1.89],[6.84,1.89],[8.95,-1.79]], [...places.slice(0,4),[-17,1.4],[-10,1.4],[4.6,1.38],[12.8,1.38],[-8.35,-16.7],[12,-17.69],[3.48,-15.55],[-17.18,-9.1]]][which];
 let list=positions.map(([a,b,floor,explicit],i)=>{
 let m=seats[i%seats.length];
 let f=m.clone();if(atlas(which)){chairMesh??=compactFixture(m);f.clear();let n=explicit??(i<4?[0,1,4,0][i]:[2,3,5,6,7,1,4][(i+which)%7]);f.userData.goods=n;f.add(n?artifact(n).clone():chairMesh.clone())}f.position.set(a,.088+(floor===undefined?elevation([a,b],which):floor*H),b);f.visible=!missing.includes(i);f.userData.index=i;set.add(f);return f
 });
 if(parent===house){
 drawDrops(true);station=benchModel.clone();station.visible=built;set.add(station);homeBodies=list
 }else bodies=list
}
function lost(list){return list.filter(f=>!f.visible).map(f=>f.userData.index)}
function roomExtra(a,b,which){
 if(which===6)return a>-20.665&&a<16.265&&b>-18.625&&b<2.55;
 if(which===2)return a>-12.2&&a<-7.4&&abs(b)<2.5;
 if(which===3)return a>-7.5&&a<1.5&&b>-7.72&&b<-2.45;
 if(which===5)return a>1.46&&a<10&&abs(b)<2.5;
 if(which===4)b=-b;
 return which%3===1&&a>1.48&&a<10.5&&b>-7.75&&b<2.5
}
function elevation([a,b],which){if(which===-1)return 0;
 if(atlas(which))return stairHeight(a,b,atlas(which));
 if(which%3!==1||!roomExtra(a,b,which))return 0;
 if(which===4)b=-b;
 if(b<-2.47||a>=7.6)return 3.6;
 return Math.max(0,(a-2.2)*2/3)
}
function floorAt(a,b){
 if(home){let h=elevation(coords(a,b,home),home.kind);if(h)return h}
 return site.visible?elevation(local(a,b),kind):0
}
function woodBlock([a,b],isBase){
 let items=isBase?homeBodies:bodies;
 return items.some(f=>f.visible&&(!atlas(isBase?home.kind:kind)||abs(f.position.y-.088-deck*H)<.25)&&abs(a-f.position.x)<(f.userData.goods>=5?.98:.59)&&abs(b-f.position.z)<.5)||
 (isBase&&deck===0&&built&&abs(a-.78)<.79&&abs(b-1.87)<.51)
}
function currentRoom(){
 if(home&&inRoom(coords(x,z,home),home.kind))return [coords(x,z,home),homeBodies,true];
 if(state!=="feed"&&site.visible&&inRoom(local(x,z),kind))return [local(x,z),bodies,false];
 return null
}
function closestWood(){
 let room=currentRoom();if(!room)return null;
 let [[a,b],list]=room,best=null,dist=1.64;
 for(let f of list){
 if(!f.visible)continue;
 let r=hypot(a-f.position.x,b-f.position.z);
 if((!atlas(room[2]?home.kind:kind)||abs(f.position.y-.088-deck*H)<.25)&&r<dist&&canTouch(a,b,f.position.x,f.position.z,f.position.y+.81,room[2]?home.kind:kind)){dist=r;best=f}
 }
 return best
}
function dismantle(){salvage()}
function craft(){
 if(!hp)return;
 let r=currentRoom();
 if(!r||!r[2]||deck!==0)return tell('Строить можно только дома');
 if(tool)return tell('Гвоздодёр уже есть');
 let [a,b]=r[0],price=built?1:2;
 if(built&&!nearBench())return tell('Подойди к верстаку у входа');
 if(!built&&abs(a-.78)<.8&&abs(b-1.87)<.53)return tell('Отойди от места постройки');
 if(boards+planksHeld<price)return tell('Нужно досок: '+price);
 let use=Math.min(planksHeld,price);planksHeld-=use;boards-=price-use;
 if(built)tool=true;else built=true;
 if(!save()){boards+=price-use;planksHeld+=use;if(price===1)tool=false;else built=false;return}
 station.visible=true;tell(tool?'Гвоздодёр · теперь по 3 доски':'Верстак готов · справа от входа',2.6)
}
function workUI(){
 sewButton.hidden=!hp||!atHome||large||!vaultRange();nearWood=closestWood();woodButton.hidden=!hp||!nearWood;
 craftButton.hidden=!nearBench()||tool;
 woodButton.textContent=goodsText(nearWood?.userData.goods||0)+(mobile?'':' · X');
 craftButton.textContent=(built?'Гвоздодёр · 1 доска':'Верстак · 2 доски')+(mobile?'':' · C')
}
woodButton.onclick=dismantle;craftButton.onclick=craft;
function currentVisit(){
 if(state!=='open'&&state!=='flash')return null;
 return {enclosed,entryIndex,instance:realm.seed,record:enclosed?snapshot():realm.record,x:centerX,z:centerZ,y:base,r:rotation,kind,time:remaining,activity,spent,warned,phase:state}
}
function restoreVisit(v){
 if(!v||!v.instance||!prepare(v.kind))return;
 kind=v.kind;round=Math.max(round,kind>=9?kind-8:1+kind);rotation=v.r;centerX=v.x;centerZ=v.z;base=v.y;
 site.position.set(centerX,base,centerZ);site.rotation.y=rotation;
 attachLayout();createRealm(v.instance,v.record);
 site.visible=true;
 state=v.phase==='flash'?'flash':'open';
 activity=Number.isFinite(v.activity)?Math.max(0,Math.min(capacityTime(),v.activity)):0;
 warned=state==='open'&&(v.warned===true||(!v.phase&&v.time<=warningSeconds));
 spent=warned?Math.min(noiseBudget,Math.max(0,Number(v.spent)||0)):0;
 if(warned)activity=capacityTime();
 remaining=warned?Math.max(.001,Math.min(warningSeconds,v.time)):state==='flash'?v.time:0;
 showPulse();
 beacon.position.set(centerX-2.2*cos(rotation)+7.15*sin(rotation),base+5.1,centerZ+2.2*sin(rotation)+7.15*cos(rotation));
 if(!home){
 x=centerX-2.2*cos(rotation)+8*sin(rotation);z=centerZ+2.2*sin(rotation)+8*cos(rotation);yaw=rotation;
 if(v.enclosed&&atlas(kind)){entryIndex=layouts[kind].gates[v.entryIndex]?v.entryIndex:0;openVault();inside=enclosed=true;gatePlace(0,true)}
 sun.target.position.copy(site.position);scene.add(sun.target);sun.position.copy(site.position).add(new V(45,28,-39))
 }
}


let cloth=0,large=false,planksHeld=0,fabricHeld=0;
const sewButton=document.querySelector('#sew');
function capacity(){return large?16:8}

function stowed(){return stock+planksHeld+fabricHeld}
function sew(){
 if(!hp||large)return;
 if(!vaultRange())return tell('Подойди к складу слева');
 if(cloth+fabricHeld<2)return tell('Нужно 2 ткани из сундуков');
 let use=Math.min(2,fabricHeld);fabricHeld-=use;cloth-=2-use;large=true;
 if(!save()){large=false;fabricHeld+=use;cloth+=2-use;return}
 tell('Рюкзак сшит · 16 мест',3)
}
sewButton.onclick=sew;
function putAway(){
 let before=[stock,planksHeld,fabricHeld,loot,boards,cloth];
 stock+=loot;planksHeld+=boards;fabricHeld+=cloth;loot=boards=cloth=0;
 if(!save()){[stock,planksHeld,fabricHeld,loot,boards,cloth]=before;return}
 hp=100;save();tell('Отдых · склад '+stock+' прип. / '+planksHeld+' дос. / '+fabricHeld+' тк.')
}
function withdraw(){
 if(!hp||!vaultRange()||!stowed())return;
 let before=[stock,planksHeld,fabricHeld,loot,boards,cloth];
 let n=Math.min(fits(loot),stock);loot+=n;stock-=n;
 n=Math.min(fits(boards),planksHeld);boards+=n;planksHeld-=n;
 n=Math.min(fits(cloth),fabricHeld);cloth+=n;fabricHeld-=n;
 if(!save()){[stock,planksHeld,fabricHeld,loot,boards,cloth]=before;return}
 tell(stowed()?'Рюкзак полон · остаток на складе':'Склад пуст')
}
