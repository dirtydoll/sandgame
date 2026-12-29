from single import *
p=paused(800,450);ev=p.evaluate;key=p.keyboard.press
ev("""()=>{heritage.suit=2;heritage.dur=66;heritage.recipes=3;loot=9;stock=0;showLodge();
if(!lodge.querySelector('[data-action="0"]').disabled)throw Error('cargo can buy')
lodge.close();depart();remaining=.01;update(.04);thorns.forEach(o=>o.userData.live=false);window.oldGoal=beacon.position.clone()
mana=700;absorbHit(10)}""")
key('f')
ev('for(let i=0;i<49;i++)update(.05)')
assert ev('home&&heritage.dur===62&&returns===1')
p.reload();p.locator('#escape [data-do=go]').click()
ev('async()=>{await ready;update(.01)}')
print(ev('[heritage,stock,returns]'));assert ev('home&&heritage.suit===2&&heritage.dur===62&&heritage.recipes===3')
ev('depart();window.previousAim=beacon.position.clone();retire();signal()')
assert ev('beacon.position.distanceTo(previousAim)>1')
print('PASS no purchase from bag / worn armor extraction and reload / new target')
browser.close()
