// Indexed in order of increasing timing difficulty, times in seconds.
export const ores=[
 ['copper','Cobre',1.5,'#8d3526','#ee732f','#ffcd76','piedra'],
 ['tin','Estaño',1.4,'#466595','#95bdde','#edffff','piedra'],
 ['minCoal','Carbón mineral',1.3,'#191728','#363344','#716d84','piedra'],
 ['iron','Hierro',1.2,'#77372e','#aa7361','#e4d7cd','bronce'],
 ['silver','Plata',1.0,'#646691','#bfc7ec','#ffffff','hierro'],
 ['goldOre','Oro',.9,'#aa5212','#ffb519','#fff591','hierro'],
 ['obsidian','Obsidiana',.8,'#181027','#472877','#cb87ff','acero'],
 ['emberGem','Cristal de Ascua',.7,'#9a1030','#ff461c','#ffef72','obsidiana']
];
export const deposits=[['Pequeño',2,4,38,3],['Mediano',5,8,58,5],['Grande',9,15,84,8],['Veta enriquecida',16,25,102,11]];
export function veinAt(a,b,kind,shrine){
 let seed=(Math.imul(a+13,374761393)^Math.imul(b+41,668265263))>>>0;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const x=a*450+225,y=b*280+140;
 const edge=Math.abs(x-shrine.x)<680&&Math.abs(y-shrine.y)<510;
 const pool=[[0,1],[0,0,1,2],[1,2,2,3],[1,2,3,3,4,5,6]];
 const ore=edge?(a+b)%2?7:6:pool[kind][Math.floor(rand()*pool[kind].length)];
 const chance=rand(),tier=chance<.08?3:chance<.3?2:chance<.72?1:0;
 const spots=[];
 for(let i=0;i<32;i++)spots.push([a*450+58+Math.floor(rand()*334),b*280+85+Math.floor(rand()*169)]);
 return {ore,tier,spots}
}
export function veinBox(r){
 const w=Math.round(deposits[r.tier][3]*.83),h=Math.round(w*.36);
 return {x:r.x-w/2,y:r.y-h,w,h}
}
export function oreStrike(r,perfect,rand=Math.random,power=2,obsidian=false){
 const [,min,max,,hits]=deposits[r.tier],total=hits+Math.max(0,r.ore-2);
 const damage=Math.min(total,(r.damage||0)+(perfect?2:1)*Math.max(1,power/2));
 const bonus=(r.bonus||0)+(perfect&&rand()<(obsidian?.6:.35)?1:0);
 return {damage,bonus,progress:damage/total,amount:damage===total?min+Math.floor(rand()*(max-min+1))+bonus:0}
}
export function cueState(r,now){
 const t=(now-r.start)/ores[r.ore][2];
 return {t,ready:t>=.79&&t<=1.04,visible:t>=0&&t<=1.04}
}
// Small integer polygons, scan-converted to avoid antialiased edges.
function mineralCanvas(i,icon){
 const c=document.createElement('canvas');c.width=40;c.height=32;
 const g=c.getContext('2d'),[,,,dark,mid,bright]=ores[i],ink='#1b1427';
 function poly(color,...p){
  for(let y=0;y<32;y++){
   const xs=[];
   for(let k=0;k<p.length;k+=2){
    const j=(k+2)%p.length;
    if((p[k+1]>y)!==(p[j+1]>y))xs.push(Math.round(p[k]+(y-p[k+1])*(p[j]-p[k])/(p[j+1]-p[k+1])))
   }
   xs.sort((a,b)=>a-b);g.fillStyle=color;
   for(let j=0;j<xs.length;j+=2)g.fillRect(xs[j],y,xs[j+1]-xs[j],1)
  }
 }
 function lump(x,y,w,h,d,m,l){
  poly(ink,x-w,y-2,x-w,y-h+5,x-w+5,y-h,x+3,y-h,x+w,y-h+5,x+w,y-3,x+3,y,x-5,y);
  poly(d,x-w+2,y-3,x-w+2,y-h+6,x+2,y-h+2,x+w-2,y-h+5,x+w-2,y-4,x+2,y-2);
  poly(m,x-w+2,y-3,x-w+2,y-h+6,x+1,y-h+3,x+3,y-6,x-3,y-3);
  poly(l,x-w+2,y-h+6,x-w+6,y-h+2,x+3,y-h+2,x+w-2,y-h+5,x,y-h+8);
 }
 function shard(x,y,w,h,lean){
  poly(ink,x-w,y-3,x-w+lean,y-h+5,x+lean,y-h,x+w+lean,y-h+5,x+w,y-3,x,y);
  poly(dark,x-w+1,y-3,x-w+lean+1,y-h+5,x+lean,y-h+2,x+w+lean-1,y-h+5,x+w-1,y-4,x,y-1);
  poly(mid,x-w+1,y-3,x-w+lean+1,y-h+5,x+lean,y-h+7,x,y-1);
  poly(bright,x-w+lean+1,y-h+5,x+lean,y-h+2,x+w+lean-1,y-h+5,x+lean,y-h+7);
  poly(i===7?bright:mid,x-w+1,y-4,x+lean,y-h+9,x+2,y-3,x,y-1)
 }
 if(!icon){
  const stone=['#353044','#625f74','#aba8ae'];
  lump(19,30,15,i<=5?26:19,...stone);lump(9,32,8,13,...stone);lump(31,31,8,12,...stone)
 }
 if(i===0&&!icon){
  for(const [x,y,u,v] of [[6,24,16,18],[16,18,19,9],[16,18,26,21],[26,21,32,12],[26,21,23,29],[13,6,19,10]]){
   for(let n=0;n<=12;n++){
    const a=Math.round(x+(u-x)*n/12),b=Math.round(y+(v-y)*n/12);
    g.fillStyle=dark;g.fillRect(a-1,b-1,4,4);g.fillStyle=mid;g.fillRect(a,b,2,2);g.fillStyle=bright;g.fillRect(a,b,1,1)
   }
  }
  g.fillStyle='#68b19d';g.fillRect(9,12,4,2);g.fillRect(29,24,3,2)
 }else if(!icon&&i===4){
 for(const [x,y,w,h] of [[5,23,10,5],[14,18,9,9],[17,24,14,8],[23,16,7,6],[10,13,6,4]]){
 poly(dark,x-1,y,x+w,y-h-2,x+w+2,y-h+2,x,y+4);
 poly(mid,x,y,x+w,y-h,x+w,y-h+2,x,y+3);
 poly(bright,x,y,x+w,y-h,x+w-2,y-h+3,x,y+1)
 }
 }else if(!icon&&[1,2,5].includes(i)){
 for(const [x,y] of [[10,23],[19,15],[24,27],[30,19],[12,30],[27,11]]){
 const w=i===2?6:i===1?4:5;
 lump(x,y,w,w+4,dark,mid,bright);
 g.fillStyle=bright;g.fillRect(x-2,y-w-2,3,2);
 g.fillStyle=i===2?'#414255':'#fff4c9';g.fillRect(x-2,y-w-2,2,1)
 }
 }else if(i===4||i>=6){
  const w=i===4?4:7;
  shard(12,28,w,21,-5);shard(27,29,w,20,5);shard(19,31,w,31,i===6?5:0);
  if(i===4){shard(13,31,4,14,-7);shard(24,32,4,13,7)}
 }else if(i===3&&!icon){
  for(let j=0;j<3;j++){
   const x=6+j*2,y=9+j*7;
   poly(dark,x,y,x+21,y-5,x+24,y+1,x+3,y+6);
   poly(mid,x,y,x+21,y-5,x+21,y-1,x+2,y+4);
   poly(bright,x,y,x+20,y-5,x+19,y-3,x+2,y+2)
  }
 }else if(i===1){
  for(const [x,y] of [[11,11],[23,5],[19,19]]){
   g.fillStyle=ink;g.fillRect(x-2,y-2,14,14);g.fillStyle=dark;g.fillRect(x,y,10,10);
   g.fillStyle=mid;g.fillRect(x,y,7,10);g.fillStyle=bright;g.fillRect(x,y,10,3)
  }
 }else{
  lump(20,23,11,i===2?22:18,dark,mid,bright);lump(10,31,9,15,dark,mid,bright);lump(29,30,9,i===2?20:14,dark,mid,bright)
 }
 if(i===7){
 poly('#ff7222',15,28,19,10,24,26,20,31);
 poly('#ffed6c',17,26,20,18,22,28,19,30)
 }
 if(i===6)poly('#b381fc',17,20,24,3,21,17);
 return c
}
export function oreArt(art){
 const css=document.createElement('style');
 ores.forEach(([k],i)=>{
  art[k]=mineralCanvas(i,true);art['vein'+i]=mineralCanvas(i,false);
  css.textContent+='.px-'+k+'{background-image:url('+art[k].toDataURL()+')}'
 });
 document.head.append(css)
}
