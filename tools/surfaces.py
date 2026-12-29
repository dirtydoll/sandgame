import json,base64,io,hashlib,pathlib
from PIL import Image
def b64(b):return base64.b64encode(b).decode()
p=pathlib.Path('refs')
assets={}
manifest=[]
for label,n in zip(['sand','wall','floor','wood','trim','barrel'],['sand_03','large_sandstone_blocks','monastery_stone_floor','weathered_brown_planks','old_sandstone_02','wooden_barrels_01']):
 data=json.load(open(p/n))
 row=[]
 for k,c in zip(['Diffuse','nor_gl','arm'],['diff','nor_gl','arm']):
  name=n+k+'.jpg'
  if label=='barrel':
   name=n+'_barrel01_'+c+'_1k.jpg';f=data['gltf']['1k']['gltf']['include']['textures/'+name]
  else:f=data[k]['1k']['jpg']
  src=(p/name).read_bytes();assert hashlib.md5(src).hexdigest()==f['md5']
  manifest.append([f['url'],hashlib.sha256(src).hexdigest()])
  im=Image.open(io.BytesIO(src)).convert('RGB')
  if k=='arm':im=im.getchannel('G').resize((512,512),Image.Resampling.LANCZOS)
  o=io.BytesIO();im.save(o,format='JPEG',quality=83 if k=='Diffuse' else 86,subsampling=0,optimize=True)
  row.append('data:image/jpeg;base64,'+b64(o.getvalue()))
 assets[label]=row
d=json.load(open(p/'barrel.gltf'));buf=(p/'wooden_barrels_01.bin').read_bytes()
assets['vat']=[]
for a in d['accessors'][:4]:
 v=d['bufferViews'][a['bufferView']];i=v.get('byteOffset',0);assets['vat'].append(b64(buf[i:i+v['byteLength']]))
for fn in ['lod1.glb','barrel.gltf','wooden_barrels_01.bin']:manifest.append([fn,hashlib.sha256((p/fn).read_bytes()).hexdigest()])
open('game/SOURCES.json','w').write(json.dumps(manifest,indent=2))
open('game/surfaces.js','w').write('const scans='+json.dumps(assets)+';')
