import bpy as b,json,glob,os
for src in glob.glob('*_a0?.json'):
 b.ops.wm.read_factory_settings(use_empty=True)
 for pts,faces,uv,mats in json.load(open(src)):
  m=b.data.meshes.new('mesh');m.from_pydata(pts,[],faces);m.update()
  o=b.data.objects.new('part',m);b.context.collection.objects.link(o);b.context.view_layer.objects.active=o
  layer=m.uv_layers.new()
  for j,(key,ids) in enumerate(mats.items()):
   mat=b.data.materials.new(key);m.materials.append(mat);mat.use_nodes=True
   nodes=mat.node_tree.nodes; link=mat.node_tree.links.new;p=nodes.get('Principled BSDF')
   base,scale='clay',1
   for i in ids:
    poly=m.polygons[i];poly.material_index=j
    for k in poly.loop_indices:layer.data[k].uv=[x*scale for x in uv[k]]
   def tex(kind):
    t=nodes.new('ShaderNodeTexImage');t.image=b.data.images.load(os.path.abspath(src[:-5]+'/simready_usd/Textures/t_container_bottle_clay_'+{'Normal':'nor','ORM':'orm','Albedo':'alb'}[kind]+'.png'),check_existing=True)
    if kind!='Albedo':t.image.colorspace_settings.name='Non-Color'
    if t.image.size[0]>1024:t.image.scale(1024,1024);t.image.pack()
    return t.outputs[0]
   n=nodes.new('ShaderNodeNormalMap');link(tex('Normal'),n.inputs['Color']);link(n.outputs[0],p.inputs['Normal'])
   link(tex('Albedo'),p.inputs['Base Color']);sep=nodes.new('ShaderNodeSeparateColor');link(tex('ORM'),sep.inputs[0]);link(sep.outputs[1],p.inputs['Roughness']);link(sep.outputs[2],p.inputs['Metallic'])
  mod=o.modifiers.new('Reduce','DECIMATE');mod.ratio=.06
  b.ops.object.modifier_apply(modifier=mod.name)
  b.ops.object.select_all(action='DESELECT');o.select_set(True);b.ops.object.shade_smooth_by_angle()
 b.ops.export_scene.gltf(filepath=os.path.abspath(src.split('_')[0]+'.glb'),export_format='GLB',export_image_format='JPEG',export_jpeg_quality=87)
