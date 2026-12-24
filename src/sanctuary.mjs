// All positions use the same world coordinates as the player's feet.
export function sanctuaryState(z){
 if(z.sanctuary)return z.sanctuary;
 let x=3220,y=300;
 const occupied=[...z.farm,...z.sites,...z.floor,...Object.values(z.bonds||{})];
 while(occupied.some(p=>Math.abs(p.x-x)<335&&Math.abs(p.y-y)<300))x+=2700;
 const cleared=z.combat.fallen.warden===-1||!!z.combat.kills.warden;
 return z.sanctuary={x,y,found:false,stage:cleared?'claimed':'quiet'};
}
export function reserved(s,b){
 return b.x<s.x+268&&b.x+b.w>s.x-268&&b.y<s.y+192&&b.y+b.h>s.y-250;
}
export function arenaInside(s,p){
 return ((p.x-s.x)/208)**2+((p.y-s.y)/150)**2<1;
}
export function nearAltar(s,p){
 return Math.abs(p.x-s.x)<57&&p.y>=s.y-100&&p.y<s.y-50;
}
export function shrineWalls(s){
 const out=[];
 function box(x,y,w,h){out.push({x:s.x+x-w/2,y:s.y+y-h/2,w,h})}
 box(0,-144,142,78);
 for(let i=0;i<64;i++){
  const t=i*Math.PI/32,x=Math.round(213*Math.cos(t)),y=Math.round(149*Math.sin(t));
  if(y>0&&Math.abs(x)<54)continue;
  box(x,y,25,18);
 }
 for(const sign of [-1,1]){
  box(sign*228,0,36,138);
  box(sign*87,-118,30,26);
  box(sign*56,147,30,24);
 }
 return out;
}
export function changeStage(s,from,to){
 const next={quiet:'calling',calling:'battle',battle:'reward',reward:'claimed'};
 if(s.stage!==from||next[from]!==to)return false;
 s.stage=to;return true;
}
