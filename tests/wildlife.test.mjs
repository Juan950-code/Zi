import test from 'node:test';
import assert from 'node:assert/strict';
import { createFauna,population } from '../src/wildlife.mjs';
import { createEntities } from '../src/entities.mjs';
import { paintAnimal } from '../src/faunaArt.mjs';

const graphic=new Proxy({},{get:()=>()=>graphic});
test('Cada región tiene su fauna y Ascua solo aparece en el pinar',()=>{
 const allowed=[[],['cow','rabbit','sheep','chicken','butterfly'],['deer','squirrel','wolf','boar','ember'],['sheep','wolf','rabbit']];
 for(const kind of [1,2,3]){
  const seen=new Set();
  for(let i=0;i<500;i++){
   const animals=population(i,3,kind);
   assert.deepEqual(animals,population(i,3,kind));
   for(const a of animals)seen.add(a.id);
  }
  assert.deepEqual(seen,new Set(allowed[kind]));
 }
 assert.equal(population(4,0,2)[0].id,'ember');
});
test('Entrar, salir y volver no duplica animales ni altera su posición',()=>{
 const e=createEntities(),w=createFauna({add:{graphics:()=>graphic}},e,[],y=>y);
 w.enter(4,0,2);w.enter(4,0,2);
 assert.equal(e.count(),12);
 e.tick(70,{scrollX:1600,scrollY:0,width:900,height:560},{x:1962,y:185});
 const before=e.snapshot('wildlife');
 w.leave('4,0');assert.equal(e.count(),10);
 w.enter(4,0,2);assert.deepEqual(e.snapshot('wildlife'),before);
 for(let n=5;n<110;n++){w.enter(n,3,1);w.leave(n+',3')}
 assert.equal(e.count(),12);
});
test('Todos los fotogramas usan colores y coordenadas válidas',()=>{
 const g=new Proxy({},{get:()=> (...args)=>{assert.ok(args.every(Number.isFinite));return g}});
 for(const id of ['deer','rabbit','squirrel','frog','butterfly','cow','sheep','chicken','wolf','boar','ember'])
  for(let m=0;m<4;m++)for(let f=0;f<8;f++)paintAnimal(g,id,m,f);
});
