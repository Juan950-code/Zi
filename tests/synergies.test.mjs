import test from 'node:test';
import assert from 'node:assert/strict';
import {synergyRows,discoverSets,depthFactor,lampFactor} from '../src/synergies.mjs';
const kit=['sonarPick','digGloves','mineLamp','explorerBoots','runeCharm','cape'];
test('Las combinaciones distinguen equipo funcional, mochila en uso, mina y luz',()=>{
 const rows=synergyRows(kit,true,true,true,true);
 assert.deepEqual(rows.map(r=>r.active),[true,true,true,false,true,true]);
 assert.equal(synergyRows(kit,false,true,true,true)[4].complete,false);
 assert.equal(synergyRows(kit,true,false,true,true)[2].active,false);
 assert.deepEqual(synergyRows(kit,true,true,false,false).map(r=>r.active),[true,false,false,false,false,true]);
 assert.equal(synergyRows(['heavyHammer','digGloves'],false,false,false,false)[3].active,true)
});
test('Previsualizar no descubre y cambiar de equipo no repite avisos',()=>{
 const z={};const read=keys=>synergyRows(keys,true,true,true,true,z.synergyHistory);
 read(kit);assert.equal(z.synergyHistory,undefined);
 assert.equal(discoverSets(z,read(kit)).length,5);
 const copy=structuredClone(z);
 assert.equal(discoverSets(copy,synergyRows([],false,false,false,false,copy.synergyHistory)).length,0);
 assert.equal(discoverSets(copy,synergyRows(kit,true,true,true,true,copy.synergyHistory)).length,0);
 assert.equal(copy.synergyHistory.length,5)
});
test('Ahorro multiplicativo y consumo normal sin equipo',()=>{
 assert.equal(depthFactor(true,true,true),.765);assert.equal(depthFactor(true,false,true),.85);
 assert.equal(depthFactor(false,true,true),1);assert.equal(depthFactor(true,true,false),.9);
 assert.equal(lampFactor(true,true),.9);assert.equal(lampFactor(false,true),1);
});
