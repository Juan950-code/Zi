import test from 'node:test';
import assert from 'node:assert/strict';
import {rarityRank,rarityName,rarityBadge,rarityLabel} from '../src/rarity.mjs';
import {expeditionKeys} from '../src/plans.mjs';
import {ores} from '../src/mining.mjs';
import {implementsByKey} from '../src/implements.mjs';
test('Rarezas de expedición y minerales coherentes con el sondeo',()=>{
 assert.deepEqual(expeditionKeys.map(rarityRank),[1,1,1,2,2,2,3,3,4]);
 assert.deepEqual(ores.map(([k])=>rarityRank(k)),[0,0,0,1,2,2,3,4]);
 for(const {k,t} of Object.values(implementsByKey))assert.equal(rarityRank(k),[0,0,1,1,2,2,3,4][t]);
});
test('Insignias distinguibles y con texto alternativo. Las casillas vacías quedan libres',()=>{
 const keys=['stone','mineLamp','heavyHammer','mineCompass','expeditionPack'];
 assert.deepEqual(keys.map(rarityName),['Común','Especial','Raro','Épico','Legendario']);
 assert.equal(new Set(keys.map(k=>rarityBadge(k).match(/path d="([^"]+)"/)[1])).size,5);
 for(const k of keys)assert.ok(rarityLabel(k).includes('aria-label="'+rarityName(k)+'"'));
 assert.equal(rarityBadge(), '');assert.equal(rarityLabel(''),'');assert.equal(rarityRank('__proto__'),0);
});
