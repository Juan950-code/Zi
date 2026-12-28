import test from 'node:test';
import assert from 'node:assert/strict';
import {storageSweep} from '../src/storageUI.mjs';
import {planPanel} from '../src/planUI.mjs';
import {normalizePlans} from '../src/plans.mjs';

const insert=(dest,o)=>{
 for(const p of dest){
  if(p?.k===o.k&&!p.favorite){
   const n=Math.min(o.n,64-p.n);p.n+=n;o.n-=n
  }
 }
 if(o.n&&dest.includes(null)){dest[dest.indexOf(null)]={...o};o.n=0}
 return o.n
};
test('Depositar similares conserva favoritos, tipos ajenos y sobrantes',()=>{
 const bag=[{k:'wood',n:8},{k:'wood',n:3,favorite:true},{k:'stone',n:5}];
 const chest=Array.from({length:30},()=>({k:'wood',n:64}));
 chest[29].n=61;
 assert.deepEqual(storageSweep(bag,chest,insert,true),{moved:3,left:5,protectedCount:1});
 assert.deepEqual(bag.map(o=>o.n),[5,3,5]);assert.equal(chest[29].n,64);
 assert.equal(storageSweep(bag,chest,insert,true).moved,0)
});
test('Retirar todo se detiene sin espacio y no mueve favoritos',()=>{
 const box=[{k:'wood',n:8},{k:'armor',n:1,favorite:true},{k:'stone',n:5}];
 const bag=[null];
 assert.equal(storageSweep(box,bag,insert).moved,8);
 assert.deepEqual(bag,[{k:'wood',n:8}]);assert.equal(box[0],null);
 bag.push(null,null);
 assert.equal(storageSweep(box,bag,insert).moved,5);assert.ok(box[1].favorite)
});
test('Planos técnicos solo se encolan después de aprenderse',()=>{
 const p=normalizePlans();
 for(const i of [3,4,5]){
  p.counts[i]=1;
  assert.ok(!planPanel(p,i,{}).includes('data-plan="craft:'));
  p.learned[i]=true;
  const html=planPanel(p,i,{},'all',{},0,{near:()=>true,reason:()=>'',sonarKey:'X'});
  assert.ok(html.includes('data-plan="craft:'+i+'"'));
  if(i===3)assert.ok(html.includes('X · Pulso'))
 }
});
