from pathlib import Path
import re
def script(m):
 s=Path('game',m[1]).read_text(encoding='utf-8').replace('</script','<\\/script')
 return '<script>'+s+'</script>'
out=re.sub('<script src="([^"]+)"></script>',script,Path('game/START.html').read_text(encoding='utf-8'))
out+='\n<!--\n'+Path('game/THREE-LICENSE.txt').read_text(encoding='utf-8')+Path('game/ASSETS.md').read_text(encoding='utf-8')+'\n-->'
Path('Wasteland-Compass.html').write_bytes(out.encode('utf-8'))
