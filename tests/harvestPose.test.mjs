import assert from 'node:assert/strict';
import test from 'node:test';
import {zsJobs,zsCycles,zsContact,zsEnd,zsFrame} from '../src/spriteEngine.mjs';
import {zsShowBody,zsHeroSpec} from '../src/pilot.mjs';
import {paintHeroFrame,zsHeldPainter} from '../src/pilotHero.mjs';

test('Los tres ciclos conservan el impacto y el fin de la acción con independencia de los FPS',()=>{
 for(const [name,hit,end] of [['gather',520,780],['chop',525,840],['mine',500,800]]){
  const mode=zsJobs[name],clip=zsCycles[name];
  assert.equal(zsContact(mode),hit);
  assert.equal(zsEnd(mode),end);
  assert.deepEqual([clip.count,clip.starts[7],clip.duration],[12,hit,end]);
  for(const fps of [30,60])for(let t=0;t<end;t+=1000/fps)
   assert.equal(zsFrame(name,t,false)>=7,t>=hit)
 }
});
test('Escala y apoyo idénticos con y sin la espada, actuando y al volver al reposo',()=>{
 const scene={zsVariants:new Map()},img={
  scene,texture:{key:'motion'},frame:{name:0},
  setTexture(key,name){this.texture.key=key;return this.setFrame(name)},
  setFrame(name){this.frame.name=name;return this},
  setOrigin(x,y){this.anchor=[96*x,96*y];return this},
  setScale(scale){this.scale=scale;return this},setRotation(){return this}
 };
 assert.deepEqual([zsHeroSpec.width,zsHeroSpec.depth],[18,10]);
 for(let d=0;d<8;d++){
  for(const [name,tool] of [['idle','sword'],['gather',''],['mine','pickaxe'],['chop','axe'],['walk',''],['idle','sword']]){
   if(zsJobs[name])scene.zsVariants.set('zsWork'+d,[0,false,d,tool,name].join('|'));
   for(const t of zsCycles[name].starts){
    zsShowBody(img,0,[],tool==='sword',d,name,t,tool);
    assert.deepEqual(img.anchor,[48,58]);assert.equal(img.scale,1);
    assert.notEqual(img.texture.key,'motion');
    if(zsJobs[name])assert.equal(+img.frame.name,zsFrame(name,t))
   }
  }
 }
});
test('Las 8 orientaciones y 12 poses de trabajo conservan el pelo y las dos botas',()=>{
 const cases=[['chop','axe'],['mine','pickaxe'],['gather',''],['gather','sickle'],['gather','shovel'],['gather','knife'],['chop','heavyHammer'],['mine','sonarPick'],['mine','pickaxeLv7']];
 for(const [act,key] of cases)for(let d=0;d<8;d++)for(let i=0;i<12;i++){
  const boots=[];let hair=0;
  const ctx={save(){},restore(){},translate(){},scale(){},fillRect(x,y,w,h){
   if(this.fillStyle==='#dd7130')boots.push([x,y]);
   if(this.fillStyle==='#712f24'&&h===1)hair+=w*h
  }};
  const kit=[];if(i%2)kit[5]='shield';
  paintHeroFrame(ctx,act,d,i,0,kit,false,zsHeldPainter(key,act,kit),key);
  assert.equal(boots.length,2);
  assert.ok(boots.every(([x,y])=>y>=-6&&y<=-4));
  assert.equal(hair,96)
 }
});
