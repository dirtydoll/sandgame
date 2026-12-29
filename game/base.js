const anchor=document.querySelector('#anchor'),goal=document.querySelector('#goal'),vault=document.querySelector('#vault');
const storeKey='wasteland.compass.1';
let charm=false,stock=0,atHome=false;
const house=new T.Group();scene.add(house);
function save(){
 const data={version:1,heritage,campaign,erosion,hub:!!home||failed||!hp,failed:failed||!hp,returns,mana,hp,round,hasStaff,useStaff,boards,cloth,loot,stock,planksHeld,fabricHeld,tool,large,runes:magicRecord(),visit:home||failed||!hp?null:currentVisit()};
 try{localStorage.setItem(storeKey,JSON.stringify(data));return true}
 catch{tell('Сохранение недоступно',4);return false}
}
function restore(){
 let s={};
 try{
 const fresh=localStorage.getItem(storeKey)
 s=JSON.parse(fresh)||{}
 }catch{}
 heritage=Object.assign(newLegacy(),s.heritage);campaign=s.campaign||Math.floor(Math.random()*2147483646)+1;erosion=s.erosion||0;home=null;atHome=house.visible=failed=false;built=true;pocket=null;charm=false;
 returns=s.returns||0;round=s.round||0;stock=s.stock||0;planksHeld=s.planksHeld||0;fabricHeld=s.fabricHeld||0;
 boards=s.boards||0;cloth=s.cloth||0;loot=s.loot||0;tool=!!s.tool;large=!!s.large;
 hasStaff=!!s.hasStaff;useStaff=hasStaff&&!!s.useStaff;readRunes(s.runes);
 mana=Math.min(1000,Math.max(0,s.mana??startMana));channel=null;escapeGate.visible=false;
 if(s.hub===false&&!s.failed){hp=s.hp||100;restoreVisit(s.visit);recenter(x,z,true)}
 else{if(s.failed)mana=startMana;toRock();save()}
}
function coords(a,b,h){
 let dx=a-h.x,dz=b-h.z;
 return [dx*cos(h.r)-dz*sin(h.r),dz*cos(h.r)+dx*sin(h.r)]
}
function inRoom([u,v],which=kind){if(which===-1)return true;if(atlas(which))return interior(u,v,atlas(which));return roomExtra(u,v,which)|| u>-7.5&&u<1.5&&abs(v)<2.57}
function obstruction([a,b],which){
 return layouts[which].blocks.some(([u,v,w,d,f])=>(f===undefined||f===deck)&&abs(a-u)<w&&abs(b-v)<d)
}

function bindOrRest(){
 if(!hp)return;
 if(!home)return portal();
 if(!vaultRange())return tell('Подойди к сундуку слева');
 putAway()
}
anchor.onclick=bindOrRest;vault.onclick=()=>withdraw();
function compass(){
 goal.textContent=home?'Склад слева · верстак справа':mana>=gatePrice?'Портал готов · выбери безопасное место':'Добудь ману у магов · '+mana+' / '+gatePrice;
 anchor.hidden=!hp||!vaultRange();vault.hidden=anchor.hidden||!stowed();
 anchor.textContent='Склад и отдых'+(mobile?'':' · F');vault.textContent='Забрать'+(mobile?'':' · G')
}
