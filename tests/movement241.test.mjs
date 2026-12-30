import {test} from 'node:test';
import assert from 'node:assert/strict';
import {zs241Clip,zs241Index,zs241Gait,zs241Hurt,zs241Ground,zs241Breath,zs241Vector,zs241Lid,zs241Spark,zs241Frame} from '../src/runtime241.mjs';
import {zs241Gallery} from '../src/pilotUI.mjs';
import {paint241} from '../src/art241.mjs';

test('Doce familias y las dos reservas conservan sus duraciones y límites',()=>{
 const variants=['1B','2B','3B','4A','5B','6B','7A','7B','8B','9A','10B','11A','11B','12A','12B','4B','9B'];
 assert.deepEqual(Object.values(zs241Gallery).map(([id,v])=>id+v),variants);
 let poses=0;
 for(let id=1;id<=12;id++){
  const {count,duration,starts}=zs241Clip(id);
  poses+=count;
  starts.forEach((t,j)=>assert.equal(zs241Index(id,t),j));
  assert.equal(zs241Index(id,-1),0);
  assert.equal(zs241Index(id,duration),count-1);
  assert.equal(zs241Index(id,duration,true),0);
  for(const d of [-1,8,2.3])assert.throws(()=>zs241Frame({},id,0,d,'A',0,[]),RangeError);
  assert.throws(()=>zs241Frame({},id,count,0,'A',0,[]),RangeError)
 }
 assert.equal(poses*8*2,2464)
});

test('Ritmo continuo en ocho rumbos incluso a 30 FPS y con intervalos desiguales',()=>{
 for(let dir=0;dir<8;dir++){
  assert.ok(Math.abs(Math.hypot(...zs241Vector(dir))-1)<1e-8)
 }
 assert.deepEqual(zs241Vector(0),[1,0]);
 assert.deepEqual(zs241Vector(6),[0,-1]);
 for(const ms of [1000/60,1000/30,41,90]){
  const state={phase:0,mode:0,age:0,from:0};
  for(const next of [1,2,1,0,2,0]){
   for(let j=0;j<25;j++){
    const phase=state.mode&&next?state.phase:0;
    const [id,i]=zs241Gait(state,next,ms,1);
    assert.ok(i>=0&&i<zs241Clip(id).count);
    if(next===2)assert.equal(id===12?(i-4)%12:i,Math.floor(phase*12));
    if(next===1&&state.from===2)assert.equal(id===12?i-17:i,Math.floor(phase*10));
    if(j===24)assert.equal(id,next+1)
   }
  }
 }
});

test('La reacción usa pérdida efectiva y la fatiga solo acelera la respiración',()=>{
 assert.equal(zs241Hurt(14.99),'A');assert.equal(zs241Hurt(15),'B');
 assert.equal(zs241Breath(0,100),1);
 assert.ok(zs241Breath(.7,100)>1);
 assert.equal(zs241Breath(0,0),zs241Breath(1,100));
 assert.ok(zs241Breath(2,-5)<1.7)
});

test('Polvo, hojas, lluvia, nieve y orilla respetan el entorno y el subsuelo',()=>{
 assert.equal(zs241Ground(3,3,true,true),'dust');
 assert.equal(zs241Ground(3,3,false,false),'snow');
 assert.equal(zs241Ground(2,2,false,false),'water');
 assert.equal(zs241Ground(0,0,false,true),'water');
 assert.equal(zs241Ground(0,0,false,false),'leaves');
 assert.equal(zs241Ground(1,0,false,false),'dust')
});

test('Sincronía entre la tapa y la mano. Las chispas solo aparecen al impactar',()=>{
 const lids=Array.from({length:12},(_,i)=>zs241Lid(i));
 assert.deepEqual(lids,[0,0,0,0,0,1,3,4,5,5,5,5]);
 for(let d=0;d<8;d++)for(let i=0;i<12;i++){
  const sparks=[];
  zs241Spark(i,d,(...p)=>sparks.push(p));
  assert.equal(sparks.length,i>=7&&i<=9?9:0);
  assert.ok(sparks.flat().every(Number.isInteger))
 }
});

test('El equipo modifica la pose sin mutarla y los efectos leves suprimen partículas',()=>{
 const render=(id,i,item,kit,food='')=>{
  const pixels=[];
  const ctx={save(){},restore(){},scale(){},translate(){},fillRect(...p){pixels.push([this.fillStyle,...p])}};
  paint241(ctx,id,i,0,'B',1,Object.freeze(kit),item,food);
  return pixels
 };
 const gear=[];gear[13]=true;
 assert.notDeepEqual(render(2,2,'',gear),render(2,2,'',[]));
 assert.notDeepEqual(render(1,3,'sword',gear),render(1,3,'axe',gear));
 assert.notDeepEqual(render(10,3,'',gear,'berries'),render(10,3,'',gear,'apple'));
 const reduced=[...gear];reduced[12]=true;
 for(const [id,i] of [[3,3],[6,4],[8,12],[10,7]])
  assert.ok(render(id,i,'',reduced).length<render(id,i,'',gear).length,'Secuencia '+id)
});
