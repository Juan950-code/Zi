import test from 'node:test';
import assert from 'node:assert/strict';
import {planLine,price,enclosures,ranchTick} from '../src/ranch.mjs';
import {decide} from '../src/behavior.mjs';
const line=(x,y,u,v,k='fence')=>planLine(k,{x,y},{x:u,y:v});
const square=()=>[...line(0,0,128,0),...line(128,0,128,96),...line(128,96,0,96,'wall'),...line(0,96,0,0)];
const inside={x:55,y:52};
test('Se cobra por tramo en ambas direcciones sin duplicar extremos',()=>{
 assert.deepEqual(line(0,0,128,4),line(128,0,0,0).reverse());
 assert.deepEqual(price('fence',4),{wood:4});
 assert.deepEqual(price('wall',3),{stone:6});
 assert.equal(line(10,0,12,96).length,3);
});
test('Una puerta abierta o un tramo ausente rompe el cierre',()=>{
 const a=square();a[0].k='gate';
 assert.equal(enclosures(a).at(inside).cells.size,12);
 a[0].open=true;assert.equal(enclosures(a).pens.length,0);
 a[0].open=false;a.pop();assert.equal(enclosures(a).pens.length,0);
});
test('Dos corrales contiguos no comparten suministros',()=>{
 const a=[...square(),...line(64,0,64,96),{k:'silo',x:85,y:30,n:8}];
 const layout=enclosures(a);assert.equal(layout.pens.length,2);
 assert.equal(layout.at(inside).items.length,0);
});
test('Producción de leche, huevos, lana y abono solo con alimento, agua y alojamiento',()=>{
 for(const id of ['chicken','cow','sheep']){
  const silo={k:'silo',x:36,y:35,n:3},water={k:'basin',x:25,y:27,n:0};
  const pen=enclosures([...square(),silo,water,{k:'trough',x:72,y:18,n:0},{k:id==='chicken'?'coop':'barn',x:89,y:76}]);
  const a={...inside,id,order:'wait',full:80,health:80,joy:70,tame:true};
  ranchTick(pen,[a],60);assert.equal(silo.n,3);
  water.n=1;ranchTick(pen,[a],30);
  assert.equal(silo.n,2);assert.equal(water.n,0);assert.equal(a.goods,undefined);
  ranchTick(pen,[a],30);assert.equal(a.goods,1);assert.equal(a.manure,1);
  ranchTick(pen,[a],60);assert.equal(a.goods,1);
 }
});
test('Un lobo exterior no asusta a una oveja en un corral cerrado',()=>{
 const sheep={...inside,id:'sheep',energy:1,wait:1,box:{l:0,r:100,t:0,b:100}};
 const world={hour:8,resources:[],penAt:enclosures(square()).at},player={x:600,y:600},wolf={id:'wolf',x:150,y:50};
 assert.equal(decide(sheep,player,world,[wolf]).state,'idle');
 world.penAt=enclosures([]).at;
 assert.equal(decide(sheep,player,world,[wolf]).state,'escape');
});
