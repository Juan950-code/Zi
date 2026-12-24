import test from 'node:test';
import assert from 'node:assert/strict';
import {octant,effectLimit,elementColor} from '../src/combatVisuals.mjs';
import {bakeHero} from '../src/animations.mjs';
test('Ocho direcciones con seis poses de ataque, sin sustituir los fotogramas anteriores',()=>{
 const frames=new Set();
 const context=new Proxy({},{get:()=>()=>{}});
 bakeHero({textures:{createCanvas:(k,w,h)=>({context,add(id,src,x,y,a,b){
  assert.ok(!frames.has(id)&&x+a<=w&&y+b<=h);
  frames.add(id);
 },refresh(){}})}});
 for(let i=0;i<8;i++){
  assert.equal(octant(i*Math.PI/4-2*Math.PI),i);
  for(let j=0;j<6;j++)assert.ok(frames.has(224+8*i+j));
 }
 assert.ok(frames.has(201));
});
test('Las tres calidades limitan partículas y las amenazas se diferencian por color',()=>{
 assert.deepEqual([0,1,2].map(effectLimit),[18,46,90]);
 assert.equal(new Set(['wolf','shade','warden'].map(elementColor)).size,3);
});
