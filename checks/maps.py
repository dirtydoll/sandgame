from single import *
import base64
p=paused(720,405);ev=p.evaluate;key=p.keyboard.press
for n in [3,4,5,10]:
 ev(f"""()=>{{localStorage.setItem(storeKey,'{{}}');reset();round={n%3};campaign=({n}-Math.imul(round+1,0x9e3779b1))>>>0;depart();remaining=.01;update(.03);x=centerX-2.2;z=centerZ+4;update(.04)}}""")
 key('e');ev("for(let j=0;j<10;j++)update(.05)");key('p')
 data=ev("update(.01);paper.toDataURL('image/png').split(',')[1]")
 open('Vault-Plan'+str(n)+'.png','wb').write(base64.b64decode(data))
 print(n,ev('[kind,realm.seed,realm.shell.plan.w,realm.shell.plan.d,atlas(kind).w,atlas(kind).d,atlas(kind).rooms.length,atlas(kind).bonus,cargo.slot,layouts[kind].gates.length]'))
 assert ev('enclosed&&!paper.hidden&&!site.children.includes(realm.shell.group)&&realm.inner!==realm.shell')
browser.close()
