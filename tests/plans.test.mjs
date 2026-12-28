import test from 'node:test';
import assert from 'node:assert/strict';
import {planDefs,normalizePlans,findPlan,learnPlan,recyclePlan} from '../src/plans.mjs';

test('Partida antigua y datos parciales crean colecciones independientes',()=>{
 const first=normalizePlans(), second=normalizePlans({counts:[-1,2.5],tracked:5,learned:[1]});
 assert.deepEqual(first,second);
 assert.equal(first.tracked,-1);
 assert.equal(planDefs.length,9);
 assert.equal(findPlan(first,0,'A',()=>0),0);
 assert.equal(second.counts[0],0);
 for(const i of [-1,9,0.5,'1',null]){
  assert.equal(learnPlan(first,i),false);
  assert.equal(recyclePlan(first,i),false);
 }
});

test('Nueve fuentes bastan incluso con azar constante y sin estudiar. Cada fuente se consume una vez',()=>{
 let p=normalizePlans();
 for(let i=0;i<9;i++){
  const key='sala-'+i;
  assert.equal(findPlan(p,Math.floor(i/3),key,()=>0),i);
  p=normalizePlans(JSON.parse(JSON.stringify(p)));
  assert.equal(findPlan(p,Math.floor(i/3),key),-1);
 }
 assert.deepEqual(p.counts,Array(9).fill(1));
 for(let i=0;i<9;i++){
  assert.equal(recyclePlan(p,i),false);
  assert.equal(learnPlan(p,i),true);
  assert.equal(learnPlan(p,i),false);
 }
 p.tracked=8;
 p.favorites[8]=true;
 assert.deepEqual(normalizePlans(JSON.parse(JSON.stringify(p))),p);
});

test('El canje voluntario solo consume un duplicado de una receta aprendida',()=>{
 const p=normalizePlans();
 for(let i=0;i<4;i++)findPlan(p,2,'placa-'+i,()=>0.999);
 assert.equal(p.counts[8],2);
 assert.equal(learnPlan(p,8),true);
 assert.equal(learnPlan(p,8),false);
 assert.equal(recyclePlan(p,8),true);
 assert.equal(recyclePlan(p,8),false);
 assert.equal(p.learned[8],true);
 assert.equal(p.counts[8],0);
});
