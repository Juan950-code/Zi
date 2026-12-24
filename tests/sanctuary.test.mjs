import test from 'node:test';
import assert from 'node:assert/strict';
import {sanctuaryState,changeStage,nearAltar,shrineWalls,arenaInside,reserved} from '../src/sanctuary.mjs';
const world=()=>({farm:[],sites:[],floor:[],combat:{fallen:{},kills:{}}});
test('El altar exige invocación y permite un solo cofre después de la victoria',()=>{
 const s=sanctuaryState(world());
 assert.equal(changeStage(s,'quiet','claimed'),false);
 for(const next of ['calling','battle','reward','claimed'])assert.ok(changeStage(s,s.stage,next));
 assert.equal(changeStage(s,'reward','claimed'),false);
});
test('Una victoria anterior no vuelve a otorgar el Corazón',()=>{
 const z=world();z.combat.fallen.warden=-1;
 assert.equal(sanctuaryState(z).stage,'claimed');
});
test('Una granja anterior mantiene su posición y el santuario se desplaza una región de sierra',()=>{
 const z=world();z.farm.push({x:3220,y:268});
 const s=sanctuaryState(z);
 assert.equal(s.x,5920);assert.equal(z.farm[0].x,3220);
 assert.ok(reserved(s,{x:s.x-270,y:s.y,w:12,h:12}));
 assert.ok(!reserved(s,{x:3220,y:268,w:32,h:32}));
 z.farm=[];assert.deepEqual(sanctuaryState(JSON.parse(JSON.stringify(z))),s);
});
test('Entrada sur despejada, altar accesible y laterales sólidos',()=>{
 const s=sanctuaryState(world());
 const blocks=shrineWalls(s);
 const solid=(x,y)=>blocks.some(b=>Math.abs(x-b.x)<b.w/2+9&&Math.abs(y-b.y)<b.h/2+5);
 for(let y=220;y<510;y++)assert.ok(!solid(s.x,y));
 assert.ok(solid(s.x,160)&&solid(s.x-216,300)&&solid(s.x+216,300));
 const p={x:s.x,y:220};
 assert.ok(nearAltar(s,p)&&arenaInside(s,p));
 assert.ok(!nearAltar(s,s)&&!arenaInside(s,{x:s.x,y:480}));
});
