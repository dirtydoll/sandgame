import json,subprocess,hashlib,concurrent.futures as cf,pathlib,os
os.chdir('refs')
def download(t):
 name,url,check=t
 p=pathlib.Path(name)
 if not p.exists() or check and hashlib.md5(p.read_bytes()).hexdigest()!=check:
  subprocess.run(['curl','-fsSL','--max-time','45','--retry','1','-A','Wasteland demo asset check',url,'-o',name])
 if p.exists():print(name,p.stat().st_size,not check or hashlib.md5(p.read_bytes()).hexdigest()==check,flush=True)
pool=cf.ThreadPoolExecutor(5)
names=['sand_03','large_sandstone_blocks','monastery_stone_floor','weathered_brown_planks','old_sandstone_02']
list(pool.map(download,[(k,'https://api.polyhaven.com/files/'+k,None) for k in names]+[('lod1.glb','https://tevy.dev/models/skeleton/v1/lod1.glb',None),('barrelmeta','https://api.polyhaven.com/info/wooden_barrels_01',None)]))
todo=[]
for k in names:
 if not os.path.exists(k):continue
 d=json.load(open(k))
 for label in ['Diffuse','nor_gl','arm']:
  f=d[label]['1k']['jpg'];todo.append((k+label+'.jpg',f['url'],f['md5']))
bar=json.load(open('wooden_barrels_01'))['gltf']['1k']['gltf']
for name,f in [('barrel.gltf',bar),*bar['include'].items()]:
 if name.startswith('textures/') and 'barrel01' not in name:continue
 todo.append((os.path.basename(name),f['url'],f['md5']))
list(pool.map(download,todo))
