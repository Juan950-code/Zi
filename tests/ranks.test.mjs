import test from 'node:test';
import assert from 'node:assert/strict';
import {prepareRanks,summonRank,nextHealth,rankVictory,altarLoot,retreat,changeStage} from '../src/sanctuary.mjs';
import {beginAttack} from '../src/warden.mjs';
import {foes} from '../src/combat.mjs';
function game(stage='quiet'){
 const z={sanctuary:{stage},combat:{life:{},fallen:{},kills:{}}};
 prepareRanks(z);return z;
}
for(const [i,base,step,loot] of [[0,500,100,5],[1,750,150,8],[2,1000,200,12],[3,1500,300,18]]){
 test('Progresión, límite, furia y cofre de nivel '+i,()=>{
  const z=game(),s=z.sanctuary;
  for(let n=0;n<8;n++){
   assert.ok(summonRank(z,i));assert.equal(s.maximum,base+step*Math.min(n,5));
   assert.ok(!summonRank(z,0));assert.ok(changeStage(s,'calling','battle'));
   for(const extra of [1,0]){
    const f={max:s.maximum,hp:s.maximum/2+extra};
    beginAttack(f,{x:0,y:0},{x:100,y:0},'spines');assert.equal(f.rays.length,extra?12:16);
   }
   assert.ok(rankVictory(s));assert.ok(!rankVictory(s));assert.ok(!summonRank(z,i));
   const chest=altarLoot(s,foes.warden[7]);
   assert.equal(chest.cinderShard,loot);assert.equal(chest.flameHeart,n?undefined:1);
   assert.ok(changeStage(s,'reward','claimed'));
  }
  assert.equal(s.wins[i],8);assert.equal(s.wins[(i+1)%4],0);
 });
}
test('Retirada y cambio de dificultad sin ganar ni perder progreso',()=>{
 const z=game('claimed');z.sanctuary.wins[3]=3;
 assert.ok(summonRank(z,3));assert.ok(retreat(z));assert.ok(summonRank(z,1));
 assert.equal(z.sanctuary.maximum,750);assert.equal(nextHealth(z.sanctuary,3),2400);
});
test('La partida anterior conserva victoria, vida y botín sin contaminar las dificultades',()=>{
 const z={sanctuary:{stage:'battle',rematch:true},combat:{life:{warden:95},kills:{warden:2},fallen:{}}};
 prepareRanks(z);const s=z.sanctuary;assert.equal(s.maximum,280);assert.equal(z.combat.life.warden,95);
 assert.ok(rankVictory(s));prepareRanks(z);assert.equal(s.legacyWins,3);
 assert.deepEqual(s.wins,[0,0,0,0]);assert.deepEqual(altarLoot(s,foes.warden[7]),{cinderShard:8});
});
