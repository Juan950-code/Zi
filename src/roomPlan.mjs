import {caveRandom} from './caves.mjs';
export const chamberNames={camp:'Campamento',store:'Almacén minero',forge:'Herrería',library:'Biblioteca',treasure:'Cámara del tesoro',shrine:'Santuario',crystal:'Cámara de cristales',depot:'Depósito oculto',sanctum:'Santuario secreto',wall0:'Roca agrietada',wall1:'Mampostería',wall2:'Obsidiana sellada'};
export function chamberPlan(d,floor){
 const rand=caveRandom(d.seed^Math.imul(floor+3,0x45d9f3b)),types=['camp','store','forge','library','shrine','crystal'];
 const rates=[.75,.65,.4,.3,.15,.25],list=types.filter((k,i)=>rand()<rates[i]+(i>=2?(d.level-2)*.025:0));
 const fixed=types[2*d.level+floor];
 if(fixed&&!list.includes(fixed))list.unshift(fixed);
 if(!list.length)list.push('store');
 for(let i=list.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 if(fixed&&list.indexOf(fixed)>4)list.unshift(list.pop());
 return [...list.slice(0,5).map((type,i)=>({type,index:[1,2,3,0,4][i]})),{type:'treasure',index:5}]
}
export function wallBlow(i,t,perfect,blessed){
 const min=[1,4,5][i];
 return t<min?0:(1+(t-min)*.5)*(perfect?2:1)*(blessed?1.25:1)
}
export function roomCollect(r,items,deposit){
 r.stock??={...items};
 for(const [k,n] of Object.entries(r.stock)){
 const left=deposit(k,n);
 if(left)r.stock[k]=left;else delete r.stock[k]
 }
 return r.stock
}
