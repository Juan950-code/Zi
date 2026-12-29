import {worn} from './kit.mjs';
export const scanCost=z=>worn(z,9)?.k==='digGloves'?1.7:2;
export const scanTint=i=>[0xffffff,0xffffff,0xffffff,0x6cea70,0x4ab8ff,0x4ab8ff,0xc677ff,0xffd450][i]??0xffffff;
// Recorre las celdas cruzadas por el segmento, sin saltar esquinas cerradas.
export function veinInSight(grid,x,y,u,v){
 let a=Math.floor(x/32),b=Math.floor(y/32);
 const endX=Math.floor(u/32),endY=Math.floor(v/32);
 const sx=Math.sign(u-x),sy=Math.sign(v-y);
 const dx=Math.abs(u-x),dy=Math.abs(v-y);
 while(grid[b]?.[a]){
  if(a===endX&&b===endY)return true;
  const tx=a===endX?Infinity:Math.abs((a+(sx>0?1:0))*32-x)/dx;
  const ty=b===endY?Infinity:Math.abs((b+(sy>0?1:0))*32-y)/dy;
  if(tx===ty&&(!grid[b]?.[a+sx]||!grid[b+sy]?.[a]))return false;
  if(tx<=ty)a+=sx;
  if(ty<=tx)b+=sy;
 }
 return false
}

export function scanOres(resources,x,y,visible){
 return resources.filter(r=>r?.type==='vein'&&r.active&&
  Math.hypot(r.x-x,r.y-y)<=9*32&&visible(r))
}

// El enfriamiento usa el reloj de la partida. Cambiar de pico o de piso no lo reinicia.
export function startScan(z,clock,pick){
 if(pick?.k!=='sonarPick'||!Number.isFinite(pick.life)||pick.life<scanCost(z)||
    !Number.isFinite(clock)||clock<(z.sonarUntil??0))return false;
 pick.life=Math.round((pick.life-scanCost(z))*1e9)/1e9;
 z.scanSpan=scanCost(z)<2?13:15;
 z.sonarUntil=clock+z.scanSpan;
 return true
}
// En cada partida se conserva el resto de las reparaciones completadas por material.
export function repairCredit(z,cost){
 const bank=z.repairBank??={},refund={};
 for(const [k,n] of Object.entries(cost)){
  const total=(bank[k]||0)+n;
  if(total>=5)refund[k]=Math.floor(total/5);
  bank[k]=total%5
 }
 return refund
}
