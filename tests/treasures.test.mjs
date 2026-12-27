import test from 'node:test';
import assert from 'node:assert/strict';
import {vaultCreate,vaultRoll,vaultTransfer} from '../src/treasures.mjs';
import {portalAt} from '../src/caves.mjs';
test('Seis cofres reproducibles, llaves antiguas recuperables y maldiciones variadas',()=>{
 const types=new Set(),curse=new Set();
 for(let i=2;i<82;i+=2)for(const f of [0,1]){
  const d=portalAt(i,0,()=>false),v=vaultCreate(d,f);
  assert.deepEqual(v,vaultCreate(d,f));types.add(v.kind);
  assert.equal(new Set(v.items.map(x=>x.id)).size,v.items.length);
  if(v.kind===5){curse.add(v.curse);assert.ok(v.items[0].r>=3)}
  if([1,5].includes(v.kind))assert.ok(v.items.some(x=>x.id==='ancientKey'));
  if(v.kind===3)assert.ok(v.items.some(x=>x.id==='minePlan'));
  if(d.level<4)assert.ok(!v.items.some(x=>x.id==='emberGem'));
  if(d.level<3)assert.ok(!v.items.some(x=>x.id==='obsidian'));
 }
 assert.equal(types.size,6);assert.equal(curse.size,4)
});
test('Pesos base de las seis rarezas',()=>{
 const freq=Array(6).fill(0);
 for(let i=0;i<1000;i++)freq[vaultRoll(i/1000)]++;
 assert.deepEqual(freq,[500,270,140,60,25,5])
});
test('Cofre antiguo saqueado no regenera botín',()=>{
 assert.deepEqual(vaultCreate({level:1,seed:51},0,true).items,[])
});
test('Transferencia parcial, mochila llena, recarga y doble clic sin duplicar',()=>{
 const items=[{id:'wood',n:4,r:1},{id:'iron',n:2,r:0}];
 assert.equal(vaultTransfer(items,0,2,(_,n)=>n),2);
 assert.equal(vaultTransfer(items,-1,0,()=>0),0);
 assert.equal(vaultTransfer(items,-1,0,id=>id==='wood'?1:0),1);
 const saved=JSON.parse(JSON.stringify(items));
 assert.equal(vaultTransfer(saved,0,-1,(_,n)=>n),0);
 assert.equal(vaultTransfer(saved,-1,0,(_,n)=>n),3);
 assert.equal(vaultTransfer(saved,-1,0,(_,n)=>n),0)
});
