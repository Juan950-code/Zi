import {zirconHair} from './pilotHero.mjs';
import {metal} from './metal.mjs';

// ZS.2.4.2. Los iconos usan las mismas piezas que los ciclos, siempre a píxel entero.
export function gear242(ctx,v,i,lite=false){
 const {round:R,cos,sin,abs,max,min,PI}=Math,B=v==='B';
 const ink='#191326',dark='#3c3b5d',edge='#707e9e',steel='#a3c7d9',ice='#e2fff7',gold='#ffbc45',sun='#fff1ae',wood='#973d22',aqua='#29cced',blue='#2369bd',white='#fffae8',accent=B?'#12cbc7':'#f05d2b';
 function r(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(R(x),R(y),w,h)}
 function line(x,y,u,z,c,n=1){
  const d=max(1,Math.ceil(max(abs(u-x),abs(z-y))));
  for(let p=0;p<=d;p++)r(x+(u-x)*p/d-(n>>1),y+(z-y)*p/d-(n>>1),n,n,c)
 }
 function gem(x,y,c){
  r(x-2,y-1,5,3,ink);r(x-1,y-2,3,5,ink);r(x-1,y-1,3,3,c);r(x-1,y-1,2,1,ice)
 }
 function glint(x,y,c=ice){
  if(lite)return;
  r(x-2,y,5,1,c);r(x,y-2,1,5,c);r(x,y,1,1,'#fff')
 }
 function splash(x,y,j,milk=false){
  if(lite||j<0||j>4)return;
  const tone=milk?'#dfc4a9':blue,mid=milk?white:aqua;
  for(let k=0;k<(B?8:5);k++){
   const f=(k%2?1:-1),xx=x+f*min(10,3+k%4*2+j*(1+k%3)),yy=y-2-(2+k%3)*j+j*j*.8-k%3;
   r(xx,yy,2,3,tone);r(xx,yy,2,2,mid);r(xx,yy,1,1,ice);
   if(!milk&&j<3)r(xx-f,yy+3,1,1,ice);
  }
  if(!milk&&j<4)for(const s of [-1,1]){r(x+s*min(9,6+j*2)-3,y,6,1,ice);r(x+s*(5+j)-2,y+2,4,1,aqua)}
 }
 function pail(x,y,milk,fill,lean=0,fold=false){
  // El centro de la boca se mantiene fijo al inclinar el fondo.
  for(let j=10;j>=0;j--){
   const a=R(x+lean*j/10),w=j===10?5:j>=5?6:7;
   r(a-w,y+j,w*2+1,1,ink);
   if(j===10)continue;
   const hoop=j===8||j===1;
   r(a-w+1,y+j,w*2-1,1,hoop?wood:dark);
   r(a-w+1,y+j,w*2-3,1,hoop?gold:edge);
   r(a-w+2,y+j,3,1,hoop?sun:steel);
   if(j===4||j===5)r(a-w+2,y+j,1,1,ice)
  }
  if(B){r(x+lean*.6-1,y+2,3,6,dark);gem(x+lean*.5,y+5,accent)}
  r(x-6,y-2,13,5,ink);r(x-8,y-1,17,3,ink);
  r(x-7,y,15,1,steel);r(x-6,y-1,13,3,dark);r(x-5,y-1,8,1,edge);
  if(fill){
   const w=fill>1?5:4;
   r(x-w,y,w*2+1,2,milk?'#e4bf95':blue);r(x-w,y,w*2+1,1,milk?white:aqua);
   if(fill>1)r(x-4,y-1,9,2,milk?white:aqua);
   r(x-4,y,4,1,'#ffffff');r(x+3,y,1,1,ice)
  }
  r(x-5,y+2,11,1,steel);r(x-5,y+2,5,1,ice);
  for(const s of [-1,1]){
   if(!fold){
    line(x+s*7,y+2,x+s*5,y-6,ink,3);line(x+s*5,y-6,x+s*2,y-8,ink,3);
    line(x+s*7,y+2,x+s*5,y-6,steel);line(x+s*5,y-6,x+s*2,y-8,ice)
   }
   r(x+s*7-1,y+1,3,3,ink);r(x+s*7,y+2,1,1,gold)
  }
  if(!fold){r(x-4,y-9,9,4,ink);r(x-3,y-8,7,2,wood);r(x-3,y-8,7,1,gold)}
 }
 function shears(x,y,a,gap,scale=1){
  const u=cos(a),w=sin(a),at=(d,b)=>[R(x+scale*(u*d-w*b)),R(y+scale*(w*d+u*b))];
  for(const s of [-1,1]){
   const [hx,hy]=at(0,-s*(3+gap*.34));
   line(hx,hy,...at(7,0),ink,5);line(hx,hy,...at(7,0),s===1?edge:steel,3);
   r(hx-4,hy-2,9,5,ink);r(hx-3,hy-3,7,7,ink);r(hx-2,hy-4,5,9,ink);
   r(hx-3,hy-2,7,5,accent);r(hx-2,hy-3,5,7,accent);
   r(hx-2,hy-3,4,1,B?ice:sun);r(hx-2,hy-1,5,3,ink);r(hx-1,hy-2,3,5,ink);
   const p=at(6,-s),q=at(15,s*gap*.78),t=at(19,s*gap);
   line(...p,...q,ink,5);line(...q,...t,ink,3);
   line(...p,...q,s===1?steel:edge,3);line(...q,...t,ice);
   line(...at(8,-1),...at(16,s*gap*.82-1),s===1?ice:steel)
  }
  gem(...at(7,0),gold);return at(19,0)
 }
 function fleece(x,y,j){
  if(lite||j<0||j>3)return;
  for(let k=0;k<(B?4:3);k++){
   const u=x+[-4,1,4,0][k]+j*[-2,1,3,-1][k],z=y+[-4,-7,-1,-2][k]-j*(6-k)+j*j;
   r(u-3,z-1,7,4,'#624352');r(u-2,z-2,5,6,'#624352');
   r(u-2,z,5,2,'#d5ac90');r(u-2,z-1,4,2,white);r(u-1,z-2,2,1,white);
   r(u+1,z,2,1,white);r(u+3,z-2,1,1,white);r(u-1,z-1,2,1,'#ffffff');r(u+2,z+1,1,1,'#c88965')
  }
  if(B&&j===1)glint(x-6,y-11,sun)
 }
 function fish(x,y,horiz=false){
  const palette={'#':ink,'o':gold,'r':'#f56535','t':'#00bac8','g':'#2178a9','w':ice};
  const tail=(i%3)-1;
  const shape=['  ###   ',' #wtt#  ','#w#ttg# ','#wwtgg# ','#wttooor','#wttgr# ','#wttgg# ',' #wtg#  ',' #wtg#  ','  #g#   ',' ##rr#  ','#rooor# ','#r# #r# '];
  shape.forEach((row,k)=>[...row].forEach((c,j)=>{
   if(c===' ')return;
   const b=j-3+R(tail*max(0,k-6)/3);
   r(x+(horiz?k-6:b),y+(horiz?b:k),1,1,palette[c])
  }))
 }
 function net(x,y,u,z,open,catching){
  const a=Math.atan2(z-y,u-x),w=R(5+open*5),h=R(7-open*3),depth=R(7+open*5),drift=R(2*sin(i*.7));
  // Mango, bolsa de malla romboidal, captura y aro en perspectiva.
  const bx=x-7*cos(a),by=y-7*sin(a);
  const f=1/Math.sqrt((cos(a)/w)**2+(sin(a)/h)**2);
  const ex=u-f*cos(a),ey=z-f*sin(a);
  line(bx,by,ex,ey,ink,5);line(bx,by,ex,ey,wood,3);line(bx,by-1,ex,ey-1,gold);
  gem(bx,by,accent);
  const point=(s,k)=>[u+s*(w-k*(w-4))+k*drift,z+h*.5+k*depth];
  for(const s of [-1,1]){
   line(...point(s,0),...point(s,1),ink,3);line(...point(s,0),...point(s,1),edge)
  }
  line(...point(-1,1),...point(1,1),ink,3);line(...point(-1,1),...point(1,1),steel);

  for(let q=0;q<=depth;q++){
   const left=R(point(-1,q/depth)[0]),right=R(point(1,q/depth)[0]),yy=z+R(h*.5)+q;
   for(let j=left;j<=right;j++){
    const t=j-u;
    if((t+q)%5===0||(t-q)%5===0){r(j,yy+1,1,1,dark);r(j,yy,1,1,B?'#79ede3':'#ffe18e')}
   }
  }
  for(const [size,c] of [[4,ink],[2,B?'#168b9b':'#d98738'],[1,B?ice:sun]]){
   for(let j=0;j<=56;j++){
    const p=j*PI/28;
    r(u+w*cos(p)-(size>>1),z+h*sin(p)-(size>>1)-(size===1?1:0),size,size,c)
   }
  }
  if(catching){fish(u+drift,z+1,true);r(u-4,z+h,9,1,B?ice:sun)}
  gem(u-w,z,accent);gem(u+w,z,gold)
 }
 function lure(tx,ty,x,y,sag,caught){
  const n=max(20,R(max(abs(tx-x),abs(ty-y))*2));
  for(let j=0;j<=n;j++){
   const k=j/n,xx=tx+(x-tx)*k,yy=ty+(y-ty)*k+4*sag*k*(1-k);
   r(xx,yy+1,1,1,dark);r(xx,yy,1,1,ice)
  }
  r(x-2,y-2,5,6,ink);r(x-1,y-4,3,9,ink);r(x-1,y-2,3,3,'#f54131');
  r(x-1,y+1,3,2,white);r(x-1,y-2,1,1,sun);r(x,y-3,1,1,gold);
  if(caught){line(x,y+4,x,y+7,dark);fish(x,y+7);if(B)glint(x+7,y+8+i%3,sun)}
 }
 return {r,line,gem,glint,splash,pail,shears,fleece,net,lure}
}

export function iconTask(ctx,key,v,i=7){
 ctx.save();
 const g=gear242(ctx,v,i);
 if(key==='net')g.net(11,34,31,14,1,false);
 else if(key==='shears')g.shears(13,35,-Math.PI/4,5,1.68);
 else{
  ctx.scale(2,2);
  g.pail(12,11,key==='milk',2)
 }
 ctx.restore()
}
// Ciclos de ribera y granja. Coordenadas locales respecto al centro de los pies.
export function task242(ctx,key,t,v,i,dir,look=0,kit=[],lite=false,miss=false){
 const bold=v==='B',B=bold,rod=key==='rod',net=key==='net',milk=key==='milk',bucket=key==='bucket';
 const {round:R,cos,sin,abs,max,PI}=Math;
 const phase=i*2*PI/(rod?18:net?16:12);
 const mir=dir===3||dir===4||dir===5,angle=(mir?(12-dir)%8:dir)*PI/4;
 const dx=R(cos(angle)*100)/100,dy=R(sin(angle)*100)/100;
 const side=!dy,back=dy<0,diag=dx>.1&&!side;

 const load=(rod?[0,-1,-2,-3,-2,1,4,5,3,2,2,3,5,1,-2,-3,-1,0]:
  net?[0,-1,-2,-2,0,2,4,5,5,5,4,2,0,-1,-1,0]:
  [0,0,1,2,3,4,4,5,4,3,1,0])[i];
 const dip=(rod?[0,-1,-2,-3,-2,0,1,2,1,0,1,1,3,0,-2,-3,-1,0]:
  net?[0,0,-1,-2,-1,1,3,4,5,5,4,3,1,-1,-1,0]:
  [0,1,2,3,4,5,4,5,5,3,1,0])[i];
 const tx=R(dx*load*(B?1.25:1)),ty=dip+(B?R(dip*.23):0)+R(dy*load*.42);
 const sway=B?R(sin(phase-.6)):0;
 const g=gear242(ctx,v,i,lite);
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
 ctx.save();ctx.translate(64,80);if(mir)ctx.scale(-1,1);
 r(-14,-2,28,4,'#10172955');r(-11,-4,22,7,'#10172955');r(-8,-2,16,3,'#15102a66');
 const cape=(look||kit[6]==='cape')&&kit[6]!=='hidden';
 const cloth=()=>{
  if(!back&&bold&&!fire){
   const len=20;
   for(let j=0;j<len;j++){
    const x=tx-3-j,y=ty-23+R((.27)*j+Math.min(2,j*.23)*sin(phase-j*.28));
    r(x,y,1,6,ink);r(x,y+1,1,4,j>len-4?gold:scarf);r(x,y+1,1,1,j>len-4?shine:'#ffae59');
   }
  }
  if(!cape)return;
  for(let j=0;j<17;j++){
   const end=j/16,s=R(tx-dx*(6+end*(3))+end*2*sin(phase-j*.26));
   const w=R((side?4:7)+end*3),y=ty-21+j;
   r(s-w,y,2*w,1,ink);
   if(j>0&&j<16){r(s-w+1,y,2*w-2,1,j===14?gold:fire?'#871833':'#145041');r(s-2,y,4,1,fire?'#c62334':'#268060')}
  }
 };

 const leg=sign=>{
  const x=sign*(side?3:diag?3:4),y=-1+(side?sign:0);
  const heel=kit[3]==='explorerBoots'?'#698239':kit[3]?'#462138':'#8f4027';
  const sx=R(tx/2)+sign*3;
  const kx=R((sx+x)/2+dx*max(0,dip)*.6),ky=R((ty-12+y-4)/2);
  for(const [width,col] of [[7,ink],[5,kit[2]?'#914c30':'#203460']]){
   bar(sx,-12+ty,kx,ky,width,col);bar(kx,ky,x,y-4,width,col)
  }
  r(x-2,y-7,4,2,kit[2]?'#de8340':'#365b88');
  box(x-3,y-5,7,5,heel);box(x-3,y-3,side?9:8,5,heel);
  r(x-2,y-4,5,1,kit[3]?gold:'#dd7130');r(x-2,y-2,4,1,'#e68a39');r(x+1,y,3,1,'#542431');
 };
 const bag=()=>{
  if(!kit[13])return;
  const x=tx-(side?15:diag?12:7)-sway,y=ty-22;
  box(x,y,14,15,'#864027');box(x-1,y+3,16,8,'#0a615e');box(x+1,y-1,13,7,'#a7562f');
  r(x+2,y,10,2,'#fdb748');r(x+5,y+3,4,7,gold);r(x+6,y+4,2,3,'#24e7e1');
  r(x+2,y+11,10,1,'#ffd36d');r(x+1,y+3,1,6,'#5cced0')
 };
 if(!back)cloth();
 leg(-1);leg(1);
 if(side||diag&&!back)bag();
 if(!back&&fire){
  for(let j=0;j<18;j++){const h=R(2*sin(phase-j*.32));r(tx-4-j,ty-24+h,1,5,ink);r(tx-4-j,ty-23+h,1,3,scarf)}
 }

 // La proyección deja libre la mano hábil al trabajar de espaldas.
 const pair=rod||net;
 const proj=(x,y,d)=>[R(x*dx+(diag?6:side?0:back?15:10)),R(y+d*dy)];
 let main,off,end,tool;
 if(rod){
  const x=[11,10,8,5,6,10,14,15,14,14,14,15,16,14,10,9,10,11][i];
  const y=[-15,-17,-20,-23,-24,-21,-16,-14,-15,-15,-14,-14,-12,-16,-20,-21,-18,-15][i];
  main=proj(x+tx*.7,y+ty,6);
  const a=[-.82,-1.09,-1.46,-1.95,-1.78,-1.06,-.39,-.18,-.36,-.4,-.38,-.31,-.12,-.57,-1,-1.15,-1,-.82][i]
   +dy*[.46,.42,.35,.24,.27,.4,.63,.84,.94,.94,.94,.94,1,.8,.67,.52,.49,.46][i]
   +(B?[0,0,-.06,-.15,-.12,.08,.1,.06,0,0,0,0,.05,-.07,-.17,-.12,-.06,0][i]:0);
  const [x0,y0]=main;
  off=[x0-R(cos(a)*7),y0-R(sin(a)*7)];
  const bend=[1,2,4,5,1,-5,-4,-1,1,1,2,4,7,8,5,3,2,1][i]*(B?1.22:1);
  const [floatX,by]=proj([30,24,13,1,4,23,42,50,50,50,50,50,50,47,41,34,28,25][i],
   [-25,-29,-34,-38,-39,-35,-21,-1,0,-1,0,1,2,-5,-15,-26,-33,-31][i],
   [8,6,4,2,4,8,16,25,25,25,25,25,25,23,19,14,11,10][i]);
  const drift=back?[9,7,4,2,4,8,12,14,14,14,14,14,14,16,18,18,15,12]:[12,9,5,2,4,7,0,-9,-12,-12,-12,-12,-12,-4,6,11,13,13];
  const bx=floatX+(dx===0?drift[i]:0);
  end=[bx,by];
  tool=()=>{
   const tip=metal(ctx,'rod',t,v,x0,y0,a,i,{bend,chipped:kit[16]});
   if(kit[18]){end=[tip.x,tip.y];return}
   g.lure(tip.x,tip.y,bx,by,[3,4,4,5,5,3,1,0,2,3,2,1,0,0,0,1,2,3][i],i>=13&&!miss);
   g.splash(bx,by,i-7);if(i>=12)g.splash(dx===0?floatX+drift[12]:proj(50,0,25)[0],proj(50,0,25)[1],i-12);
   if(i===12&&!lite){g.glint(bx-7,by-11,shine);if(B)g.glint(bx+5,by-16,shine)}
  }
 }else if(net){
  main=proj([10,9,8,8,10,12,14,16,17,17,16,15,13,12,11,10][i]+tx*.5,
   [-15,-16,-19,-22,-21,-17,-14,-11,-9,-9,-10,-13,-16,-18,-17,-15][i]+(B?R(ty*.35):0),6);
  end=proj([25,21,17,15,23,30,35,37,38,38,36,34,31,29,27,25][i],
   [-31,-35,-40,-44,-41,-30,-17,-7,-2,0,-3,-11,-20,-29,-32,-31][i]+(B?R(ty*.65):0),
   [9,8,7,6,9,12,15,18,19,20,19,16,14,12,10,9][i]);
  const a=Math.atan2(end[1]-main[1],end[0]-main[0]);
  off=[main[0]-R(6*cos(a)),main[1]-R(6*sin(a))];
  tool=()=>{
   g.net(...main,...end,[0,.1,.2,.3,.5,.7,.9,1,1,1,1,1,.9,.8,.7,.65][i],i>=9&&!miss);
   if(i<10)g.splash(...end,i-7);else g.splash(...proj(38,0,20),i-9);
   if(!lite&&i>=11&&i<=14)for(let k=-1;k<=1;k++){
    const z=end[1]+17+(i-11)*(k===0?4:2);r(end[0]+k*4,z,2,3,'#18aceb');r(end[0]+k*4,z,1,2,'#dcffff')
   }
  }
 }else if(bucket){
  end=proj([12,13,14,16,17,19,20,20,19,17,15,13][i],[-7,-8,-10,-9,-7,-4,-2,0,-2,-6,-9,-7][i],14);
  main=[end[0],end[1]-8];
  tool=()=>{
   g.pail(...end,false,i>=8?2:i===7?1:0,[0,0,1,2,3,4,5,3,1,0,-1,0][i]*(B?1.35:1));
   g.splash(...proj(20,1,14),i-6);
   if(!lite&&i>=8&&i<=10)for(const s of [-1,1]){
    r(end[0]+8*s,end[1]+4+(i-8)*3,2,4,'#299cdd');r(end[0]+8*s,end[1]+5+(i-8)*3,1,2,'#befcff')
   }
  }
 }else if(milk){
  const [x,y]=proj([12,14,16,18,19,19,19,19,19,18,16,13][i],[-7,-6,-5,-5,-5,-5,-5,-5,-5,-6,-8,-7][i],12);
  end=proj(20,-14,12);
  main=i<3||i>9?[x,y-8]:[end[0]+[0,0,0,-2,0,0,0,0,0,-1,0,0][i],end[1]+[0,0,0,0,-2,1,-2,0,2,1,0,0][i]];
  tool=()=>{
   g.pail(x,y,true,i>6?2:i>=5?1:0,0,i>=3&&i<=9);
   if(i>=4&&i<=8){
    const d=i===6?-1:1;
    g.line(main[0]+d,main[1]+1,x-d,y,'#9b765e',3);
    g.line(main[0]+d,main[1]+1,x-d,y,'#fff9da',2);
    g.splash(x,y+2,i===5?1:i-7,true);
   }
  }
 }else{
  main=proj([9,10,11,12,13,13,12,13,13,12,10,9][i],[-15,-16,-17,-18,-17,-17,-16,-16,-15,-14,-14,-15][i],6);
  const a=[-.55,-.46,-.34,-.24,-.18,-.1,-.06,0,.09,.2,-.13,-.55][i]+dy*.95;
  end=[main[0]+R(19*cos(a)),main[1]+R(19*sin(a))];
  tool=()=>{
   g.shears(...main,a,[1,2,3,5,4,1,5,0,1,3,2,1][i]*(B?1.3:1));
   g.fleece(...end,i-7)
  }
 }
 if(!pair)off=[tx+(side?-6:diag?-8:-10)-R(dip*dx*.6),ty-13-R(dip*.7)];
 function sleeve(p,s){
  const [x,y]=p,sx=tx+s*(side?1:diag?6:8),sy=ty-21;
  const ex=R((sx+x)/2-s*dx),ey=R((sy+y)/2+2);
  for(const [width,color] of [[7,ink],[5,coat]]){
   bar(sx,sy,ex,ey,width,color);bar(ex,ey,x,y,width,color)
  }
  box(sx-3,sy-2,7,6,seam);r(sx-2,sy-1,4,1,light);
  r(x-2,y-4,5,2,'#af5130');r(x-2,y-4,5,1,kit[7]?light:gold);

 }
 function fist([x,y]){
  box(x-3,y-3,7,7,kit[9]?'#a62a36':tan);
  r(x-2,y-2,5,3,kit[9]?'#e04d28':skin);r(x-2,y-2,3,1,kit[9]?'#ffc369':lit);
  if(kit[9])r(x-2,y+1,5,1,'#8ca5ba')

 }
 if(back||side){sleeve(off,-1);if(!pair)fist(off)}
 if(back){sleeve(main,1);tool();if(pair)fist(off);fist(main)}
 // Chaqueta, solapas, cinturón y hebilla.
 const w=(side?6:8);
 box(tx-w,ty-24,w*2+1,15,shadow);
 r(tx-w+1,ty-23,w*2-2,11,coat);r(tx-w+1,ty-23,w*2-4,7,seam);
 r(tx-w+1,ty-21,2,6,light);r(tx+R(dx*3),ty-20,2,6,shadow);
 r(tx-w+1,ty-14,w*2-1,3,'#65272a');r(tx-w+1,ty-14,w*2-2,1,'#c7702a');
 const clasp=tx+R(dx*3);r(clasp-2,ty-14,5,3,gold);r(clasp-1,ty-13,3,1,'#703128');
 if(back){cloth();bag()}
 if(!back&&!side){sleeve(off,-1);if(!pair)fist(off)}
 box(tx-w,ty-25,2*w+1,6,'#ab2732');r(tx-w+1,ty-23,w*2-1,2,scarf);r(tx-w+2,ty-23,5,1,shine);
 if(!back&&kit[6]!=='hidden'){
  const knot=tx-(side?5:diag?5:4);
  box(knot-2,ty-23,5,5,scarf);r(knot-1,ty-22,2,2,shine)
 }
 if(kit[8]&&!back){box(clasp-2,ty-21,5,6,gold);r(clasp-1,ty-20,3,3,'#ec2f20');r(clasp,ty-20,1,2,shine)}
 // Cabeza y flequillo escalonados. Los ojos nunca se interpolan.
 ctx.save();ctx.translate(tx+R(dx*(1+dip*.28)),ty-46+R(dip*.28));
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
  const blink=bold&&(rod?i===9:net?i===4:i===2);
  for(const ex of eyes){
   r(ex-1,13,4,1,deep);r(ex,15,3,blink?1:4,ink);
   if(!blink){r(ex,15,1,1,'#fff');r(ex+1,18,1,1,'#156783')}
   r(ex-1,19,3,1,'#ee8b5b')
  }
  if(!side)r(diag?3:-1,20,3,1,deep);
  if(side||diag){box(left-3,14,5,5,tan);r(left-2,15,2,2,skin)}
 }
 const palette={'#':ink,L:fire?'#8a3d39':'#b95826',t:fire?'#d7743c':'#f49a4b',e:hair,d:dark,E:'#da712b'};
 zirconHair.forEach((row,y)=>{for(const [x,n,k] of row)r(x-12+(bold&&y<6?R((6-y)*.23*sin(phase-.7)):0),y,n,1,palette[k])});
 if(kit[0]){
  box(-12,4,25,9,'#414160');box(-8,1,17,6,'#8596ba');r(-10,6,21,4,'#90afd2');r(-8,5,10,2,'#e0effa');r(-11,11,23,2,gold);
  box(-2,8,6,6,gold);r(0,9,2,3,'#2be1e3')
 }
 ctx.restore();

 if(!back){sleeve(main,1);tool();if(pair)fist(off);fist(main)}
 ctx.restore();
 const absolute=([x,y])=>[64+(mir?-1-x:x),80+y];
 const visible=p=>(back&&abs(p[0]-tx)<12&&p[1]<ty-10)||(!pair&&side&&p===off&&abs(p[0]-tx)<=6)?null:absolute(p);
 return {main:visible(main),off:visible(off),end:absolute(end)}
}
