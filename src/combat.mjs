export const arsenal={
 sword:['Espada',26,68,.48,13],spear:['Lanza',34,105,.74,19],bow:['Arco',22,265,.65,14],
 fists:['Puños',9,51,.45,9]
};
export const foes={
 wolf:['Lobo',52,13,91,52,.64,1.2,{hide:1}],
 boar:['Jabalí',75,17,69,65,.9,1.6,{hide:2}],
 shade:['Sombra del río',46,11,86,60,.78,1.4,{wax:2}],
 cinder:['Acechador de Ascua',98,21,89,76,.92,1.3,{cinderShard:2}],
 warden:['Guardián de la Brasa',280,29,66,104,1.2,1.65,{cinderShard:8,flameHeart:1}]
};
export const lairs=[
 {id:'shade',x:280,y:410},{id:'cinder',x:2570,y:315},{id:'warden',x:3220,y:350}
];
export const lore={
 shade:'Surge entre las 20:00 y las 05:00 al este del río. Esquiva su zarpazo y recoge resina.',
 cinder:'Vigila la entrada de la sierra oriental. Retrocede ante el círculo de fuego. Deja fragmentos de Ascua.',
 warden:'Minijefe de la sierra oriental. Esquiva el golpe, cruza entre las púas y bloquea las brasas. A media vida encadena ataques y luego descansa. Deja el Corazón de la Llama.'
};
export function encounter(kind){
 return {hp:foes[kind][1],phase:'idle',timer:0};
}
export function hostile(a,bonds){
 return !!foes[a.id]&&!bonds[a.uid]?.tame;
}
export function defend(damage,guard,elapsed,dodge,armor,energy){
 if(dodge>0)return {damage:0,cost:0,result:'Esquiva'};
 if(guard&&energy>=10){
  if(elapsed<=.22)return {damage:0,cost:10,result:'¡Bloqueo perfecto!'};
  return {damage:Math.ceil(damage*(armor?.14:.24)),cost:10,result:'Bloqueo'};
 }
 return {damage:Math.ceil(damage*(armor?.65:1)),cost:0,result:'Impacto'};
}
export function advanceCombat(f,a,player,dt,safe){
 const [,max,,speed,reach,wind,rest]=foes[a.id];
 const rage=a.id==='warden'&&f.hp<=max/2;
 const dx=player.x-a.x,dy=player.y-a.y,d=Math.hypot(dx,dy);
 const home=a.origin||a;
 const far=Math.hypot(home.x-a.x,home.y-a.y)>340;
 f.timer=Math.max(0,f.timer-dt);
 if(safe||far||d>300){f.phase='idle';f.timer=0;return {action:'idle'}}
 if(f.phase==='recover'){
  if(f.timer)return {action:'recover'};
  f.phase='idle';
 }
 if(f.phase==='warn'){
  if(f.timer)return {action:'warn'};
  f.phase='recover';f.timer=rest*(rage?.58:1);
  return {action:'hit',connect:Math.hypot(f.tx-player.x,f.ty-player.y)<=f.radius};
 }
 if(d>180&&f.phase==='idle')return {action:'idle'};
 if(d>reach){
  f.phase='chase';
  return {action:'chase',dir:Math.atan2(dy,dx),step:dt*speed*(rage?1.35:1)};
 }
 f.phase='warn';f.timer=f.wind=wind*(rage?.72:1);
 f.tx=player.x;f.ty=player.y;f.radius=a.id==='warden'?55:a.id==='boar'?34:29;
 return {action:'warn'};
}
