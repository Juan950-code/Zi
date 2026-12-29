import test from 'node:test';
import assert from 'node:assert/strict';
import {advanceWarden,beginAttack,chooseAttack,struck} from '../src/warden.mjs';
import {sanctuaryState,arenaInside,reserved} from '../src/sanctuary.mjs';
const s={x:3220,y:350},p={x:3320,y:350};
test('Distancia y alternancia de ataques',()=>{
 for(const [d,k] of [[52,'slam'],[172,'spines'],[315,'volley']]){
  assert.equal(chooseAttack(d),k);assert.notEqual(chooseAttack(d,k),k)
 }
});
test('Las líneas de púas golpean y dejan pasillos entre ellas en ambas fases',()=>{
 for(const hp of [280,140]){
  const f={hp};beginAttack(f,s,p,'spines');
  assert.equal(f.rays.length,hp===280?12:16);
  const gap=Math.PI/f.rays.length;
  assert.ok(struck(f.rays[0],p,80,120));
  assert.ok(!f.rays.some(r=>struck(r,{x:s.x+100*Math.cos(gap),y:s.y+100*Math.sin(gap)},22,130)));
  let hits=0;for(let i=0;i<175;i++)if(advanceWarden(f,{...s},p,.016,s).damage===24)hits++;
  assert.equal(hits,1);
 }
});
test('El golpe fija el objetivo, permite esquivar y solo daña una vez',()=>{
 for(const offset of [0,105]){
  const f={hp:280};beginAttack(f,s,p,'slam');let damage=0;
  for(let i=0;i<90;i++)damage+=advanceWarden(f,s,{...p,x:p.x+offset},.016,s).damage;
  assert.equal(damage,offset?0:29);
 }
});
test('Cada disparo apunta de nuevo, con tres o cinco disparos y fatiga tras el combo',()=>{
 for(const hp of [280,140]){
  const f={hp},aim={x:3550,y:350};beginAttack(f,s,aim,'volley');
  const angles=[];
  for(let i=0;i<550;i++){
   const step=advanceWarden(f,s,aim,.016,s);
   if(step.sound&&f.kind==='volley'&&f.balls.length){
    angles.push(f.balls.at(-1).dy);aim.y+=10
   }
   if(f.phase==='rest')break;
  }
  assert.equal(angles.length,hp===280?3:5);assert.ok(angles[1]>angles[0]);
  assert.equal(f.timer,hp===280?1.05:2.25);
 }
});
test('Una brasa rápida detecta el cruce y el fuego residual caduca',()=>{
 const f={hp:140,phase:'rest',timer:2,balls:[{x:p.x-17,y:p.y,dx:1,dy:0}],fires:[{...p,t:.1}]};
 assert.equal(advanceWarden(f,s,p,.08,s).damage,15);
 assert.equal(advanceWarden(f,s,p,.08,s).damage,0);
 assert.equal(f.balls.length+f.fires.length,0)
});
test('Migración del santuario con cofre pendiente, espacio reservado y granja al borde',()=>{
 const z={sanctuary:{x:3220,y:300,stage:'reward',found:true},farm:[{x:3630,y:210}],sites:[],combat:{kills:{warden:1},fallen:{warden:-1}}};
 const arena=sanctuaryState(z);assert.equal(arena.stage,'reward');assert.ok(arena.found);
 assert.ok(!reserved(arena,{x:3630,y:210,w:20,h:20}));
 assert.ok(arenaInside(arena,{x:arena.x+350,y:350}));
});
test('El Guardián diferencia las brasas del daño físico incluso con ataques solapados',()=>{
 const f={hp:280,phase:'rest',timer:1,fires:[{...p,t:1}]};
 assert.equal(advanceWarden(f,s,p,.016,s).damageType,'fire');
 f.balls=[{...p,dx:1,dy:0}];
 assert.equal(advanceWarden(f,s,p,.016,s).damageType,'fire');
 beginAttack(f,s,p,'slam');f.phase='release';
 assert.equal(advanceWarden(f,s,p,.016,s).damageType,'physical');
});
