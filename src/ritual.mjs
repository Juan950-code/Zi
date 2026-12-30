import {species} from './config.mjs';
import {paintHeroFrame} from './pilotHero.mjs';

// ZS.2.4.1 · Recorte 96² y pivote de apoyo (48,58). Las posiciones son enteras.
// Las brasas vuelven a construir la silueta exacta del piloto, incluido su equipo.
const rito241=(()=>{
 const {round:r,sin,cos,abs,max,min,PI}=Math;
 const tinta='#191326',hueso='#fffbd1',oro='#ffbf41',lima='#acf570',agua='#42fff2';
 const llama=[
 '      o','     o','    or','    ro','   roo  r',' r roy  o',' oroyy ro','  yoyyoroo',' oyywyyyo',' oyywwyyo','roywwwwyo','royywwwyyr',' royyyyyo','  royyor','    rr'
 ];
 const grafos=[['..a..','.a.a.','a...a','.a.a.','..a..','..a..'],['a...a','.a.a.','..a..','.aa..','a.a..','..a..'],['...a.','..a..','.a...','..aa.','...a.','..a..'],['..a..','.aaa.','a.a.a','..a..','..a..','.a.a.']];
 const fruta=['   #  ###','   # #lL#','    #gg#',' ##r#rr##','#rhhrroor#','#rhrrroor#','#rrorrrrd#','#orrrrrdd#','#orrdrddd#',' #rddddd#','  ##d###'];
 const bocado=['   #  ###','   # #lL#','    #gg#','     #r##','    #wwor#','   #wwyor#','    #wrrd#','   #wyrrd#',' #yrrrddd#',' #rddddd#','  ##d###'];
 const baya=[' ##    ##','#lL#  #Ll#','#glg##glg#',' #gg#ggg#','  ###a##',' #cbb#va#','#chbbv#v#','#abvv##v#',' #vv#cbv#','  ###av#','    ###'];
 const pal={'#':tinta,r:'#fa2543',o:'#ff6939',h:'#fff6c9',d:'#a4153b',l:'#cefc62',L:'#9ed955',g:'#348439',w:hueso,y:oro,a:'#b775ff',b:'#7745ea',v:'#412378',c:'#4dc7ff'};
 // Miniaturas de mano. La huella ocupa como máximo 15 × 12 y el borde inferior
 // toca el guante. Los hongos conservan los patrones de los iconos del inventario.
 const dishes={
  mushroom:['            ','    ####    ','  ##yyyy##  ',' #yywwyyyy# ',' #ywyyyyww# ','#yyyyyyyyyy#','#bbbbbbbbbb#',' ###wwws### ','   #wwss#   ','   #wwss#   ','    ####    '],
  roast:['  w     w   ','   w   w    ','     ##     ','  ###bb###  ',' #byyybbbb# ','#ybybbbyybb#','#bbbbbbbbbb#',' ###yyyb### ','   #yybb#   ','   #bbbb#   ','    ####    '],
  milk:['           ','           ','   #####   ','  #wwwww#  ',' #wwwwwwc# ',' #ScscccS# ',' #StStttS# ',' #StStttS# ','  #StttS#  ','  #ttStt#  ','   #####   '],
  omelet:['          ','          ','          ','    ###   ','  ##wyy## ',' #ywoyyyo#','#yyooyooyo#','#ttSSSSStt#',' #ttttttt# ','  #SSStt#  ','   #####   '],
  custard:['           ','           ','     #     ','   #drr#   ','  #wyyww#  ',' #wyyyyyy# ','#wyywwyyyo#','#ttSSSSStt#',' #ttttttt# ','  #SSStt#  ','   #####   ']
 };
 const dishColors={...pal,y:'#ffd249',b:'#793118',s:'#f4dc93',w:'#fffad0',S:'#c6c4c4',t:'#87809a',c:'#aed2e5'};
 function asado(p,idx,x,y){
  // Perfil de cada especie, incluida la curva de la anguila, y tres marcas de parrilla.
  const h=[1,3,2,2,2,1,3,4][idx];
  for(let pass=1;pass>=0;pass--){
   for(let n=0;n<13;n++){
    const dx=n-6,by=y-r(n*.17)+(idx===5?r(sin(n*.65)):0);
    const radius=n<3?3-n:r(h*Math.sqrt(max(0,1-((n-8)/5.5)**2)));
    p(x+dx-pass,by-radius-pass,pass?tinta:'#dd7937',2*pass+1,2*radius+1+2*pass);
    if(!pass){
     p(x+dx,by-radius,n%3===0?hueso:'#ffe68d');
     if(n===5||n===7||n===9)p(x+dx,by-1,'#873c30',1,1+radius);
     if(n>3)p(x+dx,by+radius,species[idx][4])
    }
   }
  }
  // La brocheta atraviesa el pescado incluso cuando el filete es fino.
  // El extremo queda detrás de los dedos, unido al centro del puño.
  p(x+4,y-2,tinta);
  p(x-1,y,tinta,3,4);
  p(x,y,oro,1,4);
  if(idx===3)p(x+5,y,tinta,3);
 }
 function lapiz(c){
  const p=(x,y,col,w=1,h=1)=>{c.fillStyle=col;c.fillRect(r(x),r(y),w,h)};
  const bar=(x,y,a,b,w,col)=>{
   let n=max(1,abs(x-a),abs(y-b));
   for(let k=0;k<=n;k++)p(x+(a-x)*k/n-(w>>1),y+(b-y)*k/n-(w>>1),col,w,w)
  };
  const sello=(m,x,y,colors=pal)=>m.forEach((row,j)=>{for(let k=0;k<row.length;k++)if(colors[row[k]])p(x+k,y+j,colors[row[k]])});
  const chispa=(x,y,s,col)=>{p(x-s,y,col,2*s+1,1);p(x,y-s,col,1,2*s+1);p(x,y,'#ffffff')};
  return {p,bar,sello,chispa}
 }
 let base;
 function renace(c,i,dir,B,look,kit){
  if(i===15){paintHeroFrame(c,'idle',dir,0,look,kit,false);return}
  if(!base){
   const lienzo=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(96,96):document.createElement('canvas');
   lienzo.width=lienzo.height=96;base=lienzo.getContext('2d',{willReadFrequently:true})
  }
  const {p,chispa,sello}=lapiz(c);
  const t=[0,1,2,4,5,6,7,8,8,8,8,7,5,3,1,0][i],doble=B&&!kit[12];
  const oroF={r:'#da381c',o:'#ff7519',y:'#ffbf22',w:'#fffc99'};
  const hielo={r:'#15739f',o:'#1abfc4',y:agua,w:'#ebffff'};
  function fuego(x,y,h,sem,cian=false){
   if(h<2)return;
   const a=sem%2?1:-1,cols=cian?hielo:oroF;
   for(let j=0;j<h;j++){
    const row=llama[14-Math.floor(j*15/h)],w=max(3,r(min(h,18)*.71));
    const sway=r((2*sin(i*.82+j*.27+sem)+sin(sem+i*2))*j/h);
    for(let k=0;k<w;k++){
     const col=cols[row[Math.floor(k*10/w)]];
     if(col)p(x+a*(k-(w>>1))+sway,y-j,col)
    }
   }
  }
  // Anillo doble del sello de la Primera Llama. Cada mitad tiene su propia profundidad.
  function arco(frente){
   const radio=6+r(t*2.75),alto=r(radio*.38);
   if(!t)return;
   if(B){
    for(let k=0;k<=120;k++){
     const a=k*PI/120+(frente?0:PI);
     const x=cos(a),y=sin(a);
     p(48+radio*x,58+alto*y,'#5e3531',1,2);
     p(48+radio*x,58+alto*y,(k+3*i)%30<9?hueso:oro);
     if(t>=4&&((k+i*2)%30<23))p(48+(radio-4)*x,58+(alto-2)*y,(k+i*2)%30<6?agua:'#11afaf');
     if(t>=6&&k%15===7)p(48+(radio+3)*x,58+(alto+2)*y,hueso)
    }
    if(doble&&t>4)for(let n=0;n<4;n++){
     const a=(n+.5)*PI/4+(frente?0:PI);
     const x=r(48+(radio+1)*cos(a)),y=r(57+(alto+1)*sin(a));
     const m=grafos[(n+(frente?2:0))%4];
     for(const [u,v] of [[1,0],[0,1],[-1,0],[0,-1]])sello(m,x-2+u,y-4+v,{a:'#173257'});
     sello(m,x-2,y-4,{a:(i+n)%4===0?hueso:agua})
    }
   }
   for(let j=0;j<(B?6:8);j++){
    const a=(j+.5)*PI/(B?6:8)+(frente?0:PI);
    const x=r(48+cos(a)*(B?radio-9:t*1.7)),y=r(58+sin(a)*(B?alto-4:4));
    const H=r((.7+.23*sin(j*5+i*1.3)+.35*abs(cos(a)))*t*(frente?(B?1.3:1.2):(B?3.4:2.2)));
    if(!frente||!B||j===0||j===5)fuego(x,y,H,j+2,B&&j%3===0);
   }
  }
  if(!i){fuego(48,58,8,0);p(47,50,oro);p(50,48,hueso);return}
  arco(false);
  // Avance de las botas al flequillo. Los bordes incandescentes se enfrían
  // hasta recuperar precisamente la paleta original, sin interpolar el cuerpo.
  base.clearRect(0,0,96,96);paintHeroFrame(base,'idle',dir,[0,1,2,3,4,5,6,7][i%8],look,kit,false);
  const pix=base.getImageData(0,0,96,96).data,lim=[65,61,58,54,49,44,38,32,25,19,13,8,4,-2,-7][i];
  const alfa=(x,y)=>pix[(y*96+x)*4+3];
  for(let x=21;x<=75;x++){
   const borde=lim+r(2.1*sin(x*.6+i*.52)+1.45*cos(x*1.5))+r(abs(x-48)*.17);
   const corona=doble?max(4,borde-8-i*2):borde-5;
   for(let y=7;y<=61;y++){
    const a=alfa(x,y);if(!a)continue;
    const d=y-borde;
    if(a<252){if(i>2)p(x,y,'rgba(15,12,34,'+a/255+')');continue}
    if(y<corona)continue;
    if(d< -4){
     if(B){
      let edge=alfa(x-1,y)*alfa(x+1,y)*alfa(x,y-1)*alfa(x,y+1)===0;
      p(x,y,edge?agua:((x+y+i)%9===0?'#176f8d':'#133f68'))
     }
     continue
    }
    if(d<0){if((x*7+y*17+i*3)%8<d+5)p(x,y,B?agua:'#ff8c23');continue}
    if(d<7){p(x,y,d<2?'#ffffdb':d<4?'#ffdf5f':d<5?'#ff912a':'#ed4c1d');continue}
    if(d<11&&((x+y)&1)){p(x,y,B?'#fba947':'#b73929');continue}
    let j=(y*96+x)*4;p(x,y,'rgb('+pix[j]+','+pix[j+1]+','+pix[j+2]+')')
   }
  }
  arco(true);
  for(let n=0;n<(kit[12]?6:B?42:28);n++){
   const edad=(n*7+i*4)%54;
   if(edad>i*5||i>=11&&edad<(i-10)*11)continue;
   const dx=(n%2?-1:1)*(3+(n*31)%17+sin(n+i*.54)*3+(B?4:0));
   let x=r(48+dx),y=58-edad+(n%3);
   let color=B&&n%3===0?agua:edad<14?'#ff7022':n%3?oro:hueso;
   if(n%7===0&&edad>16)chispa(x,y,edad%12<6?2:1,color);
   else {p(x,y,color,n%5?1:2,n%4?1:2);if(n%3===1)p(x,y+1,'#fb5633')}
  }
  if(B&&i>4&&i<13){
   for(let lado of [-1,1]){
    const x=48+lado*(20+r(3*sin(i))),y=57-(i-4)*6;
    chispa(x,y,2,agua);p(x,y+3,'#2190c8',1,3);p(x+lado,y+7,oro,1,2)
   }
  }
 }
 // Comer · 850 ms, anticipación 0–2, contacto 4–5, masticación 6–9, reposo 11.
 function comer(c,i,dir,B,look,kit,food){
  const side=dir===0||dir===4,back=dir>=5,diag=dir%2===1;
  const {p,bar,sello,chispa}=lapiz(c);
  const abrigo=kit[1]?['#983d28','#dc7830','#ffcf72']:look===1?['#195044','#45964d','#97d85d']:look===2?['#443452','#796082','#c799ae']:['#164691','#147cd0','#37dafa'];
  const caja=(x,y,w,h,col)=>{p(x,y,tinta,w,h);p(x+1,y+1,col,w-2,h-2)};
  const contacto=i===4||i===5;
  const guino=B?i>=5&&i<=9:i===5||i===7;
  const f=[0,0,1,1,0,0,1,3,4,5,7,0][i],b=f===3||f===4?-1:0;
  const cabezaX=(side||diag?1:0)+(B?[0,0,1,2,2,1,0,-1,-1,0,0,0]:[0,0,0,1,2,2,1,0,0,0,0,0])[i];
  const cabezaY=-46+b+(B?[0,1,2,2,1,0,-1,-2,-2,-1,0,0]:[0,1,1,1,2,2,0,0,1,0,1,0])[i];
  const labio=side?9:diag?4:0;
  const hombro=side?1:diag?6:8;
  const ax=[side?5:11,side?11:14,side?15:17,side?16:14,cabezaX+labio+2,cabezaX+labio+2,side?16:13,side?16:16,side?13:15,side?10:13,side?6:11,side?1:9][i];
  const ay=[-13,-14,-17,-20,cabezaY+25,cabezaY+25,-20,-17,-15,-14,-13,-13][i];
  let x=ax+(B?[0,0,-2,-2,-1,-1,-2,-3,-3,-2,-1,0][i]:0);
  let y=ay+(B?[0,-1,-2,-1,0,-1,0,1,1,0,0,0][i]:0);
  if(back&&i>1&&i<9){x=max(x,diag?11:9);y-=2}
  const fx=x,fy=y-5;
  const ex=r((x+hombro)/2)+(B?0:1)+(side?0:contacto?3:1);
  const ey=max(-19,y+(contacto?4:1))+(B&&contacto?2:0);
  function brazo(){
   for(const [w,col] of [[7,tinta],[5,abrigo[0]]]){
    bar(hombro,-21+b,ex,ey,w,col);
    bar(ex,ey,x,y,w,col)
   }
   caja(hombro-3,-23+b,7,6,abrigo[1]);p(hombro-2,-22+b,abrigo[2],4);
   if(i>0&&i<10){
    p(ex-2,ey,abrigo[1],2,2);
    let cx=r((ex+x*2)/3),cy=r((ey+y*2)/3);
    if(abs(x-ex)>=abs(y-ey))p(cx,cy-2,oro,2,5);
    else p(cx-2,cy,oro,5,2)
   }
   const guante=kit[9];
   caja(x-3,y-3,7,7,guante?'#a62a36':'#dc8150');
   p(x-2,y-2,guante?'#e04d28':'#ffc58a',5,3);p(x-2,y-2,guante?'#ffc369':'#ffda9f',3);
   if(guante)p(x-2,y+1,'#8ca5ba',5);
   if(i<1||i>9||B&&i>5)return;
   if(Object.hasOwn(dishes,food))sello(dishes[food],fx-5,fy-6,dishColors);
   else if(/^grill[0-7]$/.test(food))asado(p,Number(food[5]),fx,fy);
   else sello(B?baya:i<6?fruta:bocado,fx-5,fy-6);
   p(x-2,y-2,guante?'#ff9449':'#ffda9f',4,2);
   p(x-2,y,guante?'#d13c22':'#dc8150',4);
   p(x+2,y-3,tinta,2,3);p(x+2,y-2,guante?'#e04d28':'#ffc58a',1,2)
  }
  function gesto(){
   if(back)return;
   for(let a of side?[7]:diag?[-1,7]:[-5,4]){
    if(guino){
     p(a,15,'#ffda9f',3,3);p(a,18,'#ffc58a',3);
     p(a,16,tinta,3);p(a-1,17,tinta);p(a+3,17,tinta);
    }
    if(i>=5&&i<10)p(a-1,19,B?'#f47454':'#ec8357',3);
   }
   if(i>=3&&i<10){
    const boca='#742339';
    if(i<5){p(labio-1,20,boca,3,2);p(labio-1,20,hueso,3)}
    else if(i<8){p(labio-1,20,'#ffc58a',3);p(labio-1,20,boca,i%2?2:3)}
    else {p(labio-1,20,'#ffc58a',3);p(labio-1,21,boca,3);p(labio-2,20,boca);p(labio+2,20,boca)}
   }
  }
  // El piloto entra en un segundo save al dibujar la cabeza y termina con
  // el puño derecho. Sustituimos solo ese puño y desplazamos la cabeza entera.
  let profundidad=0,termino=false;
  const previo=back&&i>2&&i<7;
  const piloto={
   save(){c.save();profundidad++},
   translate(u,v){
    if(profundidad===2){
     if(previo)brazo();
     c.translate(cabezaX,cabezaY)
    }else c.translate(u,v)
   },
   scale(u,v){c.scale(u,v)},
   restore(){
    if(profundidad===2){gesto();termino=true}
    c.restore();
    if(profundidad===2&&!previo)brazo();
    if(profundidad===1)termino=false;
    profundidad--
   },
   set fillStyle(color){if(!termino)c.fillStyle=color},
   fillRect(u,v,w,h){if(!termino)c.fillRect(u,v,w,h)}
  };
  paintHeroFrame(piloto,'idle',dir,f,look,kit,false);
  c.save();c.translate(48,58);if(dir>=3&&dir<=5)c.scale(-1,1);
  if(!B&&i>=5&&i<9){
   let j=i-5;
   for(let k=0;k<3;k++)p((back?12:cabezaX+labio)+5+(3-k)*j+2*k,-27+j*j+k*2,k===2?'#ff593b':hueso,1+k%2,1+k%2)
  }
  if(!kit[12]&&i>5&&i<11){
   const u=i-6;
   for(let l of B?[1,-1]:[-1]){
    let ax=l*(15+r(2*sin(u+.3*l))),ay=-28-4*u+(l===1?4:0);
    chispa(ax,ay,(u===1||u===2)?2:1,B?lima:oro);
    if(B){
     const xx=l*19,yy=-20-u*4;
     p(xx,yy,'#327848',3,3);p(xx+1,yy-1,'#62c63c',3,3);p(xx+2,yy-1,lima,2);p(xx-1,yy+3,lima)
    }
   }
  }
  c.restore()
 }
 return (ctx,id,i,dir,variant,look,kit,food)=>{
  ctx.save();ctx.imageSmoothingEnabled=false;
  (id===9?renace:comer)(ctx,i,dir,variant==='B',look,kit,food);
  ctx.restore()
 }
})();
export function ritual241(ctx,id,i,dir,variant,look=0,kit=[],food=''){
 return rito241(ctx,id,i,dir,variant,look,kit,food);
}
