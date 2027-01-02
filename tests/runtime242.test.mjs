import test from 'node:test';
import assert from 'node:assert/strict';
import {zs242Moves,zs242Frame,zs242Index,zs242Show} from '../src/runtime242.mjs';

// Selección, contacto y duración de Atlas/poses.json del Taller ZS.2.4.2.
const reference=[
 ['axe','B',525,840],['pickaxe','A',500,800],['shovel','B',520,780],
 ['hammer','A',520,780],['sickle','B',520,780],['knife','A',520,780],
 ['rod','B',1200,1792],['net','B',680,1271],['bucket','B',523,922],
 ['milk','A',639,1104],['shears','B',464,802],['sonarPick','B',500,800],
 ['heavyHammer','B',500,800],['perfect','B',500,800],['sword','B',256,448],
 ['spear','A',411,740],['bow','B',424,650],['fists','A',256,896],['shield','B',318,583]
];

test('Las 19 acciones mantienen su variante y todos los límites de pose sin reiniciarse',()=>{
 assert.deepEqual(Object.values(zs242Moves).map(m=>[m.key,m.rec,m.contact,m.duration]),reference);
 for(const m of Object.values(zs242Moves)){
  const at=ms=>zs242Index(m.key,ms);
  assert.equal(at(-1),0);
  let t=0;
  for(let i=0;i<m.n;i++){
   assert.equal(m.starts[i],t);
   assert.equal(at(t),i);
   t+=m.ms[i];
   assert.equal(at(t-.001),i)
  }
  assert.equal(t,m.duration);
  assert.equal(at(m.contact),m.hit);
  assert.equal(at(t),m.n-1);
  assert.equal(at(3*t),m.n-1)
 }
 assert.equal(zs242Index('fists',704),19);
 assert.equal(zs242Index('rod',520),7);
 assert.equal(zs242Index('rod',1350),13)
});

test('A 30 y 60 Hz el contacto y el final llegan en el primer refresco de su intervalo',()=>{
 for(const [key,,contact,duration] of reference){
  const m=zs242Moves[key];
  for(const fps of [30,60]){
   const last=Math.ceil(duration*fps/1000);
   const frames=Array.from({length:last+1},(_,j)=>zs242Index(key,j*1000/fps));
   assert.equal(frames.indexOf(m.hit),Math.ceil(contact*fps/1000));
   assert.equal(frames.at(-1),m.n-1);
   assert.ok(frames.every((f,i)=>!i||f>=frames[i-1]));
   if(key==='fists')assert.equal(frames.indexOf(19),Math.ceil(704*fps/1000));
   if(fps===30)frames.forEach((i,j)=>assert.equal(i,zs242Index(key,2*j*1000/60)))
  }
 }
});

test('Rechaza índices, orientaciones y materiales inválidos antes de crear texturas',()=>{
 for(const [key,i,d,t] of [['none',0,0,0],['rod',18,0,0],['sword',.5,2,0],['axe',-1,0,0],
  ['axe',1,-1,0],['axe',1,8,0],['axe',1,.5,0],['perfect',1,1,8],['rod',1,0,-1]])
  assert.throws(()=>zs242Frame({},key,i,d,0,[],t),RangeError);
 assert.throws(()=>zs242Index('unknown',1),RangeError)
});

// Ejecuta los dibujantes reales y registra los recortes de zsAtlas sin depender del navegador.
function sceneFor(t){
 const before=globalThis.document;
 t.after(()=>{if(before)globalThis.document=before;else delete globalThis.document});
 globalThis.document={createElement(){
  const ctx={save(){},restore(){},translate(){},scale(){},clearRect(){this.rects=0},fillRect(){this.rects++}};
  return {getContext:()=>ctx}
 }};
 const textures=new Map();
 textures.exists=k=>textures.has(k);
 textures.remove=k=>assert.ok(textures.delete(k));
 textures.createCanvas=(key,width,height)=>{
  const frames=[],counts=[];
  const sheet={canvas:{width,height},frames,counts,add(id,source,x,y,w,h){frames[id]=[x,y,w,h]},
   context:{clearRect(){},drawImage(tile){counts.push(tile.getContext('2d').rects)}},refresh(){}};
  textures.set(key,sheet);
  return sheet
 };
 return {textures}
}

test('Las 2.000 poses en ocho rumbos conservan recortes de 128 × 128 y marcas de mano visibles',t=>{
 const scene=sceneFor(t);
 let poses=0;
 for(const m of Object.values(zs242Moves))for(let d=0;d<8;d++){
  const cols=Math.ceil(Math.sqrt(m.n));
  for(let i=0;i<m.n;i++){
   const [texture,frame,marks]=zs242Frame(scene,m.key,i,d,0,[],m.t);
   const sheet=scene.textures.get(texture);
   assert.equal(frame,String(i));
   assert.deepEqual(sheet.frames[i],[i%cols*128,Math.floor(i/cols)*128,128,128]);
   assert.ok(sheet.counts[i]>0);
   assert.equal(sheet.context.imageSmoothingEnabled,false);
   for(const p of Object.values(marks))if(p)assert.ok(p.length===2&&p.every(x=>Number.isInteger(x)&&x>=0&&x<128));
   if(m.group!==3)assert.ok(marks.end);
   poses++
  }
 }
 assert.equal(poses,2000);
 assert.equal(scene.textures.size,18)
});

test('La caché del visor renueva la hoja consultada y conserva la del juego',t=>{
 const scene=sceneFor(t);
 const sheet=(dir,preview)=>zs242Frame(scene,'axe',7,dir,0,[],2,preview)[0];
 const live=sheet(0,false),view=[0,1,2,3].map(d=>sheet(d,true));
 assert.notEqual(live,view[0]);
 assert.equal(sheet(0,true),view[0]);
 sheet(4,true);
 assert.ok(!scene.textures.has(view[1]));
 assert.ok(scene.textures.has(view[0]));
 assert.equal(scene.textures.size,5);
 assert.equal(sheet(0,false),live)
});

test('El equipo, el material, los efectos leves y una captura fallida usan la hoja correspondiente',t=>{
 const scene=sceneFor(t);
 const sheet=(key,kit=[],tier=0,miss=false)=>{
  const [id]=zs242Frame(scene,key,7,0,0,Object.freeze(kit),tier,false,miss);
  return scene.textures.get(id)
 };
 const lite=[],bag=[],chipped=[];
 lite[12]=true;bag[13]=true;chipped[16]=true;
 const full=sheet('axe');
 assert.notEqual(full,sheet('axe',[],7));
 assert.notEqual(full,sheet('axe',chipped));
 assert.ok(full.counts[7]>sheet('axe',lite).counts[7]);
 assert.ok(full.counts[7]<sheet('axe',bag).counts[7]);
 for(const [key,start] of [['rod',13],['net',9]]){
  const caught=sheet(key).counts,missed=sheet(key,[],0,true).counts;
  assert.deepEqual(caught.slice(0,start),missed.slice(0,start));
  assert.ok(caught[start]>missed[start])
 }
});

test('Al cambiar de secuencia se restauran el apoyo, la escala y las marcas de la nueva pose',t=>{
 const img={scene:sceneFor(t),texture:{},zs241:{id:12},
  setTexture(key,name){this.texture={key};return this.setFrame(name)},setFrame(name){this.frame={name};return this},
  setPosition(x,y){this.xy=[x,y];return this},setOrigin(x,y){this.origin=[128*x,128*y];return this},
  setScale(v){this.scale=v;return this},setRotation(v){this.rotation=v;return this}};
 zs242Show(img,'axe',0,0,0,[],2);
 const id=img.texture.key;
 zs242Show(img,'axe',7,0,0,[],2);
 assert.equal(img.texture.key,id);
 assert.equal(img.frame.name,'7');
 assert.equal(img.zs241,null);
 assert.deepEqual([img.xy,img.origin,img.scale,img.rotation],[[0,0],[64,80],1,0]);
 assert.deepEqual(img.zs242,{key:'axe',i:7,dir:0,tier:2,v:'B',miss:false,
  marks:{main:[86,64],off:[79,66],end:[107,71]}})
});
