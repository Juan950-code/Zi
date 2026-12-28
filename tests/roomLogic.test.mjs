import test from 'node:test';
import assert from 'node:assert/strict';
import {roomPanel} from '../src/roomLogic.mjs';
function mock(){
 const noop=()=>{};
 let buttons=[],html='';
 const ctx={
  seed:0,clock:10,level:2,hp:40,bag:{wood:40,stone:40,iron:10,ironBar:20},z:{},
  close:noop,save:noop,icon:()=>'',notify:noop,heal:n=>ctx.hp+=n,
  unseal:()=>ctx.opened=true,openSite:s=>ctx.station=s,
  names:new Proxy({},{get:(obj,k)=>k}),
  can:c=>Object.entries(c).every(([k,n])=>ctx.bag[k]>=n),
  pay:c=>{if(!ctx.can(c))return false;for(const [k,n] of Object.entries(c))ctx.bag[k]-=n;return true},
  B:(name,fn,style,disabled)=>{buttons.push({name,fn,disabled});return name},
  page:(t,s)=>html=s
 };
 return {ctx,show:(type,r)=>{buttons=[];roomPanel(type,r,ctx);return html},
  button:text=>{const b=buttons.find(o=>o.name.includes(text));assert.ok(b,text);return b},
  press(text){const b=this.button(text);assert.ok(!b.disabled);buttons=[];b.fn();return html}}
}
test('Las cinco restauraciones descuentan recursos solo una vez y conservan el sitio',()=>{
 const m=mock();
 for(const [t,durations] of [['camp',[10,20]],['forge',[30,35,45]]]){
  const r={};
  m.show(t,r);
  for(const d of durations){
   const b=m.button('Restaurar · '+d+' s');
   m.press(b.name);b.fn();
   const site=r.sites.at(-1);
   assert.equal(site.remaining,d);
   site.remaining=0;
   m.show(t,r);m.press('Usar '+site.k);assert.equal(m.ctx.station,site);
   m.show(t,r)
  }
  assert.equal(r.sites.length,durations.length)
 }
 assert.deepEqual(m.ctx.bag,{wood:27,stone:10,iron:6,ironBar:7})
});
test('Biblioteca, orden del sello, error y progreso al reabrir',()=>{
 const m=mock(),r={};
 m.show('library',{});m.press('Memorizar');assert.equal(m.ctx.z.mineClue,true);
 assert.match(m.show('seal',r),/anillo/);
 m.press('Triángulo');assert.equal(r.step,0);
 m.press('Círculo');m.show('seal',r);m.press('Triángulo');m.press('Rombo');
 assert.ok(r.solved&&m.ctx.opened)
});
test('El santuario y el altar secreto comparten el límite de una bendición',()=>{
 for(const [i,label] of ['Luz ancestral','Fuerza','Fortuna','Resistencia','Vitalidad'].entries()){
  const m=mock(),r={};
  m.show('shrine',r);for(const side of ['Centro','Derecha','Izquierda'])m.press(side);
  assert.ok(r.solved);m.press(label);
  assert.deepEqual(m.ctx.z.blessing,{id:i,until:10+[300,240,180,300,0][i]});
  if(i===4)assert.equal(m.ctx.hp,70);
  m.show('sanctum',{});assert.ok(m.button(label).disabled);
  m.ctx.clock=310;m.show('sanctum',{});assert.ok(!m.button(label).disabled)
 }
});
test('El almacén tiene una palanca y el depósito consume solo una piedra',()=>{
 const m=mock(),r={};
 m.show('store',r);m.press('Barriles');assert.ok(!r.solved);m.press('Cajas');assert.ok(r.solved);
 const d={};m.show('depot',d);const b=m.button('Colocar piedra');m.press('Colocar piedra');b.fn();
 assert.equal(m.ctx.bag.stone,39);assert.ok(d.solved)
});
test('La geoda conserva el sobrante y el descanso no se acumula',()=>{
 const m=mock(),r={};
 m.ctx.loot=items=>r.stock=items.silver===3?{silver:1}:{};
 m.show('crystal',r);assert.match(m.press('Recoger'),/Mochila llena/);
 assert.match(m.show('crystal',r),/silver ×1/);m.press('Recoger');
 assert.match(m.show('crystal',r),/Ya recogiste/);
 m.show('camp',{});m.press('Descansar');assert.equal(m.ctx.hp,55);
 assert.ok(m.button('Descanso en').disabled)
});
