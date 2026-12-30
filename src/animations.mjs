import {expeditionOverlay} from './expeditionArt.mjs';
import {isLamp} from './lighting.mjs';
import {infoTool} from './implements.mjs';
export const counts=[4,6,8,6,8,8], duration=[360,120,69,130,105,100];
export function bakeHero(scene,look=0,item='',lit=false,tex=null,portrait=false,kit=[],chipped=false,draft=0){
 const size=88;
 tex??=scene.textures.createCanvas('motion',32*size,9*size);
 const ctx=tex.context;
 ctx.clearRect(0,0,32*size,9*size);
 const add=(id,x,y)=>{if(!tex.has?.(id))tex.add(id,0,x,y,size,size)};
 const ranger=look===1,fire=look===2;
 let m,d,f,attack=-1;
const ink='#211322',skin='#ffbd80',shade='#bc633d',blue=['#1884ed','#39703d','#383451'][look],navy=['#193f85','#1f402a','#221d38'][look],hair=fire?'#3f2734':'#68311e';
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function figure(c,x,y,fall=0){
c.save();c.translate(x,y);if(d===3)c.scale(-1,1);
const side=d%2,back=d===2,run=m===2,move=m===1||run,a=2*Math.PI*f/counts[m],stride=move?Math.sin(a):0,hit=m>=3?([0,-1,-2,1,3,3,2,1][f]):0,bob=move?-Math.round(Math.abs(stride)*(run?2:1)):m===0?[0,-1,-1,0][f]:hit;
const striking=attack>=0,reach=striking?[0,-1,2,6,4,1][f]:0;
const ax=striking?Math.cos(attack*Math.PI/4)*(d===3?-1:1):0,ay=striking?Math.sin(attack*Math.PI/4):0;
const r=(...args)=>rect(c,...args),box=(x,y,w,h,color)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,color)};
r(-8,-1,16,2,'#18353666');r(-6,-2,12,4,'#18353655');
function limb(x,y,X,Y,w,color){
 for(let k=0;k<2;k++)for(let i=0;i<=16;i++)r(x+(X-x)*i/16-w/2+k,y+(Y-y)*i/16-w/2+k,w-2*k,w-2*k,k?color:ink)
}
if((look||kit[6]==='cape')&&kit[6]!=='hidden'&&!fall){
 const wave=move?stride*(run?4:2):Math.sin(a);
 const trim=fire?'#edaa42':'#65923d';
 for(let j=0;j<17;j++){
  const tail=Math.round((side?-1:1)*(j/14)*(wave+(side?(run?11:5):0)));
  const w=6+Math.floor(j/3);
  r(tail-w,-18+bob+j,w*2,1,ink);r(tail-w+1,-18+bob+j,w*2-2,1,j===16?trim:kit[6]==='cape'?'#286445':navy);
 }
 if(fire){
  for(let j=0;j<16;j++){
   const sy=-19+bob+Math.sin(j*.36+a)*1.5+j*(run?-.17:.24);
   r(-5-j,sy-1,2,6,ink);r(-5-j,sy,2,4,'#a01436');r(-5-j,sy,2,1,'#fa4250')
  }
 }
}
for(let i of [-1,1]){
 let z=i*stride,lift=move?Math.max(0,Math.cos(a)*i)*(run?4:2):0,X=side?z*(run?6:4):i*3,Y=-2-lift+(side?0:z*1.6);
 if(striking){X+=ax*reach*i*.45;Y+=ay*reach*i*.45}
 if(fall){X-=Math.round(11*fall);Y-=Math.round(fall*2)}
 limb(side?0:i*2,-8+bob+5*fall,X,Y-1,5,kit[2]?'#784335':i===-1?navy:look?'#383042':'#2763b4');box(X-2,Y-1,5,5,'#6c361e');r(X-1,Y,3,1,'#df8a38');if(kit[3]==='explorerBoots')expeditionOverlay(c,X,Y,{boots:true,dir:d,walking:move&&kit[11]&&lift<1,reduced:kit[12]});else if(kit[3]){box(X-2,Y-3,5,6,'#46262a');r(X-1,Y-2,3,1,'#ffbf53')}
}
c.translate(side?(run?1:0)+Math.max(hit,0):0,-8+bob);
if(striking)c.translate(Math.round(ax*reach*.55),Math.round(ay*reach*.45));
if(fall){c.translate(-5*fall,4*fall);c.rotate(1.57*fall)}
const arm=i=>{
 let X=side?-stride*i*(run?6:4):i*6,Y=-2+(side?-Math.abs(stride)*2:stride*i*2);
 if(fall){X=i*10;Y=-6*fall}
 if(m>=3){X=side?5+hit*.5:i*(m===3?2:4);Y=-5+hit*1.5}
 if(striking){X=i===1?ax*(6+reach):side?-3:-4;Y=i===1?-4+ay*(6+reach):-3}
 limb(side?0:i*5,-7,X,Y,4,skin);box((side?0:i*5)-2,-9,5,5,blue);box(X-2,Y-1,4,4,kit[1]?shade:skin);if(kit[9]==='digGloves')expeditionOverlay(c,X,Y,{gloves:true})
};
 // The origin is the center of the fist. Fingers are painted last over the shaft.
 const meta=infoTool(item),held=fall?'':meta?.f||item;
 const movingHit=m>=3&&!striking;
 const mining=m===5&&!striking&&(held==='spick'||held==='pickaxe');
 const lightHand=isLamp(kit[5])&&!fall;
 const two=(mining||held==='spear'||held==='bow')&&!lightHand;
 let angle=striking?Math.atan2(ay,ax):side?-.36:.68;
 if(held==='sword')angle=striking?angle+1.08-f*.43:side?.40:.47;
 if(held==='spear'&&!striking)angle=side?-.22:-.34;
 if(held==='bow'&&!striking)angle=-.65;
 if(held==='shield')angle=0;
 if(!two&&!['shield','sword','fists'].includes(held))angle=movingHit?[-1.4,-1.72,-1.93,-1.28,-.66,.1,.36,-.44][f]:-.99;
 if(held==='rod'||held==='rod2'||held==='net')angle=-.7;
 if(mining)angle=[-1.37,-1.88,-2.12,-1.48,-.72,.12,.38,-.48][f]+(side?0:back?-.94:.88);
 if(movingHit&&meta){
  if(held==='knife')angle=side?-.2:.48;
  if(held==='sickle')angle+=.65;
  if(held==='shovel')angle+=.8;
  if(held==='hammer')angle-=.18
 }
 const ux=Math.cos(angle),uy=Math.sin(angle);
 let gx=side?6:8,gy=-2;
 if(held==='shield'){gx=side?6:4;gy=-4}
 if(striking){gx=Math.round(ax*(6+reach));gy=Math.round(-4+ay*(6+reach))}
 else if(movingHit){gx=side?6+hit*.5:6;gy=-5+hit}
 else if(move){gx-=stride*1.5;gy-=Math.abs(stride)}
 if(two&&!striking&&!mining){gx=held==='bow'?11:6;gy=held==='bow'?-2:-3}
 if(held==='spear'&&striking){gx=ux*(6+reach);gy=-4+uy*(6+reach)}
 if(held==='bow'&&striking){gx=10*ux;gy=-4+10*uy}
 if(mining){gx=side?5+hit:4+ux*3;gy=-6+hit+uy*4}
 const fist=(X,Y)=>{if(kit[9]==='digGloves')return expeditionOverlay(c,X,Y,{gloves:true,strike:movingHit&&f===5&&X===gx,reduced:kit[12]});box(X-2,Y-2,5,5,kit[1]?shade:skin);r(X-1,Y+1,3,1,shade);r(X-1,Y-1,2,1,'#ffe0ac')};
 function sleeve(i,X,Y){
  const sx=side?0:i*5;
  limb(sx,-7,X,Y,4,skin);
  limb(sx,-7,sx+(X-sx)*.45,-7+(Y+7)*.45,5,blue);
  box(sx+(X-sx)*.74-2,-7+(Y+7)*.74-2,5,4,'#814322');
 }
 function grip(){
  const k=held,dist=mining?6:k==='bow'?(striking?[7,10,14,14,6,4][f]:8):11;
  const bx=gx-dist*ux,by=gy-dist*uy;
  if(two)sleeve(-1,bx,by);
  sleeve(1,gx,gy);
  c.save();c.translate(Math.round(gx),Math.round(gy));c.rotate(angle);
  drawHeldItem(r,box,item,meta,k,dist,f,mining,striking,lit,chipped,kit);
  c.restore();
  if(two)fist(bx,by);
  if(k!=='shield')fist(gx,gy);
 }

if(side&&!two&&!lightHand)arm(-1);
if(back&&held&&(striking||mining))grip();
box(side?-5:-6,-11,side?10:12,12,blue);r(side?-4:-5,-2,side?8:10,2,navy);r(-3,-8,2,5,look?navy:'#52c5fa');if(!back)r(-2,-10,4,3,skin);
r(-5,-3,11,3,ink);r(-5,-2,11,1,'#89432a');box(-1,-3,4,3,'#ffce74');
if(ranger){
 for(let i=0;i<9;i++)r(-4+i,i-10,2,2,'#8b4a22');
 box(2,-4,6,6,'#b86d30');r(4,-2,2,1,'#ffe291');
}
if((look||kit[6]==='cape')&&kit[6]!=='hidden'){box(-7,-11,14,5,fire?'#b41639':'#527935');box(2,-10,4,4,'#ffc044');if(fire)box(4,-9,5,5,'#ed9931')}
if(!side&&!two&&!lightHand)arm(-1);
r(-6,-25,8,4,ink);r(-4,-26,3,2,ink);r(-5,-24,6,3,hair);
r(1,-26,3,4,ink);r(3,-27,2,4,ink);r(1,-25,3,3,hair);
const rows=[
'....########....','..##hhhhhhhh##..','. #hhlllhhlhhhh#.','.#hllhhhhhhdhh#.','#hhhhhhhdhhhhhd#','#hdhhhdhhhdhhdd#','#dhhhddhhdddddd#','#ddhdssddssdhdd#','.#dssssspssssd#.','.#ss#sssss#sss#.','.#ps#sssss#ssp#.','..#pssssssssp#..','...#pss##ssp#...','....##pppp##....','......####......'];
const palette={g:'#5bb435',r:'#ff3435',o:'#b91c30','#':ink,h:hair,l:fire?'#74515a':'#ad5c2e',d:fire?'#251c2b':'#421e19',s:skin,p:shade};
rows.forEach((row,j)=>[...row.replace(' ','')].forEach((v,k)=>{
 if(!palette[v])return;
 if(back&&j>=6&&v!=='#')v=j>10?'d':(k+j)%5?'h':'d';
 if(back&&j>=8&&j<13&&k>=4&&k<=11)v=j>=13?'#':j>10?'d':'h';
 if(side&&j>=7&&k<9&&v!=='.')v=k<3?'d':j<11?'h':k<6?'d':'p';
 if(side&&j>=8&&k===10)v='s';
 if(side&&k===12&&(j===9||j===10))v='#';
 if(fall>.25&&j===9&&(k===4||k===10))v="s";
 r(k-8,j-24,1,1,palette[v])
}));
if(side){r(-5,-15,3,3,skin);r(6,-14,2,2,skin)}
if(!back&&fall<.25){
 if(side){r(4,-15,2,3,ink);r(3,-17,3,1,hair)}
 else for(const sign of [-1,1]){r(sign*4-1,-15,2,3,ink);r(sign*4-1,-17,3,1,hair)}
}
if(fire){box(-7,-8,5,4,'#ef9939');r(-6,-7,3,1,'#ffe07e');r(-4,-6,1,4,'#e3a438')}
if(kit[7])r(-7,-4,2,2,'#64e7ff');
if(kit[0]){
 box(-7,-25,14,7,'#783821');box(-9,-21,18,4,'#db8535');r(-3,-24,6,1,'#ffca65');
 box(side?4:-2,-24,4,7,'#ffbf45');if(back)r(-7,-18,14,5,'#79442e')
}
if(kit[1]){box(-5,-9,10,9,'#793c23');r(-4,-8,8,2,'#ca7839');r(-1,-7,2,6,'#fac464')}
const runeGlow=!kit[12]&&Math.sin(a)>.3;
if(kit[8]==='runeCharm'&&!back){
 const x=side?4:0;
 box(x-3,-9,7,7,'#faae25');r(x-2,-8,5,5,'#40132f');r(x-1,-7,3,4,'#ff5420');
 r(x,-8,1,5,'#ffd74a');r(x,-5,1,2,'#fffac1');r(x-2,-6,1,1,'#7fffff');r(x+2,-6,1,1,'#7fffff');
 if(runeGlow){r(x+1,-9,1,3,'#ff8221');r(x,-10,1,1,'#ffee72')}
}else if(kit[8]&&!back){box(0,-9,4,5,'#ff9f26');r(1,-8,2,2,'#ff4621')}
if(!fall){
 if(back&&kit[6]==='cape'){box(-6,-10,12,12,'#26613b');r(-5,0,10,1,'#efb34b')}
 if(kit[4]==='bow'&&(side||back)){box(-9,-11,5,12,'#94411d');for(let i of [-9,-6]){r(i,-16,1,7,'#dfab71');r(i,-16,2,3,'#f4edde')}}
 if(kit[4]==='sword'&&held!=='sword'){limb(-4,-6,-10,3,3,'#925333');box(-6,-8,5,4,'#ffc162')}
 if(kit[5]==='shield'&&held!=='shield'&&(side||back)){const x=side?-10:-4;box(x,-11,side?4:10,12,'#e9a547');if(back){box(x+1,-10,8,9,'#773c27');box(x+3,-8,4,5,'#ffd35e')}}
 if(kit[13]&&(back||side)){
  const x=side?-8:0,w=side?3:6;
  box(x-w,-10,w*2+1,12,'#176671');box(x-w-1,-12,w*2+3,5,'#c86f28');
  r(x-w,-11,w*2,1,'#ffdc75');
  for(const t of [-1,1]){r(x+t*(w-1),-11,1,11,'#74351f');r(x+t*(w-1),-2,1,1,'#ffbe44')}
  r(x-2,-7,5,5,ink);r(x,-7,1,5,runeGlow?'#ffffff':'#55dcef');
  r(x-1,-6,3,1,'#70ffff');if(runeGlow){r(x-2,-5,1,1,'#84fffe');r(x+2,-5,1,1,'#84fffe')}
 }
 if(lightHand){
 const Y=-5+Math.round(stride),ember=kit[5]==='emberLamp';
 sleeve(-1,-9,Y);
 if(kit[5]==='mineLamp')expeditionOverlay(c,-9,Y,{lamp:true,lit,walking:move,time:f*120,low:kit[10],reduced:kit[12]});else if(kit[5].endsWith('Lamp')){
 box(-11,Y-2,5,5,'#716169');box(-13,Y+1,9,9,ember?'#ffb03c':'#a3afc2');
 r(-11,Y+3,5,5,lit?(ember?'#fa4b14':'#ffad24'):'#342337');
 if(lit)r(-10,Y+4,3,3,'#fff89a')
 }else{
 box(-10,Y-7,3,11,'#8d4622');
 if(lit){const lean=d===3?-draft:draft;box(-11,Y-12,5,6,'#ff6518');if(lean)r(-10+4*lean,Y-14,3,2,'#ff8821');r(-10+2*lean,Y-13+f%2,3,5,kit[5]==='torch'?'#ffb12b':'#ffed50');r(-9,Y-10,1,3,'#ffffb7')}
 }
 fist(-9,Y)
 }
}
if(!held)arm(1);else if(!(back&&(striking||mining)))grip();
c.restore()
}

 if(portrait){m=0;d=portrait.dir||0;f=portrait.frame||0;figure(ctx,44,57);return tex}
 for(m=0;m<counts.length;m++)for(d=0;d<4;d++)for(f=0;f<counts[m];f++){
  const x=(8*d+f)*size,y=m*size;
  figure(tex.context,x+44,y+50);
  add(m*32+d*8+f,x,y)
 }
 m=0;d=0;f=0;
 for(let n=0;n<10;n++){
  const x=n*size,y=6*size;
  figure(tex.context,x+44,y+50,[0,.03,.08,.16,.28,.45,.67,.86,1,.98][n]);
  add(192+n,x,y)
 }
 m=3;
 for(attack=0;attack<8;attack++){
  d=[1,1,0,3,3,3,2,1][attack];
  for(f=0;f<6;f++){
   const x=((attack%4)*8+f)*size,y=(7+Math.floor(attack/4))*size;
   figure(tex.context,x+44,y+50);
   add(224+attack*8+f,x,y);
  }
 }
 tex.refresh();return tex
}

// La silueta, los materiales y el desgaste se comparten con el explorador del piloto.
export function drawHeldItem(r,box,item,meta,k,dist,f,mining,striking,lit,chipped,kit){
 const ink='#211322';
  const steel=meta?.color||'#bbcadd',gold=meta?.edge||'#f4a53b',wood=meta?.t>=6?'#532741':'#ad5c28';
  if(k==='sword'||k==='knife'){
   const n=k==='knife'?9:17;
   box(-5,-2,10,4,wood);box(3,-5,3,11,gold);
   box(6,-2,n,5,steel);r(7,-1,n-2,1,'#f8ffff');r(n+6,-1,2,3,ink);r(n+6,0,1,1,steel);
  }else if(k==='spear'){
   box(-17,-1,35,3,wood);box(13,-2,4,5,gold);
   for(let i=0;i<8;i++){const h=3-Math.floor(i/2);r(17+i,-h,1,h*2+1,ink);if(h)r(17+i,1-h,1,h*2-1,steel)}
  }else if(k==='bow'){
   for(let i=-13;i<=13;i++){
    const X=-Math.round(i*i/24);
    r(X-1,i,3,2,ink);r(X,i,1,1,gold);
    r(-dist+(dist-7)*Math.abs(i)/13,i,1,1,'#fff4cf');
   }
   if(striking&&f<4){r(-dist,0,dist+8,1,wood);r(6,-1,2,3,steel)}
  }else if(k==='shield'){
   for(let i=-9;i<=9;i++){let w=7-Math.floor(Math.abs(i)**2/16);r(-w,i,2*w+1,1,ink);r(1-w,i,2*w-1,1,steel);if(w>3)r(2-w,i,2*w-3,1,'#4e5173')}
   box(-2,-2,5,5,gold);
  }else if(k&&k!=='fists'){
   const length=k==='rod'||k==='rod2'?20:13;
   box(mining?-8:-4,-1,length+(mining?9:5),3,k==='rod2'?'#e0ab5a':wood);
   if(k==='axe'||k==='saxe'){box(9,-4,6,10,steel);r(10,4,4,1,'#fcf4cc')}
   if(k==='pickaxe'||k==='spick'){box(10,-7,4,15,steel);r(9,-8,3,2,ink);r(9,7,3,2,ink)}
   if(k==='hammer')box(9,-5,7,11,steel);
   if(k==='shovel'){box(11,-3,8,7,steel);r(19,-2,1,5,ink)}
   if(k==='sickle'){for(let i=0;i<15;i++)r(9+5*Math.cos(i*.24),-4+5*Math.sin(i*.24),2,2,steel)}
   if(k==='rod'){box(2,-4,5,5,steel);r(4,-3,1,2,gold);r(18,0,2,8,gold);r(18,7,3,3,'#e53120')}
   if(k==='torch'){box(10,-3,5,7,wood);if(lit){r(14,-3,5,6,'#f35216');r(16,-1,5,2,'#ffff7b')}}
   if(k==='net'){box(12,-6,11,13,'#795d46');for(let j=13;j<23;j+=3)r(j,-5,1,11,steel);for(let j=-5;j<6;j+=3)r(13,j,9,1,steel)}
  }
  if(meta){
   r(4,-1,3,2,meta.t===5?'#1b9491':gold);
   r(11,-1,2,2,gold);
   if(meta.t>=6){r(9,-2,2,3,meta.edge);r(10,-1,2,1,meta.t===7?'#ff4216':'#ba57ff')}
   if(chipped){r(12,0,1,3,ink);r(13,-1,1,2,ink)}
  }
  // El transformado de la empuñadura también orienta el cristal y los flejes.
  if(item==='sonarPick'){
   box(6,-2,4,5,'#df8724');
   for(const sign of [-1,1]){
    for(let i=0;i<5;i++)r(12+i,sign*(3+i)-1,3,3,ink);
    for(let i=0;i<5;i++)r(13+i,sign*(3+i),1,1,i<2?'#97a1c1':'#e5edff')
   }
   box(13,-3,6,7,'#0857bf');r(15,-2,3,5,'#11d9ff');r(16,-1,2,2,kit[12]||f%3?'#88ffff':'#ffffff')
  }else if(item==='heavyHammer'){
   box(8,-7,8,15,'#4b4c69');r(9,-6,4,13,'#858da8');r(9,-6,1,13,'#e9f5ff');
   for(const y of [-4,3]){r(9,y,6,2,'#f59320');r(9,y,2,2,'#ffeb70')}
   r(11,0,2,2,ink);r(11,0,1,1,'#fff38c')
  }
}
