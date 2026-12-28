import test from 'node:test';
import assert from 'node:assert/strict';
import {sizes,changePack,worn,dress,loadKit,gearStats} from '../src/kit.mjs';
const state=()=>({slots:Array(15).fill(null),combat:{weapon:'sword'}});
test('Mejoras, bloqueo y conservación de la última casilla',()=>{
 const z=state();loadKit(z);
 assert.equal(changePack(z,1),false);
 for(const [i,n] of sizes.entries()){
  z.packLevel=i;assert.ok(changePack(z,i));assert.equal(z.slots.length,n)
 }
 for(let i=0;i<15;i++)z.slots[i]={k:'axe',life:i+1,n:1};
 z.slots[39]={k:'sword',life:35,n:1};dress(z,4,z.slots[39]);
 const sword=worn(z,4);assert.equal(z.slots[39],null);z.slots[39]={k:"stone",n:1};const before=structuredClone(z);assert.equal(changePack(z,0),false);assert.deepEqual(z,before);
 z.slots[5]=null;assert.ok(changePack(z,0));assert.equal(z.slots[5].k,"stone");assert.equal(worn(z,4),sword);assert.equal(sword.life,35)
});
test('Migración y selección de una pieza concreta sin duplicados',()=>{
 const z=state();z.slots.splice(0,4,...['sword','shield','armor','sword'].map(k=>({k,n:1,life:45})));
 const original=z.slots.slice();loadKit(z);assert.equal(worn(z,4),original[0]);assert.equal(worn(z,5),original[1]);
 assert.ok(!dress(z,1,z.slots[3]));assert.ok(dress(z,4,z.slots[3]));assert.ok(!z.slots[3].worn);
 dress(z,1,null);loadKit(z);assert.ok(!worn(z,1));z.slots[3].life=0;assert.ok(!dress(z,4,z.slots[3]))
});
test('Bonificaciones con nueve ranuras',()=>{
 assert.deepEqual(gearStats(['helm','armor','pants','boots','bow','shield','cape','ring','charm']),{def:48,speed:1.1,crit:5,fire:25})
});

test('Migración de diez piezas, sin ocupar mochila ni duplicarse al recargar',()=>{
 const z=state();z.kitReady=true;
 const ids=['helm','armor','pants','boots','pickaxe','mineLamp','cape','ring','charm','digGloves'];
 ids.forEach((k,i)=>z.slots[i]={k,n:1,life:25+i,worn:true,favorite:true});
 loadKit(z);const copy=JSON.parse(JSON.stringify(z));loadKit(copy);
 assert.equal(copy.slots.filter(Boolean).length,0);
 assert.deepEqual(copy.equipment.map(o=>o.k),ids);
 assert.ok(copy.equipment.every((o,i)=>o.life===25+i&&o.favorite));
});
test('Mochila llena permite intercambio y bloquea retirada sin perder equipo',()=>{
 const z=state();loadKit(z);
 const piece=z.slots[0]={k:'boots',life:32,n:1};
 assert.ok(dress(z,3,piece));
 z.slots=z.slots.map(()=>({k:'stone',n:1}));
 const next=z.slots[4]={k:'explorerBoots',n:1,life:80};
 assert.ok(dress(z,3,next));assert.equal(z.slots[4],piece);
 const before=structuredClone(z);
 assert.equal(dress(z,3,null),false);assert.deepEqual(z,before);
 z.slots[8]=null;assert.ok(dress(z,3,null));assert.equal(z.slots[8],next);
});
test('Una antorcha de una pila pasa a mano secundaria y conserva las demás',()=>{
 const z=state();loadKit(z);
 const stack=z.slots[1]={k:'torch',life:600,n:5};
 assert.ok(dress(z,5,stack));assert.equal(stack.n,4);
 assert.equal(worn(z,5).n,1);assert.ok(z.lit);
 assert.ok(dress(z,5,null));assert.equal(z.slots[0].n,1);assert.ok(!z.lit)
});
