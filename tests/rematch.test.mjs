import test from 'node:test';
import assert from 'node:assert/strict';
import {recall,retreat,altarLoot,changeStage} from '../src/sanctuary.mjs';
import {foes} from '../src/combat.mjs';
const previous=()=>({sanctuary:{stage:'claimed'},combat:{life:{warden:0,wolf:10},fallen:{warden:-1,shade:180},kills:{warden:1}}});
test('Reiniciar solo al Guardián de una partida anterior',()=>{
 const z=previous();assert.ok(recall(z));assert.ok(!recall(z));
 assert.deepEqual(z.combat.life,{wolf:10});assert.deepEqual(z.combat.fallen,{shade:180});
 assert.equal(z.combat.kills.warden,1);
});
test('Primera victoria, cofre pendiente y revancha al recargar',()=>{
 const z=previous(),loot=foes.warden[7];z.sanctuary.stage='reward';
 assert.ok(!recall(z));assert.equal(altarLoot(z.sanctuary,loot).flameHeart,1);
 assert.ok(changeStage(z.sanctuary,'reward','claimed'));assert.ok(recall(z));
 const s=JSON.parse(JSON.stringify(z.sanctuary));
 assert.ok(changeStage(s,'calling','battle'));assert.ok(changeStage(s,'battle','reward'));
 assert.deepEqual(altarLoot(s,loot),{cinderShard:8});
 assert.ok(changeStage(s,'reward','claimed'));assert.ok(!changeStage(s,'reward','claimed'));
 assert.equal(loot.flameHeart,1)
});
test('Retirarse o caer permite volver a invocar sin desbloquear otro cofre',()=>{
 for(const stage of ['calling','battle']){
  const z=previous();recall(z);z.sanctuary.stage=stage;z.combat.life.warden=41;
  assert.ok(retreat(z));assert.equal(z.sanctuary.stage,'claimed');
  assert.equal(z.combat.fallen.warden,-1);assert.ok(recall(z));
  assert.equal(z.combat.life.warden,undefined);
 }
});
