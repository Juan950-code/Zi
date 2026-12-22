import test from 'node:test';
import assert from 'node:assert/strict';
import { createSaves } from '../src/saves.mjs';
import { settings } from '../src/config.mjs';
import { createEntities } from '../src/entities.mjs';
import { createFauna } from '../src/wildlife.mjs';

function memory(){
 const map=new Map();
 return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
}
test('Conserva el inventario antiguo y separa las tres partidas',()=>{
 const db=memory();
 db.setItem(settings.legacyKey,'{"wood":9}');
 for(let n=1;n<=3;n++){
  const manager=createSaves(db);
  assert.equal(manager.id,n);
  assert.equal(manager.read()?.data.wood,n===1?9:undefined);
  manager.save({wood:n});
  manager.select(n%3+1);
 }
 assert.deepEqual([1,2,3].map(n=>createSaves(db).read(n).data.wood),[1,2,3]);
 assert.equal(db.getItem(settings.legacyKey),'{"wood":9}');
});
test('Rota copias y permite deshacer la recuperación',()=>{
 let time=1;
 const manager=createSaves(memory(),()=>time);
 for(const wood of [1,2,3])manager.save({wood});
 assert.equal(manager.read().backup.data.wood,1);
 time+=60000;
 manager.save({wood:4});
 manager.restore(1);
 assert.equal(manager.read().data.wood,3);
 manager.restore(1);
 assert.equal(manager.read().data.wood,4);
});
test('Recupera después de reinicio y recarga',()=>{
 const db=memory(),a=createSaves(db);
 a.save({wood:17});a.reset(1);
 const b=createSaves(db);
 b.save({wood:0});b.restore(1);
 assert.equal(b.read().data.wood,17);
});
test('Evita sobreescritura desde otra pestaña',()=>{
 const db=memory(),a=createSaves(db),b=createSaves(db);
 a.save({wood:5});
 assert.throws(()=>b.save({wood:4}),/pestaña/);
 assert.equal(a.read().data.wood,5);
});
test('Respeta versiones futuras y partidas ilegibles',()=>{
 for(const raw of ['{','{"schema":8}','{"schema":1,"data":{"wood":-1}}']){
  const db=memory();db.setItem('zirion.slot.1',raw);
  assert.throws(()=>createSaves(db).save({wood:8}));
  assert.equal(db.getItem('zirion.slot.1'),raw);
 }
});
test('Un fallo de almacenamiento conserva el último guardado',()=>{
 const db=memory(),a=createSaves(db);
 a.save({wood:7});db.setItem=()=>{throw Error('quota')};
 assert.throws(()=>a.save({wood:12}));
 assert.equal(a.read().data.wood,7);
});
test('Solo actualiza entidades cercanas y limita el salto temporal',()=>{
 const e=createEntities(),g=e.register('test',(o,dt)=>o.x+=dt,o=>({x:o.x}));
 g.add('a',{x:0,y:0});g.add('b',{x:2000,y:0});
 e.tick(400,{scrollX:0,scrollY:0,width:900,height:560},{});
 assert.deepEqual(e.snapshot('test'),[{uid:'a',x:.08},{uid:'b',x:2000}]);
});
test('Cada ciervo conserva su posición aunque cambie el orden del guardado',()=>{
 const graphic=new Proxy({},{get:()=>()=>graphic});
 function spawn(state){
  const e=createEntities();
  createFauna({add:{graphics:()=>graphic}},e,state,y=>y);
  return e.snapshot('wildlife');
 }
 const animals=spawn([320,321].map(x=>({x,y:260,id:'deer'})));
 assert.deepEqual(animals.slice(0,2).map(a=>a.x),[320,321]);
 assert.deepEqual(spawn([...animals].reverse()),animals);
});
