import os,subprocess,concurrent.futures as f
def get(p):
 os.makedirs(os.path.dirname(p),exist_ok=True)
 try:
  subprocess.run(["curl","-fsSL","--max-time","60","-o",p,"-w",p+" %{http_code} %{size_download}\n","https://huggingface.co/datasets/nvidia/simready-assets/resolve/main/"+p])
 except Exception as e: print(str(e)[:100])
with f.ThreadPoolExecutor(6) as pool:list(pool.map(get,[p.strip() for p in open('files') if p.startswith('container_bottle_clay_a01/') and '.thumbs' not in p]))
