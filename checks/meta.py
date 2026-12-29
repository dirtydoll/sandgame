from single import *
p=paused(1024,576);key=p.keyboard.press;ev=p.evaluate
ev("""()=>{window.tick=n=>{for(let i=0;i<n;i++)update(.05)}
window.touchBall=i=>{let o=thorns[i];o.visible=true;o.position.set(x,groundAt()+.3,z);o.userData.prev=false;touchStatic(o)}
window.check=(v,name)=>{if(!v)throw Error(name);console.log('PASS '+name)}
window.buyRow=i=>lodge.querySelector('[data-action="'+i+'"]').click()
window.snap=()=>{tick(4);renderer.render(scene,camera)}
stock=57;fabricHeld=9;heritage.recipes=3;heritage.rank=[1,2,1,1,0];heritage.suit=1;heritage.dur=18;touchBall(1);check(!heritage.jam&&hp===100,'hub protected')
snap()
}""")
key('n');p.screenshot(path='Compass-Lodge.jpg',quality=94)
ev("""()=>{buyRow(5);check(heritage.dur===36&&stock===56,'repair');buyRow(6);check(heritage.dur===66&&fabricHeld===7&&stock===53,'craft')
let cash=stock;for(let i=0;i<5;i++){
 while(heritage.rank[i]<3){let n=heritage.rank[i];buyRow(i);cash-=[1,3,6][n];check(heritage.rank[i]===n+1&&stock===cash,'price '+i+' '+n)}
 buyRow(i);check(stock===cash,'limit '+i)
}
lodge.close();reset();tick(2);check(heritage.rank.every(n=>n===3)&&heritage.suit===2,'restore')
third=true;keys.add('KeyO');tick(25);snap()}""")
p.screenshot(path='Compass-Armor.jpg',quality=94)
ev("""()=>{keys.clear();campaign=(3-0x9e3779b1)>>>0;depart();remaining=.01;tick(3);
showLodge();check(!lodge.open,'outside purchases blocked')
z=beacon.position.z+74;x=beacon.position.x;check(detected(),'extended radius')
heritage.rank[0]=0;check(!detected(),'range 64');z-=20;check(detected(),'back in range')
yaw=pi+.01;check(heading()<-3.12,'right wrap');yaw=-pi-.01;check(heading()>3.12,'left wrap');yaw=.6
mana=500;erosion=0;for(let i=0;i<200;i++)drain(.05);check(mana===495,'max mana in storm')
burst=1;listen(0);check(abs(loud-.64)<.00001,'reduced noise');heritage.rank[1]=0;listen(0);check(loud===1,'base noise')
tick(12);snap()}""")
p.screenshot(path='Compass-Search.jpg',quality=94)
ev("""()=>{clearStatic();touchBall(0);check(hp===100&&!heritage.jam,'ordinary')
touchBall(1);touchBall(1);check(hp===94&&heritage.jam===2,'electric once')
check(stepPace(.3)===.15&&stepPace(.1)===.1,'slow')
legacyStep(1.99);check(heritage.jam>0,'jam 1.99');legacyStep(.01);check(!heritage.jam,'restored 2.00')
thorns[1].position.x+=2;touchStatic(thorns[1]);stepPace(.2);touchBall(1);check(hp===88&&heritage.jam===2,'renewed')
legacyStep(6);check(hp===88,'regen delay');legacyStep(1);check(hp===89,'regen health')
check(absorbHit(10)===6&&heritage.dur===62,'protection')
gatePlace(0,false);tick(1)}""")
key('e')
ev("""()=>{tick(12);check(enclosed&&!detected()&&dial.hidden,'instance')
enemies.forEach(e=>e.hp=0);mana=200;erosion=0;tick(200);check(mana===225,'max mana inside')
heritage.recipes=1;boards=40;let d={type:10,n:1,id:'full',a:-2.2,b:2,y:.15};cargo.drops.push(d);drawDrops(false);check(nearDrop()===d&&weight()===8,'full bag') }""")
key('e')
ev("""()=>{check(heritage.scroll===2&&weight()===8,'pick scroll')
let cash=stock;hp=0;abandon();reset();check(home&&stock===cash&&heritage.recipes===1&&!heritage.scroll&&!heritage.suit&&heritage.rank[2]===3,'death') }""")
browser.close()
