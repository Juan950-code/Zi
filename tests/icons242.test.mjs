import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {zs242Icons,zs242Held} from '../src/icons242.mjs';
import {zsHeldPainter,zsUseHeld242} from '../src/pilotHero.mjs';
import {paint241} from '../src/art241.mjs';
import {choices242} from '../src/choices242.mjs';
import {implementsByKey,technicalTools} from '../src/implements.mjs';
import {work242} from '../src/work242.mjs';
import {task242} from '../src/tasks.mjs';
import {metal} from '../src/metal.mjs';

const tools=[...Object.values(implementsByKey),...Object.values(technicalTools)];
const workKeys=['axe','pickaxe','shovel','hammer','sickle','knife','rod','sonarPick','heavyHammer','perfect'];

// Lienzo entero comparable en Node. Cada celda registra el último color aplicado.
function grid(n){
 const pixels=new Uint32Array(n*n),stack=[];
 let x0=0,y0=0,sx=1,sy=1;
 return {
  pixels,
  save(){stack.push([x0,y0,sx,sy,this.fillStyle])},
  restore(){[x0,y0,sx,sy,this.fillStyle]=stack.pop()},
  scale(x,y){sx*=x;sy*=y},
  translate(x,y){x0+=sx*x;y0+=sy*y},
  fillRect(x,y,w,h){
   x=x0+sx*x;y=y0+sy*y;w*=sx;h*=sy;
   if(w<0){x+=w;w=-w}
   if(!Number.isInteger(x)||!Number.isInteger(y)||!Number.isInteger(w)||!Number.isInteger(h)||x<0||y<0||x+w>n||y+h>n)throw Error('Píxel fuera de la cuadrícula');
   const value=Number.parseInt(this.fillStyle.slice(1),16);
   for(let j=y;j<y+h;j++)pixels.fill(value,j*n+x,j*n+x+w)
  }
 }
}
function stamp(hash,ctx){hash.update(ctx.pixels.join(',')).update(';')}
function useTool(key,i,dir,chipped){
 const ctx=grid(128),kit=[];
 kit[16]=chipped;
 const draw=key==='rod'?task242:work242;
 const pose=draw(ctx,key,5,choices242[key],i,dir,0,kit);
 return {ctx,pose}
}

test('Las 67 fichas aprobadas alimentan el registro gráfico y los fondos CSS',()=>{
 const old=globalThis.document,art={},props=new Map(),sheets=[];
 let count=0;
 globalThis.document={
  createElement(tag){
   if(tag==='style')return {textContent:''};
   const ctx=grid(48),url='data:image/png;base64,'+(++count);
   return {getContext:()=>ctx,toDataURL:()=>url}
  },
  documentElement:{style:{setProperty:(k,v)=>props.set(k,v)}},
  head:{append:sheet=>sheets.push(sheet.textContent)}
 };
 try{zs242Icons(art)}
 finally{
  if(old===undefined)delete globalThis.document;
  else globalThis.document=old
 }
 const keys=[...tools.map(t=>t.k),'net','bucket','milk','shears','sword','spear','bow','fists','shield'];
 assert.equal(keys.length,67);
 assert.equal(Object.keys(art).length,keys.length);
 const digest=createHash('sha256');
 for(const key of keys){
  const c=art[key],ctx=c.getContext('2d');
  assert.deepEqual([c.width,c.height,ctx.imageSmoothingEnabled],[48,48,false],key);
  assert.ok(ctx.pixels.some(Boolean),key);
  assert.equal(props.get('--px-'+key),'url('+c.toDataURL()+')');
  assert.ok(sheets[0].includes('.px.px-'+key+'{background-image:var(--px-'+key+')!important}'));
  stamp(digest,ctx)
 }
 // Huella calculada sobre los generadores originales del Taller ZS.2.4.2.
 assert.equal(digest.digest('hex'),'a584602318672d6ddff6927227e08938acf36beafaf7da165707d373f1cdc1c6');
 const equipped=grid(96),expected=grid(96);
 zsHeldPainter('axe','idle',[])(equipped,48,48,-.99,3);
 metal(expected,'axe',0,'B',48,48,-.99,0);
 assert.deepEqual(equipped.pixels,expected.pixels)
});

test('El desgaste solo altera el metal, con igual silueta, giro y punto de contacto',()=>{
 const chipped=[];chipped[16]=true;
 for(const o of tools){
  const key=o.exclusive?o.k:o.f;
  for(const [action,angle] of [['idle',-.99],['walk',-.7],['run',-.99],['stow',1.24]]){
   const a=grid(96),b=grid(96),c=grid(96);
   const tip=zs242Held(o.k,action)(a,48,48,angle,7);
   const worn=zs242Held(o.k,action,chipped)(b,48,48,angle,7);
   metal(c,key,o.t,choices242[key],48,48,angle,0);
   assert.deepEqual(a.pixels,c.pixels,o.k);
   assert.deepEqual(worn,tip);
   assert.ok(a.pixels[48*96+48],o.k);
   let changes=0;
   for(let j=0;j<a.pixels.length;j++)if(a.pixels[j]!==b.pixels[j]){
    assert.ok(a.pixels[j]);assert.equal(b.pixels[j],0x191326);changes++
   }
   assert.ok(changes>=2&&changes<=6,o.k+' '+action+' '+changes)
  }
 }
});

test('Los ocho rumbos conservan el tamaño, las dos manos y las poses al sacar y guardar',()=>{
 zsUseHeld242(zs242Held);
 for(const item of ['axe','pickaxe','shovel','hammer','sickle','knife','rod','sonarPick','heavyHammer','net','bucket','shears','spear','bow','shield','sword']){
  for(const [id,n] of [[1,8],[2,10],[3,12],[12,6]])for(let i=0;i<n;i++)for(let d=0;d<8;d++){
   const c=grid(96);
   paint241(c,id,id===12?22+i:i,d,'B',0,[],item);
   if(id===12){
    const drawn=grid(96);
    paint241(drawn,id,9-i,d,'B',0,[],item);
    assert.deepEqual(c.pixels,drawn.pixels,item)
   }
  }
 }
 for(const item of ['net','bucket','shears','spear','bow','shield']){
  const ctx=grid(96);
  zsHeldPainter(item,'walk')(ctx,48,48,0,2);
  assert.ok(ctx.pixels.some(Boolean),item);
  assert.ok(ctx.pixels.slice(48*96+45,48*96+52).some(Boolean),item)
 }
 // En reposo el segundo puño cubre el asta o la cuerda, incluso al reflejar.
 for(const item of ['spear','bow'])for(let d=0;d<8;d++){
  const ctx=grid(96),side=d%4===0,mirror=d>=3&&d<=5;
  const x=side?8:d%2?11:12,spacing=item==='bow'?8:11;
  const a=item==='bow'?-.65:side?-.22:-.34;
  const col=u=>mirror?47-u:48+u;
  paint241(ctx,1,0,d,'B',0,[],item);
  for(const offset of [0,spacing]){
   const u=col(x-Math.round(offset*Math.cos(a))),v=44-Math.round(offset*Math.sin(a));
   assert.equal(ctx.pixels[v*96+u],0xffc58a,item+' '+d)
  }
 }
 assert.equal(zsHeldPainter('fists','idle'),null);
 assert.equal(zsHeldPainter('sword','run'),null);
 assert.equal(zs242Held('axe','chop'),null)
});

test('El patrón sin desgaste coincide con el Taller y la muesca no mueve los agarres',()=>{
 const digest=createHash('sha256');
 for(const key of workKeys)for(let d=0;d<8;d++)for(const i of [4,7,9]){
  const {ctx,pose}=useTool(key,i,d,false);
  stamp(digest,ctx);
  const worn=useTool(key,i,d,true);
  assert.deepEqual(worn.pose,pose,key);
  if(i===7)assert.notDeepEqual(ctx.pixels,worn.ctx.pixels,key)
 }
 // Muestras externas a la integración. Anticipación, impacto y retirada en ocho rumbos.
 assert.equal(digest.digest('hex'),'e62ff1759853bd1d87b2595ccab206f81ab719e0831a8937269ad9accfe4450f')
});
