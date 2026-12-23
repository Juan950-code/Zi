import test from 'node:test';
import assert from 'node:assert/strict';
import { faunaIds,observe,syncBonds,fieldPrize,fieldEntry } from '../src/fieldGuide.mjs';
const player={x:80,y:120},camera={scrollX:0,scrollY:0,width:900,height:560};
const animal={id:'cow',x:160,y:120};
test('Solo se identifican animales visibles y cercanos',()=>{
 const book={entries:{}};
 const {sounds}=observe(book,[{...animal,x:-10},{...animal,x:680}],player,camera,1);
 assert.equal(sounds.length,0);assert.deepEqual(book.entries,{});
});
test('Observar varios ejemplares de una especie no multiplica el tiempo ni las visitas',()=>{
 let book={entries:{}};
 const tick=(list,dt)=>observe(book,list,player,camera,dt);
 tick([animal,animal],2);book=JSON.parse(JSON.stringify(book));tick([animal],3);
 assert.equal(book.entries.cow.encounters,1);
 assert.equal(book.entries.cow.study,5);
 tick([],1);tick([animal],3);
 assert.equal(book.entries.cow.encounters,2);assert.equal(book.entries.cow.study,6);
});
test('Migración de animales alimentados y domesticados sin inventar observaciones',()=>{
 const book={entries:{}};
 const bonds=[{id:'cow',trust:1,tame:false},{id:'wolf',trust:3,tame:true}];
 syncBonds(book,bonds);syncBonds(book,bonds);
 assert.equal(book.entries.cow.encounters,1);
 assert.ok(book.entries.cow.fed&&!book.entries.cow.tamed);
 assert.ok(book.entries.wolf.tamed);assert.equal(book.entries.wolf.study,0);
});
test('Los premios se conceden una sola vez por partida',()=>{
 let book={entries:{}};
 for(const id of faunaIds)fieldEntry(book,id);
 assert.equal(fieldPrize(book),25);assert.equal(fieldPrize(book),0);
 for(const e of Object.values(book.entries))Object.assign(e,{study:6,fed:true,tamed:true});
 assert.equal(fieldPrize(book),50);
 book=JSON.parse(JSON.stringify(book));assert.equal(fieldPrize(book),0);
});
test('Los animales dormidos se observan sin emitir llamadas',()=>{
 const b={entries:{}};
 assert.equal(observe(b,[{...animal,state:'sleep'}],player,camera,1).sounds.length,0);
 assert.equal(b.entries.cow.study,1);
});
