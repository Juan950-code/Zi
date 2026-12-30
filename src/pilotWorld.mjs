// Piloto ZS.2.3 · ilustraciones originales. El pivote está en el centro del borde inferior.
// tree 112×128 / 8 poses · chest 56×48 / 6 poses · workbench 76×64 / 8 poses.
// Todo se rasteriza en celdas enteras. La luz llega desde arriba a la izquierda.
export function paintWorldFrame(ctx,key,i){
 const cell=key==='tree'?2:1;
 const ink='#21152a', shadow='#17133165', umber='#542337', brown='#883829', oak='#b95326',
       tan='#df7c30', sun='#ffb953', gilt='#ffdb62',shine='#fff69e',
       iron='#4b4560',steel='#8487a1',silver='#c8d4e0',white='#fffbdb';
 const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x*cell,y*cell,w*cell,h*cell)};
 const box=(x,y,w,h,c,e=ink)=>{r(x,y,w,h,e);r(x+1,y+1,w-2,h-2,c)};
 const line=(x,y,u,v,c,n=1)=>{
  const d=Math.max(Math.abs(u-x),Math.abs(v-y),1);
  for(let t=0;t<=d;t++)r(Math.round(x+(u-x)*t/d),Math.round(y+(v-y)*t/d),n,n,c)
 };
 const oval=(x,y,a,b,c)=>{
  for(let h=-b;h<=b;h++){
   const w=Math.round(a*Math.sqrt(1-h*h/((b+.25)*(b+.25))));
   r(x-w,y+h,2*w+1,1,c)
  }
 };
 const polygon=(c,...p)=>{
  const ys=p.filter((_,j)=>j%2);
  for(let y=Math.min(...ys);y<Math.max(...ys);y++){
   const hits=[];
   for(let j=0;j<p.length;j+=2){
    const k=(j+2)%p.length,h=p[j+1],v=p[k+1];
    if(y>=Math.min(h,v)&&y<Math.max(h,v))hits.push(Math.round(p[j]+(p[k]-p[j])*(y+.5-h)/(v-h)))
   }
   hits.sort((a,b)=>a-b);
   for(let j=0;j<hits.length;j+=2)if(hits[j+1]>hits[j])r(hits[j],y,hits[j+1]-hits[j],1,c)
  }
 };
 const brass=(x,y,w,h)=>{
  box(x,y,w,h,'#a55026');r(x+1,y+1,w-2,h-3,'#ec922b');r(x+1,y+1,w-3,1,gilt);
  r(x+1,y+2,1,h-4,sun);r(x+1,y+1,2,1,shine)
 };
 const bolt=(x,y)=>{r(x,y,2,2,umber);r(x,y,2,1,shine)};
 const plank=(x,y,w,h,j=0)=>{
  r(x,y,w,h,umber);r(x,y,w,h-1,j%2?brown:'#993f24');r(x,y,w,h-2,j%2?oak:'#ca6227');
  r(x,y,w,1,j%2?tan:sun);
  for(let t=0;t<Math.floor(w/9);t++){
   const n=(j*13+t*17)%(w-7);
   r(x+n,y+1+(j+t*3)%(h-3),3+(n%4),1,t%2?'#914129':tan)
  }
 };
 if(key==='tree'){
  oval(28,58,21,4,shadow);oval(28,57,15,3,shadow);
  // Contorno del fresno, ramas bifurcadas y contrafuertes.
  polygon(ink,9,33,20,34,26,41,31,26,46,31,45,37,35,45,35,50,37,54,46,57,46,59,37,59,38,62,34,62,29,60,26,64,21,64,22,59,13,61,12,59,9,59,10,56,19,53,21,49,20,45,13,41);
  polygon(umber,11,34,24,38,31,29,44,31,43,37,34,44,34,51,36,54,44,58,35,57,37,61,29,58,25,63,23,63,23,57,13,60,17,57,11,58,20,54,22,49,21,44,15,40);
  polygon(brown,13,36,23,40,29,37,38,32,42,36,32,43,32,51,35,57,29,54,24,62,25,56,16,58,22,52,23,47,21,43);
  polygon(oak,20,40,27,41,25,48,24,54,15,58,21,54,23,50,23,44);
  polygon(tan,24,43,25,43,24,52,20,55,23,51);
  polygon(oak,28,44,31,39,36,38,30,44,29,54,24,62,26,55);
  line(28,51,27,55,tan);line(27,55,24,60,tan);
  line(32,46,33,52,oak);line(33,52,37,56,oak);line(37,56,41,57,tan);
  r(23,48,1,3,sun);r(26,46,1,5,umber);r(31,47,1,4,umber);r(28,45,1,3,tan);
  line(18,56,12,57,tan);line(20,56,16,58,sun);r(29,56,2,2,brown);
  const greens=['#101c2c','#113142','#075050','#086351','#078355','#179c4b','#44b536','#7ecd29','#bce533','#e6f462'];
  const drift=[0,1,1,1,0,0,-1,0];
  const crown=(x,y,a,b,level,n)=>{
   x+=drift[(i+n)%8];y+=(i+n)%8===2?1:0;
   const g=greens;
   const clumps=[[-.6,.24,.43],[-.36,-.25,.52],[0,-.44,.52],[.43,-.21,.49],[.68,.24,.4],[.34,.58,.43],[-.18,.56,.54],[-.61,.54,.29]];
   for(let h=0;h<2;h++){
    for(const [u,v,size] of clumps){
     const cx=x+Math.round(a*u),cy=y+Math.round(b*v),radius=Math.round(a*size);
     oval(cx,cy,radius+1-h,Math.round(b*size)+1-h,h?g[level]:g[0]);
    }
    oval(x,y,a-2,b-2,h?g[level]:g[0])
   }
   // Abanicos de hojas con siluetas escalonadas y reflejos sobre la nervadura.
   for(const [dx,dy,side,q] of [[-.63,.12,-1,0],[.58,.04,1,0],[.26,.35,1,0],[-.26,.4,-1,1],[-.35,-.34,-1,1],[.3,-.34,1,1],[0,-.14,0,2]]){
    const u=x+Math.round(dx*a),v=y+Math.round(dy*b),t=level+q;
    for(let l=-1;l<=1;l++){
     const e=u+l*3+side,f=v+(l===0?4:2);
     line(u-1,v,e-1,f,g[t+1],2);line(u,v-1,e,f-1,g[t+2]);
     r(e,f,1,1,g[t+1]);r(u-1,v-1,2,2,g[t+3])
    }
    r(u-1,v-2,2,1,g[Math.min(9,t+4)]);
    line(u+1,v-1,u+2,v,g[t+3]);r(u+2,v+1,1,1,g[t+2]);
    r(u-3,v+1,1,2,g[t+2])
   }
   for(const [dx,dy,sign] of [[-.86,.48,-1],[-.78,-.46,-1],[.71,.61,1],[.84,-.39,1]]){
    const u=x+Math.round(dx*a),v=y+Math.round(dy*b);
    line(u,v,u+sign*2,v+2,g[0],2);
    line(u,v,u+sign*2,v+1,g[level+1]);
    line(u,v-1,u+sign,v,g[level+2]);
    r(u,v-2,1,1,g[level+3])
   }
  };
  crown(26,30,13,11,1,5);
  crown(13,25,9,10,1,1);crown(40,25,10,10,1,5);
  crown(24,28,10,10,2,6);crown(36,24,9,9,2,4);
  crown(15,17,10,9,2,0);crown(40,15,9,8,2,2);
  crown(26,16,10,9,3,1);crown(30,10,9,8,3,0);
  // Brotes nuevos orientados hacia el sol y nervaduras de contraste.
  for(const [x,y,t,n] of [[30,7,7,0],[15,14,6,0],[39,12,5,2],[22,17,6,1],[11,24,4,1],[36,22,4,4],[25,26,5,6],[44,23,4,5]]){
   const u=x+drift[(i+n)%8],v=y+((i+n)%8===2?1:0);
   for(const [dx,dy] of [[-4,-1],[-1,-3],[3,-2],[2,1],[-3,2]]){
    line(u,v+1,u+dx,v+dy+1,greens[t-2],2);
    line(u,v,u+dx,v+dy,greens[t],2);
    line(u,v,u+dx,v+dy,greens[t+1]);
    r(u+dx,v+dy,1,1,greens[t+2])
   }
  }
  for(const [x,y] of [[10,58],[17,60],[36,60],[43,58]]){
   line(x,y,x-2,y-2,greens[3]);line(x,y,x+2,y-3,greens[4]);r(x-1,y-1,1,2,greens[6])
  }
  return
 }
 if(key==='chest'){
  oval(28,44,26,3,shadow);
  for(const x of [6,40])box(x,40,10,7,brown);
  box(4,20,48,24,ink);
  for(let row=0;row<3;row++)plank(6,24+row*6,44,6,row);
  for(const x of [5,42]){
   box(x,23,9,20,iron);r(x+1,24,6,16,steel);r(x+1,25,2,14,silver);
   for(const y of [25,36]){brass(x,y,9,6);bolt(x+3,y+2)}
  }
  box(3,17,50,11,umber);r(5,18,46,7,tan);r(7,19,42,5,ink);
  r(8,20,40,2,'#431d31');
  for(const [x,y] of [[14,22],[18,21],[23,22],[38,21],[42,22]]){r(x,y,5,2,'#ff9021');r(x+1,y,3,1,gilt)}
  box(30,19,6,5,'#2d8ede');r(31,20,2,2,'#79ffff');
  plank(12,25,32,4,1);
  // La tapa gira sobre la bisagra del fondo.
  const top=[9,6,4,4,3,2][i],bottom=[26,23,20,18,17,16][i];
  if(i<3){
   box(3,top+4,50,bottom-top-3,ink);box(5,top+2,46,bottom-top-2,brown);
   box(8,top,40,bottom-top,umber);
   plank(9,top+1,38,5,0);plank(6,top+6,44,5,2);
   plank(4,top+11,48,bottom-top-11,1);
   for(const x of [6,41]){
    box(x,top+2,9,bottom-top-2,iron);r(x+1,top+3,6,7,steel);
    r(x+2,top+3,2,5,silver);r(x+1,top+8,6,1,white);
    brass(x-1,bottom-6,11,6);bolt(x+3,bottom-4)
   }
   brass(23,bottom-4,10,8);
  }else{
   box(5,top,46,bottom-top+2,ink);box(6,top+1,44,bottom-top,tan,oak);
   box(9,top+3,38,bottom-top-4,umber);r(11,top+5,34,2,brown);
   for(const x of [7,42]){brass(x,top+1,7,bottom-top);bolt(x+2,top+4)}
   brass(23,Math.max(0,top-1),10,5)
  }
  const y=i===0?23:26;
  box(20,y,16,10,umber);brass(22,y-1,12,12);
  r(24,y+1,8,2,gilt);r(26,y+2,4,4,ink);r(27,y+5,2,3,ink);
  r(24,y+8,7,1,oak);
  return
 }
 if(key==='workbench'){
  oval(38,59,36,4,shadow);
  for(const x of [8,56]){box(x,30,11,28,umber);r(x+2,31,6,23,brown)}
  box(9,44,58,12,ink);plank(11,46,54,6);r(11,52,54,2,brown);
  for(let j=0;j<4;j++)box(21+j*6,42-j%2,7,9,oak);
  box(47,42,8,9,steel);r(49,43,3,6,silver);
  for(const x of [6,58]){
   box(x,32,12,30,ink);r(x+2,34,7,26,oak);r(x+2,35,2,23,tan);r(x+6,37,2,16,brown);
   box(x+1,54,10,6,iron);r(x+2,55,6,1,silver);bolt(x+4,56)
  }
  box(5,14,66,27,ink);plank(7,34,62,5,1);
  for(const x of [9,60]){box(x,35,6,7,iron);bolt(x+2,37)}
  for(let j=0;j<3;j++){box(5-j*2,15+j*6,66+4*j,8,ink);plank(7-j*2,16+j*6,62+4*j,6,j)}
  // Portaherramientas y sierra dentada.
  box(8,4,43,14,brown);plank(10,6,39,5);plank(10,11,39,5,1);
  for(const x of [9,44]){box(x,2,6,19,umber);r(x+1,3,3,14,tan);bolt(x+2,6)}
  box(16,5,22,7,steel);r(17,6,18,2,silver);r(17,6,11,1,white);
  for(let x=16;x<36;x+=4){r(x,11,3,2,ink);r(x+1,10,1,2,silver)}
  box(35,4,8,10,oak);box(37,6,5,5,umber);r(36,5,5,1,sun);
  // Planos enrollados y marcas de medida.
  box(7,21,26,10,'#4879ad');r(10,22,18,1,'#94cfdf');box(14,24,7,5,'#245987','#b5ecf8');r(23,25,4,1,silver);
  for(const x of [7,28]){box(x,20,5,12,tan);r(x+1,21,3,8,'#ffe698');r(x+1,21,1,7,white)}
  box(53,9,14,12,iron);r(55,11,9,8,steel);r(55,11,8,2,white);
  for(const x of [54,59,64]){box(x,3+x%3,4,11,oak);r(x+1,4+x%3,1,8,sun)}
  box(52,11,17,5,brown);r(53,12,14,1,sun);bolt(59,13);
  box(44,24,23,8,umber);r(45,25,21,3,steel);r(46,25,16,1,silver);
  const lift=[0,2,6,9,5,0,1,0][i],u=53-Math.floor(lift/3),v=21-lift;
  line(37,29,u,v,ink,6);line(38,30,u+1,v+1,oak,4);line(38,30,u+1,v+1,sun,1);
  box(u-3,v-4,12,10,iron);r(u-2,v-3,9,5,steel);r(u-2,v-3,7,2,silver);r(u-1,v-3,3,1,white);r(u+5,v-2,2,4,iron);
  if(i>=5){
   for(const [a,b] of [[-8,-3],[8,-5],[12,-2]]){
    const x=55+a+Math.sign(a)*(i-5)*2,y=25+b-(i-5)*3;
    r(x,y,2,2,sun);r(x,y,1,1,shine)
   }
  }
 }
}
