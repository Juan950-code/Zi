// Original integer pixel sprites. Render at 2× with bottom centre origin.
export function roomArt(type,stage=0){
 const wall=type.startsWith('wall'),c=document.createElement('canvas');
 c.width=wall?48:96;c.height=wall?32:56;
 const g=c.getContext('2d'),ink='#160f20',gold='#ffc34c',ice='#66f9f9',white='#fff8bf',
 wood=['#502525','#915037','#cd7644','#fbb567'],rock=['#302540','#544968','#867d9f','#bbafca'];
 const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};
 function line(x,y,a,b,col,n=1){
  const steps=Math.max(Math.abs(a-x),Math.abs(b-y),1);
  for(let i=0;i<=steps;i++)r(x+(a-x)*i/steps,y+(b-y)*i/steps,n,n,col)
 }
 function block(x,y,w,h,p=wood){
  r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,p[0]);r(x+1,y+1,w-3,h-3,p[1]);
  r(x+1,y+1,w-3,1,p[2]);r(x+1,y+1,1,h-3,p[2]);r(x+2,y+1,Math.min(4,w-4),1,p[3])
 }
 function rune(x,y,i){
  if(i===0){line(x,y-3,x-3,y+2,ice);line(x,y-3,x+3,y+2,ice);r(x-3,y+2,7,1,ice)}
  else if(i===1)for(let a of [-1,1])for(let b of [-1,1])line(x+3*a,y,x,y+3*b,ice);
  else for(const a of [-1,1]){r(x+3*a,y-2,1,5,ice);r(x-2,y+3*a,5,1,ice)}
 }
 function pile(x,y){
  block(x-5,y-6,8,6,rock);block(x,y-4,6,5,rock);block(x-6,y-2,6,4,rock)
 }
 if(wall){
  const j=Number(type[4]),p=[rock,['#513024','#935835','#cf9659','#ffe4a8'],['#271631','#442757','#79479b','#ce96ff']][j];
  if(stage===3){
   for(const x of [0,41]){block(x,18,7,8,p);block(x,24,7,7,p);pile(x+3,30)}
   return c
  }
  for(let y=0;y<4;y++){
   let x=0;
   while(x<47){
    const w=48-x<=18?48-x:9+((x+3*y+4*j)%6);
    block(x,7*y,w,8,p);
    if(j!==1){r(x,7*y,3,1,ink);r(x+w-2,7*y+1,2,1,ink);r(x+3,7*y+4,2,1,p[0])}
    x+=w-1
   }
  }
  const crack=points=>{
   for(let i=2;i<points.length;i+=2){
    const [x,y,a,b]=points.slice(i-2,i+2);
    line(x,y,a,b,ink,stage+1);line(x-1,y,a-1,b,p[3])
   }
  };
  crack([29,4,22,12,24,15,17,23]);
  if(stage){crack([22,12,14,9,10,12,4,8]);crack([23,16,29,17,31,21,37,25])}
  if(stage>1){crack([23,12,36,9,41,2]);crack([15,10,10,18,1,20]);crack([18,22,14,28]);crack([28,6,25,0]);pile(30,30)}
  pile(7,30);pile(41,30);
  if(j===1){for(const y of [27,30])r(14,y,20,2,wood[1]);for(const x of [16,29])block(x,25,4,9,rock)}
  if(j===2)for(let i=0;i<3;i++)rune(9+15*i,14,i);
  if(!j)for(const [x,y] of [[29,13],[35,11],[31,17],[40,14],[36,19]])r(x,y,2,1,'#fff2ce');
  return c
 }
 function fire(x,y,blue=false){
  for(let i=0;i<12;i++){
   const w=1+Math.floor(i/2),a=Math.sin(i*.8)*1.6;
   r(x-w+a,y-12+i,w*2,1,blue?'#13a6e6':'#f44811');
   if(i>3)r(x-w+2,y-12+i,w*2-3,1,blue?ice:gold)
  }
  r(x-1,y-5,3,5,white);r(x+3,y-15,1,2,blue?ice:gold)
 }
 function gem(x,y,h,purple=false){
  const a=purple?['#572a75','#aa50df','#ec9aff']:['#146081','#1eb4c9',ice];
  for(let i=0;i<h;i++){
   const w=Math.min(i+1,4);
   r(x-w,y-h+i,w*2+1,1,ink);
   r(x-w+1,y-h+i,w*2-1,1,a[0]);r(x,y-h+i,w,1,a[1]);r(x-1,y-h+i,2,1,a[2])
  }
  r(x,y-h+2,1,4,white)
 }
 r(4,40,88,4,'#11082099');
 for(const x of [3,86]){
  block(x,4,7,40);line(x+2,19,x===3?19:73,5,ink,4);line(x+3,19,x===3?20:74,5,wood[2],2);
  block(x,39,8,6,rock);
  const a=x===3?12:77;
  r(a+3,6,1,10,ink);block(a,14,7,10);r(a+1,16,5,6,gold);r(a+2,17,2,4,white)
 }
 block(2,1,92,7);
 for(const x of [5,13,81,88])r(x,3,2,2,ink);
 if(type==='camp'){
  for(let i=0;i<33;i++){
   const w=Math.floor(i*.58);
   r(34-w,10+i,w*2+4,1,ink);r(35-w,10+i,w*2+2,1,i%9===0?'#ac6b43':'#dfab65');
   r(36,10+i,w,1,'#945635');
   if(i>9){const a=Math.floor((i-9)*.42);r(34-a,10+i,2*a,1,ink)}
  }
  for(const i of [-1,1])line(35,9,35+i*21,43,'#ffe092');
  block(10,43,27,10,['#453132','#767349','#a6a669',white]);r(12,45,7,5,white);
  for(let x=55;x<=70;x+=5)block(x,42,7,6,rock);fire(66,44);
  for(let x=56;x<=71;x+=5)block(x,46,7,5,rock)
 }else if(type==='store'){
  for(const [x,y] of [[13,29],[28,29],[21,15],[68,30],[70,16]]){block(x,y,16,15);line(x+2,y+2,x+12,y+11,wood[2],2);line(x+2,y+11,x+12,y+2,wood[3])}
  for(const y of [46,51])r(19,y,58,2,rock[2]);
  pile(49,37);block(39,35,24,12,rock);for(const x of [41,56])block(x,45,6,6,rock);
  block(68,34,14,17);for(const y of [36,46])r(67,y,16,2,rock[2])
 }else if(type==='forge'){
  block(45,5,12,23,rock);block(36,16,30,25,rock);block(32,33,38,11,rock);
  r(41,24,20,15,ink);fire(50,38);r(40,40,23,1,gold);
  block(19,35,11,15);block(21,30,8,8,rock);block(14,26,22,7,rock);pile(75,43)
 }else if(type==='library'){
  for(const x of [18,50]){
   block(x,9,29,31);
   for(let y=12;y<=32;y+=10){
    r(x+2,y,24,7,ink);
    for(let i=0;i<6;i++){r(x+3+i*4,y+i%2,3,7-i%2,['#ba5545','#679baa','#529564','#ac8152'][(i+y+x)%4]);r(x+3+i*4,y+4,3,1,gold)}
   }
  }
  block(43,40,9,13);block(36,34,23,11);r(38,35,18,7,white);r(47,35,1,7,wood[2]);for(const x of [40,49])for(const y of [37,39])r(x,y,5,1,wood[1])
 }else if(type==='treasure'){
  for(let i=0;i<3;i++)block(32-6*i,34+6*i,32+12*i,7,rock);
  for(const x of [20,64]){block(x,7,12,25);r(x+2,9,8,21,'#16636b');r(x+4,15,4,5,gold);for(let i=0;i<6;i++)r(x+2*i,43+i%3*3,3,2,gold)}
 }else if(type==='shrine'){
  for(const x of [17,33,58,75]){block(x,14+Math.abs(45-x)%9,10,27,rock);rune(x+5,30,x%3)}
  block(35,38,27,12,rock);block(32,34,33,6,rock);rune(48,44,1);fire(49,34,true)
 }else if(type==='crystal'){
  for(const x of [18,46,73]){pile(x,43);gem(x-6,40,13,x===73);gem(x+5,42,18,x===18);gem(x,40,x===46?29:18,x!==46)}
 }
 return c
}
export function roomIcon(type){
 const c=document.createElement('canvas');c.width=c.height=10;
 const g=c.getContext('2d'),icons={camp:[4,10,10,21,21,31],store:[31,17,10,4,10,31],forge:[31,14,4,4,14,31],library:[17,27,31,21,21,27],treasure:[14,17,31,27,17,31],shrine:[4,14,21,4,14,31],crystal:[4,10,17,17,10,4],wall0:[31,27,23,27,19,31],wall1:[21,31,21,21,31,21],wall2:[4,14,31,10,14,4]};
 g.fillStyle='#120c1d';g.fillRect(0,0,10,10);
 g.fillStyle=({camp:'#ff9556',forge:'#ffa14c',store:'#ffe199',library:'#d0adff',shrine:'#54f9ff',crystal:'#ffa1ff',treasure:'#ffd655'})[type]||'#ebf4ff';
 (icons[type]||icons.wall0).forEach((n,i)=>{for(let j=0;j<5;j++)if(n&(1<<j))g.fillRect(2+j,1+i,1,1)});
 return c
}
