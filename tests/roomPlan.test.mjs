import test from 'node:test';
import assert from 'node:assert/strict';
import {chamberPlan,wallBlow,roomCollect} from '../src/roomPlan.mjs';
import {portalAt} from '../src/caves.mjs';
test('Siete salas y un cofre por piso',()=>{
 const types=new Set();
 for(let i=1;i<=3;i++)for(const f of [0,1]){
 const d=portalAt(i*2,0,()=>false),a=chamberPlan(d,f);
 assert.deepEqual(chamberPlan(d,f),a);
 assert.equal(a.filter(o=>o.type==='treasure'&&o.index===5).length,1);
 assert.equal(new Set(a.map(o=>o.index)).size,a.length);
 a.forEach(o=>types.add(o.type))
 }
 assert.equal(types.size,7)
});
test('Picos y golpe perfecto',()=>[1,4,5].forEach((t,i)=>{
 assert.equal(wallBlow(i,t-1,false,false),0);
 assert.equal(wallBlow(i,t,false,false),1);
 assert.equal(wallBlow(i,t,true,true),2.5)
}));
test('Los objetos recogidos no se regeneran',()=>{
 const r={};let n=0;
 const collect=(k,q)=>{n++;return q-1};
 roomCollect(r,{iron:2},collect);assert.equal(r.stock.iron,1);
 const saved=JSON.parse(JSON.stringify(r));
 roomCollect(saved,{iron:2},collect);roomCollect(saved,{iron:2},collect);
 assert.equal(n,2)
})
