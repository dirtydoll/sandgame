import shutil
from playwright.sync_api import sync_playwright
import pathlib,time
pw=sync_playwright().start()
browser=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
def page(m=False,w=1152,h=648):
 p=browser.new_page(viewport=dict(width=w,height=h),is_mobile=m,has_touch=m)
 p.on('console',lambda msg:print(msg.type,msg.text[:1200],flush=True))
 p.on('pageerror',lambda e:print('ERROR',e,flush=True))
 p.goto(pathlib.Path('Wasteland-Compass.html').resolve().as_uri())
 p.locator('#escape [data-do=go]').click()
 p.wait_for_function('typeof last!=="undefined"',timeout=60000)
 return p
if __name__=='__main__':
 p=page()
 print(p.evaluate('[x,z,height(x,z),renderer.info.render,renderer.info.memory]'))
 p.evaluate('t=6;remaining=0;update(0);remaining=.01;update(.02)');p.wait_for_timeout(500);p.screenshot(path='a2.jpg')
 p.keyboard.down('w');p.evaluate('for(let i=0;i<101;i++)update(.11)');p.keyboard.up('w')
 p.wait_for_timeout(800);p.screenshot(path='b2.jpg')
 browser.close()

def paused(w=800,h=450):
 p=browser.new_page(viewport=dict(width=w,height=h))
 p.on('pageerror',lambda e:print('ERROR',e,flush=True))
 p.on('console',lambda msg:print(msg.type,msg.text[:700],flush=True))
 p.add_init_script("""let requestNative=requestAnimationFrame.bind(window);window.requestAnimationFrame=fn=>fn.name==='frame'?0:requestNative(fn)""")
 p.goto(pathlib.Path('Wasteland-Compass.html').resolve().as_uri())
 p.locator('#escape [data-do=go]').click()
 p.evaluate('async()=>{await ready;await new Promise(r=>setTimeout(r,120));update(.01)}')
 return p
