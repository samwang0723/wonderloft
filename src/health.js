// Validate the active model, including the triangles detached for the train.
// This only inspects references and sizes. It never decimates or rewrites data.
export function checkRoom(scene,room,renderer,canvas,model){
 const g=room.geometry;
 let triangles=0;
 scene.traverseVisible(o=>{
   if(o.isMesh&&o.geometry.attributes.position===g.attributes.position){
    triangles+=o.geometry.index.count/3;
   }
 });
 if(triangles!==2054742||g.attributes.position.count!==1169752||g.attributes.ao.count!==g.attributes.position.count)throw Error('Room geometry failed its integrity check.');
 const mat=room.material;
 if(mat.map.image.width!==4096||mat.normalMap.image.width!==4096||mat.roughnessMap.image.width!==2048)throw Error('Room texture resolution mismatch.');
 if(g.attributes.refinish?.count!==g.attributes.position.count||g.attributes.fibre?.count!==g.attributes.position.count||
    mat.userData.oak?.length!==2048*2048*2||mat.userData.mill?.length!==512*512*4)
   throw Error('Missing room finish or grain map.');
 if(model){
  const a=model.geometry,m=model.material;
  if(!model.isSkinnedMesh||!model.parent?.visible||!model.visible||!scene.getObjectById(model.id)||a.index.count!==684232*3||a.attributes.position.count!==378863||a.attributes.skinWeight.count!==378863||a.attributes.skinIndex.count!==378863)throw Error('Character integrity check failed.');
  if(m.map.image.width!==4096||m.normalMap.image.width!==4096||m.roughnessMap.image.width!==2048)throw Error('Character texture resolution mismatch.');
  if(!model.skeleton.bones.every(b=>b.matrixWorld.elements.every(Number.isFinite)))throw Error('Invalid character transform.');
 }
 if(renderer?.getContext().isContextLost())return 'Restoring WebGL 2';
 if(renderer?.info.programs?.some(p=>p.diagnostics?.runnable===false))throw Error('A graphics shader could not run on this device.');
 if(!canvas.width||!canvas.height)throw Error('Empty drawing surface.');
 return 'Three.js  ·  '+(renderer?'WebGL 2':'Software rendering')+'  ·  '+triangles.toLocaleString('en-US')+' room triangles'+(model?'  ·  684,232 buddy triangles':'');
}
