import {activeRelic} from './relics.mjs';
export const relicTime=z=>activeRelic(z,2)?.9:1;
export const relicSight=z=>activeRelic(z,0)?1.15:1;
export const relicLight=z=>activeRelic(z,5)?.85:1;
export const relicStack=(z,n)=>n>1&&activeRelic(z,1)?Math.floor(n*1.1):n;
export function relicYield(z,n,ore=false,blessed=false){
 const field=ore?'oreCredit':'knowledgeCredit';
 const rate=(activeRelic(z,ore?6:3)?10:0)+(ore&&blessed?15:0);
 if(!rate)return n;
 const credit=(z[field]||0)+n*rate;
 z[field]=credit%100;
 return n+Math.floor(credit/100)
}
// A single extra deterministic roll per item, only when the chest first opens.
export function crownLoot(z,v,seed,floor){
 if(v.opened||v.crowned||!activeRelic(z,4))return;
 v.crowned=true;
 let x=(seed^Math.imul(0x9e3779b9,floor+1))>>>0;
 for(const o of v.items){
 x=(Math.imul(x,1664525)+1013904223)>>>0;
 if(x/4294967296<.2&&o.r<5){
 o.r++;
 if(o.r%2===0&&!['minePlan','ancientKey','spick'].includes(o.id))o.n++
 }
 }
}
