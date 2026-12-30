import {zirconHair} from './pilotHero.mjs';
// Zirion Studio ZS.2.4.1 | Propuestas 05, 06, 07. Lienzo 96×96, apoyo (48,58).
// Cuerpo, colores, complementos y flequillo adaptados del piloto ZS.2.3.1.
// Los datos de cuadro se leen en coordenadas del actor antes del reflejo.
// 05 termina en guardia sostenida. 06 parte de esa pose y vuelve a ella.
// 07 conserva el pie de apoyo y desplaza caderas, cabeza y manos por separado.
export function guard241(ctx,id,i,dir,variant='A',look=0,kit=[]){
 const {round:R,cos,sin,abs,max,PI}=Math;
 const hurt=id===7, block=id===6, ornate=variant==='B';
 const phase=(block?7+i:i)*PI/4;
 const mir=dir===3||dir===4||dir===5,angle=(mir?(12-dir)%8:dir)*PI/4;
 const dx=R(cos(angle)*100)/100,dy=R(sin(angle)*100)/100;
 const side=!dy,back=dy<0,diag=dx>.1&&!side;

 // Desplazamiento del tronco, flexión de rodillas y compensación del cuello.
 const recoil=hurt?(ornate?[0,-3,-8,-7,-4,-2,1,0]:[0,-1,-4,-3,-2,-1,0,0]):
   block?[1,3,-1,-2,0,2,2,1]:[0,-1,-2,-1,1,2,2,1];
 const squat=hurt?(ornate?[0,1,-2,-1,2,4,2,0]:[0,1,-1,0,1,2,1,0]):
   block?[2,1,3,4,3,2,1,2]:[0,1,2,3,3,2,1,2];
 const nod=hurt?(ornate?[0,-1,-3,-2,0,3,2,0]:[0,-1,-1,-1,0,1,1,0]):
   block?[0,1,-2,-1,0,1,0,0]:[0,0,-1,0,1,1,0,0];
 const tx=R(dx*recoil[i]),ty=squat[i]+R(dy*recoil[i]*.44);
 const brace=hurt?0:block?4:[0,0,1,3,4,4,4,4][i];
 const wince=hurt&&i>=1&&i<=(ornate?5:3);
 const ranger=look===1,fire=look===2,ink='#191326',skin='#ffc58a',tan='#dc8150',lit='#ffda9f',deep='#813535',gold='#ffb634',shine='#ffed9a';
 const [shadow,coat,seam,light]=kit[1]?['#52233a','#983d28','#dc7830','#ffcf72']:
   ranger?['#163044','#195044','#45964d','#97d85d']:fire?['#272039','#443452','#796082','#c799ae']:['#16265a','#164691','#147cd0','#37dafa'];
 const scarf=fire?'#f82538':ranger?'#e3a543':'#ff6328';
 const r=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(R(x),R(y),w,h)};
 const box=(x,y,w,h,color)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,color)};
 const bar=(x,y,u,v,w,color)=>{
  const n=max(abs(u-x),abs(v-y),1);
  for(let j=0;j<=n;j++)r(x+R(j*(u-x)/n)-(w>>1),y+R(j*(v-y)/n)-(w>>1),w,w,color)
 };
 ctx.save();ctx.translate(48,58);if(mir)ctx.scale(-1,1);
 r(-14,-2,28,4,'#10172955');r(-11,-4,22,7,'#10172955');r(-8,-2,16,3,'#15102a66');
 const cape=(look||kit[6]==='cape')&&kit[6]!=='hidden';
 const cloth=()=>{
  if(!cape)return;
  for(let j=0;j<17;j++){
   const end=j/16,s=R(tx-dx*(6+end*(3+max(0,-recoil[i]*.5)))+end*2*sin(phase-j*.26));
   const w=R((side?4:7)+end*3),y=ty-21+j;
   r(s-w,y,2*w,1,ink);
   if(j>0&&j<16){r(s-w+1,y,2*w-2,1,j===14?gold:fire?'#871833':'#145041');r(s-2,y,4,1,fire?'#c62334':'#268060')}
  }
 };
 const leg=sign=>{

  const x=sign*(side?0:diag?3:4)+(sign===-1?-R(brace*(side?2:diag?1:.5)):0);
  const y=-1+(side?sign:0)-(sign<0&&!hurt&&!block&&i===2?2:0);
  const heel=kit[3]==='explorerBoots'?'#698239':kit[3]?'#462138':'#8f4027';
  const sx=R(tx/2)+sign*3;
  bar(sx,-12+ty,x,y-4,7,ink);bar(sx,-12+ty,x,y-4,5,kit[2]?'#914c30':'#203460');
  r(x-2,y-7,4,2,kit[2]?'#de8340':'#365b88');
  box(x-3,y-5,7,5,heel);box(x-3,y-3,side?9:8,5,heel);
  r(x-2,y-4,5,1,kit[3]?gold:'#dd7130');r(x-2,y-2,4,1,'#e68a39');r(x+1,y,3,1,'#542431');
 };
 const bag=()=>{
  if(!kit[13])return;
  const x=tx-(side?14:diag?11:7),y=ty-22;
  box(x,y,14,15,'#864027');box(x-1,y+3,16,8,'#0a615e');box(x+1,y-1,13,7,'#a7562f');
  r(x+2,y,10,2,'#fdb748');r(x+5,y+3,4,7,gold);r(x+6,y+4,2,3,'#24e7e1');
  r(x+2,y+11,10,1,'#ffd36d');r(x+1,y+3,1,6,'#5cced0')
 };
 if(!back)cloth();
 leg(-1);leg(1);
 if(side)bag();
 if(!back&&fire){
  for(let j=0;j<18;j++){const h=R(2*sin(phase-j*.32));r(tx-4-j,ty-24+h,1,5,ink);r(tx-4-j,ty-23+h,1,3,scarf)}
 }
 // El anclaje +1 es el puño del asa. El saliente del brocal se mide desde él.
 const lift=block?[6,8,7,5,5,7,6,6][i]:[0,1,3,5,7,8,7,6][i];
 const thrust=block?[0,3,0,-2,-1,1,1,0][i]:[-4,-4,-3,-2,0,1,0,0][i];
 const gripX=tx+(side?10+thrust:diag?11+thrust:back?11+R(thrust/2):12-lift);
 const gripY=ty-13-lift+(back?-4:side?0:diag?1:2);
 const shieldX=gripX+(side?6:diag?3:0),shieldY=gripY;
 const rim=side?5:diag?8:9;
 const flare=block&&i===2;
 const bronze='#a44c23',ochre='#df7f27',dusk='#5f2926',glint='#fffde3';
 // Escudo en forma de gota. Proyección discreta según el rumbo.
 function shield(){
  const spans=[1,4,7,9,9,9,9,9,9,9,9,9,9,8,8,7,6,5,4,3,1,0];
  const tilt=block?[0,1,-1,-1,0,1,0,0][i]:[-3,-3,-2,-1,0,1,0,0][i];
  const point=(u,v,color)=>{
   const skew=R((10-v)*tilt/10);
   r(shieldX+u+skew,shieldY+v-10,1,1,color)
  };
  const size=v=>v<0||v>=spans.length?-1:R(spans[v]*rim/9);
  const edge=(x,y)=>abs(x)>size(y);
  const border=(x,y)=>edge(x-1,y)||edge(x+1,y)||edge(x,y-1)||edge(x,y+1);
  const edgeWidth=side?3:diag?2:1;
  for(let v=0;v<spans.length;v++){
   const w=size(v);
   for(let k=edgeWidth;k>0;k--)point(-w-k,v,k===edgeWidth?ink:v<=6?ochre:dusk);
   for(let u=-w;u<=w;u++){
    const a=abs(u),sun=u<0||v<6;
    let c;
    if(border(u,v))c=ink;
    else if(border(u-1,v)||border(u+1,v)||border(u,v-1)||border(u,v+1))
     c=flare?glint:sun?shine:gold;
    else if(a>=w-2||v<=4||v>=17||a>size(v+2)-1)
     c=sun?ochre:bronze;
    else if(back)c=u<0?bronze:dusk;
    else if(!ornate){
     c=u<0?'#ab392d':'#772234';
     if(a<=(side?0:1)||v===8||v===9)c=flare?glint:v===8?shine:gold;
    }else{
     c=u<0?'#185592':'#16275c';
     // Llamas de esmalte en torno a un cabujón facetado.
     const band=R((rim-3)*.8);
     if((a===band&&v>=6&&v<=10)||(a===band-1&&v>=9&&v<=12)
       ||(a===band-2&&v>=12&&v<=13)||(a===0&&v>=13&&v<17))
      c=v<9||v>13?gold:ochre;
     const q=R(a*(side?1.7:1.25))+abs(v-10);
     if(q<=5)c=q===5?dusk:q===4?(sun?shine:gold):q===3?ink:
      flare?glint:v<=9&&u<=0?'#e6ffff':v<=10?'#46f4fb':u<=0?'#03acd9':'#2451aa';
     if(a===0&&v>=3&&v<6)c=v===3?shine:gold;
     if(a===rim-3&&(v===5||v===12))c=shine;
    }
    point(u,v,c)
   }
  }
  if(back){
   box(shieldX-4,shieldY-5,8,11,dusk);
   r(shieldX-3,shieldY-4,6,2,gold);
   r(shieldX-3,shieldY+2,6,2,ochre)
  }
 }
 const arm=sign=>{
  const main=sign===1,sx=tx+sign*(side?1:diag?6:8),sy=ty-21;
  const rest=side?1:diag?7:9;
  let x,y;
  if(hurt){
   const flinch=(ornate?[0,5,9,8,5,3,1,0]:[0,3,5,4,2,1,1,0])[i];
   const clutch=main?[0,0,0,1,4,6,3,0][i]:0;
   x=tx+sign*(rest+R(flinch*(side?1:.65))-clutch)+R(dx*clutch*1.6);
   y=ty-13-(main?flinch+clutch:R(flinch*.5));
  }else if(main){x=gripX;y=gripY}
  else{x=tx-rest+R(lift*.55);y=ty-13-R(lift*.8)}
  const ex=R((sx+x)*.5)-sign*(side?1:0),ey=max(sy+4,y+1);
  if(main&&back&&!hurt)shield();
  for(const [width,col] of [[7,ink],[5,coat]]){
   bar(sx,sy,ex,ey,width,col);bar(ex,ey,x,y,width,col)
  }
  box(sx-3,sy-2,7,6,seam);r(sx-2,sy-1,4,1,light);
  if(main&&side&&!hurt){
   r(x-4,y-1,2,5,bronze);r(x-4,y-1,1,5,gold);
   box(x-1,y-5,4,11,bronze)
  }else{
   r(x-2,y-4,5,2,'#af5130');r(x-2,y-4,5,1,kit[7]?light:gold)
  }
  box(x-3,y-3,7,7,kit[9]?'#a62a36':tan);
  r(x-2,y-2,5,3,kit[9]?'#e04d28':skin);r(x-2,y-2,3,1,kit[9]?'#ffc369':lit);
  if(kit[9])r(x-2,y+1,5,1,'#8ca5ba');
  if(main&&!back&&!hurt)shield()
 };
 const behind=back;
 if(side||back)arm(-1);
 if(behind)arm(1);
 // Chaqueta, solapas, cinturón y hebilla.
 const w=side?6:8;
 box(tx-w,ty-24,w*2+1,15,shadow);
 r(tx-w+1,ty-23,w*2-2,11,coat);r(tx-w+1,ty-23,w*2-4,7,seam);
 r(tx-w+1,ty-21,2,6,light);r(tx+R(dx*3),ty-20,2,6,shadow);
 r(tx-w+1,ty-14,w*2-1,3,'#65272a');r(tx-w+1,ty-14,w*2-2,1,'#c7702a');
 const clasp=tx+R(dx*3);r(clasp-2,ty-14,5,3,gold);r(clasp-1,ty-13,3,1,'#703128');
 if(back){cloth();bag()}
 if(!back&&!side)arm(-1);
 box(tx-w,ty-25,2*w+1,6,'#ab2732');r(tx-w+1,ty-23,w*2-1,2,scarf);r(tx-w+2,ty-23,5,1,shine);
 if(!back&&kit[6]!=='hidden'){
  const knot=tx-(side?5:diag?5:4);
  box(knot-2,ty-23,5,5,scarf);r(knot-1,ty-22,2,2,shine)
 }
 if(kit[8]&&!back){box(clasp-2,ty-21,5,6,gold);r(clasp-1,ty-20,3,3,'#ec2f20');r(clasp,ty-20,1,2,shine)}
 // Cabeza y flequillo escalonados. Los ojos nunca se interpolan.

 ctx.save();ctx.translate(tx+R(dx*(1+nod[i])),ty-46+(hurt?R(nod[i]*.5):0));
 const hair=fire?'#422339':'#712f24',dark=fire?'#261a33':'#401d23';
 box(-11,5,22,15,dark);box(-9,9,19,13,back?hair:tan);
 if(back){
  for(let m=0;m<7;m++){const x=-10+3*m,y=14+(m*3)%4;r(x,y,3,4,dark);r(x,y-2,2,4,hair)}
  r(-7,20,15,2,dark);r(-7,22,15,1,ink)
 }else{
  const left=side?1:diag?-5:-8;
  r(left,10,10-left,10,skin);r(left+1,11,8-left,6,lit);
  r(left+1,20,8-left,2,skin);r(left+2,22,6-left,1,ink);
  const eyes=side?[7]:diag?[-1,7]:[-5,4];

  for(const ex of eyes){
   const inward=side||ex<0?1:-1;
   if(wince){
    r(ex,14,3,1,deep);r(ex+1+2*inward,13,1,1,deep);
    r(ex,16,3,1,ink);r(ex+1+2*inward,17,1,1,ink);
    r(ex,18,3,1,deep);r(ex-1,19,4,1,'#f17c4a')
   }else{
    const focus=!hurt&&(block||i>=2);
    r(ex-1,13,4,1,deep);
    if(focus)r(ex+1+inward,14,2,1,deep);
    r(ex,15,3,4,ink);r(ex,15,1,1,'#fff');r(ex+1,18,1,1,'#156783');
    r(ex-1,19,3,1,'#ee8b5b')
   }
  }
  const lip=side?7:diag?2:-2;
  if(wince){
   r(lip,19,side?3:5,3,deep);
   r(lip,19,side?2:4,1,'#fff7cf');
   if(ornate)r(lip+1,21,side?1:3,1,'#ec6550');
  }else if(!side)r(diag?3:-1,20,3,1,deep);
  if(side||diag){box(left-3,14,5,5,tan);r(left-2,15,2,2,skin)}
 }
 const palette={'#':ink,L:fire?'#8a3d39':'#b95826',t:fire?'#d7743c':'#f49a4b',e:hair,d:dark,E:'#da712b'};
 zirconHair.forEach((row,y)=>{for(const [x,n,k] of row)r(x-12,y,n,1,palette[k])});
 if(kit[0]){
  box(-12,4,25,9,'#414160');box(-8,1,17,6,'#8596ba');r(-10,6,21,4,'#90afd2');r(-8,5,10,2,'#e0effa');r(-11,11,23,2,gold);
  box(-2,8,6,6,gold);r(0,9,2,3,'#2be1e3')
 }
 ctx.restore();
 if(!behind)arm(1);
 // El punto de impacto acompaña el borde del escudo, incluso en los giros.
 const star=(x,y,n,col)=>{
  r(x-n,y,2*n+1,1,col);r(x,y-n,1,2*n+1,col);
  if(n>2){r(x-1,y-1,3,3,shine);r(x,y-1,1,3,glint)}
 };
 if(block&&i>=1&&i<=6){
  const cx=shieldX+rim-(side?0:2),cy=shieldY-(back?6:side?3:4);
  if(i<=4)star(cx,cy,[0,1,5,3,1][i],i===2?glint:gold);
  if(!kit[12]&&i>=2){
   const rays=ornate?11:4,dist=[0,0,6,10,13,16,18][i];
   for(let k=0;k<rays;k++){
    const theta=-2.44+k*(ornate?.47:1.14);
    const u=cos(theta),v=sin(theta);
    const length=(ornate?dist:dist*.63)*(k%3===0?1.17:.9);
    const x=cx+R(u*length),y=cy+R(v*length)+(i>=5?i-4:0);
    if(i===6&&k%2===0)continue;
    if(ornate&&i<=4)bar(cx+R(u*(length-4)),cy+R(v*(length-4)),x,y,1,ochre);
    if(ornate&&i===3&&k%3===0)star(x,y,2,shine);
    else{r(x,y,1,1,gold);if(i<5)r(x,y-1,1,1,glint)}
   }
   if(ornate&&i<=4){
    const radius=[0,0,8,12,16][i];
    for(let k=0;k<64;k++){
     if(k%8>5-i||k>=24&&k<=39)continue;
     const a=k*PI/32;
     r(cx+radius*cos(a),cy+radius*sin(a),1,1,i===2?shine:gold)
    }
   }
  }
 }
 if(wince&&ornate&&!kit[12]&&i<=4){
  const x=tx+12+(i-1)*2,y=ty-29;
  bar(x,y,x+6-i,y-4,1,'#ff6832');
  bar(x+1,y+4,x+8-i,y+3,1,'#ffb244');
  if(i<4){r(x,y,2,2,shine);r(x+2,y+4,2,1,shine)}
 }
 ctx.restore()
}
