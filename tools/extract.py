from pxr import Usd,UsdGeom as G,UsdShade
from pathlib import Path
import hashlib,json,numpy as np
for path in Path().glob('*/simready_usd/sm*.usd'):
 root=path.parents[1]
 for item in json.loads(next(root.glob('.metadata/*bom*')).read_text())['items']:
  f=root/item['relative_path']
  if '.thumbs' not in str(f):assert hashlib.sha256(f.read_bytes()).hexdigest()==item['hash']['sha256'],f
 s=Usd.Stage.Open(str(path));data=[]
 for o in Usd.PrimRange.Stage(s,Usd.TraverseInstanceProxies()):
  if not o.IsA(G.Mesh):continue
  m=G.Mesh(o); mat=np.array(G.Xformable(o).ComputeLocalToWorldTransform(Usd.TimeCode.Default()))
  pts=np.array(m.GetPointsAttr().Get())@mat[:3,:3]+mat[3,:3]
  uv=np.array(G.PrimvarsAPI(o).GetPrimvar('st').ComputeFlattened());faces=[];i=0
  idx=list(m.GetFaceVertexIndicesAttr().Get())
  for n in m.GetFaceVertexCountsAttr().Get():faces.append(idx[i:i+n]);i+=n
  mats={a.GetName():list(G.Subset(a).GetIndicesAttr().Get()) for a in o.GetChildren() if a.IsA(G.Subset)}
  if not mats:mats={UsdShade.MaterialBindingAPI(o).ComputeBoundMaterial()[0].GetPrim().GetName():list(range(len(faces)))}
  print(root,len(faces),i-2*len(faces),pts.min(0),pts.max(0))
  data.append([pts.tolist(),faces,uv.tolist(),mats])
 json.dump(data,open(str(root)+'.json','w'))
