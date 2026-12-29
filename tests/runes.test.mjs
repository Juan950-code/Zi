import test from 'node:test';
import assert from 'node:assert/strict';
import {compassReading,packReason,unlockPack} from '../src/runes.mjs';
import {changePack} from '../src/kit.mjs';
test('La brújula respeta alcance, secretos y visitas',()=>{
 const read=(...f)=>compassReading(f,0,0);
 const point={x:320,y:0,r:{}};
 assert.equal(read(point).angle,0);
 assert.deepEqual(read({...point,x:321},{...point,x:10,r:{visited:true}},{...point,x:144,locked:true}),{secret:true,angle:null});
 assert.equal(read({...point,x:145,locked:true}).secret,false);
});
test('Expedición se recoge al límite y conserva todas las casillas',()=>{
 const slots=Array.from({length:40},(_,i)=>({i}));
 const z={packLevel:4,slots:[...slots]},w={stock:{expeditionPack:1}};
 assert.ok(unlockPack(z,w));assert.equal(z.slots.length,45);
 assert.deepEqual(z.slots.slice(0,40),slots);
 assert.equal(unlockPack(z,w),false);
 z.slots[44]={i:44};assert.equal(changePack(z,4),false);
});
test('Un pedido subterráneo bloquea duplicados',()=>{
 const work={stock:{},orders:[{k:'expeditionPack'}]};
 const z={packLevel:4,sites:[],caves:{a:{rooms:{b:{sites:[{work}]}}}}};
 assert.ok(packReason(z));work.orders=[];assert.equal(packReason(z),'');
});

import {compassGuide,lastEmber} from '../src/runes.mjs';
test('Última Ascua exige el coste, guarda los dos relojes y no reinicia al cambiar de amuleto',()=>{
 const z={},amulet={k:'runeCharm',life:11};
 assert.equal(lastEmber(z,20,5,5,amulet,80),false);
 amulet.life=12;
 assert.equal(lastEmber(z,20,6,5,amulet,80),false);
 assert.equal(lastEmber(z,20,5,5,amulet,80),true);
 assert.equal(amulet.life,0);
 const reload=JSON.parse(JSON.stringify(z));
 assert.equal(reload.emberShield,23);
 amulet.life=80;
 assert.equal(lastEmber(reload,619,5,9,amulet,80),false);
 assert.equal(lastEmber(reload,620,5,9,amulet,80),true);
 assert.equal(amulet.life,68)
});
test('Brújula de retorno y descenso solo orienta a accesos conocidos en alcance',()=>{
 const points=[{x:0,y:320,code:'up'},{x:32,y:0,code:'down'}];
 const guide=(mode,seen,y=0)=>compassGuide([{x:30,y:20,locked:true}],points,0,y,mode,()=>seen);
 assert.equal(guide(1,false).angle,Math.PI/2);
 assert.equal(guide(1,false,-1).angle,null);
 assert.equal(guide(2,false).angle,null);
 assert.equal(guide(2,true).angle,0);
 assert.equal(guide(2,true).distance,32);
 assert.equal(guide(0,false).secret,true)
});
