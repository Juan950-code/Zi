import {arenaInside} from './sanctuary.mjs';
export const attackNames={slam:'Golpe sísmico',spines:'Corona de espinas',volley:'Lluvia de brasas'};
export function rays(x,y,count,offset){
 return Array.from({length:count},(_,i)=>{
  const a=offset+i*2*Math.PI/count;
  return {x,y,dx:Math.cos(a),dy:Math.sin(a)};
 });
}
export function struck(ray,p,start,end){
 const x=p.x-ray.x,y=p.y-ray.y,r=x*ray.dx+y*ray.dy;
 return r>=start&&r<=end&&Math.abs(x*ray.dy-y*ray.dx)<=12;
}
export function chooseAttack(d,last){
 const options=d<112?['slam','spines']:d<238?['spines','volley']:['volley','spines'];
 return options[0]===last?options[1]:options[0];
}
export function beginAttack(f,a,p,kind,combo=false){
 const rage=f.hp<=(f.max??280)/2;
 f.kind=kind;f.phase='prepare';f.combo=combo;
 f.timer=f.wind=({slam:.88,spines:1.15,volley:.88})[kind]*(rage?.75:1);
 f.tx=p.x;f.ty=p.y;f.radius=88;
 f.rays=kind==='spines'?rays(a.x,a.y,rage?16:12,Math.atan2(p.y-a.y,p.x-a.x)):[];
 f.shots=rage?5:3;f.hit=false;f.elapsed=0;
}
export function advanceWarden(f,a,p,dt,s){
 f.balls??=[];f.fires??=[];f.age=(f.age||0)+dt;
 const rage=f.hp<=(f.max??280)/2,d=Math.hypot(p.x-a.x,p.y-a.y);
 const result={action:'wait',damage:0};
 const hit=(n,type='physical')=>{
  if(n>result.damage){result.damage=n;result.damageType=type}
 };
 f.timer=Math.max(0,f.timer-dt);
 if(!['prepare','release','rest','seek'].includes(f.phase)){
  f.phase='seek';f.timer=.45;
 }
 if(f.phase==='seek'){
  if(d>82){
   const step=66*(rage?1.35:1)*dt;
   const next={x:a.x+(p.x-a.x)*step/d,y:a.y+(p.y-a.y)*step/d};
   if(arenaInside(s,next)&&!(next.y<s.y-124&&Math.abs(next.x-s.x)<116)){a.x=next.x;a.y=next.y;result.action='walk'}
  }
  if(!f.timer)beginAttack(f,a,p,chooseAttack(d,f.kind));
 }else if(f.phase==='prepare'&&!f.timer){
  f.phase='release';f.elapsed=0;f.next=0;result.sound=true;
 }else if(f.phase==='release'){
  const prev=f.elapsed;f.elapsed+=dt;
  let done=false;
  if(f.kind==='slam'){
   if(!f.hit&&Math.hypot(f.tx-p.x,f.ty-p.y)<=f.radius*Math.min(1,f.elapsed/.28)){hit(29);f.hit=true}
   done=f.elapsed>=.32;
  }else if(f.kind==='spines'){
   const start=Math.max(22,prev*495-86),end=f.elapsed*495;
   if(!f.hit&&f.rays.some(r=>struck(r,p,start,end)&&rayClear(r,p,s))){hit(24);f.hit=true}
   done=end>910;
  }else{
   if(f.shots&&f.elapsed>=f.next){
    const angle=Math.atan2(p.y-a.y,p.x-a.x);
    f.balls.push({x:a.x,y:a.y,dx:Math.cos(angle),dy:Math.sin(angle),burn:f.shots%2===1});
    f.next=f.elapsed+(rage?.36:.49);f.shots--;result.sound=true;
   }
   done=!f.shots&&f.elapsed>=f.next;
  }
  if(done){
   if(rage&&!f.combo)beginAttack(f,a,p,f.kind==='volley'?'spines':'volley',true);
   else{f.phase='rest';f.timer=f.combo?2.25:1.05}
  }
 }else if(f.phase==='rest'&&!f.timer){f.phase='seek';f.timer=.72}
 for(const fire of f.fires){
  fire.t-=dt;
  if(fire.t>0&&Math.hypot(p.x-fire.x,p.y-fire.y)<=17)hit(5,'fire');
 }
 f.fires=f.fires.filter(v=>v.t>0);
 f.balls=f.balls.filter(b=>{
  const travel=dt*(rage?330:290);
  const step=Math.min(travel,Math.max(0,(p.x-b.x)*b.dx+(p.y-b.y)*b.dy));
  if(Math.hypot(p.x-b.x-b.dx*step,p.y-b.y-b.dy*step)<16){hit(15,'fire');return false}
  const next={x:b.x+b.dx*travel,y:b.y+b.dy*travel};
  if(!arenaInside(s,next)||next.y<s.y-138&&Math.abs(next.x-s.x)<145){
   if(b.burn)f.fires.push({x:b.x,y:b.y,t:2.4});
   return false
  }
  Object.assign(b,next);return true;
 });
 return result;
}
function rayClear(ray,p,s){
 const length=Math.hypot(p.x-ray.x,p.y-ray.y);
 for(let r=22;r<=length;r+=8){
  if(ray.y+ray.dy*r<s.y-130&&Math.abs(ray.x+ray.dx*r-s.x)<110)return false;
 }
 return true;
}
