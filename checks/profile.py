from single import *
p=paused(1024,576);ev=p.evaluate;key=p.keyboard.press
ev("""()=>{window.tick=n=>{for(let i=0;i<n;i++)update(.05)};
 campaign=(3-0x9e3779b1)>>>0;depart();remaining=.01;tick(2);x=centerX-2.2;z=centerZ+8;pitch=.05;yaw=0;tick(8);
 window.calls={};
 window.monitorLayer=function(o,k){o.traverse(n=>{if(!n.isMesh&&!n.isPoints&&!n.isLine)return;let fn=n.onBeforeRender;n.onBeforeRender=function(...args){calls[k]=(calls[k]||0)+1;fn.apply(this,args)}})}
 for(let o of scene.children)if(o!==site&&o!==camera&&o!==traveller&&o!==footShadow&&o!==sparks&&o!==aegis&&o!==poolShadow&&o!==chipsFx&&!o.isLight)monitorLayer(o,'outside');
 const model=layouts[kind].group;
 for(let o of site.children)if(o!==model)monitorLayer(o,'content')
 for(let o of model.children)monitorLayer(o,o.userData.mist?'mist':o.userData.batch===9?'shared':o.userData.batch===10||o.userData.batch===undefined&&o.position.z>3?'shell':'rooms');
 window.measure=()=>{const pass=fn=>{calls={};fn(scene,camera);return {...renderer.info.render,log:calls}};
 let before=pass(scenicRender),after=pass(renderer.render);return {before,after}}
}""")
def snap(n):
 d=ev('measure()');print(n,d)
 layers=d['after']['log']
 if ev('enclosed'):assert 'outside' not in layers and 'shell' not in layers and 'rooms' in layers
 else:assert 'rooms' not in layers and 'content' not in layers and 'mist' in layers
 p.screenshot(path='Vault-'+n+'.jpg',quality=92)
snap('Outer')
ev("z=centerZ+4.8;tick(1)")
snap('Mist')
key('e');ev('tick(6);pitch=.21;tick(1)')
ev('for(let o of layouts[kind].group.children)monitorLayer(o,o.userData.mist?"mist":"rooms")');snap('Inner')
ev("yaw=Math.PI;pitch=.04;z=centerZ+.73;tick(6)")
snap('Return')
print('RENDER PASS');browser.close()
