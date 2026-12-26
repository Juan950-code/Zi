export const caverns=[
 ['Gruta superficial',0,[0,1,2],'piedra'],
 ['Mina abandonada',1,[2,3,3],'bronce'],
 ['Galerías profundas',1,[4,5,3],'hierro'],
 ['Cavernas volcánicas',2,[6,6,5],'acero'],
 ['Corazón de Ascua',2,[7,6,7],'obsidiana']
];
export function caveRandom(seed){
 return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
export function portalAt(a,b,occupied){
 if(a%2||b%2||a+b===0)return;
 const i=a/2,j=b/2,id=i+'_'+j,seed=(Math.imul(i+1,73856093)^Math.imul(j+1,19349663))>>>0;
 const level=Math.min(4,i+2*j-1),rand=caveRandom(seed);
 for(let n=0;n<12;n++){
  const x=a*450+225+(n?Math.floor(rand()*255)-127:0),y=b*280+150+(n?Math.floor(rand()*100)-42:0);
  if(!occupied({x:x-86,y:y-100,w:172,h:172}))return {x,y,id,seed,level}
 }
}
export function cavePlan(seed,level,floor){
 const rand=caveRandom(seed+floor*3971),w=56,h=36,grid=Array.from({length:h},()=>Array(w).fill(0));
 const rooms=[],veins=[],lights=[],route=[];
 const carve=(x,y,rx,ry)=>{
 for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)
 if((i/rx)**2+(j/ry)**2<.92+rand()*.25&&grid[y+j]&&x+i>0&&x+i<w-1)grid[y+j][x+i]=1
 };
 // A three-tile corridor links the centers in a continuous winding path.
 const line=(a,b)=>{
 let {x,y}=a;
 while(x!==b.x||y!==b.y){
  route.push({x,y});carve(x,y,2,2);
  if(x!==b.x)x+=Math.sign(b.x-x);else y+=Math.sign(b.y-y)
 }
 };
 for(const [i,j] of [[0,1],[1,1],[1,0],[2,0],[2,1],[0,0]]){
 const x=9+i*18+Math.floor(rand()*5)-2,y=9+j*17+Math.floor(rand()*5)-2;
 const r={x,y},prev=rooms.length===5?rooms[0]:rooms.at(-1);
 carve(x,y,6+Math.floor(rand()*2),5+Math.floor(rand()*2));
 if(prev){
 const corner=rand()<.5?{x,y:prev.y}:{x:prev.x,y};
 line(prev,corner);line(corner,r)
 }
 const pool=caverns[level][2];
 veins.push({x:x+3,y:y-2,ore:pool[rooms.length%3],tier:Math.min(2,floor+Math.floor(rand()*2))});
 lights.push({x:x-4,y:y-2});
 rooms.push(r)
 }
 // Remove isolated edge pixels without changing the guaranteed corridor.
 const queue=[rooms[0]],seen=new Set();
 for(const p of queue){
 const k=p.y*w+p.x;if(seen.has(k)||!grid[p.y]?.[p.x])continue;
 seen.add(k);
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])queue.push({x:p.x+dx,y:p.y+dy})
 }
 grid.forEach((row,y)=>row.forEach((_,x)=>row[x]=Number(seen.has(y*w+x))));
 return {grid,w,h,rooms,route,veins,lights,up:rooms[0],down:floor?null:rooms[4],cache:rooms[5],secret:rooms[4]}
}
export function cavernArt(kind,plan,seed=989){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d'),rand=caveRandom(seed);
 canvas.width=plan?plan.w*16:80;canvas.height=plan?plan.h*16:60;
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)};
 const poly=(x,y,points,color)=>{
 c.fillStyle=color;c.beginPath();for(const [a,b] of points)c.lineTo(a+x,b+y);c.closePath();c.fill()
 };
 const pal=[['#151325','#342f45','#514961','#786e83','#aca2a1'],['#191321','#382e39','#5a4548','#8c6f63','#c6a181'],['#140f21','#302039','#4b334d','#70455a','#ab6160']][kind];
 function rock(x,y,w,h){
 const a=Math.floor(rand()*3);
 poly(x,y,[[0,3],[4,0],[w-3,0],[w,3],[w,h-2],[w-3,h],[2,h],[0,h-4]],pal[0]);
 poly(x,y,[[1,4],[4,1],[w-4,1],[w-1,4],[w-2,h-3],[3,h-2]],pal[1]);
 poly(x,y,[[1,4],[5,1],[w-4,1],[w-2,4],[w-6,h-4],[3,h-4]],pal[2]);
 poly(x,y,[[2,4],[5,1],[w-5,1],[w-4,3],[6,5+a]],pal[3]);box(x+5,y+1,4,1,pal[4]);
 box(x+3,y+5,2,2,pal[3]);box(x+w-5,y+5,2,3,pal[1])
 }
 function crystal(x,y,h){
 const q=kind===2?['#842236','#ff4a14','#ffab22','#fff9aa']:['#164a74','#138ea9','#5af6ee','#e7ffff'];
 for(const [a,d] of [[-4,h*.6],[4,h*.7],[0,h]]){
 poly(x+a,y,[[0,0],[-3,-d+4],[0,-d],[3,-d+4],[2,0]],q[0]);
 box(x+a-1,y-d+3,3,Math.floor(d-4),q[1]);box(x+a-1,y-d+2,2,Math.floor(d*.53),q[2]);box(x+a,y-d+2,1,3,q[3])
 }}
 function timber(x,y,w,h){
 box(x,y,w,h,'#1c101c');box(x+1,y+1,w-2,h-2,'#79402c');box(x+1,y+1,w-3,2,'#e3984b');box(x+1,y+2,2,h-4,'#ae5e30');
 for(let i=0;i<w*h/14;i++)box(x+1+rand()*(w-3),y+1+rand()*(h-3),1,2,'#512638')
 }
 if(!plan){
 box(6,46,68,5,'#14132688');box(12,12,56,36,'#0c0915');box(21,6,36,8,pal[1]);
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){
 if(j>0&&i>0&&i<4)continue;
 rock(10+i*12+(i===0?-j*2:i===4?j*2:0),3+j*11+(i===0||i===4?5:0),16,15)
 }
 for(const x of [15,51])rock(x,16,14,15);
 for(const x of [12,54])rock(x,29,14,19);
 for(let i=0;i<5;i++)rock(14+i*10,Math.abs(2-i)*3,15,13);
 for(let i=0;i<5;i++)box(27-i,42+2*i,26+i*2,2,pal[i<2?1:2]);
 if(kind===0){
 for(let i=0;i<52;i++){
 const x=9+rand()*60,y=Math.abs(x-40)*.27+rand()*7;
 box(x,y,4,4,'#24422a');box(x,y,3,2,'#669634');box(x,y,2,1,'#b8db4a');
 if(i%7===0)box(x,y+2,1,5+Math.floor(rand()*10),'#4b782d')
 }
 for(const x of [6,14,64,71]){box(x,44,4,5,'#3e833a');box(x,43,3,2,'#fff7de');box(x+1,43,1,2,'#ffc13a')}
 }else if(kind===1){
 for(const x of [19,54])timber(x,14,8,34);timber(15,9,50,9);
 for(const x of [20,55]){box(x,10,5,7,'#302337');box(x+1,11,3,3,'#aaa3a1')}
 for(let y=43;y<59;y+=5)timber(29,y,22,4);
 for(const x of [32,46]){box(x,40,3,19,pal[0]);box(x+1,41,1,18,'#bdb2aa')}
 timber(3,37,16,10);for(const x of [4,14])box(x,46,4,4,pal[0]);
 box(50,17,1,6,pal[0]);box(47,21,7,10,pal[0]);box(48,23,5,6,'#ff9c16');box(49,24,3,4,'#fff69f')
 }else{crystal(12,49,18);crystal(65,48,14);for(let j=0;j<17;j++)box(35+Math.sin(j*.6)*3,j,2,1,'#ff621c')}
 return canvas
 }
 const {grid,w,h,lights,rooms}=plan;
 box(0,0,canvas.width,canvas.height,'#0b0916');
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 const u=x*16,v=y*16;
 if(grid[y][x]){
 box(u,v,16,16,['#393649','#503d3e','#41293b'][kind]);
 for(let i=0;i<20;i++)box(u+rand()*15,v+rand()*15,1+i%3,1,i%3?'#170e202e':'#f9b89222');
 if(!grid[y-1][x]){box(u,v,16,5,'#120b2055');box(u,v,16,2,'#120b2099')}
 if(rand()<.19){box(u+3,v+5,6,3,pal[1]);box(u+4,v+5,4,1,pal[3])}
 }else if(grid[y+1]?.[x]||grid[y-1]?.[x]||grid[y][x+1]||grid[y][x-1]){
 rock(u,v,16,16);if(grid[y+1]?.[x]){rock(u,v-7,16,13);box(u+1,v+14,15,2,pal[0])}
 if(kind===2&&rand()<.27)for(let j=0;j<15;j++)box(u+6+Math.sin(j*.65)*2,v+j,2,1,j%3?'#ee4a16':'#ffac24')
 }}
 for(const p of lights)crystal(p.x*16+8,p.y*16+10,14);
 if(kind===1)for(const p of rooms){
 const u=p.x*16,v=p.y*16;
 for(let i=-5;i<6;i++){timber(u+i*6,v+34,4,17)}
 for(const j of [36,46]){box(u-30,v+j,65,3,'#241827');box(u-30,v+j,65,1,'#c6aea0')}
 timber(u+21,v+26,19,13);for(const x of [22,34])box(u+x,v+38,5,5,pal[0])
 }
 return canvas
}
