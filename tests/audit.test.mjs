import test from 'node:test';
import assert from 'node:assert/strict';
import { spatialIndex,segmentBlocked,crosses } from '../src/spatial.mjs';
import { createSaves } from '../src/saves.mjs';

test('Límites de sector, coordenadas negativas y objetos lejanos',()=>{
 const items=Array.from({length:1200},(_,i)=>({x:i*32-128,y:i%5*128}));
 const query=spatialIndex(items);
 for(const x of [-128,0,128,15680,38000]){
  assert.deepEqual(query(x,0,x+512,256).sort((a,b)=>a.x-b.x),
    items.filter(p=>p.x>=x&&p.x<=x+512&&p.y<=256));
 }
});
test('Movimiento rápido en ambos sentidos y apertura de puerta',()=>{
 const box={x:125,y:0,w:6,h:32},a={x:0,y:4},b={x:260,y:25};
 const query=spatialIndex([{x:128,y:16,box}]);
 assert.ok(segmentBlocked(query,a,b)&&segmentBlocked(query,b,a));
 assert.equal(segmentBlocked(spatialIndex([]),a,b),false);
 assert.equal(crosses({x:123,y:16},{x:123,y:16},box,2),true);
 assert.equal(crosses({x:123,y:16},{x:123,y:16},box,1),false);
});
function fixture(schema=1){
 const key='zirion.slot.1';
 const raw=JSON.stringify({schema,data:{wood:-1},backup:{schema:1,data:{wood:23}}});
 const map=new Map([[key,raw]]);
 const io={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 return {s:createSaves(io,()=>55),map,key,raw,io};
}
test('Recuperación manual con datos dañados y respaldo válido',()=>{
 const {s,key,raw,map}=fixture();
 assert.throws(()=>s.read());assert.ok(s.recoverable(1));
 s.restore(1);assert.equal(s.read().data.wood,23);
 assert.equal(map.get(key+'.damaged.55'),raw);
});
test('No sustituye versiones futuras, partidas concurrentes ni datos sin espacio para copia',()=>{
 for(const scenario of ['future','concurrent','quota']){
  const {s,key,map,io}=fixture(scenario==='future'?2:1);
  if(scenario==='concurrent')map.set(key,map.get(key)+' ');
  if(scenario==='quota')io.setItem=()=>{throw Error('quota')};
  const original=map.get(key);
  assert.throws(()=>s.restore(1));assert.equal(map.get(key),original);
 }
});
