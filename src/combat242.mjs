import {zirconHair,zirconBlade,zs242Shield} from './pilotHero.mjs';
import {guard241} from './guard.mjs';

// ZS.2.4.2 · Dibujos 0..11, contacto en 7. Los puños encadenan un segundo golpe en 19.
// La animación es una función del índice. La temporización pertenece al visor.
export function combatBrush242(ctx){
 const {abs,max,cos,sin,round:R}=Math;
 const ink='#191326',dark='#682936',bark='#ad502a',oak='#ef8a35',gold='#ffc449',glint='#fff7bd',
       blue='#058aba',white='#ecffff',aqua='#4deafd',steel='#476596';
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(R(x),R(y),w,h)};
 const pixel=(x,y,c)=>rect(x,y,1,1,c);
 const line=([x,y],[u,v],w,c)=>{
  const n=max(abs(u-x),abs(v-y),1);
  for(let j=0;j<=n;j++)rect(x+(u-x)*j/n-(w>>1),y+(v-y)*j/n-(w>>1),w,w,c)
 };
 const axes=([x,y],a)=>(l,t=0)=>[x+R(l*cos(a)-t*sin(a)),y+R(l*sin(a)+t*cos(a))];
 function star([x,y],size,c=gold){
  rect(x-size,y,2*size+1,1,c);rect(x,y-size,1,size*2+1,c);
  if(size>=3)rect(x-1,y-1,3,3,glint);pixel(x,y,white)
 }
 function shaft(pos,a,B,i){
  const p=axes(pos,a),s=sin(a),c=cos(a);
  // Hasta 51 píxeles de asta, incluido el contrapeso. Las dos manos comparten el eje.
  function color(l,t){
   const w=abs(t);
   if(l< -24||l>27)return;
   if(l<=-21&&w<=2)return w===2||l===-24?ink:t<0?glint:l===-22?gold:bark;
   if(l<=12&&w<=2){
    if(w===2)return ink;
    if(l===-19||l===-10||l===-8||l===4||l===6||l===11)return t===1?bark:!t?gold:glint;
    return t===1?dark:t===-1?oak:bark
   }
   if(l===13&&w<=3)return w===3?ink:t>0?bark:gold;
   if(l>=14){
    const width=l>=26?0:l>=24?1:l>=21?2:l>=19?3:l>=16?4:l===15?3:2;
    if(w>width)return;
    if(w===width||l===14)return ink;
    if(!t)return l<18?(B?gold:blue):aqua;
    return t<0?w===width-1?white:'#a8edff':w===1?steel:'#77aacf'
   }
  }
  if(B){
   const f=[0,0,1,2,3,2,1,0,-2,-2,-1,0][i];
   const tails=[p(12,2),p(9,6),p(4,7+f),p(i>=6&&i<=8?-7:-3,10+f)];
   for(const [w,col] of [[5,ink],[3,'#bd2636'],[1,'#ff7a36']]){
    for(let k=1;k<4;k++)line(tails[k-1],tails[k],k===3?max(1,w-2):w,col)
   }
  }
  for(let y=-28;y<=28;y++)for(let x=-28;x<=28;x++){
   const col=color(R(x*c+y*s),R(y*c-x*s));if(col)pixel(pos[0]+x,pos[1]+y,col)
  }
 }
 function bow(pos,a,B,depth,offset,i){
  const p=axes(pos,a),load=R((depth-5)*.27),length=19-R(load*.5);
  const nock=p(-depth);
  for(const side of [-1,1]){
   const limb=[p(0,3*side),p(1,7*side),p(-1-load,12*side),p(-6-load,(length-2)*side),p(-5-load,length*side)];
   line(limb[4],nock,1,i===6?white:'#efce85');
   for(const [width,col] of [[5,ink],[3,B?dark:bark],[1,B?gold:oak]]){
    for(let k=1;k<limb.length;k++)line(limb[k-1],limb[k],k===4?max(1,width-2):width,col)
   }
   line(p(0,5*side),p(1,5*side),3,gold);
   line(limb[4],limb[4],2,glint);
   if(B){
    line(limb[2],limb[2],5,ink);line(limb[2],limb[2],3,blue);pixel(...limb[2],white);
    line(limb[1],limb[2],1,aqua)
   }
  }
  line(p(0,-4),p(0,4),5,ink);line(p(0,-4),p(0,4),3,dark);line(p(1,-4),p(1,4),1,gold);
  if(offset===null)return;
  const q=(l,t=0)=>p(offset+l,t);
  line(q(0),q(23),3,ink);line(q(0),q(23),1,glint);
  for(const d of [-1,1]){
   line(q(0,d*2),q(5),2,ink);line(q(0,d*2),q(5),1,B?aqua:'#fc6b3a');
   line(q(19,d*2),q(24),3,ink);
   line(q(19,d*2),q(24),1,d<0?white:steel)
  }
  line(q(20),q(23),1,aqua)
 }
 return {rect,pixel,line,axes,star,shaft,bow}
}

export function iconCombat(ctx,key,v,i=7){
 const B=v==='B',brush=combatBrush242(ctx),{rect,pixel,star}=brush;
 ctx.save();
 if(key==='sword'){
  zirconBlade(ctx,14,34,-Math.PI/4,1.48);
  if(B){star([37,6],3);star([18,15],2,'#5ff6ff')}
 }else if(key==='spear')brush.shaft([23,25],-Math.PI/4,B,i%12);
 else if(key==='bow')brush.bow([28,24],0,B,16,-16,Math.min(i,6));
 else if(key==='fists'){
  for(const [x,y] of [[24,10],[5,20]]){
   rect(x+1,y+8,14,12,'#191326');rect(x+2,y+10,12,9,'#8e3332');
   rect(x+2,y+15,12,3,B?'#06acdd':'#f79934');rect(x+2,y+15,11,1,B?'#7affff':'#ffec97');
   for(let j=0;j<4;j++){
    const u=x+4*j,w=y+(j===1?0:j===2?1:2);
    rect(u,w,6,10,'#191326');rect(u+1,w+1,4,8,'#da7244');
    rect(u+1,w+1,4,6,'#ffc58a');rect(u+1,w+1,3,2,'#ffe4b4')
   }
   rect(x+1,y+9,14,4,'#dc834a');rect(x+9,y+8,9,6,'#191326');
   rect(x+10,y+9,7,4,'#dc834a');rect(x+10,y+9,6,2,'#ffc58a');pixel(x+2,y+17,'#ffef99')
  }
  if(B)star([13,10],4);
 }else{
  // La misma silueta y el esmalte de la guardia aprobada.
  zs242Shield(ctx,23,22,2);
  if(B)star([39,12],5)
 }
 ctx.restore()
}

export function combat242(ctx,key,v,i,dir,look=0,kit=[],lite=false){
 const {round:R,cos,sin,abs,max,PI}=Math;
 const B=v==='B',sword=key==='sword',bow=key==='bow',spear=key==='spear',fists=key==='fists',second=i>=12;
 i%=12;lite=lite||kit[12];
 const mir=dir===3||dir===4||dir===5,angle=(mir?(12-dir)%8:dir)*PI/4;
 const dx=R(cos(angle)*100)/100,dy=R(sin(angle)*100)/100;
 const side=!dy,back=dy<0,diag=dx>.1&&!side;
 const brush=combatBrush242(ctx),{line,star,axes}=brush;
 const absolute=([x,y])=>[mir?63-x:64+x,80+y];
 if(key==='shield'){
  const block=i>=6,j=block?(B?[1,2,3,4,5,7]:[1,2,4,5,6,7])[i-6]:(B?[0,1,2,3,5,7]:[0,2,4,5,6,7])[i];
  const eq=kit.slice();eq[12]=lite||!B;
  ctx.save();ctx.translate(16,22);guard241(ctx,block?6:5,j,dir,'B',look,eq);ctx.restore();
  const lift=block?[6,8,7,5,5,7,6,6][j]:[0,1,3,5,7,8,7,6][j];
  const recoil=block?[1,3,-1,-2,0,2,2,1][j]:[0,-1,-2,-1,1,2,2,1][j];
  const tx=R(dx*recoil),ty=(block?[2,1,3,4,3,2,1,2]:[0,1,2,3,3,2,1,2])[j]+R(dy*recoil*.44);
  const thrust=block?[0,3,0,-2,-1,1,1,0][j]:[-4,-4,-3,-2,0,1,0,0][j];
  const x=tx+(side?10+thrust:diag?11+thrust:back?11+R(thrust/2):12-lift);
  const y=ty-13-lift+(back?-4:side?0:diag?1:2);
  if(!lite&&i>=7&&i<=9){
   ctx.save();ctx.translate(64,80);if(mir)ctx.scale(-1,1);
   const p=axes([x+(side?11:diag?10:7),y-(back?6:4)],angle);
   const d=(i-7)*3;
   for(const s of [-1,1]){
    line(p(d+1,s*3),p(d+4,s*6),1,B?'#a3ffff':'#ffdb7e');
    if(B)line(p(d+4,s*6),p(d+5,s*9),1,'#24b9ef');
   }
   ctx.restore()
  }
  const ox=tx-(side?1:diag?7:9)+R(lift*.55),oy=ty-13-R(lift*.8);
  return {main:back&&x>tx+9?absolute([x,y]):null,
   off:side||back||lift>=7||!diag&&ox>=x-10?null:absolute([ox,oy])}
 }
 const phase=i*PI/6;
 const drive=bow?[0,0,1,1,0,-1,-1,2,1,0,0,0][i]:
  (B?[0,-1,-2,-3,-3,-1,3,7,6,3,1,0]:[0,-1,-1,-2,-2,0,2,4,3,2,1,0])[i];
 const squat=(bow?[0,1,1,0,-1,-1,-1,0,1,1,0,0]:[0,1,2,2,1,0,0,1,2,2,1,0])[i];
 const tx=R(dx*drive),ty=squat+R(dy*drive*.48),brace=B?4:3;
 const nod=[0,0,-1,-1,0,1,1,2,1,0,0,0];
 const marks={main:null,off:null};
 let ox=0,oy=0;
 const ranger=look===1,fire=look===2,ink='#191326',skin='#ffc58a',tan='#dc8150',lit='#ffda9f',deep='#813535',gold='#ffb634',shine='#ffed9a';
 const [shadow,coat,seam,light]=kit[1]?['#52233a','#983d28','#dc7830','#ffcf72']:
   ranger?['#163044','#195044','#45964d','#97d85d']:fire?['#272039','#443452','#796082','#c799ae']:['#16265a','#164691','#147cd0','#37dafa'];
 const scarf=fire?'#f82538':ranger?'#e3a543':'#ff6328';
 const r=(x,y,w,h,color)=>{x=R(x);y=R(y);
  for(const k of ['main','off']){
   const m=marks[k];
   if(m&&m[0]>=ox+x&&m[0]<ox+x+w&&m[1]>=oy+y&&m[1]<oy+y+h)marks[k]=null
  }
  ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
 const box=(x,y,w,h,color)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,color)};
 const bar=(x,y,u,v,w,color)=>{
  const n=max(abs(u-x),abs(v-y),1);
  for(let j=0;j<=n;j++)r(x+R(j*(u-x)/n)-(w>>1),y+R(j*(v-y)/n)-(w>>1),w,w,color)
 };
 ctx.save();ctx.translate(64,80);if(mir)ctx.scale(-1,1);
 r(-14,-2,28,4,'#10172955');r(-11,-4,22,7,'#10172955');r(-8,-2,16,3,'#15102a66');
 const cape=(look||kit[6]==='cape')&&kit[6]!=='hidden';
 const cloth=()=>{
  if(!cape)return;
  for(let j=0;j<17;j++){
   const end=j/16,s=R(tx-dx*(6+end*(3+max(0,-drive*.5)))+end*2*sin(phase-j*.26));
   const w=R((side?4:7)+end*3),y=ty-21+j;
   r(s-w,y,2*w,1,ink);
   if(j>0&&j<16){r(s-w+1,y,2*w-2,1,j===14?gold:fire?'#871833':'#145041');r(s-2,y,4,1,fire?'#c62334':'#268060')}
  }
 };
 const leg=sign=>{

  const x=sign*(side?0:diag?3:4)+(sign===-1?-R(brace*(side?2:diag?1:.5)):0);
  const y=-1+(side?sign:0)-(sign<0&&i===2?2:0);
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
 if(side||diag&&!back)bag();
 if(!back&&(fire||kit[6]!=='hidden')){
  for(let j=0;j<18;j++){const h=R(2*sin(phase-j*.32)+j*(.18-drive*.047));r(tx-4-j,ty-24+h,1,5,ink);r(tx-4-j,ty-23+h,1,3,scarf)}
 }
 // Codo y muñeca se mueven por separado. El asta, la cuerda y la hoja nacen en la mano.
 const reach=[0,0,0,0,0,.16,.64,1,.82,.42,.13,0][i];
 const point=(x,y)=>[tx+R(x),ty+R(y)];
 const spread=side?1:diag?6:8;
 let main,off,a,depth;
 const target=Math.atan2(dy,dx);
 const draw=[5,7,10,13,16,18,18,4,6,5,5,5][i];
 if(sword){
  const wind=[0,.25,.62,.95,1,.78,.35,0,0,0,0,0][i];
  const reachX=[9,10,9,6,5,9,14,B?18:15,14,12,10,9][i];
  const turn=(B?[-.95,-1.26,-1.88,-2.44,-2.59,-2.1,-1.08,0,.81,1.04,.32,-.52]:
   [-.75,-.98,-1.31,-1.68,-1.86,-1.46,-.76,0,.45,.54,.08,-.44])[i];
  a=target+turn;
  if(back&&!side)a=target-turn;
  main=point(dx*reachX+(1-dx)*(12-(back?0:6)*reach)+(diag?3:0)+wind*(side?-2:4),
   -16+dy*reachX*.7-wind*(back?1:8)+[0,0,0,0,0,-1,-3,-3,1,3,1,0][i]);
  off=point(-spread+dx*(4-reach*9),-14-5*wind+dy*5);
 }else if(spear||bow){
  const dist=bow?[10,11,13,14,15,16,16,16,15,14,12,10][i]:
   [10,9,8,7,6,8,13,B?20:17,16,13,11,10][i];
  const adjust=(bow?[-.52,-.34,-.18,-.08,0,0,0,0,.07,.01,-.23,-.52]:
   [-.33,-.29,-.21,-.13,-.08,-.05,0,0,.05,.03,-.13,-.33])[i];
  a=target+(back?-adjust:adjust);
  depth=bow?draw:13;
  const lift=bow?[0,2,4,5,6,7,7,7,6,4,2,0][i]:[0,0,1,1,2,2,3,4,3,2,1,0][i];
  main=point(dx*dist+(1-dx)*(back?13:5)+(diag?3:0),-16+dy*dist*.8-lift);
  off=axes(main,a)(bow&&i>=7?[-21,-19,-14,-9,-5][i-7]:-depth);
 }else{
  const hand=sign=>{
   const hit=second?sign<0:sign>0;
   const ext=hit?[6,5,3,1,0,3,11,B?19:16,13,9,7,6][i]:[6,7,8,9,9,9,7,5,4,5,6,6][i];
   const shift=hit?reach:0;
   const cast=hit&&B?[0,0,2,3,4,4,2,0,-2,0,0,0][i]:0;
   return point(dx*ext+sign*(side?1:(back?spread+shift*(diag?0:6):spread*(1-.4*shift))+cast)+(sign<0&&side?5:0)+(back&&diag?shift*7:0),
    -18+dy*ext*.83+(side?sign*3:0)-(hit?shift*(B&&second?10:5):3*reach)+cast*.5);
  };
  main=hand(1);off=hand(-1)
 }
 const arm=(sign,[x,y])=>{
  const sx=tx+sign*spread,sy=ty-21;
  const bend=max(0,6-R(Math.hypot(x-sx,y-sy)*.3));
  const ex=R((sx+x)*.5)+(side?-bend:sign*bend),ey=R((sy+y)*.5)+bend;
  for(const [width,col] of [[7,ink],[5,coat]]){
   bar(sx,sy,ex,ey,width,col);bar(ex,ey,x,y,width,col)
  }
  box(sx-3,sy-2,7,6,seam);r(sx-2,sy-1,4,1,light);
  const wx=R(x+(ex-x)*.5),wy=R(y+(ey-y)*.5);
  box(wx-3,wy-2,7,5,'#a55230');r(wx-2,wy-1,5,1,kit[7]?light:gold)
 };
 function hand(k,[x,y]){
  const large=fists&&(second?k==='off':k==='main')&&i>=6&&i<=8;
  const size=large?9:7,d=size>>1;
  box(x-d,y-d,size,size,kit[9]?'#a62a36':tan);
  r(x-d+1,y-d+1,size-2,d,kit[9]?'#e04d28':skin);
  r(x-d+1,y-d+1,d,1,kit[9]?'#ffc369':lit);
  if(large){
   r(x-3,y,7,2,kit[9]?'#e04d28':skin);
   for(const px of [-2,0,2])r(x+px,y-3,1,2,kit[9]?'#ffc369':lit);
   r(x+1,y+1,3,1,kit[9]?gold:lit)
  }
  if(kit[9])r(x-d+1,y+d-2,size-2,1,'#8ca5ba');
  marks[k]=[x,y]
 }
 function weapon(){
  const p=axes(main,a);
  if(sword){
   if(!lite&&i>=5&&i<=9){
    const n=(B?[9,22,33,29,12]:[4,10,15,8,3])[i-5];
    for(let j=n;j>0;j--){
     const w=j/n,ang=a+(back?1:-1)*j*.051;
     const q=axes([main[0]-R(w*reach*dx*7),main[1]-R(w*reach*dy*7)],ang);
     line(q(24),q(24-R((1-w)*(B?8:4))),1,w>.72?'#3198d375':w>.36?'#3bcef4bd':'#8df4ffdf');
     line(q(24),q(25),1,w>.7?'#9ae8ff':'#efffff');
     if(B&&j<n*.74)line(q(20),q(20),1,'#d6ffff');
     if(B&&j%8===0)line(q(28),q(29),1,'#8de6ff')
    }
   }
   zirconBlade(ctx,...main,a,1)
  }else if(spear){
   if(!lite&&i>=6&&i<=8){
    for(const s of [-1,1]){
     line(p(i===6?3:8,6*s),p(i===7?23:17,6*s),1,'#b1f9ff');
     if(B)line(p(4,8*s),p(12,8*s),1,'#53caf4')
    }
   }
   brush.shaft(main,a,B,i)
  }else if(bow){
   brush.bow(main,a,B,depth,i<7?-depth:i===7?0:i===8?11:null,i);
   if(!lite&&i===6&&B)star(p(6),2,'#81efff');
   if(!lite&&i===7)for(const d of [-1,1])line(p(6,d*4),p(13,d*4),1,'#9be6fc')
  }
 }
 function foreground(){
  arm(1,main);
  if(!side||spear||bow)arm(-1,off);
  if(!fists)weapon();
  if(!side||spear||bow)hand('off',off);
  hand('main',main)
 }
 if(side&&!spear&&!bow){arm(-1,off);hand('off',off)}
 if(back)foreground();
 // Chaqueta, solapas, cinturón y hebilla.
 const w=side?6:8;
 box(tx-w,ty-24,w*2+1,15,shadow);
 r(tx-w+1,ty-23,w*2-2,11,coat);r(tx-w+1,ty-23,w*2-4,7,seam);
 r(tx-w+1,ty-21,2,6,light);r(tx+R(dx*3),ty-20,2,6,shadow);
 r(tx-w+1,ty-14,w*2-1,3,'#65272a');r(tx-w+1,ty-14,w*2-2,1,'#c7702a');
 const clasp=tx+R(dx*3);r(clasp-2,ty-14,5,3,gold);r(clasp-1,ty-13,3,1,'#703128');
 if(back){cloth();bag()}

 box(tx-w,ty-25,2*w+1,6,'#ab2732');r(tx-w+1,ty-23,w*2-1,2,scarf);r(tx-w+2,ty-23,5,1,shine);
 if(!back&&kit[6]!=='hidden'){
  const knot=tx-(side?5:diag?5:4);
  box(knot-2,ty-23,5,5,scarf);r(knot-1,ty-22,2,2,shine)
 }
 if(kit[8]&&!back){box(clasp-2,ty-21,5,6,gold);r(clasp-1,ty-20,3,3,'#ec2f20');r(clasp,ty-20,1,2,shine)}
 // Cabeza y flequillo escalonados. Los ojos nunca se interpolan.

 ox=tx+R(dx*(1+nod[i]));oy=ty-46+R(nod[i]*.5);ctx.save();ctx.translate(ox,oy);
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
   {
    const focus=i>=2&&i<10;
    r(ex-1,13,4,1,deep);
    if(focus)r(ex+1+inward,14,2,1,deep);
    r(ex,15,3,4,ink);r(ex,15,1,1,'#fff');r(ex+1,18,1,1,'#156783');
    r(ex-1,19,3,1,'#ee8b5b')
   }
  }
  if(!side)r(diag?3:-1,20,3,1,deep);
  if(side||diag){box(left-3,14,5,5,tan);r(left-2,15,2,2,skin)}
 }
 const palette={'#':ink,L:fire?'#8a3d39':'#b95826',t:fire?'#d7743c':'#f49a4b',e:hair,d:dark,E:'#da712b'};
 zirconHair.forEach((row,y)=>{for(const [x,n,k] of row)r(x-12,y,n,1,palette[k])});
 if(kit[0]){
  box(-12,4,25,9,'#414160');box(-8,1,17,6,'#8596ba');r(-10,6,21,4,'#90afd2');r(-8,5,10,2,'#e0effa');r(-11,11,23,2,gold);
  box(-2,8,6,6,gold);r(0,9,2,3,'#2be1e3')
 }
 ctx.restore();
 ox=oy=0;
 if(!back)foreground();
 if(!lite&&i>=7&&i<=9&&!bow){
  const impact=fists?axes(second?off:main,target)(6):axes(main,a)(sword?25:27);
  if(i===7)star(impact,B?4:2,fists?'#ffc245':'#9af7ff');
  if(B||fists)for(let k=-2;k<=2;k++){
   const q=axes(impact,target+k*.8),len=(i-7)*3;
   if(i===9&&k%2===0)continue;
   line(q(len+4),q(len+6+(k&1)),1,k%2?'#ffe179':'#fff9c9')
  }
 }
 ctx.restore();
 return {main:marks.main&&absolute(marks.main),off:marks.off&&absolute(marks.off)}
}
