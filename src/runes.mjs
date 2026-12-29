// La brújula no devuelve las coordenadas de una sala sellada.
export function compassReading(features,x,y){
 let target=null,dist=320,secret=false;
 for(const f of features){
  const d=Math.hypot(f.x-x,f.y-y);
  if(f.locked){if(d<=144)secret=true;continue}
  if(f.barrier||f.r.visited||d>dist)continue;
  target=f;dist=d
 }
 return {secret,angle:target?Math.atan2(target.y-y,target.x-x):null}
}
export function packReason(z){
 if(z.packLevel<4)return 'Primero mejora a Legendaria';
 if(z.packLevel>=5)return 'Expedición ya desbloqueada';
 const busy=s=>s.work?.stock.expeditionPack||s.work?.orders.some(q=>q.k==='expeditionPack');
 if(z.sites.some(busy)||Object.values(z.caves||{}).some(c=>Object.values(c.rooms||{}).some(r=>r.sites?.some(busy))))return 'Ya tienes un pedido de expedición';
 return ''
}
export function unlockPack(z,w){
 if(!w.stock.expeditionPack||z.packLevel!==4)return false;
 delete w.stock.expeditionPack;
 z.packLevel=5;
 while(z.slots.length<45)z.slots.push(null);
 return true
}

// El enfriamiento pertenece a la partida para impedir que cambiar de amuleto lo reinicie.
export function lastEmber(z,clock,hp,damage,amulet,maxLife){
 const cost=maxLife*.15;
 if(!hp||damage<hp||amulet?.k!=='runeCharm'||!(amulet.life>=cost)||clock<z.emberReady)return false;
 amulet.life-=cost;
 z.emberReady=clock+600;
 z.emberShield=clock+3;
 return true
}
export const compassModes=['Exploración','Retorno','Descenso'];
export function compassGuide(features,points,x,y,mode,known){
 const {angle,secret}=compassReading(features,x,y);
 const choices=mode===1||mode===2?points.filter(p=>p.code===(mode===1?'up':'down')&&(mode===1||known(p))):
 features.filter(f=>!f.locked&&!f.barrier&&!f.r.visited);
 let distance=Infinity,bearing=null;
 for(const p of choices){
  const d=Math.hypot(p.x-x,p.y-y);
  if(d<=320&&d<distance){distance=d;bearing=Math.atan2(p.y-y,p.x-x)}
 }
 return {angle:mode?bearing:angle,secret,distance}
}
