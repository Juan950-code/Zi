import test from 'node:test';
import assert from 'node:assert/strict';
import {works,metalJobs,smithState,stockCount,workState,advanceWork,refundOrder,autoFuel,fuelDemand} from '../src/smith.mjs';
const order=(k,n=1)=>({k,n,left:metalJobs[k][4]});
function setup(k='copperBar',n=1,heat=0){
 const s={k:metalJobs[k][1]},w=smithState(s);w.heat=heat;w.orders.push(order(k,n));return s
}
test('Pausa por combustible, continuación y calor residual',()=>{
 const s=setup('copperBar',2,5);advanceWork(s,60);assert.equal(workState(s),'Sin combustible');
 const t=JSON.parse(JSON.stringify(s));assert.equal(t.work.orders[0].left,1);
 t.work.heat=15;advanceWork(t,24);assert.equal(t.work.stock.copperBar,2);assert.equal(t.work.heat,8);
 advanceWork(t,10);assert.equal(t.work.heat,8)
});
test('Los seis talleres producen sus recetas y mantienen depósitos independientes',()=>{
 assert.deepEqual(new Set(Object.values(metalJobs).map(j=>j[1])),new Set(Object.keys(works)));
 for(const k of Object.keys(metalJobs)){
  const s=setup(k,2,90);advanceWork(s,100);assert.equal(s.work.stock[k],metalJobs[k][3]*2);
  assert.equal(s.work.orders.length,0)
 }
});
test('Mejoras conservan el avance y aplican velocidad y consumo',()=>{
 const s=setup('ironBar',1,90);advanceWork(s,4);s.work.level=1;advanceWork(s,2);
 assert.equal(s.work.orders[0].left,3);s.work.level=2;advanceWork(s,1.5);
 assert.ok(Math.abs(s.work.heat-83.425)<1e-7);assert.equal(stockCount(s.work),1)
});
test('Cancelación solo devuelve ingredientes sin procesar',()=>{
 const s=setup('bronzeBar',3,90);advanceWork(s,13);
 assert.deepEqual(refundOrder(s.work,0),{copperBar:4,tinBar:2});assert.deepEqual(refundOrder(s.work,0),{});
 assert.equal(stockCount(s.work),3);assert.equal(s.work.heat,77)
});
test('Sin espacio se conserva el pedido y no se quema combustible',()=>{
 const s=setup('bronzeBar',1,90);s.work.stock.ironBar=127;
 advanceWork(s,120);assert.equal(workState(s),'Depósito lleno');assert.equal(s.work.heat,90);
 s.work.stock={};advanceWork(s,12);assert.equal(stockCount(s.work),3)
});
test('Carga automática respeta el combustible ya reservado y los pedidos reordenados',()=>{
 const s=setup('copperBar',2,2),bag={stick:1,wood:1};s.work.orders.push(order('steelBar'));
 advanceWork(s,1);s.work.orders.reverse();autoFuel(s.work,bag);
 assert.equal(fuelDemand(s.work),8);assert.deepEqual(bag,{stick:0,wood:0});advanceWork(s,100);
 assert.equal(s.work.stock.steelBar,1);assert.equal(s.work.orders[0].left,2)
})
