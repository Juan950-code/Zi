// Pixel art is rendered at half resolution, with a separate layer for the entrance.
export function shrineArt(scene,s){
 const objects=[],tau=Math.PI*2;
 function layer(key,depth){
  const texture=scene.textures.createCanvas(key,280,248);
  const g=texture.context;
  g.translate(140,136);
  const sprite=scene.add.image(s.x,s.y-30,key).setScale(3.56,2.5).setDepth(depth);
  objects.push({sprite,texture,key});
  return g;
 }
 const base=layer('sanctuaryStone',.3),gate=layer('sanctuaryGate',s.y+182),fire=layer('sanctuaryFire',.6);
 let g=base,seed=32,last='',opened=-5;
 const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const ink='#241929',gold='#f3ac47',light='#ffe28c';
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
 function line(x,y,X,Y,c,w=1){
  const n=Math.ceil(Math.hypot(X-x,Y-y))||1;
  for(let i=0;i<=n;i++)rect(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c)
 }
 function ring(rx,ry,c,w=1){
  for(let i=0;i<720;i++)rect(rx*Math.cos(i*tau/720),ry*Math.sin(i*tau/720),w,w,c)
 }
 function brick(x,y,w,h,tone='#625568'){
  rect(x,y,w,h,ink);rect(x+1,y+1,w-2,h-2,tone);
  rect(x+1,y+1,w-2,1,'#c1ab93');rect(x+1,y+h-2,w-2,1,'#423443')
 }
 function pillar(x,y,h){
  rect(x-10,y-3,22,6,'#251e2966');
  brick(x-8,y-6,16,7);brick(x-5,y-h,10,h-5,'#89746a');
  rect(x-3,y-h+1,2,h-9,'#d4bc94');rect(x+2,y-h+1,2,h-9,'#554452');
  brick(x-7,y-h-4,14,6,'#a38e77');
  rect(x-6,y-h-4,5,2,'#799341');rect(x-5,y-h-2,2,5,'#51612e')
 }
 function rune(x,y,c){
  for(const j of [-1,1]){line(x,y-3,x+j*3,y,c);line(x+j*3,y,x,y+3,c)}
  rect(x,y,1,1,c)
 }
 // Staggered courses of stone with inset seams and a stepped outer lip.
 for(let y=-79;y<=81;y++){
  const span=Math.floor(112*Math.sqrt(1-((y-1)/80)**2));
  rect(-span,y,span*2,1,y>74?'#382837':'#453746')
 }
 for(let y=-76;y<76;y+=6)for(let x=-114+(y%12===-4||y%12===8?7:0);x<114;x+=14){
  if(((x+7)/108)**2+((y+3)/75)**2>1)continue;
  const col=['#635967','#706572','#796975','#655b69','#746472'][Math.floor(rand()*5)];
  rect(x,y,13,5,col);rect(x,y,12,1,'#92818a');rect(x+rand()*9,y+2,2,1,'#544a59')
 }
 for(const n of [1,.95,.76,.63])ring(105*n,73*n,ink,2);
 for(const n of [.95,.76,.63])ring(105*n,73*n,'#c38a4b');
 for(let i=0;i<12;i++){
  const a=i*tau/12;line(14*Math.cos(a),10*Math.sin(a),65*Math.cos(a),45*Math.sin(a),'#514551')
 }
 ring(15,11,gold,2);
 for(let i=0;i<48;i++){
  const a=i*tau/48,x=106*Math.cos(a),y=74*Math.sin(a);
  if(y>0&&Math.abs(x)<25)continue;
  const h=5+Math.floor(rand()*5);
  brick(x-7,y-h,15,h+2,'#81716b');rect(x-5,y-h,4,2,'#73773e');
 }
 for(const side of [-1,1]){
  for(const [x,y,h] of [[51,-64,27],[82,-44,19],[104,-11,26],[90,40,21],[28,74,16]]){
   g=y>0?gate:base;pillar(side*x,y,h)
  }
  g=base;
  for(let j=0;j<4;j++)brick(side*24-7,-63-j*10,14,11);
  brick(side*24-9,-105,18,6,'#89726c');
  for(let j=0;j<7;j++)brick(side*(24-j*4)-4,-106-Math.round(Math.sin(j*.26)*13),9,9);
  const X=side*44;
  brick(X-10,-65,20,9);brick(X-7,-76,14,12,'#514757');
  brick(X-8,-86,16,13,'#988677');rect(X-5,-81,11,4,ink);
  for(const j of [-1,1]){rect(X+j*4-1,-80,3,2,gold);rect(X+j*7-1,-89,3,6,ink)}
  rune(X,-69,gold);
  for(let j=-32;j<31;j++){
   const x=side*(115-Math.round(j*j/230));
   rect(x-7,j,15,1,ink);rect(x-5,j,11,1,'#b53318');rect(x-3,j,7,1,'#ff7215')
  }
 }
 for(let j=0;j<5;j++)brick(-29+j,-55-j*4,58-j*2,5,'#998573');
 brick(-19,-84,38,14);brick(-22,-86,44,6);rune(0,-76,gold);
 for(let j=0;j<3;j++)brick(-20-j,72+j*4,40+j*2,5,'#867467');
 objects.slice(0,2).forEach(o=>o.texture.refresh());
 function flame(x,y,h,t){
  for(const [k,c] of [[1,'#c43818'],[.83,'#ff7d13'],[.57,'#ffda37'],[.33,'#fff5b4']]){
   const H=h*k;
   for(let i=0;i<H;i++){
    const w=Math.round(H*.34*Math.sin((i/H+.13)*2.76)*(1-i/H*.65));
    rect(x-w+Math.sin(t+i*.28)*i*.14,y-i,2*w+1,1,c)
   }
  }
 }
 return {open(t){opened=t},tick(time,progress,rage){
  const frame=Math.floor(time*12),key=frame+s.stage+rage;
  if(key===last)return;last=key;
  const t=frame*.36;
  g=fire;g.clearRect(-140,-136,280,248);
  const hot=s.stage==='battle'||s.stage==='calling';
  if(rage){
   const glow=g.createRadialGradient(0,0,10,0,0,113);
   glow.addColorStop(0,'#ff3f181e');glow.addColorStop(.77,'#ff3c1440');glow.addColorStop(1,'#ff3c1400');
   g.fillStyle=glow;g.fillRect(-120,-100,240,200);
   ring(80,55,'#ff6626');ring(66,46,'#ffbf42');
  }
  for(let i=0;i<24;i++){
   const a=i*tau/24-Math.PI/2;
   rune(Math.round(73*Math.cos(a)),Math.round(51*Math.sin(a)),hot&&i<24*progress?(rage?'#ff5724':light):'#cd9445')
  }
  for(const side of [-1,1]){
   for(let i=0;i<9;i++){
    const y=(frame+i*7)%63-32;rect(side*(115-Math.round(y*y/230))+Math.sin(i+t)*2,y,3,2,light)
   }
   for(const y of [-32,26]){
    const x=side*103;
    brick(x-6,y-3,12,6);
    g.globalAlpha=.16+.09*Math.sin(t);rect(x-9,y-18,19,20,'#ff9820');g.globalAlpha=1;
    for(let j=0;j<15;j++){const w=Math.min(4,j,15-j);rect(x-w,y-16+j,w*2+1,1,'#ff7821');rect(x-w,y-16+j,w+1,1,Math.sin(t)>0?light:gold);rect(x+w,y-16+j,1,1,'#d14d22')}
   }
  }
  for(const [r,c] of [[31,'#ff500f22'],[23,'#ff812936'],[16,'#ffc32f55']]){
   g.fillStyle=c;g.beginPath();g.arc(0,-94,r+Math.sin(t)*2,0,tau);g.fill()
  }
  flame(0,-85,(rage?39:hot?32:25)+Math.sin(t)*3,t);
  for(const side of [-1,1])flame(side*9,-85,14+Math.sin(t+side)*4,t+side);
  flame(0,6,13,t);
  if(hot)for(let i=0;i<(rage?60:26);i++){
   const x=(i*73)%190-95,y=60-(frame*(1+i%2)+i*31)%148;
   rect(x+Math.sin(t+i)*3,y,1,2,i%2?gold:light)
  }
  if(s.stage==='reward'||s.stage==='claimed'){
   const open=s.stage==='claimed';
   const u=Math.min(1,(time-opened)*2.5);
   brick(-11,-64,22,12,'#803916');
   if(open)rect(-9,-66,18,5,ink);
   brick(-11,open?-67-u*6:-67,22,7,'#b55a20');
   if(open&&u<1)for(let i=0;i<9;i++)rect((i-4)*u*5,-66-u*(20+i%3*5),2,2,light);
   for(const x of [-8,6])rect(x,-64,2,11,gold);
   rect(-2,-62,5,5,open?'#674532':light);
   if(!open)rune(0,-74+Math.sin(t)*2,light)
  }
  objects[2].texture.refresh()
 },destroy(){for(const o of objects){o.sprite.destroy();scene.textures.remove(o.key)}}}
}
