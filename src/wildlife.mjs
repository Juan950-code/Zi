import { care,stage } from './bonds.mjs';
import { decide,updateEnergy } from './behavior.mjs';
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

export function createFauna(scene,entities,faunaState,depthFor,blocked=()=>false,roster={},start=0){
 const saved=new Map(faunaState.filter(v=>v?.uid).map(v=>[v.uid,v]));
 const sectors=new Map(),animals=new Set(),prints=[];
 const tracks=scene.add.graphics().setDepth(1);
 let world={hour:8,resources:[],time:start};
 const live=new Map();
 function relocate(a,target){
  for(let i=0;i<40;i++){
   const radius=25+Math.floor(i/8)*14;
   const x=target.x+Math.cos(i*2.4)*radius,y=target.y+Math.sin(i*2.4)*radius;
   if(x>24&&y>82&&!blocked(x,y)&&world.penAt?.({x,y})===world.penAt?.(target)){a.x=x;a.y=y;return true}
  }
  return false;
 }
 function companion(a,p,player){
  const goal=p.order==='home'?p.home:player;
  const d=Math.hypot(goal.x-a.x,goal.y-a.y);
  if(p.order==='home'&&d<40)p.order='wait';
  if(p.order==='wait'||d<=45&&p.order==='follow')return {state:'idle',mode:0,dir:a.dir};
  return {state:'travel',mode:1,dir:Math.atan2(goal.y-a.y,goal.x-a.x)};
 }
 function adopt(p){
  const a=live.get(p.uid)||spawn(p.uid,p.id,p.x,p.y,{});
  a.think=0;
  a.box={l:22,r:8999980,t:78,b:5599980};
  if(p.born!=null&&p.x===p.home.x&&p.y===p.home.y&&!saved.has(p.uid))relocate(a,p.home);
  p.x=a.x;p.y=a.y;draw(a,0);
  return a;
 }
 function environment(context,dt){
  world=context;
  if(context.player)for(const p of Object.values(roster)){
   const a=live.get(p.uid);
   if(!p.tame){
    if(!a||Math.hypot(a.x-context.player.x,a.y-context.player.y)>165)p.away=true;
    if(a){p.x=a.x;p.y=a.y}
    continue;
   }
   care(p,world.time);
   const target=p.order==='home'?p.home:context.player;
   a.traveling=p.order!=='wait';
   const far=Math.hypot(target.x-a.x,target.y-a.y);
   if(p.order!=='wait'&&(far>480||a.stuck>3)&&world.penAt?.(a)===world.penAt?.(target)){
    if(relocate(a,target)){if(p.order==='home')p.order='wait';a.stuck=0;a.think=0}
   }
   p.x=a.x;p.y=a.y;draw(a,a.mode);
  }
  tracks.clear();
  for(let i=prints.length-1;i>=0;i--){
   const p=prints[i];p.life-=dt*(world.storm?3:1);
   if(p.life<=0){prints.splice(i,1);continue}
   tracks.fillStyle(0x412530,p.life*.085);
   for(const side of [-1,1]){
    const x=Math.round(p.x+side*3*Math.sin(p.dir)),y=Math.round(p.y-side*3*Math.cos(p.dir));
    tracks.fillRect(x,y,3,3);
    tracks.fillRect(x+Math.round(4*Math.cos(p.dir)),y+Math.round(4*Math.sin(p.dir)),2,2);
   }
  }
 }
 const serialize=({id,x,y,dir,energy,wait,phase,state,origin})=>({id,x,y,dir,energy,wait,phase,state,origin});
 const group=entities.register('wildlife',moveAnimal,serialize);
 function draw(a,mode){
  const frame=Math.floor(a.phase*4/Math.PI)%8;
  const pet=roster[a.uid],age=pet?.tame?stage(pet,world.time):2;
  if(a.age!==age||a.owned!==!!pet?.tame||a.frame!==frame||a.mode!==mode||a.pose!==a.state){
   paintAnimal(a.graphic,a.id,mode,frame,a.state,age,pet?.tame);a.age=age;a.owned=!!pet?.tame;a.pose=a.state;
   a.mode=mode;a.frame=frame;
  }
  const size=scales[a.id]*[.62,.82,1][age];
  const pose=a.state==='sleep'?.64:a.state==='eat'?.84+Math.sin(a.phase)*.09:1;
  a.graphic.setPosition(Math.round(a.x),Math.round(a.y)).setDepth(depthFor(a.y+(a.id==='butterfly'?25:0))).setScale(Math.cos(a.dir)<0?-size:size,size*pose);
 }
 function spawn(uid,id,x,y,box,legacy){
  if(live.has(uid))return live.get(uid);
  const old=saved.get(uid)??roster[uid]??legacy;
  const v=old?.id===id&&Number.isFinite(old.x)&&Number.isFinite(old.y)?old:null;
  const a={uid,id,x:v?.x??x,y:v?.y??y,dir:v?.dir??Math.random()*Math.PI*2,energy:v?.energy??1,wait:v?.wait??Math.random()*2,phase:v?.phase??Math.random()*6,box,graphic:scene.add.graphics()};
  if(!v&&id!=='butterfly'&&id!=='frog'){
   for(let i=0;i<24&&blocked(a.x,a.y);i++){
    a.x=box.l+((x+i*73)%(box.r-box.l));a.y=box.t+((y+i*43)%(box.b-box.t));
   }
  }
  a.origin=v?.origin??{x,y};a.state=v?.state??'idle';a.travel=0;a.think=0;
  live.set(uid,a);animals.add(a);group.add(uid,a);draw(a,0);return a;
 }
 home.forEach(([id,x,y],i)=>{
  const legacy=faunaState[i];
  spawn(id+'-'+i,id,x,y,id==='frog'?{l:40,r:206,t:444,b:541}:{l:26,r:874,t:85,b:535},legacy?.uid?null:legacy);
 });
 for(const p of Object.values(roster))if(p.tame)adopt(p);
 function enter(a,b,kind){
  const key=a+','+b;
  if(sectors.has(key))return;
  const box={l:a*450+32,r:a*450+418,t:b*280+(b?35:80),b:b*280+260};
  sectors.set(key,population(a,b,kind).map(p=>spawn(p.uid,p.id,p.x,p.y,box)));
 }
 function leave(key){
  for(const a of sectors.get(key)||[]){
   if(roster[a.uid]?.tame)continue;
   live.delete(a.uid);
   saved.delete(a.uid);saved.set(a.uid,serialize(a));animals.delete(a);group.remove(a.uid);
  }
  sectors.delete(key);
  while(saved.size>96)saved.delete(saved.keys().next().value);
 }
 function moveAnimal(a,dt,player){
  if(a.down||a.engaged)return;
  const {id,box}=a,pet=roster[a.uid];
  a.wait-=dt;a.think-=dt;
  if(a.think<=0||world.noise&&a.heard!==world.noise){
   const plan=pet?.tame?companion(a,pet,player):decide(a,player,world,animals);
   a.heard=world.noise;a.state=plan.state;a.intent=plan.mode;a.dir=plan.dir;a.think=.16;
  }
  updateEnergy(a,dt);
  let mode=a.intent;
  const flee=mode===3;
  if(mode===1||flee){
   const step=pet?.tame?dt*220:speeds[id]*dt*(flee?2.3:1);
   const goal=pet?.order==='home'?pet.home:player;
   const before=Math.hypot(a.x-goal.x,a.y-goal.y);
   let moved=false;
   for(const turn of [0,1.1,-1.1,Math.PI]){
    const x=a.x+Math.cos(a.dir+turn)*step,y=a.y+Math.sin(a.dir+turn)*step;
    if((x<box.l&&x<a.x)||(x>box.r&&x>a.x)||(y<box.t&&y<a.y)||(y>box.b&&y>a.y))continue;
    if(!pet?.tame&&['wolf','boar'].includes(id)&&world.penAt?.({x,y}))continue;
    if(id!=='butterfly'&&world.blockedPath?.(a,{x,y})&&!world.blockedPath(a,a))continue;
    if(id!=='butterfly'&&id!=='frog'&&blocked(x,y)&&!blocked(a.x,a.y))continue;
    a.x=x;a.y=y;a.dir+=turn;moved=true;break;
   }
   if(pet?.tame){
    a.stuck=Math.hypot(a.x-goal.x,a.y-goal.y)>=before-.01?(a.stuck||0)+dt:0;
    pet.x=a.x;pet.y=a.y;
   }
   if(!moved)mode=0;
   if(moved&&id!=='butterfly'&&id!=='frog'&&(a.travel+=step)>19){
    a.travel=0;
    prints.push({x:a.x,y:a.y,dir:a.dir,life:5});
    if(prints.length>96)prints.shift();
   }
   if(a.state==='walk'&&Math.random()<dt*.8){a.dir+=(Math.random()-.5)*1.8;a.wait=.8+Math.random()*2.5}
  }
  a.phase=(a.phase+dt*(id==='butterfly'?13:[2.6,8,4,14][mode]))%(Math.PI*2);
  draw(a,mode);
 }
 return {enter,leave,environment,adopt,live};
}
