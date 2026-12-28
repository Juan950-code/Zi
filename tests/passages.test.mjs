import test from 'node:test';
import assert from 'node:assert/strict';
import {cavePlan} from '../src/caves.mjs';
import {addPassages} from '../src/passages.mjs';

function distances(plan,from,gates){
 const {grid,w,h}=plan;
 const d=new Int32Array(w*h).fill(-1),queue=[from.y*w+from.x];
 const blocked=new Set(gates.flatMap(({x,y})=>[-1,0,1].map(i=>y*w+x+i)));
 d[queue[0]]=0;
 for(const k of queue){
  for(const n of [k-1,k+1,k-w,k+w])if(d[n]===-1&&grid[Math.floor(n/w)][n%w]&&!blocked.has(n)){
   d[n]=d[k]+1;queue.push(n)
  }
 }
 return (x,y)=>d[y*w+x]
}

test('Los tres pasos respetan el mapa antiguo y aíslan los dos secretos hasta abrir',()=>{
 for(let i=0;i<150;i++){
  const seed=i?Math.imul(i,3429713):166373413,level=i%5,floor=i%2;
  const plan=cavePlan(seed,level,floor),old=plan.grid.map(r=>r.slice());
  const gates=addPassages(plan,level,floor,seed);
  const diagnostic='Semilla '+seed+' · piso '+floor;
  assert.equal(plan.w,56);
  assert.equal(plan.h,36);
  assert.deepEqual(gates,addPassages(cavePlan(seed,level,floor),level,floor,seed));
  const closed=distances(plan,plan.up,gates);
  for(let y=0;y<plan.h;y++)for(let x=0;x<plan.w;x++){
   if(old[y][x])assert.ok(closed(x,y)>=0,diagnostic+' · '+x+','+y);
   if(x*y===0||x===plan.w-1||y===plan.h-1)assert.equal(plan.grid[y][x],0)
  }
  for(const gate of gates){
   const {x,y,tx,ty}=gate;
   assert.ok(closed(x,y+1)>=0,diagnostic);
   const open=distances(plan,plan.up,gates.filter(g=>g!==gate));
   assert.ok(open(tx,ty)>=0,diagnostic);
   if(gate===gates[0]){
    const from={x,y:y+1};
    assert.ok(distances(plan,from,gates)(x,y-1)>distances(plan,from,gates.slice(1))(x,y-1),diagnostic);
   }else{
    assert.equal(closed(tx,ty),-1,diagnostic);
    for(const k of gate.cells)assert.equal(closed(k%plan.w,Math.floor(k/plan.w)),-1,diagnostic);
   }
  }
 }
})
test('Distancias entre salas del sur con y sin la ruta natural alternativa',()=>{
 for(const seed of [6859426,166373413]){
  const plan=cavePlan(seed,0,0),gates=addPassages(plan,0,0,seed);
  const from=plan.rooms[1],{x,y}=plan.rooms[4];
  assert.deepEqual([distances(plan,from,gates)(x,y),distances(plan,from,gates.slice(1))(x,y)],seed===6859426?[23,23]:[54,30])
 }
})
