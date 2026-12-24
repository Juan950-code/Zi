import test from 'node:test';
import assert from 'node:assert/strict';
import {ores,deposits,veinAt,veinBox,oreStrike,cueState} from '../src/mining.mjs';
test('Los ocho minerales y cuatro tamaños aparecen de forma reproducible',()=>{
 const shrine={x:3220,y:350},types=new Set(),tiers=new Set();
 for(let a=0;a<40;a++)for(let b=0;b<10;b++){
  const kind=1+(Math.floor(a/2)+2*Math.floor(b/2)+2)%3;
  const p=veinAt(a,b,kind,shrine);
  assert.deepEqual(p,veinAt(a,b,kind,shrine));types.add(p.ore);tiers.add(p.tier);
  for(const [x,y] of p.spots)assert.ok(Math.floor(x/450)===a&&Math.floor(y/280)===b)
 }
 assert.equal(types.size,8);assert.equal(tiers.size,4)
});
test('La señal termina sin penalización y el destello admite una pulsación',()=>{
 for(const [ore,,time] of ores.map((v,i)=>[i,...v.slice(1)])){
  const r={ore,start:4};
  assert.equal(cueState(r,3).visible,false);
  assert.equal(cueState(r,4+time*.5).ready,false);
  assert.ok(cueState(r,4+time*.9).ready);
  assert.equal(cueState(r,4+time*1.1).visible,false)
 }
});
test('Daño doble, bonificación separada y progreso recuperable',()=>{
 const r={ore:0,tier:0};Object.assign(r,oreStrike(r,true,()=>0));
 assert.equal(r.damage,2);assert.equal(r.amount,0);
 const restored=JSON.parse(JSON.stringify(r));
 assert.equal(oreStrike(restored,false,()=>0).amount,3)
});
test('Rendimiento normal en los 32 casos y colisiones limitadas a la base',()=>{
 for(let tier=0;tier<4;tier++)for(let ore=0;ore<8;ore++){
  const r={tier,ore,x:250,y:150},box=veinBox(r);
  assert.equal(box.y+box.h,r.y);assert.ok(box.w<deposits[tier][3]);
  for(let j=0;j<20&&!r.amount;j++)Object.assign(r,oreStrike(r,false,()=>.999));
  assert.equal(r.amount,deposits[tier][2])
 }
})
