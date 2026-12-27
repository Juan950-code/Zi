import {caveRandom} from './caves.mjs';
export const vaultNames=['Cofre abandonado','Cofre de minero','Cofre reforzado','Cofre antiguo','Cofre de Ascua','Cofre maldito'];
export const vaultRanks=['Común','Poco común','Raro','Épico','Legendario','Ancestral'];
export const vaultColors=['#fff8ea','#90ef70','#6ecbff','#cf93ff','#ffab44','#ff6269'];
export const vaultKeys=[null,null,'ironKey','ancientKey','emberKey',null];
export const vaultCurses=['Hambre ×2','Movimiento −25 %','Luz personal −35 %','Desgaste de herramientas ×2'];
export function vaultRoll(n){
 return [0.50,0.77,0.91,0.97,0.995,1].findIndex(x=>n<x)
}
export function vaultCreate(d,floor,empty=false){
 const random=caveRandom(d.seed^Math.imul(floor+1,21799));
 const kind=[[0,1],[1,2],[2,3],[5,3],[4,5]][d.level][floor];
 const pool=[
 [['wood',3],['berries',2],['wax',1]],
 [['coal',3],['iron',2],['minCoal',2]],
 [['silver',2],['ironBar',1],['goldOre',1]],
 [['obsidian',2],['coal',3],['silver',1]],
 [['obsidian',2],['emberGem',1],['goldOre',2]]
 ][d.level].map(pair=>pair.slice());
 if(kind===1)pool.push(['spick',1],['ancientKey',1]);
 if(kind===2)pool.push(['ironBar',1]);
 if(kind===3)pool.push(['goldOre',2],['minePlan',1]);
 if(kind===5)pool.push(['obsidian',2],['ancientKey',1]);
 const items=[];
 for(const [id,count] of pool){
 const old=items.find(o=>o.id===id);
 if(old){old.n+=count;continue}
 const r=Math.max(items.length?0:[0,1,2,2,3,3][kind],...Array.from({length:1+floor+Math.floor(kind/2)},()=>vaultRoll(random())));
 items.push({id,n:['spick','ancientKey','minePlan'].includes(id)?1:count+Math.floor(r/2),r})
 }
 return {kind,curse:Math.floor(random()*4),opened:empty,items:empty?[]:items}
}
export function vaultTransfer(items,index,count,deposit){
 let moved=0;
 if(index!==-1&&(!Number.isSafeInteger(count)||count<1))return 0;
 items.forEach((o,i)=>{
 if((index!==-1&&i!==index)||!o.n)return;
 const n=index===-1?o.n:Math.min(o.n,count);
 const got=deposit(o.id,n);
 o.n-=got;moved+=got
 });
 return moved
}
