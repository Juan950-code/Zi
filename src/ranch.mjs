export const builds={
 fence:['Cerca de madera',{wood:1}],wall:['Muro de piedra',{stone:2}],
 gate:['Puerta',{wood:2,fiber:1}],barn:['Establo',{wood:8,stone:3}],
 coop:['Gallinero',{wood:5,fiber:3}],trough:['Comedero',{wood:2}],
 basin:['Bebedero',{stone:3}],silo:['Silo de forraje',{wood:5,fiber:2}]
};
export const ranchNames={bucket:'Cubeta',shears:'Tijeras de esquilar',milk:'Leche',egg:'Huevo',wool:'Lana',compost:'Abono',omelet:'Tortilla',custard:'Flan de bayas',fodder:'Forraje',water:'Agua'};
export const stock={chicken:['coop','egg'],cow:['barn','milk','bucket'],sheep:['barn','wool','shears']};
export const cell=p=>Math.floor(p.x/32)+','+Math.floor(p.y/32);
export const partKey=p=>p.x+','+p.y;
export function farmBox(p){
 const w=p.axis==='v'?6:p.axis?32:24,h=p.axis==='h'?6:p.axis?32:20;
 return {x:p.x-w/2,y:p.y-h/2,w,h};
}
export function planLine(k,from,to){
 if(!['gate','wall','fence'].includes(k))return [{k,x:Math.floor(to.x/32)*32+16,y:Math.floor(to.y/32)*32+16,n:0}];
 const snap=n=>Math.round(n/32)*32;
 let x=snap(from.x),y=snap(from.y),dx=snap(to.x)-x,dy=snap(to.y)-y;
 if(k==='gate'||(!dx&&!dy)){
  const vertical=Math.abs(to.x-snap(to.x))<Math.abs(to.y-snap(to.y));
  return [{k,axis:vertical?'v':'h',x:vertical?snap(to.x):Math.floor(to.x/32)*32+16,y:vertical?Math.floor(to.y/32)*32+16:snap(to.y)}];
 }
 const v=Math.abs(dy)>Math.abs(dx),span=v?dy:dx;
 return Array.from({length:Math.abs(span)/32},(_,i)=>{
  const d=Math.sign(span)*(16+32*i);
  return {k,axis:v?'v':'h',x:x+(v?0:d),y:y+(v?d:0)};
 });
}
export function price(k,n){
 return Object.fromEntries(Object.entries(builds[k][1]).map(([id,qty])=>[id,qty*n]));
}
// Traverse cells through open edges. Only bounded components are pastures.
export function enclosures(parts){
 const walls=new Set(parts.filter(p=>p.axis&&!p.open).map(partKey));
 const zones=new Map(),outside=new Set(),pens=[];
 function scan(i,j){
  const key=i+','+j;
  if(outside.has(key)||zones.has(key))return;
  const queue=[[i,j]],seen=new Set([key]);let escaped=false;
  for(let n=0;n<queue.length&&!escaped;n++){
   const [x,y]=queue[n];
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    if(walls.has((x*32+16+16*dx)+','+(y*32+16+16*dy)))continue;
    const next=(x+dx)+','+(y+dy);
    if(outside.has(next)||(!seen.has(next)&&seen.size>=1024)){escaped=true;break}
    if(!seen.has(next)){seen.add(next);queue.push([x+dx,y+dy])}
   }
  }
  if(escaped){for(const c of seen)outside.add(c);return}
  const pen={cells:seen,items:[],number:pens.length+1};
  pens.push(pen);for(const c of seen)zones.set(c,pen);
 }
 for(const p of parts)if(p.axis&&!p.open){
  const x=Math.floor(p.x/32),y=Math.floor(p.y/32);
  scan(x,y);scan(x-(p.axis==='v'?1:0),y-(p.axis==='h'?1:0));
 }
 for(const p of parts)if(!p.axis)zones.get(cell(p))?.items.push(p);
 return {pens,at:p=>zones.get(cell(p))};
}
export function ranchTick(layout,pets,dt){
 for(const p of pets){
  if(!stock[p.id]||!p.tame||p.order!=='wait')continue;
  const pen=layout.at(p);if(!pen)continue;
  const [home]=stock[p.id];
  const find=k=>pen.items.find(o=>o.k===k&&o.n>0);
  const feeder=pen.items.find(o=>o.k==='trough'),water=find('basin');
  if(!feeder||!pen.items.some(o=>o.k===home))continue;
  if(!p.ration){
   const food=find('trough')||find('silo');
   if(!food||!water)continue;
   food.n--;water.n--;p.ration=60;
   p.full=Math.min(100,p.full+35);p.joy=Math.min(100,p.joy+12);p.health=Math.min(100,p.health+10);
  }
  const used=Math.min(dt,p.ration);p.ration-=used;
  if(p.full<25||p.health<50)continue;
  p.yieldTime=(p.yieldTime||0)+used;
  if(p.yieldTime>=60){
   p.yieldTime-=60;
   p.goods=Math.min(8,(p.goods||0)+1);p.manure=Math.min(8,(p.manure||0)+1);
  }
 }
}
