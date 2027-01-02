import {zsJobs} from './spriteEngine.mjs';
import {drawHeldItem} from './animations.mjs';
import {infoTool} from './implements.mjs';
// El inventario registra el pincel al iniciar. Así los dibujos de combate y
// oficios pueden compartir la base del explorador sin importaciones circulares.
let zsEquipPainter242;
export function zsUseHeld242(painter){zsEquipPainter242=painter}

// El mismo esmalte que en el icono, a escala 1 en la mano y 2 en la ficha.
export function zs242Shield(ctx,x,y,scale=1){
 const widths=[1,4,7,9,9,9,9,9,9,9,9,9,9,8,8,7,6,5,4,3,1,0];
 const jewel=['#eaffff','#76efff','#10abd9','#191326','#ffcc4f','#883c2a'];
 for(let j=-10;j<=11;j++){
  const w=widths[j+10];
  for(let i=-w;i<=w;i++){
   const e=Math.min(w-Math.abs(i),j+10,11-j),q=Math.round(Math.abs(i)*1.25)+Math.abs(j);
   ctx.fillStyle=jewel[q]||(e===0?'#191326':e===1?'#ffda71':e===2?'#d97931':i<0?'#185592':'#16275c');
   ctx.fillRect(x+i*scale,y+j*scale,scale,scale)
  }
 }
}

// Las herramientas giran alrededor del puño. Muestreo inverso sobre píxeles enteros
// para evitar bordes borrosos y huecos al dibujar mangos de un píxel.
export function zsHeldPainter(item,action,kit=[]){
 if(!item||item==='sword'||item==='fists')return null;
 const carried=zsEquipPainter242?.(item,action,kit);
 if(carried)return carried;
 const meta=infoTool(item),kind=meta?.f||item,attack=action==='attack';
 const mining=kind==='pickaxe'&&action==='mine';
 return (ctx,x,y,a,i)=>{
  const f=attack?Math.floor(i/2):i,dist=kind==='bow'?(attack?[7,10,14,14,6,4][f]:8):mining?6:11;
  const cos=Math.cos(a),sin=Math.sin(a);
  const r=(u,v,w,h,color)=>{
   u=Math.round(u);v=Math.round(v);
   const cx=(u+(w-1)/2),cy=(v+(h-1)/2);
   const mx=cx*cos-cy*sin,my=cx*sin+cy*cos;
   const rx=(Math.abs(w*cos)+Math.abs(h*sin))/2,ry=(Math.abs(w*sin)+Math.abs(h*cos))/2;
   ctx.fillStyle=color;
   for(let py=Math.ceil(my-ry);py<=my+ry;py++)for(let px=Math.ceil(mx-rx);px<=mx+rx;px++){
    const l=Math.round(px*cos+py*sin),t=Math.round(py*cos-px*sin);
    if(l>=u&&l<u+w&&t>=v&&t<v+h)ctx.fillRect(x+px,y+py,1,1)
   }
  };
  const box=(u,v,w,h,color)=>{r(u,v,w,h,'#211322');r(u+1,v+1,w-2,h-2,color)};
  drawHeldItem(r,box,item,meta,kind,dist,f,mining,attack,kit[14],kit[16],kit)
 }
}
// Piloto ZS.2.3. Coordenadas enteras en torno al apoyo (48,58).
// El icono y la espada en mano comparten contorno, bisel, guarda y gema.
export function zirconBlade(c,x,y,a,scale){
 const u=Math.cos(a),v=Math.sin(a),radius=Math.ceil(26*scale);
 const ink='#17162b',brass='#d66b24',gold='#ffbd43',pale='#fff3a1';
 function sample(l,t){
  const q=Math.abs(t);
  if(l< -6||l>25)return '';
  if(l< -3&&q<=(-6===l?1:2))return l===-6||l===-4||q===2?ink:t<0?pale:gold;
  if(l<4&&q<=1)return q?ink:l%2?'#f69b43':'#91402a';
  if(l>=3&&l<=7&&q<=6){
   if(Math.abs(l-5)+q<=2)return q+Math.abs(l-5)===2?ink:t<0?'#ddffff':'#00bcef';
   if(l===3||l===7||q===6)return ink;
   return l===6?pale:l===5?gold:brass
  }
  if(l===8&&q<=3)return q===3?ink:t<0?pale:brass;
  const w=l>=24?0:l>=22?1:l>=20?2:3;
  if(l<9||q>w)return '';
  if(q===w)return ink;
  if(t<0)return q===w-1?'#efffff':'#9cf6ff';
  return t===0?(l<16?'#3fb5dc':'#8beafc'):q===w-1?'#76add9':'#446194'
 }
 for(let yy=-radius;yy<=radius;yy++){
  let start=-radius,last='';
  for(let xx=-radius;xx<=radius+1;xx++){
   const color=sample(Math.round((u*xx+v*yy)/scale),Math.round((u*yy-v*xx)/scale));
   if(color===last)continue;
   if(last){c.fillStyle=last;c.fillRect(x+start,y+yy,xx-start,1)}
   start=xx;last=color
  }
 }
}
export function paintSword(ctx){zirconBlade(ctx,16,47,-Math.PI/4,2.3)}

const zirconFringe=[
 '       ###    ####',
 '      #Lee####ELLe##',
 '    ##LeeeeeLLLLLLLe#',
 '   #eeLLLLeeeLLeeeee##',
 '  #eLLttLLLeeeeLLLLeee#',
 ' #eLLLLeeLLLLeeeLLLLeed#',
 ' #LeeLLLeeeLLLeeeLLLeed#',
 '#eLLeeeedeeeLLLLeeedeeed#',
 '#eLeeddeddeeLeeeeddddeed#',
 '#eeedddeddddeeedddeddded#',
 '#eedddee#dddeedd#ddeeddd#',
 '#edd#ee#  #ded#  #ddee#d#',
 '#dd# e#    #d#    #ded#d#',
 ' #d# #      #      #dd##',
 ' #d#                #d#',
 '  ##                 ##'
];
export const zirconHair=zirconFringe.map(row=>[...row.matchAll(/(.)\1*/g)].filter(m=>m[1]!==' ').map(m=>[m.index,m[0].length,m[1]]));
export function paintHeroFrame(ctx,action,dir,i,look=0,kit=[],armed=true,paintTool=null,item=''){
 const {round:R,cos,sin,abs,max,PI}=Math;
 const run=action==='run',move=action==='walk'||run,hit=action==='attack';
 const working=!!zsJobs[action],family=infoTool(item)?.f||item;
 const phase=i*2*PI/(run||hit||working?12:move?10:8),t=move?sin(phase):0;
 const mir=dir===3||dir===4||dir===5,angle=(mir?(12-dir)%8:dir)*PI/4;
 const dx=R(cos(angle)*100)/100,dy=R(sin(angle)*100)/100;
 const side=!dy,back=dy<0,diag=dx>.1&&!side;
 const stroke=working?[0,-1,-2,-2,-1,1,3,4,4,2,1,0][i]:0;
 const attack=hit?[-1,-2,-3,-1,2,4,4,3,2,1,0,0][i]:0;
 const bob=working?[0,0,0,-1,-1,0,0,1,1,1,0,0][i]:move?-R(abs(t)*(run?3:2)):hit?[0,1,2,1,0,-1,-1,0,1,1,0,0][i]:[0,0,-1,-1,-1,0,0,0][i];
 const tx=R(dx*(attack+stroke+(run?3:move?1:0))),ty=bob+R(attack*dy*.5);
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
   const end=j/16,s=R(tx-dx*(6+end*(run?11:move?6:3))+end*2*sin(phase-j*.26));
   const w=R((side?4:7)+end*3),y=ty-21+j;
   r(s-w,y,2*w,1,ink);
   if(j>0&&j<16){r(s-w+1,y,2*w-2,1,j===14?gold:fire?'#871833':'#145041');r(s-2,y,4,1,fire?'#c62334':'#268060')}
  }
 };
 const leg=sign=>{
  const front=t*sign,lift=move?max(0,cos(phase)*sign):0;
  const x=R(sign*(side?0:diag?3:4)+dx*front*(run?8:5)+attack*sign*dx*.6);
  const y=R(-1+dy*front*2-lift*(run?5:3)+(side?sign:0));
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
 // En las diagonales reflejadas el ángulo local es el mismo que al mirar a la derecha.
 const target=Math.atan2(dy,dx);
 const gripAngle=()=>{
  if(family==='shield')return 0;
  if(working){
   const lift=[0,.12,.4,.75,1,1,.5,0,0,0,0,0][i];
   const toward=[0,0,0,0,0,.12,.62,1,1,.68,.28,0][i];
   const offset=family==='sickle'?.35:family==='shovel'?.2:0;
   return -.99-lift*(back?.25:1.12)+toward*(target+.99+offset)+(i===8?.18:0)
  }
  if(hit&&['spear','bow','knife'].includes(family))return target;
  if(hit)return (paintTool?target:angle)+[-1,-1.22,-1.58,-1.42,-.8,0,.63,1.02,1.16,.96,.74,.55][i];
  if(family==='rod'||family==='net')return -.7;
  if(family==='spear')return side?-.22:-.34;
  if(family==='bow')return -.65;
  return paintTool?-.99:.47+.08*sin(phase)
 };
 const toolAngle=gripAngle();
 const pair=!kit[5]&&((action==='mine'&&family==='pickaxe')||family==='spear'||family==='bow');
 const arm=sign=>{
  if(sign<0&&pair)return;
  const weapon=sign===1&&(armed||typeof paintTool==='function');
  const sx=tx+sign*(side?1:diag?6:8),sy=ty-21;
  let x=tx+(side?1:diag?7:9)*sign-R(t*sign*dx*(run?7:4)),y=ty-13-R(t*sign*dy*3)-R(abs(t)*2);
  if(weapon){x=tx+(side?8:diag?11:12)+R(t*2);y=ty-14+R(t*2)}
  if(hit&&sign===1){
   const reach=[4,3,3,6,10,12,11,8,6,5,4,4][i];
   x=tx+R(dx*reach)+R((1-dx)*[10,10,11,11,9,6,3,0,2,5,8,10][i]);
   y=ty-16+R(dy*reach*(back?.88:.64))+[0,-2,-5,-6,-3,0,3,4,4,3,2,1][i]
  }
  if(working&&sign===1){
   const reach=[0,0,1,2,3,6,10,13,13,8,3,0][i];
   const lift=[0,-2,-5,-8,-10,-9,-5,0,1,1,0,0][i];
   const rest=side?8:diag?11:12;
   x=tx+R(rest*(1-reach/19)+dx*reach)+(back?R(reach*(diag?.42:.75)):0);
   y=ty-14+lift+R(dy*reach*(back?.78:.72));
   if(!weapon){x+=R(dx*reach*.28);y+=R(dy*reach*.2)}
  }
  if(sign===-1&&kit[5]){x=tx-10;y=ty-16+R(t)}
  bar(sx,sy,x,y,7,ink);bar(sx,sy,x,y,5,coat);
  box(sx-3,sy-2,7,6,seam);r(sx-2,sy-1,4,1,light);
  r(x-2,y-4,5,2,'#af5130');r(x-2,y-4,5,1,kit[7]?light:gold);
  if(weapon){
   const a=toolAngle;
   const spacing=family==='spear'?11:family==='bow'?(hit?[7,10,14,14,6,4][Math.floor(i/2)]:8):6;
   const bx=x-R(cos(a)*spacing),by=y-R(sin(a)*spacing);
   if(pair){
    bar(tx-3,sy,bx,by,6,ink);bar(tx-3,sy,bx,by,4,coat)
   }
   // Las herramientas externas reciben el mismo anclaje local y la misma oclusión del puño.
   if(typeof paintTool==='function'){
    ctx.save();paintTool(ctx,x,y,a,i);ctx.restore();
    if(pair){box(bx-3,by-3,7,7,kit[9]?'#a62a36':tan);r(bx-2,by-2,5,3,kit[9]?'#e04d28':skin)}
    if(family==='shield')return
   }else{
    // La estela comparte la transformación del puño y se dibuja debajo del acero.
    if(hit&&!kit[12]&&i>=4&&i<=8){
     const length=[4,10,12,9,5][i-4];
     for(let j=length;j>0;j--){
      const u=a-j*.081;
      r(x+21*cos(u),y+21*sin(u),2,2,j>length*.65?'#49b9ed70':'#a4f3ffca');
      if(j<length*.7)r(x+18*cos(u),y+18*sin(u),2,1,'#e9ffffd7')
     }
    }
    zirconBlade(ctx,x,y,a,1)
   }
  }
  if(sign<0&&kit[5]){
   if(kit[5]==='shield'){
    zs242Shield(ctx,x,y);return
   }
   const on=kit[14]!==false,low=kit[10]&&!kit[12]&&i%4<2;
   if(kit[5].endsWith('Lamp')){
    box(x-3,y,7,6,gold);box(x-5,y+3,11,10,'#ab4f22');r(x-4,y+4,8,1,gold);
    r(x-3,y+5,7,5,on?(low?'#c24012':'#ff7e13'):'#37233e');if(on)r(x-1,y+5,3,4,shine);r(x-4,y+11,9,1,gold)
   }else{
    box(x-2,y-8,5,13,'#934729');
    if(on){
     const lean=(kit[15]||0)*(mir?-1:1);
     r(x-3,y-13,7,7,scarf);
     if(lean)r(x-1+4*lean,y-16,3,3,'#ff8821');
     r(x-1+2*lean,y-15+(kit[12]?0:i%3),3,7,shine)
    }
   }
  }
  box(x-3,y-3,7,7,kit[9]?'#a62a36':tan);
  r(x-2,y-2,5,3,kit[9]?'#e04d28':skin);r(x-2,y-2,3,1,kit[9]?'#ffc369':lit);
  if(kit[9])r(x-2,y+1,5,1,'#8ca5ba')
 };
 const behind=back&&((hit&&i>=2&&i<=7)||(working&&i>=2&&i<=9));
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
 ctx.save();ctx.translate(tx+R(dx*(run?2:1)),ty-46+R(move?-.6*cos(phase*2):0));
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
   r(ex-1,13,4,1,deep);r(ex,15,3,action==='idle'&&i===6?1:4,ink);
   if(action!=='idle'||i!==6){r(ex,15,1,1,'#fff');r(ex+1,18,1,1,'#156783')}
   r(ex-1,19,3,1,'#ee8b5b')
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
 if(!behind)arm(1);
 ctx.restore()
}
