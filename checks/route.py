from single import *
import sys
p=paused(640,360);key=p.keyboard.press;ev=p.evaluate
def setup():
 ev("""()=>{window.stepBy=n=>{while(n>.000001){let d=Math.min(n,.07);update(d);n-=d}}
 window.targetPath=()=>{let plan=atlas(kind),r=plan.targets[cargo.slot===1?0:cargo.slot-2];return planRoute(plan,'0/0/0',r).map(k=>[plan.by[k].x,plan.by[k].z,plan.by[k].f])}}""")
setup()
def fight():
 for j in range(20):
  possible=ev("""()=>{let [a,b]=local(x,z);for(let e of enemies){
  if(e.hp&&deck===(e.post?.f||0)){yaw=Math.atan2(a-e.body.position.x,b-e.body.position.z);if(spellTarget(a,b))return true}}yaw=0;return false}""")
  if not possible:break
  key('j');ev('stepBy(.24)')
 ev('yaw=0')
def to(a,b):
 for i in range(5):
  u,v=ev('local(x,z)');dx=a-u;dz=b-v
  if max(abs(dx),abs(dz))<.025:return
  k,d=('a' if dx<0 else 'd',abs(dx)) if abs(dx)>abs(dz) else ('w' if dz<0 else 's',abs(dz))
  p.keyboard.down(k);ev('d=>stepBy(d/4.6)',d);p.keyboard.up(k);ev('stepBy(.02)');fight()
  if ev("nearDrop()?.type===8"):key('e')
  assert ev('hp>0')
 print('blocked',a,b,ev('[local(x,z),deck,hp,mana]'));raise AssertionError()
def pathwalk(points):
 for (a,b,f),(u,v,g) in zip(points,points[1:]):
  if f!=g:
   lane=-6-1.4*(f or g);west,east=(-6.72,2.21) if f==0 else (2.21,-6.72);to(west,-6);to(west,lane);to(east,lane);to(east,-6)
  to(u,v)
  print('room',u,v,g,ev('[deck,hp,mana]'));assert ev('deck')==g
for n in [int(i) for i in sys.argv[1:]]:
 k=9+n%3
 ev(f"localStorage.setItem(storeKey,'{{}}');reset();round={k-9};campaign=({n}-Math.imul(round+1,0x9e3779b1))>>>0;stepBy(.5)")
 if n==4:ev('heritage.rank[2]=3')
 if n==3:key('t')
 p.keyboard.down('w');ev('stepBy(2.55)');p.keyboard.up('w');ev('stepBy(.04)')
 to(-2.2,9);to(-2.2,4.35);assert ev('gateIndex()===0&&!realm.inner')
 key('e');ev('stepBy(.48)');assert ev('enclosed&&realm.inner.plan!==realm.shell.plan&&layouts[kind].gates.length===1')
 print('seed',n,ev('[kind,realm.seed,atlas(kind).rooms.length,targetPath()]'))
 fight();to(-2.2,0);to(-7,0);to(-12,0);to(-3,0)
 route=ev('targetPath()');pathwalk(route)
 a,b,f=route[-1];to(a+2.68,b);to(a+2.68,b+1)
 assert ev('!!nearest')
 key('e');ev('stepBy(2.9)');assert ev('picking&&supplies[cargo.slot].obj.visible')
 ev('stepBy(.1)');assert ev('!supplies[cargo.slot].obj.visible')
 for _ in range(5):key('e')
 print('loot',ev('[hasStaff,knownRunes,cloth,loot,mana]'));assert ev('hasStaff&&knownRunes===3&&cloth>=2&&loot>=2')
 if n==4:assert ev('cloth===5&&loot===5')
 key('f');assert ev('!channel')
 to(a+2.68,b);to(a,b);pathwalk(route[::-1]);to(-2.2,0);to(-2.2,2.3)
 ev('window.signature=()=>JSON.stringify([realm.seed,atlas(kind).edges,cargo,enemies.map(e=>e.hp),lost(bodies)]);window.checkpoint=signature();window.bal=mana')
 key('e');ev('stepBy(.49)');assert ev('!enclosed&&mana===bal')
 key('e');ev('stepBy(.49)');assert ev('enclosed&&signature()===checkpoint&&!supplies[cargo.slot].obj.visible')
 ev('window.time0=activity;save();reset();stepBy(.02)');assert ev('enclosed&&signature()===checkpoint&&activity>=time0')
 key('e');ev('stepBy(.49)');print('outside',ev('[enclosed,mana,hp,weight()]'));assert ev('mana>=700&&!enclosed')
 key('f');ev('stepBy(2.42)');assert ev('home&&returns===1&&hasStaff&&loot>=2&&cloth>=2')
 print('EXTRACT PASS',n,ev('[mana,loot,cloth]'))
 if n==3:
  assert ev('heritage.recipes===1&&!heritage.scroll');to(-2.3,0);key('f');key('n');print('supply',ev('[stock,fabricHeld,lodge.open]'))
  for idx in [0,5]:p.locator('#lodge [data-action="'+str(idx)+'"]').click(timeout=3000)
  key('Escape');ev('reset();stepBy(.1)');assert ev('heritage.rank[0]===1&&heritage.dur===36&&!stock')
  to(0,0);p.keyboard.down('w');ev('stepBy(2.6)');p.keyboard.up('w');print('NEW RUN',ev('[!!home,heritage,realm?.seed]'));assert ev('!home&&heritage.suit===1')
browser.close()
