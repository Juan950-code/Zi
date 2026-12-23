export const faunaNotes={
 deer:['Bosque y pinar','Común','Se mueve en manada. Si corres, huye antes de que te acerques.'],
 rabbit:['Bosque, pradera y sierra','Común','Se aleja a saltos al detectar lobos. Busca frutos y hongos.'],
 squirrel:['Bosque y pinar','Común','Busca alimento entre árboles y manzanos. Se asusta al oír golpes.'],
 frog:['Ribera del bosque','Poco común','Descansa al mediodía. Busca sus saltos junto a la orilla.'],
 butterfly:['Bosque y pradera','Común','Revolotea sobre las plantas y baja al suelo para descansar.'],
 cow:['Pradera','Común','Sigue al grupo y se refugia durante las tormentas.'],
 chicken:['Pradera','Común','Busca comida en arbustos y frutales. Huye del lobo.'],
 sheep:['Pradera y sierra','Común','Mantiene cierta distancia con el rebaño. Las cercas cerradas la protegen.'],
 boar:['Pinar','Poco común','Vigila su territorio y regresa si se aleja demasiado.'],
 wolf:['Pinar y sierra','Poco común','Patrulla su territorio y descansa hacia el mediodía. Las presas huyen al verlo.'],
 ember:['Pinar','Excepcional','Sus astas arden sin consumir la madera. Descansa de día y se activa al caer la noche.']
};
export const faunaIds=Object.keys(faunaNotes);
export function fieldEntry(book,id){
 return book.entries[id]??={encounters:0,study:0,fed:false,tamed:false};
}
export function syncBonds(book,bonds){
 for(const p of Object.values(bonds||{})){
  if(!faunaIds.includes(p.id)||!p.trust)continue;
  const e=fieldEntry(book,p.id);
  e.encounters=Math.max(1,e.encounters);
  e.fed=true;e.tamed||=p.tame;
 }
}
export function observe(book,animals,player,cam,dt){
 const nearby=new Map(),sounds=[],newIds=[];
 for(const a of animals){
  if(a.down)continue;
  if(a.x<cam.scrollX||a.y<cam.scrollY||a.x>=cam.scrollX+cam.width||a.y>=cam.scrollY+cam.height)continue;
  const d=Math.hypot(a.x-player.x,a.y-player.y);
  if(d>310)continue;
  if(!nearby.has(a.id)||nearby.get(a.id).d>d)nearby.set(a.id,{a,d});
  if(a.state!=='sleep'&&d<270)sounds.push(a);
 }
 for(const id of faunaIds){
  const pair=nearby.get(id),old=book.entries[id];
  if(!pair){if(old)old.present=false;continue}
  if(pair.d>235)continue;
  if(!old)newIds.push(id);
  const e=fieldEntry(book,id);
  if(!e.present){if(!e.encounters||e.present===false)e.encounters++;e.present=true}
  if(pair.d<=165)e.study=Math.min(6,e.study+dt);
 }
 return {sounds,newIds};
}
export const completeEntry=e=>!!(e&&e.study>=6&&e.fed&&e.tamed);
export function fieldPrize(book){
 const found=faunaIds.filter(id=>book.entries[id]);
 let points=0;
 if(!book.discovery&&found.length===faunaIds.length){book.discovery=true;points+=25}
 if(!book.mastery&&faunaIds.every(id=>completeEntry(book.entries[id]))){book.mastery=true;points+=50}
 return points;
}
