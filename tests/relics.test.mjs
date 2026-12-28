import test from 'node:test';
import assert from 'node:assert/strict';
import {relicDefs,relicState,discoverRelic,equipRelic,activeRelic} from '../src/relics.mjs';

test('Una partida anterior conserva sus salas y su mochila sin activar la colección',()=>{
 const z={slots:[{k:'wood',n:5}],caves:{a:{cache:true}}};
 assert.equal(activeRelic(z,0),false);
 const s=relicState(z);
 assert.equal(s.found.length,7);
 assert.ok(s.found.every(v=>v===false));
 assert.deepEqual(s.slots,[null,null,null]);
 assert.equal(s.mapRead,false);
 assert.equal(relicState(z),s);
 assert.equal(z.slots[0].n,5);
 assert.equal(z.caves.a.cache,true)
});
test('Siete reliquias únicas persisten al recargar sin reactivar avisos leídos',()=>{
 assert.deepEqual(relicDefs.map(d=>d.type),['camp','store','forge','library','treasure','shrine','crystal']);
 const z={},s=relicState(z);
 for(let i=0;i<7;i++){
  assert.ok(discoverRelic(s,i));
  assert.ok(s.unread[i]);
  s.unread[i]=false;
  assert.equal(discoverRelic(s,i),false)
 }
 s.mapRead=true;
 equipRelic(s,0,0);
 const restored=JSON.parse(JSON.stringify(z));
 assert.deepEqual(relicState(restored),s);
 assert.ok(activeRelic(restored,0));
 assert.ok(!activeRelic(restored,1))
});
test('Mover, intercambiar y quitar mantienen tres ranuras sin copias',()=>{
 const s=relicState({});
 assert.ok(equipRelic(s,0,1));
 assert.ok(equipRelic(s,3,null));
 for(let i=0;i<3;i++){discoverRelic(s,i);assert.equal(equipRelic(s,i,i),'')}
 equipRelic(s,0,2);assert.deepEqual(s.slots,[2,1,0]);
 equipRelic(s,1,null);equipRelic(s,1,0);
 assert.deepEqual(s.slots,[2,0,null])
});
test('Descarta ranuras duplicadas, inválidas o sin conseguir',()=>{
 const s=relicState({relics:{found:[true],slots:[0,0,1,4],mapRead:true,unread:[false,true]}});
 assert.deepEqual(s.slots,[0,null,null]);
 assert.equal(s.mapRead,false);
 assert.equal(s.unread[1],false);
 for(const i of [-1,7,null,'1',1.5])assert.equal(discoverRelic(s,i),false)
});
