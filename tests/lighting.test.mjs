import test from 'node:test';
import assert from 'node:assert/strict';
import {lamps,lampTime,burnLamp,takeLamp,replacement,lampMount,migrateLamps,lightReach} from '../src/lighting.mjs';
import {dress,worn,partOf} from '../src/kit.mjs';
test('cuatro luces en la mano secundaria sin desequipar el pico',()=>{
 const z={slots:[{k:'spick',life:100,worn:true}]};
 for(const k in lamps){
 const o={k,n:1,life:lamps[k].life};z.slots.push(o);
 assert.equal(partOf(k),5);assert.ok(dress(z,5,o));assert.ok(z.lit);
 assert.equal(worn(z,5),o);assert.equal(worn(z,4).k,'spick');
 }
});
test('aviso único al 15 %, duración y fuente permanente',()=>{
 for(const k of ['torch','resinTorch','ironLamp']){
 const o={k,life:lamps[k].life};
 assert.equal(burnLamp(o,o.life*.85),'low');assert.equal(burnLamp(o,1),'');
 assert.equal(burnLamp(o,3000),'out');assert.equal(lampTime(o),'0:00')
 }
 const o={k:'emberLamp',life:1};burnLamp(o,8000);assert.equal(o.life,1);assert.equal(lampTime(o),'Permanente')
});
test('colocar una sola luz y respetar favoritas y carga',()=>{
 const a={k:'torch',n:3,life:600},b={k:'ironLamp',life:180,n:1,favorite:true},slots=[a,b,null];
 assert.equal(takeLamp(slots,a).n,1);assert.equal(a.n,2);
 assert.equal(takeLamp(slots,b),undefined);assert.equal(replacement(slots,'ironLamp'),a);
 b.favorite=false;assert.equal(takeLamp(slots,b).life,180);assert.equal(slots[1],null)
});
test('migración de luces instaladas y soporte de pared',()=>{
 const data={flames:[4]},plan={grid:[[0,0,0],[1,1,1],[1,1,1]],w:3};
 migrateLamps(data,plan);assert.deepEqual(data.flames[0].mount,[0,-12]);
 data.flames[0].life=90;migrateLamps(data,plan);assert.equal(data.flames[0].life,90);
 assert.deepEqual(lampMount({w:3,grid:Array(3).fill([1,1,1])},4),[0,0])
});
test('una pared bloquea luz lateral sin recortar un túnel abierto',()=>{
 const grid=[[1,1,0,1],[1,1,1,1]];
 assert.ok(lightReach(grid,16,16,1,0,100)<70);assert.equal(lightReach(grid,16,48,1,0,100),100)
});
