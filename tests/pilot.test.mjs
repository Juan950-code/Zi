import test from 'node:test';
import assert from 'node:assert/strict';
import {zsCycles,zsActions,zsPose,zsLayout,zsFrame,posesPerDirection} from '../src/spriteEngine.mjs';
import {zsWorld,zsCostume,zsPlaceImage,classicBody} from '../src/pilot.mjs';
import {paintHeroFrame} from '../src/pilotHero.mjs';
import {siteSize} from '../src/config.mjs';

test('Las 336 poses son contiguas y los dos atlas caben en 2048 px por lado',()=>{
 const ids=[];
 for(let d=0;d<8;d++)for(const a of zsActions)
  for(let i=0;i<zsCycles[a].count;i++)ids.push(zsPose(d,a,i));
 assert.equal(posesPerDirection,42);
 assert.deepEqual(ids,Array.from({length:336},(_,i)=>i));
 for(const n of [42,336]){
  const {width,height}=zsLayout(96,96,n);
  assert.ok(width<=2048&&height<=2048&&width*height>=n*96*96)
 }
 for(const [d,a,i] of [[-1,'idle',1],[8,'walk',0],[0,'run',12],[0,'idle',.5],[2,'tree',0]])
  assert.throws(()=>zsPose(d,a,i),RangeError);
});
test('Valida el límite por fotograma y el tamaño total antes de reservar el lienzo',()=>{
 assert.equal(zsLayout(128,128,256).height,2048);
 for(const size of [[128,129,1],[129,42,1],[0,1,1],[64,64,0],[128,128,257],[30.5,89,3]])
  assert.throws(()=>zsLayout(...size),RangeError);
});
test('En los límites de cada pose, el reloj mantiene su duración y no depende del refresco',()=>{
 for(const [key,seq] of Object.entries(zsCycles)){
  seq.starts.forEach((t,i)=>assert.equal(zsFrame(key,t),i));
  assert.equal(zsFrame(key,seq.duration),0);
  assert.equal(zsFrame(key,-1),0);
  assert.equal(zsFrame(key,seq.duration+1200,false),seq.count-1)
 }
 assert.equal(zsCycles.attack.duration,220);
 for(const fps of [30,60]){
  const frames=Array.from({length:Math.ceil(.22*fps)},(_,i)=>zsFrame('attack',i*1000/fps,false));
  assert.ok(frames.includes(5));
  assert.ok(frames.every((v,i)=>!i||v>=frames[i-1]));
  for(const a of ['idle','walk','run','attack'])for(let n=0;n<50;n++)
   assert.equal(zsFrame(a,n*1000/30),zsFrame(a,2*n*1000/60))
 }
});
test('El icono no sustituye la textura de colocación ni cambia la huella física',()=>{
 for(const [k,w,h,b,d] of [['chest',56,48,52,22],['workbench',76,64,64,26]]){
  const img={setTexture(key,frame){this.key=key;this.frame=frame;return this},setScale(scale){this.scale=scale;return this}};
  zsPlaceImage(img,k,siteSize[k]);
  assert.deepEqual(zsWorld[k],[img.key,w,h]);
  assert.equal(img.frame,'0');assert.equal(img.scale,1);
  assert.deepEqual([siteSize[k].width,siteSize[k].depth],[b,d])
 }
});
test('Los puños y la espada usan variantes distintas y el respaldo restaura el pie de la textura clásica',()=>{
 assert.deepEqual(zsCostume({},0,[],false,2,'idle',0),['zsHero','84']);
 assert.deepEqual(zsCostume({},0,[],true,2,'idle',0),['zsSwordHero','84']);
 const body={texture:{key:'zsHero'},setTexture(key){this.texture.key=key;return this},setOrigin(x,y){this.origin=[x,y];return this}};
 classicBody(body);
 assert.equal(body.texture.key,'motion');assert.deepEqual(body.origin,[.5,50/88])
});
test('La pista de corriente conserva el sentido del mundo al mirar a ambos lados',()=>{
 for(const dir of [0,4])for(const draft of [-1,1]){
  let flip=1,tip;
  const ctx={save(){},restore(){},translate(){},scale(x){flip=x},fillRect(x,y,w,h){
   if(this.fillStyle==='#ff8821'&&w===3&&h===3)tip=flip*(x+1)
  }};
  const kit=[];kit[5]='torch';kit[14]=true;kit[15]=draft;
  paintHeroFrame(ctx,'idle',dir,0,0,kit,false);
  assert.equal(tip+10*flip,4*draft)
 }
});
test('La estela ocupa solo el arco de ataque y respeta efectos reducidos en ocho rumbos',()=>{
 const pixels=(dir,i,reduce)=>{
  let trail=0;
  const ctx={save(){},restore(){},scale(){},translate(){},fillRect(x,y,w,h){
   if(this.fillStyle==='#a4f3ffca')trail++
  }};
  const kit=[];kit[12]=reduce;
  paintHeroFrame(ctx,'attack',dir,i,0,kit,true);return trail
 };
 for(let dir=0;dir<8;dir++){
  assert.equal(pixels(dir,5,true),0);
  assert.equal(pixels(dir,1,false),0);
  assert.ok(pixels(dir,5,false)>0)
 }
});
