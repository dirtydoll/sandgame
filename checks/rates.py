from single import *
p=paused(800,450);key=p.keyboard.press;ev=p.evaluate
def init():
 ev("""()=>{window.tick=n=>{for(let i=0;i<n;i++)update(.05)};
 window.jumpTo=(i,side,d=1.25)=>{let g=layouts[kind].gates[i],u=g.u,v=g.v+(side?-1:1)*d*g.side;
 x=centerX+u*cos(rotation)+v*sin(rotation);z=centerZ-u*sin(rotation)+v*cos(rotation);yaw=rotation+((g.side>0)===side?Math.PI:0);pitch=0;landHero();tick(2)}}""")
init()
def rate(title,n):
 ev('mana=300;erosion=0;tick(200)')
 print(title,ev('[mana,flow(),erosion]'));assert ev('mana')==n
rate('hub',340)
ev("mana=1000;tick(200)");assert ev("mana===1000")
ev("campaign=(3-0x9e3779b1)>>>0;depart();remaining=.01;tick(2);thorns.forEach(o=>o.userData.live=false)")
rate('storm',280)
ev("mana=0;tick(200);jumpTo(0,false)");assert ev("mana===0")
key('e');ev('tick(10);enemies.forEach(e=>e.hp=0)');assert ev('enclosed')
rate('vault',310)
ev('mana=0;tick(200)');assert ev('mana===10')
for bal in [0,99,100,700]:
 ev(f'mana={bal};erosion=0');key('f');assert ev('!channel')
 key('e');ev('tick(10)');assert ev(f'!enclosed&&mana==={bal}')
 if bal==700:
  key('f');ev('tick(23)');assert ev('channel&&mana===700')
 key('e');ev('tick(10)');print('free',ev('[enclosed,mana]'));assert ev(f'enclosed&&!channel&&mana==={bal}')
ev('stock=12;save()')
p.reload();p.locator('#escape [data-do=go]').click();ev('async()=>{await ready;update(0)}');init()
print('reload',ev('[mana,realm.seed,activity]'));assert ev('enclosed&&mana===700&&realm.seed===3&&stock===12')
ev('beginWarning()');key('i');ev('tick(15)');assert ev('remaining<19.4&&bagPanel.open');key('i')
key('e');ev('tick(10)');assert ev('!enclosed&&warned')
ev('mana=699');key('f');assert ev('!channel&&mana===699')
ev('mana=700');key('f');ev('tick(49)');print('portal',ev('[!!home,mana,returns]'));assert ev('home&&mana===0&&stock===12')
for noisy in [False,True]:
 ev('depart();remaining=.01;tick(2);enemies.forEach(e=>e.hp=0);jumpTo(0,false)')
 key('e');ev('tick(12);enemies.forEach(e=>e.hp=0);loot=4;mana=1000;beginWarning();burst=foot=0')
 ev("n=>{for(let i=0;i<(n?199:399);i++){if(n&&i%5===0)direct(false);update(.05)}}",noisy)
 print('last',noisy,ev('[hp,remaining,spent,casts]'));assert ev('hp>0&&remaining>0&&remaining<.12')
 ev('tick(2)');assert ev('!hp&&consumed&&!enclosed&&!loot&&!mana&&stock===12')
 key('r');ev('tick(3)');assert ev('home&&hp===100&&stock===12&&mana===250&&!warned')
print('RULES PASS');browser.close()
