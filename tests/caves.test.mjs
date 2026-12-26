import {test} from 'node:test';
import assert from 'node:assert/strict';
import {portalAt,cavePlan,caverns} from '../src/caves.mjs';
test('Entradas sin solapamiento con el campamento, santuario u obras',()=>{
 assert.equal(portalAt(0,0,()=>false),undefined);
 assert.equal(portalAt(2,0,()=>true),undefined);
 const d=portalAt(2,0,()=>false);
 assert.deepEqual([d.x,d.y,d.level],[1125,150,0]);
 assert.notEqual(portalAt(2,0,b=>b.x+86===1125).x,d.x);
 assert.deepEqual([1,2,3,4,5].map(i=>portalAt(i*2,0,()=>false).level),[0,1,2,3,4])
});
test('Dos pisos deterministas, acceso de vuelta y vetas compatibles en las cinco categorías',()=>{
 for(let level=0;level<5;level++)for(let floor=0;floor<2;floor++){
 const p=cavePlan(487,level,floor);
 assert.deepEqual(p,cavePlan(487,level,floor));assert.equal(!!p.down,!floor);
 assert.ok(p.veins.every(v=>caverns[level][2].includes(v.ore)));
 assert.notDeepEqual(p.grid,cavePlan(488,level,floor).grid)
 }
});
test('En 200 pisos se puede llegar desde cada sala a la salida incluso con las vetas intactas',()=>{
 for(let seed=1;seed<=100;seed++)for(let floor=0;floor<=1;floor++){
 const p=cavePlan(seed*9229,seed%5,floor),g=p.grid;
 for(const {x,y} of p.veins)for(let j=y-1;j<=y;j++)for(let i=x-1;i<=x+1;i++)g[j][i]=0;
 const q=[p.up];for(const {x,y} of q){
 if(g[y]?.[x]!==1)continue;
 g[y][x]=2;q.push({x:x+1,y},{x:x-1,y},{x,y:y+1},{x,y:y-1})
 }
 for(const r of p.rooms)assert.equal(g[r.y][r.x],2);
 assert.equal(g[p.up.y][p.up.x+1],2)
 }
});
