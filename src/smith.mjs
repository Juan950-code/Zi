export const works={
 furnace:['Horno de fundición',{stone:12,wood:4},64,66,26],
 anvil:['Yunque',{ironBar:3,wood:3},52,48,22],
 smithy:['Forja',{stone:10,ironBar:2,leather:1},82,66,29],
 tannery:['Curtiduría',{wood:6,rope:3},72,55,22],
 jeweler:['Mesa de joyería',{board:5,ironBar:2,silverBar:1},68,56,25],
 emberForge:['Forja de Ascua',{obsidian:6,emberGem:2,steelBar:3},78,82,32]
};
export const fuels={stick:5,wood:15,board:20,coal:45,minCoal:90};
export const heatLevels=[
 ['Piedra',1,3,1,{ironBar:4,stone:6}],
 ['Hierro',1.5,5,.8,{obsidian:5,emberGem:2,steelBar:2}],
 ['Ascua',2,8,.65]
];
// Name, station, reserved ingredients, yield, seconds and sprite palette.
export const metalJobs={
 copperBar:['Lingote de cobre','furnace',{copper:2},1,6,'#ef7328'],
 tinBar:['Lingote de estaño','furnace',{tin:2},1,6,'#9dc7e7'],
 ironBar:['Lingote de hierro','furnace',{iron:3},1,10,'#898292'],
 silverBar:['Lingote de plata','furnace',{silver:3},1,15,'#dfd8ff'],
 goldBar:['Lingote de oro','furnace',{goldOre:3},1,18,'#ffc129'],
 bronzeBar:['Lingote de bronce','furnace',{copperBar:2,tinBar:1},3,12,'#bc7228'],
 steelBar:['Lingote de acero','furnace',{ironBar:2,minCoal:1},1,18,'#5074a4'],
 silverRing:['Anillo de plata','jeweler',{silverBar:2,wax:1},1,12,'#ccccff'],
 leather:['Cuero','tannery',{hide:1},1,8,'#ba6230'],
 plate:['Placa de hierro','anvil',{ironBar:1},1,6,'#9791a9'],
 rivets:['Remaches','smithy',{ironBar:1},6,8,'#c2bacc'],
 ironKey:['Llave de hierro','smithy',{ironBar:1,rivets:1},1,12,'#ccc3ce'],
 emberKey:['Llave de Ascua','emberForge',{steelBar:1,obsidian:1},1,20,'#ff6225'],
 emberCore:['Núcleo de Ascua','emberForge',{emberGem:1,obsidian:2},1,24,'#ff6225']
};
// All station recipes, including future crafting stations, share this queue.
export const stationJobs={...metalJobs};
export function registerJobs(product,names){
 for(const [k,[count,cost,tech,station]] of Object.entries(product)){
  if(!station)continue;
  const speed=heatLevels[station==='emberForge'?2:station==='furnace'?0:1][1];
  stationJobs[k]=[names[k],station,cost,count,(k==='roast'?3:2.5)*speed,null,tech]
 }
}
export const orderTime=q=>q.duration??stationJobs[q.k][4];
export const pendingTime=w=>w.orders.reduce((n,q)=>n+q.left+(q.n-1)*orderTime(q),0)/heatLevels[w.level][1];
export function reserveService(s,item,cost,result,seconds,label){
 const w=smithState(s),[,speed,limit]=heatLevels[w.level];
 if(w.orders.length>=limit)return false;
 const duration=seconds*speed;
 w.orders.push({k:result.k,n:1,left:duration,duration,item:{...item},cost,result:{...result},label});
 return true
}
export const hotWork=k=>['furnace','smithy','emberForge'].includes(k);
export function smithState(s){
 return s.work??={level:s.k==='emberForge'?2:s.k==='furnace'?0:1,orders:[],stock:{},heat:0,automatic:false}
}
export function stockCount(w){return (w.finished?.length||0)+Object.values(w.stock).reduce((n,x)=>n+x,0)}
export function workState(s){
 const w=smithState(s),q=w.orders[0];
 if(q&&stockCount(w)+(q.item?1:stationJobs[q.k][3])>128)return 'Depósito lleno';
 if(q&&hotWork(s.k)&&w.heat<=0)return 'Sin combustible';
 return q?'Trabajando':stockCount(w)?'Listo':w.heat?'Encendido':'Apagado'
}
export function advanceWork(s,dt,onRebate){
 const w=smithState(s),[,speed,,cost]=heatLevels[w.level],done=[];
 while(dt>0&&workState(s)==='Trabajando'){
  const q=w.orders[0],job=stationJobs[q.k],fire=hotWork(s.k);
  const step=Math.min(dt,q.left/speed,fire?w.heat/cost:Infinity);
  q.left-=step*speed;dt-=step;
  if(fire){w.heat-=step*cost;if(w.heat<1e-7)w.heat=0}
  if(q.left>1e-7)break;
  if(q.item){
   if(q.rebate)onRebate?.(q.cost);
   (w.finished??=[]).push({item:q.result,original:q.item.k,equipped:q.item.worn});
   done.push([q.k,1,q.label]);w.orders.shift();continue
  }
  w.stock[q.k]=(w.stock[q.k]||0)+job[3];done.push([q.k,job[3]]);
  if(--q.n===0)w.orders.shift();else q.left=job[4]
 }
 return done
}
export function refundOrder(w,i){
 const [q]=w.orders.splice(i,1);
 if(!q)return {};
 return Object.fromEntries(Object.entries(q.cost??stationJobs[q.k][2]).map(([k,v])=>[k,v*q.n]))
}
export function fuelDemand(w){
 const [,speed,,cost]=heatLevels[w.level];
 return Math.max(0,pendingTime(w)*cost-w.heat)
}
export function autoFuel(w,bag){
 // Only draw fuel on explicit load or when reserving a new batch.
 let need=fuelDemand(w);
 for(const [k,v] of Object.entries(fuels).reverse()){
  if(need<=1e-7)break;
  const n=Math.min(bag[k]||0,Math.ceil(need/v));
  if(n){bag[k]-=n;w.heat+=n*v;need-=n*v}
 }
}
