import numpy as np,base64,json,io,pathlib
from PIL import Image
from scipy.ndimage import map_coordinates
rng=np.random.default_rng(42)
N=1024
y,x=np.indices((N,N))/N
def field(k):return map_coordinates(rng.normal(size=(k,k)),[y*k,x*k],mode='grid-wrap')
a,b,c,d,e=[field(k) for k in (4,9,23,78,221)]
g=rng.normal(size=x.shape)
f=.55*a+.32*b+.22*c+.17*d+.15*e+.1*g
t=y*45+x*6+a*.54+b*.25+c*.052
waves=np.sin(6.283185*t)+.47*np.sin(12.56637*t+.9)
sand=202+waves*(10+np.clip(b*5,-8,6))+6*f+g*12+e*5-np.maximum(0,-g-2)*52
rust=np.clip(180+f*36+g*12-np.clip((-f-.72)*8,0,1)*74,20,255)
out={}
for name,arr in [('sand',sand),('rust',np.stack([rust,rust*.96-12,rust*.9-19],2)),('noise',128+f*57)]:
 buf=io.BytesIO();Image.fromarray(np.uint8(np.clip(arr,0,255))).save(buf,format='JPEG',quality=90);out[name]='data:image/jpeg;base64,'+base64.b64encode(buf.getvalue()).decode()
for name in ['container']:
 data=pathlib.Path(name+'.glb').read_bytes();j=json.loads(data[20:20+int.from_bytes(data[12:16],'little')])
 print(name,len(data),sum(j['accessors'][p['indices']]['count']//3 for m in j['meshes'] for p in m['primitives']),len(j['images']),[m['name'] for m in j['materials']])
 out[name]=base64.b64encode(data).decode()
open('game/assets.js','w').write('const assets='+json.dumps(out))
