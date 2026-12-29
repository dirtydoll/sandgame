// Per-camera filtering, separate from persisted objects, ray tests and simulation.
// Bounding boxes are conservative. During a shadow refresh keep every caster.
const clipPlane=new T.Frustum(),viewProjection=new T.Matrix4(),sightBox=new T.Box3(),depthBox=new T.Box3(),skipped=[];
const drawWorld=renderer.render.bind(renderer);
const visibility={enabled:true,omitted:0,site:true,house:true};
function cut(node){skipped.push(node);node.visible=false}
function outside(box){
 if(!clipPlane.intersectsBox(box))return true;
 depthBox.copy(box).applyMatrix4(camera.matrixWorldInverse);
 // All opaque scene materials are 100% fog colour at this view-space depth.
 return -depthBox.max.z>32/Math.min(1,scene.fog.density*76)
}
function filterView(root,which,tag){
 visibility[tag]=!!root.visible;
 if(!root.visible||!layouts[which])return;
 let l=layouts[which];
 if(!l.limit){
 l.limit=new T.Box3();for(let b of l.solids)l.limit.union(b);
 l.limit.expandByScalar(3)
 }
 sightBox.copy(l.limit).applyMatrix4(root.matrixWorld);
 if(outside(sightBox)){
 cut(root);visibility[tag]=false;
 if(root===house&&sealGround.visible&&-depthBox.max.z>66&&hypot(x-root.position.x,z-root.position.z)>83)cut(sealGround);
 if(root===site&&flecks.visible&&hypot(x-root.position.x,z-root.position.z)>61)cut(flecks);
 return
 }
 let model=root===site?l.group:root.children[0];
 if(!model)return;
 model.traverseVisible(o=>{
 if(!o.isMesh||o.userData.batch===undefined)return;
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 if(outside(sightBox.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)))cut(o)
 })
}
renderer.render=function(s,c){
 if(!visibility.enabled||c!==camera||s!==scene||state==='feed'||fade||arrival||renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate)return drawWorld(s,c);
 camera.updateWorldMatrix(true,false);
 clipPlane.setFromProjectionMatrix(viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 try{
 for(let owner of [site,house])if(owner.visible)owner.updateWorldMatrix(true,true);
 filterView(site,kind,'site');filterView(house,home?.kind,'house');
 visibility.omitted=skipped.length;return drawWorld(s,c)
 }finally{for(let o of skipped)o.visible=true;skipped.length=0}
}
