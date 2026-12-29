from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'),
                                 args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
    for entry in ['game/START.html', 'Wasteland-Compass.html']:
        errors = []
        page = browser.new_page(viewport={'width': 800, 'height': 450})
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: errors.append(r.url) if r.url.startswith('http') else None)
        page.goto(Path(entry).resolve().as_uri())
        page.locator('#escape [data-do=go]').click(timeout=60000)
        page.wait_for_function('typeof last !== "undefined" && renderer.info.render.triangles > 0', timeout=60000)
        start = page.evaluate('[x,z]')
        page.keyboard.down('w')
        page.wait_for_function('p => Math.hypot(x-p[0],z-p[1]) > .1', arg=start, timeout=60000)
        page.keyboard.up('w')
        assert not errors, errors
        print(entry, 'OK', page.evaluate('renderer.info.render.triangles'), 'triangles', flush=True)
        page.close()
    browser.close()
