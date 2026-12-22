import test from 'node:test';
import assert from 'node:assert/strict';
import {decide,updateEnergy} from '../src/behavior.mjs';
import {createEntities} from '../src/entities.mjs';
import {createFauna} from '../src/wildlife.mjs';

const animal=(id='deer',x=200)=>({id,x,y:150,origin:{x,y:150},uid:'b',dir:0,energy:.9,box:{l:0,t:0,r:600,b:500}});
const distant={x:800,y:700};
const day={resources:[],hour:9};
const plan=(a,w={},others=[],p=distant)=>decide(a,p,{...day,...w},others).state;
test('Busca comida, la ingiere y deja intacto el recurso',()=>{
 const a=animal(),bush=Object.freeze({type:'bush',active:true,x:310,y:150});
 a.energy=.2;
 assert.equal(plan(a,{resources:[bush]}),'forage');
 a.x=290;
 a.state=plan(a,{resources:[bush]});
 assert.equal(a.state,'eat');
 updateEnergy(a,4);assert.equal(a.energy,1);
 assert.notEqual(plan(a),'eat');
});
test('Descanso de criaturas diurnas y nocturnas',()=>{
 assert.equal(plan(animal(),{hour:22}),'sleep');
 assert.equal(plan(animal('ember'),{hour:12}),'sleep');
 assert.notEqual(plan(animal('wolf'),{hour:23}),'sleep');
});
test('Distingue carrera, ruido de impacto y pasos normales',()=>{
 const a=animal(),p={x:315,y:150};
 assert.equal(plan(a,{},[],p),'walk');
 assert.equal(plan(a,{running:true},[],p),'escape');
 assert.equal(plan(a,{noise:p}),'escape');
});
test('Una manada sigue al guía y mantiene separación',()=>{
 const a=animal(),lead={...animal('deer',350),uid:'a'};
 assert.equal(plan(a,{},[lead]),'follow');
 lead.x=215;assert.equal(plan(a,{},[lead]),'space');
});
test('Busca refugio y espera cerca del árbol durante una tormenta',()=>{
 const a=animal(),w={storm:true,resources:[{active:true,type:'tree',x:330,y:150}]};
 assert.equal(plan(a,w),'shelter');
 a.x=298;assert.equal(plan(a,w),'sheltered');
});
test('El jabalí vigila su zona y regresa si se aleja',()=>{
 const a=animal('boar');
 assert.equal(plan(a,{},[],{x:210,y:160}),'guard');
 a.x+=140;assert.equal(plan(a),'return');
});
test('Una presa reacciona al lobo incluso al dormir',()=>{
 assert.equal(plan(animal('sheep'),{hour:23},[animal('wolf',270)]),'escape');
});
test('Las huellas aparecen con el movimiento y se desvanecen',()=>{
 let marks=0;
 const g=new Proxy({},{get:(_,k)=>()=>{if(k==='fillRect')marks++;return g}});
 const other=new Proxy({},{get:()=>()=>other});
 let first=true;
 const scene={add:{graphics:()=>{if(first){first=false;return g}return other}}};
 const e=createEntities(),w=createFauna(scene,e,[],y=>y);
 const p={x:340,y:260};
 for(let i=0;i<7;i++){w.environment(day,.08);e.tick(80,{scrollX:0,scrollY:0,width:900,height:560},p)}
 assert.ok(marks>0);
 marks=0;w.environment(day,6);assert.equal(marks,0);
});
