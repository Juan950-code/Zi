// Original 40 px icons. Integer scanlines keep the edges crisp at any atlas scale.
export function relicArt(art){
 const css=document.createElement('style'),ink='#170e22',dark='#542731',bronze='#985035',gold='#de8934',sun='#ffd36b',white='#fff8cd',patina='#23716c',aqua='#50fff1',cyan='#00acd3',deep='#15385a',red='#ff4736';
 let g;
 function draw(i,fn){
  const c=document.createElement('canvas');c.width=c.height=40;
  g=c.getContext('2d');fn();art['relic'+i]=c;
  css.textContent+='.px-relic'+i+'{background-image:url('+c.toDataURL()+')}';
 }
 const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 function line(x,y,X,Y,c,n=1){
  const m=Math.max(1,Math.abs(X-x),Math.abs(Y-y));
  for(let j=0;j<=m;j++)r(x+(X-x)*j/m,y+(Y-y)*j/m,n,n,c)
 }
 function poly(c,...v){
  for(let y=0;y<40;y++){
   const xs=[];
   for(let i=0;i<v.length;i+=2){
    const j=(i+2)%v.length;
    if((y<v[i+1])!==(y<v[j+1]))xs.push(Math.round(v[i]+(v[j]-v[i])*(y-v[i+1])/(v[j+1]-v[i+1])))
   }
   xs.sort((a,b)=>a-b);
   for(let i=0;i<xs.length;i+=2)r(xs[i],y,xs[i+1]-xs[i]+1,1,c)
  }
 }
 function disc(x,y,d,c){
  for(let j=-d;j<=d;j++){
   const w=Math.round(Math.sqrt(d*d-j*j));r(x-w,y+j,2*w+1,1,c)
  }
 }
 function band(x,y,w,h){
  r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,bronze);r(x+1,y+1,w-3,Math.max(1,h-4),gold);r(x+2,y+1,Math.ceil(w/2),1,sun);r(x+3,y+1,2,1,white)
 }
 function jewel(x,y,d,c=aqua){
  for(const [s,col] of [[d+2,ink],[d+1,gold],[d,deep],[d-1,c]])poly(col,x,y-s,x+s,y,x,y+s+1,x-s,y);
  r(x-1,y-1,2,2,white);r(x,y+1,1,d-1,patina)
 }
 function ring(x,y){
  for(const [d,c] of [[6,ink],[5,gold],[4,bronze],[3,ink]])disc(x,y,d,c);
  g.clearRect(x-2,y-2,5,5);r(x-2,y-5,4,1,sun);r(x-5,y-2,1,3,white)
 }
 function rune(x,y,i){
  const paths=[[-3,0,0,-3,3,0,0,3,-3,0],[-3,-2,0,1,3,-2,0,1,0,4,0,-3],[2,-2,-2,-2,-2,2,2,2,2,0,0,0],[-3,-3,-2,0,2,0,3,-3,2,0,0,0,0,3,-2,3,2,3],[0,3,3,0,1,-2,-2,-2,-3,0,0,1,1,0],[0,-3,2,1,0,3,-2,1,0,-3],[-3,2,0,-2,3,2,-3,2]][i];
  for(const [c,n] of [[deep,2],[aqua,1]])for(let j=2;j<paths.length;j+=2)line(x+paths[j-2],y+paths[j-1],x+paths[j],y+paths[j+1],c,n)
 }
 draw(0,()=>{
  ring(20,7);
  for(const [d,c] of [[16,ink],[15,bronze],[14,sun],[13,gold],[12,ink],[11,'#96674a'],[10,'#ebc485']])disc(19,22,d,c);
  for(let j=0;j<16;j++){const t=j*Math.PI/8;r(19+10*Math.cos(t),22+10*Math.sin(t),1,j%4?1:2,dark)}
  line(14,12,16,18,dark);line(16,18,13,22,dark);line(13,22,15,25,white);
  poly(ink,29,12,22,25,9,32,16,19);poly(red,28,14,21,24,17,20);poly(white,11,30,17,21,20,24);
  disc(19,22,2,ink);disc(19,22,1,sun);line(6,17,10,12,white);
  disc(27,33,5,ink);disc(27,33,4,patina);rune(27,33,0)
 });
 draw(1,()=>{
  ring(20,8);
  poly(ink,9,11,30,11,38,35,2,35);poly(bronze,10,13,29,13,36,34,4,34);
  poly(gold,10,13,13,13,9,31,5,31);poly(dark,14,15,27,15,31,31,10,31);
  poly('#81513c',15,16,25,16,28,29,12,29);band(3,31,34,6);band(8,10,24,5);
  for(let i=0;i<6;i++)r(6+i*4,29-i%3,2,2,patina);
  poly('#a92336',26,14,31,14,34,26,30,23,27,27);
  disc(29,14,6,ink);disc(29,14,5,red);disc(29,14,4,'#a52030');disc(29,14,2,red);
  rune(19,22,1)
 });
 draw(2,()=>{
  line(4,29,20,11,ink,8);line(5,30,20,13,bronze,6);line(5,30,20,13,gold,2);
  for(let i=0;i<5;i++){line(6+i*3,29-i*3,11+i*3,33-i*3,dark,2);r(7+i*3,29-i*3,2,1,sun)}
  band(3,31,9,6);
  poly(ink,12,1,18,1,38,13,38,18,31,26,7,12);
  poly(bronze,13,3,17,3,36,14,36,17,30,23,9,11);
  poly(gold,13,3,17,3,36,14,31,16,10,6);line(13,3,30,13,sun,2);
  for(const x of [14,29]){const y=x===14?4:13;line(x,y,x-5,y+7,dark,3);line(x,y,x-5,y+7,sun)}
  disc(21,13,5,patina);rune(21,13,2)
 });
 draw(3,()=>{
  r(5,4,30,33,ink);r(7,6,26,29,'#7c2737');r(10,30,23,5,sun);r(11,32,22,1,bronze);r(25,31,4,7,red);
  r(6,3,27,28,ink);r(7,4,25,25,'#a0323e');r(8,4,3,25,'#581936');r(13,6,17,22,'#712039');
  for(const y of [4,25])for(const x of [6,27])band(x,y,7,5);
  band(5,11,31,7);jewel(21,14,5);rune(21,23,3)
 });
 draw(4,()=>{
  poly(ink,2,10,12,17,20,2,28,17,37,10,34,34,5,34);
  poly(gold,4,13,13,20,20,5,27,20,35,13,32,32,7,32);
  poly(bronze,6,17,14,22,20,10,26,22,33,17,32,27,7,27);
  line(19,7,13,19,sun,2);line(5,15,7,26,sun);band(5,23,30,11);
  r(7,27,26,4,dark);for(const x of [10,29])disc(x,28,1,sun);
  jewel(20,16,5,'#4afb88');rune(20,28,4)
 });
 draw(5,()=>{
  ring(20,7);band(12,9,16,6);
  for(const s of [-1,1]){
   line(20+s*6,12,20+s*12,19,ink,3);line(20+s*12,19,20+s*11,32,ink,3);
   line(21+s*6,12,21+s*12,19,sun);line(21+s*12,19,21+s*11,32,gold);
   line(20+s*5,14,20+s*8,31,bronze,2)
  }
  poly(cyan,15,30,13,24,17,20,18,14,23,21,26,18,27,26,24,31);
  poly(aqua,16,29,17,23,20,19,23,26,25,24,23,30);disc(20,27,2,white);
  band(8,30,25,7);disc(20,33,5,ink);rune(20,33,5)
 });
 draw(6,()=>{
  poly(ink,9,13,20,1,31,13,28,31,12,31);poly('#732ec0',11,13,20,3,29,13,27,30,13,30);
  poly('#c77bff',11,13,20,3,16,14,16,29,13,29);poly('#f8cfff',16,14,20,3,24,14);
  poly('#a24deb',17,14,23,14,18,29);line(12,13,17,7,white);
  for(const s of [-1,1]){line(18+s*9,23,18+s*14,33,ink,5);line(19+s*9,24,19+s*14,33,gold,3)}
  band(6,30,29,7);disc(20,33,5,ink);rune(20,33,6)
 });
 draw(7,()=>{
  poly(ink,6,4,38,4,34,35,2,35);poly('#dfa45d',8,6,36,6,32,34,4,34);poly('#f7cd83',10,7,33,7,30,31,6,31);
  band(5,3,33,6);band(2,30,33,6);
  for(let j=0;j<6;j++){r(10+j*4,11+(j*3)%13,2,2,'#cc8c52');r(9+j*4,23+(j*4)%6,3,1,'#dfae62')}
  const pts=[[8,27],[12,22],[17,23],[20,17],[24,19],[27,15],[30,11]];
  for(let i=1;i<7;i++){line(...pts[i-1],...pts[i],deep,3);line(...pts[i-1],...pts[i],aqua)}
  for(const [x,y] of pts){disc(x,y,2,deep);disc(x,y,1,aqua)}
  line(26,7,34,15,ink,2);line(26,15,34,7,ink,2);line(26,7,34,15,red);line(26,15,34,7,red);disc(30,11,2,red);r(30,11,1,1,white)
 });
 document.head.append(css)
}
