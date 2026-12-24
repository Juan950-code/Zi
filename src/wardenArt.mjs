import {arenaInside} from './sanctuary.mjs';
export function drawWarden(a,f,g,s,walking){
 const body=a.graphic.clear(),t=f.age,charge=f.phase==='prepare',release=f.phase==='release';
 const power=charge?1-f.timer/f.wind:0,fire=0xff6a1f,gold=0xffdb53,ink=0x1a1124;
 const tier=s.rank??1,ratio=f.hp/f.max;
 const glow=[0xffaf48,0xff7627,0xff3d23,0xd459ff][tier];
 const pulse=ratio<=.5?gold:glow;
 body.fillStyle(glow,.07+tier*.035).fillCircle(0,-46,46+tier*5);
 for(let i=-tier;i<=tier;i++){
  const x=i*10,h=6+tier*5+Math.sin(t*9+i*2)*4;
  body.fillStyle(glow,.92).fillTriangle(x-7,-74,x+7,-74,x+3*Math.sin(t*7+i),-76-h);
  body.fillStyle(gold,.95).fillTriangle(x-4,-76,x+4,-76,x,-76-h*.58);
 }
 const box=(x,y,w,h,c)=>body.fillStyle(c).fillRect(Math.round(x),Math.round(y),w,h);
 function rock(x,y,w,h){
  box(x+4,y,w-8,h,ink);box(x,y+4,w,h-8,ink);
  box(x+3,y+5,w-6,h-10,0x44354c);box(x+6,y+3,w-12,4,0x876977);
  box(x+4,y+h-10,w-8,6,0x302035);box(x+5,y+7,4,6,0x654e65)
 }
 const lean=f.phase==='rest'&&f.combo?9:release&&f.kind==='slam'?10:Math.sin(t*5)*2;
 for(const k of [-1,1]){
  const lift=walking?Math.max(0,k*Math.sin(t*12))*9:0;
  rock(k*17-12,-24-lift,25,24);
  const raise=f.kind==='volley'?k===1?20:0:f.kind==='slam'?38:19;
  const y=-46+lean-power*raise+(release&&f.kind==='slam'?20:0)+k*Math.sin(t*5)*3;
  body.lineStyle(16,ink).lineBetween(k*20,-49+lean,k*43,y+8);
  rock(k*38-16,y,32,33);
  box(k*38-9,y+17,18,4,pulse);
  for(let j=0;j<tier;j++)box(k*38-6+j*5,y+7+j*3,4,6,glow);
  for(let j=0;j<3;j++)box(k*38-10+j*8,y+22,5,7,0x806172);
  if(charge)body.lineStyle(3,gold,power).strokeCircle(k*38,y+16,19);
 }
 rock(-26,-57+lean,52,42);rock(-22,-81+lean,44,35);
 for(const k of [-1,1]){
  for(let i=0;i<6;i++){
   box(k*(18+i*2)-5,-74+lean-i*4,10,10,ink);box(k*(18+i*2)-2,-71+lean-i*4,5,5,i<4?pulse:gold)
  }
  box(k*10-6,-65+lean,12,6,gold);
  for(let i=0;i<Math.ceil((1-ratio)*6)+tier;i++)box(k*(10+i*2)-2,-39+lean+i*2+(i%2)*4,4,4,pulse);
 }
 for(let i=-10;i<=10;i++){const w=11-Math.abs(i);box(-w,-36+i+lean,w*2,2,w>6?gold:fire)}
 if(charge&&f.kind==='slam'){
  g.fillStyle(0xff4028,.23).fillCircle(f.tx,f.ty,f.radius).lineStyle(3,gold).strokeCircle(f.tx,f.ty,f.radius);
  g.lineStyle(3,fire).strokeCircle(f.tx,f.ty,f.radius*power)
 }
 if(release&&f.kind==='slam'){
  const r=Math.min(88,f.elapsed*315);
  g.fillStyle(fire,.25).fillCircle(f.tx,f.ty,r).lineStyle(4,gold).strokeCircle(f.tx,f.ty,r);
  for(let i=0;i<12;i++){
   const x=f.tx+r*Math.cos(i*.524),y=f.ty+r*Math.sin(i*.524);
   g.lineStyle(2,fire).lineBetween(f.tx,f.ty,x,y).fillStyle(ink).fillRect(x-3,y-4,7,6)
  }
 }
 if((charge||release)&&f.kind==='spines')for(const ray of f.rays){
  for(let r=charge?22:Math.max(22,f.elapsed*495-86);r<=(charge?880:f.elapsed*495);r+=charge?13:15){
   const x=a.x+ray.dx*r,y=a.y+ray.dy*r;
   if(!arenaInside(s,{x,y})||y<s.y-130&&Math.abs(x-s.x)<110)break;
   if(charge)g.fillStyle(gold,.5+power*.5).fillRect(x-3,y-2,7,4);
   else g.fillStyle(fire).fillEllipse(x,y,22,9).fillStyle(ink).fillTriangle(x-10,y,x+10,y,x,y-26).fillStyle(0x775072).fillTriangle(x-6,y-3,x,y-20,x,y-4);
  }
 }
 for(const b of f.balls){
  for(let i=6;i>=0;i--)g.fillStyle(i>2?0xf53812:gold,1-i*.12).fillCircle(b.x-b.dx*i*6,b.y-b.dy*i*6,11-i);
  g.fillStyle(0xfffee0).fillCircle(b.x,b.y,6)
 }
 for(const v of f.fires){
  g.fillStyle(fire,.47).fillCircle(v.x,v.y,17);
  for(let i=-1;i<=1;i++)g.fillStyle(i?fire:gold).fillTriangle(v.x+i*9-6,v.y,v.x+i*9+6,v.y,v.x+i*9,v.y-18-6*Math.sin(t*18+i))
 }
}
export function shatterWarden(scene,a){
 for(let i=0;i<26;i++){
  const x=a.x+Math.random()*60-30,y=a.y-65+Math.random()*48;
  const part=scene.add.rectangle(x,y,8+i%5*2,11,i%3?0x4d344d:0xff9b23).setDepth(699);
  scene.tweens.add({targets:part,x:x+80*Math.cos(i),y:a.y+32*Math.sin(i),angle:230,alpha:0,duration:530+i*12,onComplete:()=>part.destroy()})
 }
}
