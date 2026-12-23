import test from 'node:test';
import assert from 'node:assert/strict';
import {hostile,advanceCombat,encounter,defend,foes} from '../src/combat.mjs';
const wolf={id:'wolf',uid:'w',x:0,y:0},player={x:40,y:0};
test('No se ataca a compañeros ni fauna pacífica',()=>{
 assert.equal(hostile(wolf,{w:{tame:true}}),false);
 assert.equal(hostile(wolf,{}),true);
 assert.equal(hostile({id:'deer'},{}),false);
});
test('Una persecución acaba al perder la pista',()=>{
 const f=encounter('wolf');
 for(const [x,action] of [[120,'chase'],[270,'chase'],[320,'idle'],[270,'idle']])
  assert.equal(advanceCombat(f,wolf,{x,y:0},.1,false).action,action);
});
test('El aviso fija el blanco y permite esquivar caminando',()=>{
 const f=encounter('wolf');
 assert.equal(advanceCombat(f,wolf,player,.1,false).action,'warn');
 assert.equal(advanceCombat(f,wolf,{x:90,y:0},.7,false).connect,false);
 assert.equal(advanceCombat(f,wolf,player,.1,false).action,'recover');
});
test('Los corrales anulan un ataque en curso',()=>{
 const f=encounter('boar'),boar={...wolf,id:'boar'};
 advanceCombat(f,boar,player,.1,false);
 assert.equal(advanceCombat(f,boar,player,1,true).action,'idle');
});
test('Bloqueo preciso, esquiva, agotamiento y armadura',()=>{
 assert.equal(defend(20,true,.1,0,false,12).damage,0);
 assert.equal(defend(20,true,.5,0,false,12).damage,5);
 assert.equal(defend(20,true,.1,0,false,0).damage,20);
 assert.equal(defend(20,false,0,.1,false,0).damage,0);
 assert.equal(defend(20,false,0,0,true,0).damage,13);
});
test('El Guardián acelera al perder media vida',()=>{
 const f=encounter('warden');f.hp/=2;
 advanceCombat(f,{...wolf,id:'warden'},player,.1,false);
 assert.ok(f.timer<foes.warden[5]);
 assert.ok(advanceCombat(f,{...wolf,id:'warden'},player,1,false).connect);
});
