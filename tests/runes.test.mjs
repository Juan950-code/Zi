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
