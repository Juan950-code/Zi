import { paintAnimal } from "./faunaArt.mjs";
const turn=Math.PI*2;
export const octant=a=>(Math.round(a*8/turn)+8)%8;
export const effectLimit=q=>[18,46,90][q]??46;
export const elementColor=id=>id==='shade'?0xbd89ff:id==='warden'||id==='cinder'?0xff862e:0xffedc5;
export function combatVisuals(scene){
 const ground=scene.add.graphics().setDepth(2),front=scene.add.graphics().setDepth(694);
 const pool=Array.from({length:90},()=>({t:0}));
 let limit=46,level=1,block=0,phase=0;
 function burst(x,y,color,count=12,power=1){
  let n=Math.ceil(count*[.45,1,1.7][level]);
  for(let i=0;i<limit&&n;i++){
   const p=pool[i];if(p.t>0)continue;
   const a=Math.random()*turn,v=(35+Math.random()*95)*power;
   p.x=x;p.y=y;p.dx=Math.cos(a)*v;p.dy=Math.sin(a)*v-35;p.t=p.life=.18+Math.random()*.28;
   p.color=n%3?color:0xfff4bc;p.size=n%2?3:5;n--;
  }
 }
 function begin(dt,q){
  ground.clear();front.clear();level=q;limit=effectLimit(q);
  block=Math.max(0,block-dt);phase=Math.max(0,phase-dt);
  for(let i=0;i<pool.length;i++){
   const p=pool[i];if(i>=limit)p.t=0;
   if(p.t<=0)continue;
   p.t-=dt;p.dy+=220*dt;p.x+=p.dx*dt;p.y+=p.dy*dt;
   front.fillStyle(p.color,Math.max(0,p.t/p.life)).fillRect(Math.round(p.x),Math.round(p.y),p.size,p.size);
  }
 }
 function warning(f,id,rage){
  const {tx:x,ty:y,radius:r}=f,u=1-f.timer/f.wind;
  const g=ground,c=elementColor(id),magic=id==='shade'||id==='cinder'||id==='warden';
  g.fillStyle(magic?0x351632:0x9e1529,.42).fillCircle(x,y,r);
  g.lineStyle(2,magic?c:0xff5750,.65);
  for(let j=-r+5;j<r;j+=10){
   const h=Math.sqrt(r*r-j*j)*.707;
   g.lineBetween(x+j*.707-h,y+j*.707+h,x+j*.707+h,y+j*.707-h);
  }
  g.lineStyle(3,0x361525).strokeCircle(x,y,r);
  for(let i=0;i<16;i++){
   const a=i*turn/16-Math.PI/2;
   g.lineStyle(4,i<16*u?0xffed8c:magic?c:0xff5033).beginPath().arc(x,y,r,a,a+.32).strokePath();
   if(magic&&i%4===0){
    const X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;
    g.fillStyle(0x35152a).fillRect(X-6,Y-6,12,12).lineStyle(2,c).strokeRect(X-5,Y-5,10,10).fillStyle(0xffde81).fillRect(X-2,Y-2,4,4);
   }
   if(magic&&i%2===0){
    const len=r*(.25+u*.68);
    g.lineStyle(rage?3:2,c,.9).beginPath().moveTo(x,y).lineTo(x+Math.cos(a+.28)*len*.5,y+Math.sin(a+.28)*len*.5).lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len).strokePath();
   }
  }
 }
 function aura(a,rage,time){
  const c=elementColor(a.id),boss=a.id==='warden',x=a.x,y=a.y;
  ground.fillStyle(c,rage?.36:.19).fillEllipse(x,y,boss?86:48,boss?29:16);
  for(let i=0;i<(rage?8:3)+level*2;i++){
   const t=(time*1.3+i*.37)%1,X=x+Math.cos(i*4+t)*(boss?37:20);
   front.fillStyle(i%2?c:0xffe59a,1-t).fillRect(X,y-t*(boss?82:42),3,5);
  }
  if(boss&&rage){
   const pulse=.5+.5*Math.sin(time*9);
   front.fillStyle(0xff5918,.26+.2*pulse).fillCircle(x,y-28,13+pulse*4);
   if(phase)ground.lineStyle(4,0xffca52,phase).strokeCircle(x,y,12+95*(1-phase));
  }
 }
 function parry(x,y){
  if(!block)return;
  front.lineStyle(3,0xffc340,Math.min(1,block*5)).beginPath();
  for(let i=0;i<=6;i++){
   const X=x+Math.cos(i*turn/6)*23,Y=y+Math.sin(i*turn/6)*26;
   if(i)front.lineTo(X,Y);else front.moveTo(X,Y);
  }
  front.strokePath();
 }
 function defeat(a,magic){
  const image=a.graphic;
  if(image.texture){
   const copy=scene.add.image(image.x,image.y,image.texture.key,image.frame.name).setOrigin(image.originX,image.originY).setScale(image.scaleX,image.scaleY).setDepth(image.depth);
   scene.tweens.add({targets:copy,alpha:0,y:copy.y+(magic?-24:5),scaleY:copy.scaleY*.15,angle:magic?0:32,duration:380,onComplete:()=>copy.destroy()});
  }
  else {
   const copy=scene.add.graphics().setPosition(image.x,image.y).setScale(image.scaleX,image.scaleY).setDepth(image.depth);
   paintAnimal(copy,a.id,0,0,"idle");
   scene.tweens.add({targets:copy,alpha:0,angle:50,scaleY:.4,duration:330,onComplete:()=>copy.destroy()});
  }
  burst(a.x,a.y-15,magic?elementColor(a.id):0xbc9161,24,1.3);
 }
 return {begin,burst,warning,aura,parry,defeat,
  perfect(x,y){block=.36;burst(x,y,0xffbd27,22)},
  ignite(a){phase=1;burst(a.x,a.y-36,0xff6718,34,1.8)},
  reset(){ground.clear();front.clear();phase=block=0;for(const p of pool)p.t=0}
 };
}
