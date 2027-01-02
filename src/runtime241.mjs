import {zsAtlas,zsSource} from './spriteEngine.mjs';
import {zsHeroSpec} from './pilot.mjs';
import {paint241} from './art241.mjs';

// Tiempos de la muestra aprobada. Los gestos toman el tiempo de la acción;
// nunca gobiernan las colisiones, la entrega de recursos o la invulnerabilidad.
const zs241Clips=[[8,1440],[10,720],[12,552],[12,240],[8,400],[8,220],
 [8,240],[16,1200],[16,1200],[12,900],[12,900],[32,2070]].map(([count,duration])=>
 Object.freeze({count,duration,starts:Object.freeze(Array.from({length:count},(_,i)=>i*duration/count))}));
export function zs241Clip(id){return zs241Clips[id-1]}
export function zs241Index(id,time,loop=false){
 const {count,duration}=zs241Clip(id);
 const ms=Math.max(0,time);
 return Math.min(count-1,Math.floor((loop?ms%duration:ms)*count/duration))
}
export const zs241Hurt=damage=>damage>=15?'B':'A';
export const zs241Vector=dir=>[Math.cos(dir*Math.PI/4),Math.sin(dir*Math.PI/4)].map(x=>Math.abs(x)<1e-9?0:x);
export function zs241Ground(zone,weather,cave,bank){
 if(cave)return 'dust';
 if(bank)return 'water';
 if(zone===3&&weather>=2)return 'snow';
 if(weather>=2)return 'water';
 return zone===0||zone===2?'leaves':'dust'
}
export function zs241Breath(fatigue,energy){
 return 1+Math.min(1,Math.max(0,fatigue,1-energy/100))*.68
}
export function zs241Lid(i){return [0,0,0,0,0,1,3,4,5,5,5,5][i]??0}
export function zs241Spark(i,dir,draw){
 if(i<7||i>9)return;
 const [u,v]=zs241Vector(dir);
 for(let j=-1;j<=1;j++){
  const x=Math.round(u*32+(v<-.5?17:0)+j*(5+3*(i-7)));
  const y=Math.round(-14+v*19-4*(i-6)-(j?0:4));
  draw(x-1,y-2,3,5,0xff9726);draw(x-2,y,5,1,0xfffcc6);draw(x,y-2,1,5,0xfffcc6)
 }
}
function zs241Steps(ctx,dir,id,i,terrain){
 if(terrain==='none'||terrain==='dust')return;
 const [dx,dy]=zs241Vector(dir),stride=id===2?5:6;
 const t=i%stride,foot=i>=stride?1:-1;
 const tones={leaves:['#35562b','#d6df59'],snow:['#a3d9ed','#f3ffff'],water:['#458ede','#aeffff'],dust:['#ba8459','#ffe5a6']};
 const [a,b]=tones[terrain]||tones.dust,wet=terrain==='water';
 function dot(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
 for(let j=0;j<(id===3?4:2);j++){
  const d=(id===3?9:6)+t*(id===3?3:2)+j;
  const side=foot*(5+(j%2?-1:1)*(3+t));
  const x=48-d*dx+dy*side;
  const y=57-d*dy*.55-dx*side*.35-(1+(j%3))*(wet?Math.min(t,5-t):t);
  if(t>3&&j%2)continue;
  dot(x,y,2,2,a);dot(x+(terrain==='leaves'?1:0),y-1,t<3?2:1,1,b);
  if(wet&&t<3)dot(x-1,y+3,4,1,b)
 }
}
// Los dos espacios de caché impiden que el visor sustituya el atlas que usa la partida.
export function zs241Frame(scene,id,i,dir,v,look,kit,item='',food='',terrain='dust',preview=false){
 const clip=zs241Clip(id);
 if(!clip||!Number.isInteger(i)||i<0||i>=clip.count||!Number.isInteger(dir)||dir<0||dir>7)
  throw new RangeError('Secuencia o dirección fuera de la hoja de movimiento');
 const store=preview?(scene.zs241Preview??=new Map()):(scene.zs241Live??=new Map());
 const gear=kit.slice();
 if(id===5||id===6||id===11)gear[5]='';
 const tag=[id,dir,v,look,item,food,terrain,...gear].join('|');
 let key=store.get(tag);
 if(key)store.delete(tag);
 else{
  const limit=preview?4:24;
  if(store.size>=limit){
   const [old,atlas]=store.entries().next().value;
   store.delete(old);scene.textures.remove(atlas)
  }
  key='zs241'+(preview?'View':'Body')+id+v+'_'+dir+'_'+(scene.zs241Seq=(scene.zs241Seq||0)+1);
  zsAtlas(scene,key,96,96,clip.count,(ctx,j)=>{
   paint241(ctx,id,j,dir,v,look,gear,item,food,terrain);
   if(!gear[12]&&(id===2||id===3))zs241Steps(ctx,dir,id,j,terrain)
  })
 }
 store.set(tag,key);
 return [key,String(i)]
}
export function zs241Show(img,id,i,dir,v,look,kit,item='',food='',terrain='dust'){
 const [key,frame]=zs241Frame(img.scene,id,i,dir,v,look,kit,item,food,terrain);
 if(img.texture.key!==key)img.setTexture(key,frame);
 else if(img.frame.name!==frame)img.setFrame(frame);
 const {size,x,y,scale}=zsHeroSpec;
 img.setPosition(0,0).setOrigin(x/size,y/size).setScale(scale).setRotation(0);
 img.zs242=null;img.zs241={id,v,i,dir,item,food,terrain}
}
// Una misma fase de zancada al pasar de andar a correr evita cambiar de pie de apoyo.
export function zs241Gait(state,next,ms,rate){
 const prev=state.mode;
 if(prev!==next){
  state.mode=next;state.age=0;
  if(!prev||!next)state.phase=0;
  state.from=prev
 }
 const age=state.age;
 state.age+=ms;
 const id=next+1,seq=zs241Clip(id);
 const i=Math.floor(state.phase*seq.count)%seq.count;
 state.phase=(state.phase+ms*(next?1:rate)/seq.duration)%1;
 if(next&&age<200){
  if(!state.from&&next===1)return [12,3+Math.floor(age/50)];
  if(next===2)return [12,10+(i+6)%12];
  if(i>=5&&i<=7)return [12,17+i]
 }
 if(!next&&state.from&&age<145)return [12,26+Math.floor(age/50)];
 return [id,i]
}
export function zs241Interaction(canvas,img,chest,i,kit,stationId){
 const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
 const scene=img.scene;
 const f=zsSource(scene,img.texture.key,img.frame.name);
 const custom=stationId&&!['chest','workbench'].includes(stationId)&&scene.textures.exists('v3'+stationId);
 const obj=custom?zsSource(scene,'v3'+stationId):zsSource(scene,chest?'zsChest':'zsBench',chest?zs241Lid(i):0);
 const dir=(img.zs242||img.zs241).dir,[u,v]=zs241Vector(dir);
 const sx=Math.round(u*(chest?43:60)),sy=Math.round(v*(chest?32:36));
 const x=76-Math.round(sx*.58),y=73-Math.round(sy*.45)-(chest?3:6);
 c.clearRect(0,0,152,96);
 const put=(p,a,b)=>c.drawImage(p.image,p.x,p.y,p.w,p.h,a,b,p.w,p.h);
 const ratio=custom?Math.min(1,(chest?56:76)/obj.w,(chest?48:64)/obj.h):1;
 const w=Math.round(obj.w*ratio),h=Math.round(obj.h*ratio);
 const station=()=>c.drawImage(obj.image,obj.x,obj.y,obj.w,obj.h,Math.round(x+sx-w/2),y+sy+(chest?4:14)-h,w,h);
 if(v<=.5)station();
 put(f,x-(f.w===128?64:48),y-(f.h===128?80:58));
 if(v>.5)station();
 if(!img.zs242&&!chest&&!kit[12])zs241Spark(i,dir,(px,py,w,h,color)=>{
  c.fillStyle='#'+color.toString(16);c.fillRect(x+px,y+py,w,h)
 })
}
