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
