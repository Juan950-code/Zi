import {paintHeroFrame} from './pilotHero.mjs';
// ZS.2.4.1. Coordenadas de perfil respecto a (48,58), independientes de la cámara.
// Cadera, inclinación del abrigo, centro de la cabeza y su ángulo, rodilla y
// bota próxima, rodilla y bota lejana, puño próximo y puño lejano.
// Rodada, 12 × 20 ms. Impulso 2, mano 3, hombro 4–5, espalda 6, planta 8.
const roll241 = [null,
 [-3,-10, 16,  4,-30,  8,   3,-8,  2,-3, -2,-8, -5,-4,  -6,-14,  7,-13],
 [-5, -9, 44, 10,-23, 38,   2,-9,  3,-3, -6,-7,-12,-4,   5, -6, 11, -7],
 [-8,-13, 83, 12,-14, 98,  -4,-8,-10,-4,-14,-9,-20,-6,   9, -3, 14, -4],
 [-7,-20,126,  9,-12,153,  -7,-13,-14,-9,-15,-17,-21,-16,  7, -4, 13, -5],
 [-3,-22,163,  7,-12,199,  -8,-16,-15,-19, -8,-23,-12,-30, -7, -8, -2, -8],
 [ 5,-19,213, -8,-12,237,  -1,-23, -6,-29,  7,-26,  2,-32,  1,-18,  4,-22],
 [ 8,-12,249,-10,-13,277,   9,-20,  3,-25, 14,-18, 18,-22,  5,-21,  8,-15],
 [ 3, -8,290, -9,-20,327,  10,-12, 16,-6,  9, -7, 12,-4,   7,-14,  8,-11],
 [-4, -8,343, -4,-25,363,   3,-11,  7,-3, -2, -6, -7,-4,   5,-10,  9,-13],
 [-2,-10, 15,  4,-31,  7,   4, -9,  3,-3, -2, -7, -5,-4,  -5,-14,  8,-16],
 null];
// Caída, 16 × 75 ms. El pie se pliega bajo el muslo, luego cede el brazo.
// Rodillas 5, mano 10, impacto 12, rebote 13, reposo definitivo 15.
const fall241 = [null,
 [ 0,-12, -5, -2,-35,-10,  1,-8, 0,-3,  0,-8, 0,-4,   1,-16, 4,-14],
 [-1,-12, -8, -3,-34, -4,  2,-8, 0,-3,  1,-8, 0,-4,   3,-18, 5,-15],
 [-2,-10,  6,  2,-32, 14,  4,-7, 0,-3,  2,-6,-2,-4,   5,-17, 5,-11],
 [-3, -8, 14,  4,-29, 20,  4,-6,-1,-3,  2,-4,-4,-4,   5,-16, 6,-10],
 [-3, -6, 18,  5,-26, 24,  4,-3,-3,-3,  2,-4,-5,-4,   5,-13, 7, -7],
 [-3, -7, 11,  3,-28, 18,  4,-3,-4,-3,  2,-4,-5,-4,   3,-13, 6, -8],
 [-3, -7,  9,  3,-27, 24,  4,-3,-5,-3,  2,-4,-6,-4,   2,-10, 6, -8],
 [-3, -7, 16,  6,-25, 29,  4,-3,-5,-3,  2,-4,-6,-4,   2, -7, 7, -8],
 [-3, -7, 28, 10,-23, 36,  4,-3,-5,-3,  2,-4,-6,-4,   6, -5,10, -6],
 [-3, -7, 48, 14,-18, 49,  4,-3,-5,-3,  2,-4,-6,-4,  11, -3,15, -4],
 [-3, -7, 66, 17,-14, 61,  3,-3,-6,-3,  1,-4,-7,-4,  13, -3,18, -4],
 [-3, -7, 87, 18,-10, 77, -2,-4,-9,-3, -5,-5,-12,-4,  10, -3,21, -4],
 [-3, -7, 79, 17,-12, 70, -3,-4,-10,-3,-6,-5,-13,-4,   9, -3,21, -4],
 [-3, -7, 87, 18,-11, 75, -5,-4,-11,-3,-7,-5,-14,-4,   7, -3,21, -4],
 [-3, -7, 89, 18,-11, 75, -6,-4,-12,-3,-8,-5,-15,-4,   6, -3,21, -4]];

// Recoge las capas del original a escala nativa. El segundo save delimita
// la cabeza. El abrigo se toma entre las cajas de chaqueta y bufanda.
const parts241 = new Map();
function original241(dir,look,kit,shut) {
 const w=dir===0?6:8;
 const key=[dir,look,!!kit[0],!!kit[1],kit[6]==='hidden',!!kit[8],shut].join('/');
 if(parts241.has(key))return parts241.get(key);
 const head=[],coat=[],pieces={head,coat};
 let depth=0,body=false;
 const rec={
  save(){depth++},restore(){depth--},translate(){},scale(){},
  fillRect(x,y,n,h){
   if(depth===1&&y===-24&&x===-w&&n===2*w+1&&h===15)body=true;
   if(depth===1&&y===-25&&x===-w&&h===6)body=true;
   if(depth===1&&body&&y===-23&&x===-w+1&&h===2)body=true;
   if(depth===1&&body&&y===-13&&n===3&&h===1&&this.fillStyle==='#703128'){
    body=false;
    coat[(y+29)*32+x+16]=this.fillStyle;
    coat[(y+29)*32+x+17]=this.fillStyle;
    coat[(y+29)*32+x+18]=this.fillStyle;
    return
   }
   if(depth!==2&&!body)return;
   const layer=depth===2?head:coat;
   for(let j=0;j<h;j++)for(let k=0;k<n;k++){
    const a=x+k+16,b=y+j+(depth===2?5:29);
    if(a>=0&&a<32&&b>=0&&b<32)layer[b*32+a]=this.fillStyle;
   }
   if(depth===2)body=false;
  }
 };
 const clothes=[...kit];clothes[5]=null;clothes[6]=kit[6]==='hidden'?'hidden':null;clothes[13]=null;
 paintHeroFrame(rec,'idle',dir,shut?6:0,look,clothes,false);
 parts241.set(key,pieces);
 return pieces
}

export function acro241(ctx,id,i,dir,variant,look=0,kit=[]){
 const roll=id===4,b=variant==='B',pose=(roll?roll241:fall241)[i];
 if(!pose){const k=[...kit];k[5]=null;paintHeroFrame(ctx,'idle',dir,0,look,k,false);return}
 const {round:R,sin,cos,PI,abs,max,min}=Math,rad=PI/180;
 const mirror=dir>=3&&dir<=5,d=mirror?4-dir:dir>5?dir-8:dir;
 const back=d<0,side=d===0,axial=abs(d)===2,fire=look===2;
 const dx=side?1:axial?0:.76,dy=side?0:Math.sign(d)*(axial?.69:.48);
 const ink='#191326',tan='#dc8150',lit='#ffda9f',skin='#ffc58a',gold='#ffb634';
 const [coat,seam,light]=kit[1]?['#983d28','#dc7830','#ffcf72']:
   look===1?['#195044','#45964d','#97d85d']:fire?['#443452','#796082','#c799ae']:['#164691','#147cd0','#37dafa'];
 let [hx,hy,tilt,cx,cy,nod,kx,ky,fx,fy,lx,ly,gx,gy,px,py,qx,qy]=pose;
 if(b&&roll){
  const rise=[0,1,0,-4,-4,-2,-1,-2,-2,0,0][i];
  hy+=rise;cy+=rise;ky+=rise;ly+=rise;fy+=rise;gy+=rise;
  if(i<=3){px-=8-i;py-=3;qx+=3;qy-=3;gx-=i;gy-=i;tilt-=7;nod-=12}
  if(i>=4&&i<=7){gy-=6;fy-=3;kx-=2;gx+=i-5;nod+=12;tilt+=8}
  if(i>=8){qx+=3;px-=4;py+=2;fx+=3;tilt+=7;nod-=8}
 }
 if(b&&!roll){
  if(i<=4){const lean=[0,3,5,5,3][i];cx-=lean;nod-=lean*4;tilt-=lean*2;px-=3;py-=2;qx+=2;qy-=3}
  else if(i<=9){const lean=[0,3,5,4,2][i-5];cx-=lean;cy-=R(lean*.6);tilt-=lean*3;nod-=lean*4;px=3;py=-15+(i===9?4:0);qx+=2}
  else{px+=i<12?4:7;qx+=4;cx+=2;nod-=i>11?12:5;cy-=i===13?2:0;gx-=2}
 }
 ctx.save();ctx.translate(48,58);if(mirror)ctx.scale(-1,1);
 const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(R(x),R(y),w,h)};
 const box=(x,y,w,h,c)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,c)};
 const bar=([x,y],[u,v],w,c)=>{
  const n=max(abs(u-x),abs(v-y),1);
  for(let j=0;j<=n;j++)r(x+(u-x)*j/n-(w>>1),y+(v-y)*j/n-(w>>1),w,w,c)
 };
 // Las dos vistas de frente conservan el leve desvío lateral del hombro.
 const drift=axial?(roll?sin(tilt*rad)*4:max(0,tilt)*.087):0;
 const proj=(x,y,z=0,sway=0)=>[R(x*dx+z*(axial?1:side?.12:.76)+sway*drift),R(y+x*dy+z*(axial?0:.08))];
 const hip=proj(hx,hy),shoulder=proj(hx+10*sin(tilt*rad),hy-10*cos(tilt*rad),0,.65),head=proj(cx,cy,0,1);
 const angle=Math.atan2(shoulder[0]-hip[0],hip[1]-shoulder[1]);
 const flipped=roll&&i>=4&&i<=7,covered=!side&&flipped?!back:back;
 const hd=side?0:covered?axial?6:7:axial?2:1;
 const shut=!roll?i>=(b?7:5):i>=3&&i<=7;
 const layers=original241(hd,look,kit,shut);
 const faceAngle=axial?(flipped?PI:0)+sin(nod*rad)*.2:nod*rad*(side?1:.95);
 // Muestreo entero de cabeza y abrigo por separado. Ninguna rotación de lienzo.
 function stamp(layer,[x,y],a,size){
  const u=cos(a),v=sin(a);
  for(let j=-size;j<=size;j++){
   let from=-size,last;
   for(let k=-size;k<=size+1;k++){
    const X=R(k*u+j*v)+16,Y=R(j*u-k*v)+16;
    const c=k>size||X<0||Y<0||X>31||Y>31?undefined:layer[X+32*Y];
    if(last===c)continue;
    if(last)r(x+from,y+j,k-from,1,last);
    from=k;last=c
   }
  }
 }
 const widen=roll?i>2&&i<9?4:0:max(0,min(9,(i-8)*2));
 const shadow=(w,h,c)=>{
  for(let j=-h;j<=h;j++){
   const a=R(w*Math.sqrt(1-j*j/(h+.5)**2));
   r(-a+(!roll?R(widen*.6*dx):0),j+(!roll?R(widen*.6*dy):0),2*a,1,c)
  }
 };
 shadow(14+widen*(axial?.12:1),3+R(widen*abs(dy)*1.6),'#10172955');shadow(10+widen,2+R(widen*abs(dy)),'#15102a66');
 if(roll&&b&&!kit[12]&&i>=2&&i<=10){
  for(let k=0;k<3;k++){
   const len=min(i-1,11-i)*5-k*2;
   for(let j=0;j<len;j++){
    const a=(i-2)*.33-j*.043;
    const [x,y]=proj(-9-j*.82+sin(a)*7,-19-cos(a)*(14-k*3)-k*5,k*3-4);
    r(x,y,2,1+(k===0&&j<7?1:0),j>len*.65?'#24bac983':k===0?'#91ffffd9':'#30d3ddd2')
   }
  }
 }
 const leg=(s,x,y,f,g)=>{
  const h=proj(hx,hy,s*3),k=proj(x,y,s*4),p=proj(f,g,s*4);
  const [tx,ty]=p;
  const trouser=kit[2]?'#914c30':'#203460',heel=kit[3]==='explorerBoots'?'#698239':kit[3]?'#462138':'#8f4027';
  for(const [w,c] of [[7,ink],[5,trouser]]){bar(h,k,w,c);bar(k,p,w,c)}
  r(k[0]-2,k[1]-2,4,2,kit[2]?'#de8340':'#365b88');
  const toe=roll&&i>=3&&i<=7||!roll&&i>=5?-1:1;
  box(tx-3,ty-3,7,6,heel);box(tx-3+(toe<0?-2:0),ty-1,side?9:8,5,heel);
  r(tx-2,ty-2,5,1,kit[3]?gold:'#dd7130');r(tx-2,ty,4,1,'#e68a39');r(tx+(toe<0?-3:1),ty+2,3,1,'#542431')
 };
 const arm=(s,x,y)=>{
  const [a,b]=shoulder,o=side?1:axial?8:6,start=[a+s*o,b],end=proj(x,y,s*(roll?8:9),.6);
  const [u,v]=end,elbow=[R((a+s*o+u)*.5)-2,R((b+v)*.5)+1];
  for(const [w,c] of [[7,ink],[5,coat]]){bar(start,elbow,w,c);bar(elbow,end,w,c)}
  box(start[0]-3,b-2,7,6,seam);r(start[0]-2,b-1,4,1,light);
  r(u-2,v+(v<b?3:-4),5,2,'#af5130');r(u-2,v+(v<b?3:-4),5,1,kit[7]?light:gold);
  box(u-3,v-3,7,7,kit[9]?'#a62a36':tan);r(u-2,v-2,5,3,kit[9]?'#e04d28':skin);r(u-2,v-2,3,1,kit[9]?'#ffc369':lit)
 };
 const bag=()=>{
  if(!kit[13])return;
  const [a,b]=shoulder,x=a-7-R(dx*7*cos(angle))+R(5*sin(-angle)),y=b-2-R(dx*7*sin(angle))+R(5*(cos(angle)-1));
  box(x,y,14,15,'#864027');box(x-1,y+3,16,8,'#0a615e');box(x+1,y-1,13,7,'#a7562f');
  r(x+2,y,10,2,'#fdb748');r(x+5,y+3,4,7,gold);r(x+6,y+4,2,3,'#24e7e1');r(x+2,y+11,10,1,'#ffd36d');r(x+1,y+3,1,6,'#5cced0')
 };
 const cape=()=>{
  if((!look&&kit[6]!=='cape')||kit[6]==='hidden')return;
  const trail=roll?i>2&&i<9?14:8:max(0,tilt*.08);
  const p=proj(hx-6-trail,hy+1-(roll?5:0));
  const q=[shoulder[0]-R(5*dx),shoulder[1]-R(5*dy)];
  const c=fire?'#871833':'#145041',bright=fire?'#c62334':'#268060';
  bar(q,p,side?10:14,ink);bar(q,p,side?8:12,c);bar(q,p,4,bright);
  r(p[0]-3,p[1]+2,7,1,gold)
 };
 if(!covered)cape();
 leg(-1,lx,ly,gx,gy);
 if(!flipped)leg(1,kx,ky,fx,fy);
 if(!covered)bag();
 if(side||covered)arm(-1,qx,qy);
 stamp(layers.coat,hip,angle,17);
 if(covered){cape();bag()}
 if(!side&&!covered)arm(-1,qx,qy);
 const behind=covered&&axial&&roll&&i>=4&&i<=6;
 if(behind)arm(1,px,py);
 stamp(layers.head,head,faceAngle,18);
 if(!behind)arm(1,px,py);
 if(flipped)leg(1,kx,ky,fx,fy);
 if(!kit[12]){
  const dust=roll?i-7:i>=11?i-11:i-5;
  if(dust>=0&&dust<4){
   for(let s=-1;s<=1;s+=2){
    const [x,y]=proj((roll?0:i>=11?12:3)+s*(9+dust*4),-1-dust,s*4);
    r(x,y,4-dust,1,'#efc586bd');r(x+s*4,y-2,2,1,'#ffe3aeab')
   }
  }
  if(!roll&&b&&i>=3&&i<15){
   for(let j=0;j<6;j++){
    const t=i-3-j;if(t<0||t>7)continue;
    const x=R((j%2?1:-1)*(8+t+3*sin(t*.8+j))),y=-9-3*t-j;
    r(x,y,t>4?1:2,2,'#ff7029');r(x,y-1,1,2,'#ffe994')
   }
  }
 }
 ctx.restore()
}
