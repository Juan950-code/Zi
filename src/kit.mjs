import {isLamp} from './lighting.mjs';
import {infoTool} from './implements.mjs';
export const sizes=[15,20,25,30,40];
export const packs=[
 ['Inicial','#bd925e','#f1c88d','#774629',{}],
 ['Cuero','#9a4826','#e79b4d','#56251b',{hide:2,rope:2}],
 ['Reforzada','#663a2d','#c6c8dc','#432739',{hide:3,board:3,rope:2}],
 ['Explorador','#445c38','#e7b265','#233828',{hide:4,rope:4,board:4,wax:3}],
 ['Legendaria','#542659','#ffc74c','#291935',{cinderShard:8,hide:4,rope:4}]
];
export const parts=['Cabeza','Torso','Piernas','Pies','Mano principal','Mano secundaria','Espalda','Anillo','Amuleto'];
export const extraGear={
 helm:['Casco de cuero',0,{hide:1,fiber:2},'Reduce el daño físico un 5 %.'],
 pants:['Grebas de cuero',2,{hide:2,rope:1},'Reduce el daño físico un 8 %.'],
 boots:['Botas de viaje',3,{hide:1,rope:1},'Aumentan la velocidad de movimiento un 10 %.'],
 cape:['Capa del bosque',6,{fiber:6,rope:2},'Reduce el daño de fuego un 10 %.'],
 ring:['Anillo de cazador',7,{stone:2,wax:2},'5 % de probabilidad de golpe crítico.'],
 charm:['Amuleto de Ascua',8,{cinderShard:2,rope:1},'Reduce el daño de fuego un 15 %.']
};
export function partOf(k){
 if(infoTool(k))return 4;
 if(!k)return -1;
 if(k==='silverRing')return 7;
 if(extraGear[k])return extraGear[k][1];
 if(k==='armor')return 1;
 if(k==='shield'||isLamp(k))return 5;
 return ['sword','spear','bow','axe','pickaxe','saxe','spick','hammer','shovel','knife','sickle','rod','rod2','net','bucket','shears'].includes(k)?4:-1;
}
export function changePack(z,i){
 if(!sizes[i]||i>z.packLevel)return false;
 const items=z.slots.filter(Boolean);
 if(items.length>sizes[i])return false;
 if(z.slots.length>sizes[i]){
  const overflow=z.slots.splice(sizes[i]).filter(Boolean);
  for(const o of overflow)z.slots[z.slots.indexOf(null)]=o;
 }
 while(z.slots.length<sizes[i])z.slots.push(null);
 return true;
}
export function worn(z,i){
 return z.slots.find(o=>o?.worn&&partOf(o.k)===i&&o.life>0);
}
export function dress(z,i,o){
 if(i<0||i>=parts.length||o&&(!z.slots.includes(o)||partOf(o.k)!==i||!o.life))return false;
 for(const a of z.slots)if(a&&partOf(a.k)===i)delete a.worn;
 if(o)o.worn=true;
 if(i===4)z.combat.weapon=['bow','spear','sword'].includes(o?.k)?o.k:'fists';
 if(i===5)z.lit=isLamp(o?.k);
 return true;
}
export function loadKit(z,old){
 z.packLevel??=sizes.indexOf(z.slots.length);
 z.hidden??={};
 if(!z.kitReady){
  z.kitReady=true;
  for(const k of [z.combat.weapon==='fists'?old:z.combat.weapon,'armor',z.lit?'torch':'shield']){
   const o=z.slots.find(a=>a?.k===k&&a?.life>0);
   if(o) dress(z,partOf(k),o)
  }
 }
}
export function gearStats(a){
 return {def:(a[0]?5:0)+(a[1]?35:0)+(a[2]?8:0),speed:a[3]?1.1:1,crit:a[7]==='silverRing'?8:a[7]?5:0,fire:(a[6]==='cape'?10:0)+(a[8]?15:0)};
}
export function kitArt(art){
 const style=document.createElement('style');document.head.append(style);
 const ink='#1d1325',tan='#aa572c',gold='#ffbf47',cream='#fff2be';
 for(const k of [...Object.keys(extraGear),...packs.map((_,i)=>'pack'+i)]){
  const c=document.createElement('canvas');c.width=c.height=28;
  const g=c.getContext('2d');
  const r=(x,y,w,h,v)=>{g.fillStyle=v;g.fillRect(x,y,w,h)};
  const b=(x,y,w,h,v)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,v)};
  if(k.startsWith('pack')){
   const i=+k.slice(-1),[,base,hi,lo]=packs[i];
   b(9,1,10,8,lo);r(11,3,6,3,ink);
   b(1,13,26,11,lo);b(4,6,20,20,base);b(4,6,20,10,hi);r(5,8,18,6,base);b(7,17,14,8,lo);
   for(const x of [7,18]){b(x,6,3,17,lo);b(x-1,12,5,5,hi);r(x+1,13,1,2,cream)}
   if(i===2)for(let x=5;x<=21;x+=4)r(x,7,2,2,hi);
   if(i===3){b(3,2,22,6,'#d7ad74');for(const x of [7,19])r(x,2,2,6,lo);b(1,16,5,6,gold)}
   if(i===4){b(10,10,8,10,gold);r(12,11,4,7,'#e54a12');r(13,9,2,7,cream);r(5,5,18,1,gold)}
  }else if(k==='helm'){
   b(4,8,20,14,tan);b(7,4,14,8,tan);r(5,10,18,4,tan);b(3,12,22,4,gold);r(9,16,10,8,ink);r(12,5,3,14,gold)
  }else if(k==='pants'||k==='boots'){
   for(const x of [5,15]){b(x,6,8,18,tan);b(x,8,8,4,gold);if(k==='boots')b(x-3,18,11,6,'#723717')}
   if(k==='pants'){b(5,3,18,8,'#634341');b(11,4,6,5,gold)}
  }else if(k==='cape'){
   for(let i=0;i<20;i++){let h=4+Math.floor(i/3);r(14-h,4+i,h*2,1,ink);r(15-h,4+i,h*2-2,1,i%5?'#498253':'#295543')}b(11,4,6,6,gold)
  }else{
   for(let i=0;i<64;i++)r(13+Math.round(Math.cos(i)*8),12+Math.round(Math.sin(i)*8),3,3,gold);
   const y=k==='ring'?2:15;b(9,y,11,10,gold);r(11,y+2,7,6,k==='ring'?'#54cfff':'#ff5321');r(12,y+2,3,2,cream)
  }
  art[k]=c;style.textContent+='.px-'+k+'{background-image:url('+c.toDataURL()+')}';
 }
}
