import test from 'node:test';
import assert from 'node:assert/strict';
import {stationJobs,smithState,advanceWork,refundOrder} from '../src/smith.mjs';

test('Las llaves usan combustible, conservan el avance y dejan el resultado en la estación',()=>{
 assert.equal(stationJobs.ancientKey,undefined);
 for(const [k,site,seconds] of [['ironKey','smithy',8],['emberKey','emberForge',10]]){
  const [,station,cost,,left]=stationJobs[k];
  assert.equal(station,site);
  const s={k:station},w=smithState(s);
  w.orders.push({k,n:2,left});
  advanceWork(s,60);
  assert.equal(w.orders[0].left,left);
  w.heat=90;
  advanceWork(s,seconds-1);
  assert.equal(w.stock[k],undefined);
  const restored=JSON.parse(JSON.stringify(s));
  advanceWork(restored,1);
  assert.deepEqual(restored.work.stock,{[k]:1});
  assert.deepEqual(refundOrder(restored.work,0),cost);
  advanceWork(restored,60);
  assert.deepEqual(restored.work.stock,{[k]:1})
 }
})
