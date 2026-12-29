// Run from project root after npm install --no-save meshoptimizer@0.22.0
const fs=require('fs'),dec=require('meshoptimizer').MeshoptDecoder;
dec.ready.then(()=>{
const s=fs.readFileSync('refs/lod1.glb'),n=s.readUInt32LE(12),d=JSON.parse(s.subarray(20,20+n)),b=s.subarray(28+n);
let out=Buffer.alloc(d.buffers[1].byteLength);
for(let v of d.bufferViews){
 const e=v.extensions?.EXT_meshopt_compression;
 if(!e){v.buffer=0;v.byteOffset=0;v.byteLength=4;continue}
 dec.decodeGltfBuffer(out.subarray(v.byteOffset,v.byteOffset+v.byteLength),e.count,e.byteStride,b.subarray(e.byteOffset,e.byteOffset+e.byteLength),e.mode,e.filter);
 v.buffer=0;delete v.extensions
}
delete d.images;delete d.textures;delete d.samplers;
d.extensionsRequired=d.extensionsUsed=['KHR_mesh_quantization'];
d.materials=[{pbrMetallicRoughness:{baseColorFactor:[.69,.53,.35,1],metallicFactor:0,roughnessFactor:.84}}];
d.buffers=[{byteLength:out.length,uri:'data:application/octet-stream;base64,'+out.toString('base64')}];
fs.writeFileSync('game/bones.js','const ancientRig='+JSON.stringify(d)+';')
})
