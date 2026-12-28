
export function scanOres(resources,x,y,visible){
 return resources.filter(r=>r?.type==='vein'&&r.active&&
  Math.hypot(r.x-x,r.y-y)<=8*32&&visible(r))
}

// El enfriamiento usa el reloj de la partida. Cambiar de pico o de piso no lo reinicia.
export function startScan(z,clock,pick){
 if(pick?.k!=='sonarPick'||!Number.isFinite(pick.life)||pick.life<2||
    !Number.isFinite(clock)||clock<(z.sonarUntil??0))return false;
 pick.life-=2;
 z.sonarUntil=clock+15;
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
