import test from 'node:test';
import assert from 'node:assert/strict';
import { bond,feed,compatible,breed,stage,care,favorites,visits } from '../src/bonds.mjs';
import { createEntities } from '../src/entities.mjs';
import { createFauna } from '../src/wildlife.mjs';
const yes=()=>true;
const animal=(uid='rabbit-2',x=100)=>({...bond({uid,id:'rabbit',x,y:200},0),tame:true,joy:90,full:90,order:'wait'});
test('Cada especie exige su alimento y encuentros separados',()=>{
 for(const [id,[,key]] of Object.entries(favorites)){
  const p=bond({id,uid:'x',x:100,y:200},0);
  assert.equal(feed(p,0,()=>false),false);
  assert.equal(p.trust,0);
  for(let i=0;i<visits(id);i++){
   p.away=true;
   assert.ok(feed(p,20*i,c=>c[key]===1));
   if(!p.tame){
    assert.equal(feed(p,20*i+16,yes),false);
    p.away=true;
    assert.equal(feed(p,20*i+2,yes),false);
   }
  }
  assert.ok(p.tame);
 }
});
test('La crianza consume dos raciones, exige recuperación y evita familiares directos',()=>{
 const a=animal(),b=animal('rabbit-3',170);
 assert.equal(breed(a,b,0,'young-1',()=>false),null);
 const child=breed(a,b,0,'young-1',cost=>cost.berries===2);
 assert.ok(child);assert.equal(compatible(a,b,1),false);
 assert.deepEqual([0,119,120,299,300].map(t=>stage(child,t)),[0,0,1,1,2]);
 assert.equal(compatible(child,a,301),false);
 assert.equal(compatible(child,{...child,uid:'young-2'},301),false);
 assert.equal(compatible(a,b,301),true);
 assert.equal(compatible(a,{...b,id:'cow'},301),false);
 assert.equal(compatible(a,{...b,x:500},301),false);
});
test('El cuidado usa tiempo de juego y permite recuperar salud',()=>{
 const p=animal();care(p,1000);const health=p.health;
 assert.ok(health<100);assert.equal(p.full,0);
 feed(p,1000,yes);assert.ok(p.health>health);
});
const graphic=new Proxy({},{get:()=>()=>graphic});
const scene={add:{graphics:()=>graphic}};
test('Un animal registrado no se duplica al salir, volver y recargar',()=>{
 const e=createEntities(),roster={};
 const w=createFauna(scene,e,[],y=>y,()=>false,roster);
 w.enter(2,0,1);
 const a=w.live.get('2,0:0'),p=roster[a.uid]={...bond(a,0),tame:true,order:'follow',name:'Luna'};
 w.adopt(p);w.leave('2,0');assert.equal(e.count(),11);
 w.environment({time:1,player:{x:2400,y:200}},.05);
 assert.ok(p.x>2300);
 w.enter(2,0,1);assert.equal(e.count(),12);
 const saved=JSON.parse(JSON.stringify(roster));
 const e2=createEntities(),next=createFauna(scene,e2,e.snapshot('wildlife'),y=>y,()=>false,saved,1);
 next.enter(2,0,1);assert.equal(e2.count(),12);
 assert.equal(next.live.get(a.uid).x,p.x);
 saved[a.uid].order='home';next.environment({time:2,player:{x:2400,y:200}},.05);
 assert.equal(saved[a.uid].order,'wait');
 assert.ok(Math.abs(saved[a.uid].x-p.home.x)<45);
});
test('El jugador debe salir del radio antes de ganar más confianza',()=>{
 const e=createEntities(),p=animal(),w=createFauna(scene,e,[],y=>y,()=>false,{[p.uid]:p});
 p.tame=false;p.away=false;
 w.environment({time:20,player:{x:p.x,y:p.y}},.04);assert.equal(p.away,false);
 w.environment({time:21,player:{x:650,y:500}},.04);assert.equal(p.away,true);
});
