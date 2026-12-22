import { paintAnimal } from './faunaArt.mjs';

const habitats=[[],['cow','rabbit','sheep','chicken','butterfly'],['deer','squirrel','wolf','boar'],['sheep','wolf','rabbit']];
const speeds={deer:35,ember:40,rabbit:29,squirrel:24,frog:12,butterfly:18,cow:13,sheep:17,chicken:21,wolf:31,boar:20};
const scales={deer:2,ember:2,rabbit:1.5,squirrel:1.5,frog:1.5,butterfly:1.5,cow:2.5,sheep:2,chicken:1.5,wolf:2,boar:2};
const home=[['deer',350,260],['deer',760,330],['rabbit',250,350],['rabbit',520,470],['squirrel',160,260],['squirrel',680,190],['frog',105,490],['frog',185,520],['butterfly',440,210],['butterfly',790,390]];

// A separate seed keeps the terrain and resource distribution unchanged.
export function population(a,b,kind){
 let seed=(Math.imul(a+13,2654435761)^Math.imul(b+73,1597334677))>>>0;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const special=kind===2&&rand()<.05;
 const family=habitats[kind];
 return Array.from({length:kind===3?1:2},(_,i)=>{
  const id=special&&!i?'ember':family[Math.floor(rand()*family.length)];
  return {uid:a+','+b+':'+i,id,x:a*450+80+200*i+Math.floor(rand()*100),y:b*280+(id==="ember"?170:90)+Math.floor(rand()*(id==="ember"?60:150))};
 });
}

export function createFauna(scene,entities,faunaState,depthFor,blocked=()=>false){
 const saved=new Map(faunaState.filter(v=>v?.uid).map(v=>[v.uid,v]));
 const sectors=new Map();
 const serialize=({id,x,y,dir,energy,wait,phase})=>({id,x,y,dir,energy,wait,phase});
 const group=entities.register('wildlife',moveAnimal,serialize);
 function draw(a,mode){
  const frame=Math.floor(a.phase*4/Math.PI)%8;
  if(a.frame!==frame||a.mode!==mode){
   paintAnimal(a.graphic,a.id,mode,frame);
   a.mode=mode;a.frame=frame;
  }
  const size=scales[a.id];
  a.graphic.setPosition(Math.round(a.x),Math.round(a.y)).setDepth(depthFor(a.y+(a.id==='butterfly'?25:0))).setScale(Math.cos(a.dir)<0?-size:size,size);
 }
 function spawn(uid,id,x,y,box,legacy){
  const old=saved.get(uid)??legacy;
  const v=old?.id===id&&Number.isFinite(old.x)&&Number.isFinite(old.y)?old:null;
  const a={uid,id,x:v?.x??x,y:v?.y??y,dir:v?.dir??Math.random()*Math.PI*2,energy:v?.energy??1,wait:v?.wait??Math.random()*2,phase:v?.phase??Math.random()*6,box,graphic:scene.add.graphics()};
  if(!v&&id!=='butterfly'&&id!=='frog'){
   for(let i=0;i<24&&blocked(a.x,a.y);i++){
    a.x=box.l+((x+i*73)%(box.r-box.l));a.y=box.t+((y+i*43)%(box.b-box.t));
   }
  }
  group.add(uid,a);draw(a,0);return a;
 }
 home.forEach(([id,x,y],i)=>{
  const legacy=faunaState[i];
  spawn(id+'-'+i,id,x,y,id==='frog'?{l:40,r:206,t:444,b:541}:{l:26,r:874,t:85,b:535},legacy?.uid?null:legacy);
 });
 function enter(a,b,kind){
  const key=a+','+b;
  if(sectors.has(key))return;
  const box={l:a*450+32,r:a*450+418,t:b*280+(b?35:80),b:b*280+260};
  sectors.set(key,population(a,b,kind).map(p=>spawn(p.uid,p.id,p.x,p.y,box)));
 }
 function leave(key){
  for(const a of sectors.get(key)||[]){
   saved.delete(a.uid);saved.set(a.uid,serialize(a));group.remove(a.uid);
  }
  sectors.delete(key);
  while(saved.size>96)saved.delete(saved.keys().next().value);
 }
 function moveAnimal(a,dt,player){
  const {id,box}=a,dx=a.x-player.x,dy=a.y-player.y,d=Math.hypot(dx,dy);
  const shy=['deer','ember','rabbit','squirrel','frog','chicken'].includes(id);
  const flee=shy&&d<88,alert=!flee&&d<128&&id!=='butterfly';
  a.wait-=dt;
  if(flee){a.dir=Math.atan2(dy,dx);a.wait=0}
  if(alert)a.dir=Math.atan2(-dy,-dx);
  let mode=flee?3:alert?2:a.wait>0?0:1;
  if(mode===1||flee){
   const step=speeds[id]*dt*(flee?2.3:1);
   let moved=false;
   for(const turn of [0,1.1,-1.1,Math.PI]){
    const x=a.x+Math.cos(a.dir+turn)*step,y=a.y+Math.sin(a.dir+turn)*step;
    if((x<box.l&&x<a.x)||(x>box.r&&x>a.x)||(y<box.t&&y<a.y)||(y>box.b&&y>a.y))continue;
    if(id!=='butterfly'&&id!=='frog'&&blocked(x,y)&&!blocked(a.x,a.y))continue;
    a.x=x;a.y=y;a.dir+=turn;moved=true;break;
   }
   if(!moved)mode=0;
   if(!flee&&Math.random()<dt*.8){a.dir+=(Math.random()-.5)*1.8;a.wait=.8+Math.random()*2.5}
  }
  a.phase=(a.phase+dt*(id==='butterfly'?13:[2.6,8,4,14][mode]))%(Math.PI*2);
  draw(a,mode);
 }
 return {enter,leave};
}
