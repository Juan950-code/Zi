import test from 'node:test';
import assert from 'node:assert/strict';
import {exchangeChest,arrangeStorage} from '../src/storageUI.mjs';
const insert=(a,o)=>{
 if(!a.includes(null))return o.n;
 a[a.indexOf(null)]={...o};return 0
};
test('Intercambio local mantiene posición, nombre, contenido y devuelve el cofre',()=>{
 const slot={k:'silver',n:7,favorite:true},s={x:42,y:20,name:'Plata',k:'chest',slots:[slot]};
 const bag=[{k:'reinforcedChest',n:1}];
 assert.ok(exchangeChest(s,bag,insert));assert.equal(s.slots.length,30);
 assert.deepEqual([s.x,s.y,s.name,s.slots[0],bag[0].k],[42,20,'Plata',slot,'chest']);
 assert.ok(!exchangeChest(s,bag,insert))
});
test('Intercambio sin espacio o con favorita no consume la mejora',()=>{
 const s={k:'chest',slots:[]},bag=[{k:'reinforcedChest',n:2}];
 assert.ok(!exchangeChest(s,bag,insert));assert.equal(bag[0].n,2);
 bag[0].favorite=true;bag.push(null);assert.ok(!exchangeChest(s,bag,insert));
 assert.equal(s.k,'chest')
});
test('Ordenar conserva posiciones fijas y cantidades hasta con pilas excedidas',()=>{
 const a=[null,{n:6},{n:4},{n:76}];
 arrangeStorage(a,i=>i===1,(u,v)=>v.n-u.n,()=>1);
 assert.deepEqual(a,[{n:76},{n:6},{n:4},null])
});
