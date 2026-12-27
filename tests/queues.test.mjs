import test from 'node:test';
import assert from 'node:assert/strict';
import {registerJobs,stationJobs,smithState,pendingTime,advanceWork,refundOrder,reserveService,workState,stockCount} from '../src/smith.mjs';
registerJobs({hammer:[1,{stone:3},4,'workbench'],chest:[1,{board:8},8,'bench'],roast:[1,{wood:1},-1,'fire'],stick:[4,{wood:1},0]}, {});
function order(k,n=1){
 const job=stationJobs[k],s={k:job[1]};
 smithState(s).orders.push({k,n,left:job[4]});return s
}
test('Dos mesas, carpintería y fogata avanzan por separado y se guardan',()=>{
 const a=order('hammer',2),b=order('hammer'),c=order('chest'),d=order('roast');
 for(const s of [a,b,c,d])advanceWork(s,2.5);
 assert.equal(pendingTime(a.work),2.5);assert.equal(stockCount(b.work),1);
 assert.equal(c.work.stock.chest,1);assert.equal(pendingTime(d.work),.5);
 const saved=JSON.parse(JSON.stringify(a));advanceWork(saved,3);
 assert.equal(saved.work.stock.hammer,2);assert.equal(a.work.stock.hammer,1);
 assert.equal(stationJobs.stick,undefined)
});
test('Restauración conserva propiedades, progreso y depósito independiente',()=>{
 const s={k:'anvil'},a={k:'spick',n:1,life:12,favorite:true,worn:true};
 reserveService(s,a,{stone:2},{k:'spick',life:100,n:1,favorite:true},4,'Restaurar');
 advanceWork(s,2);const t=JSON.parse(JSON.stringify(s));assert.equal(pendingTime(t.work),2);
 advanceWork(t,2);assert.equal(t.work.finished[0].item.life,100);assert.ok(t.work.finished[0].equipped);
 assert.equal(workState(t),'Listo');assert.equal(stockCount(t.work),1);
 assert.equal(s.work.orders[0].item.life,12)
});
test('Cancelación de lote y reparación devuelven solo materiales pendientes',()=>{
 const s=order('hammer',3);advanceWork(s,3);
 assert.deepEqual(refundOrder(s.work,0),{stone:6});assert.equal(s.work.stock.hammer,1);
 reserveService(s,{k:'axe',life:2},{wood:1},{k:'axe',life:40},3,'Reparar');
 assert.deepEqual(refundOrder(s.work,0),{wood:1});assert.deepEqual(refundOrder(s.work,0),{})
});
test('Depósito lleno pausa sin perder pedidos',()=>{
 const s=order('chest');s.work.stock.chest=128;advanceWork(s,10);
 assert.equal(workState(s),'Depósito lleno');assert.equal(pendingTime(s.work),2.5)
});
