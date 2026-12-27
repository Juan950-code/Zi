// Original 32 px sprites. Anchor chests at (16,32) throughout the hinge motion.
export function treasureArt(art){
 const css=document.createElement('style'),ink='#130f21',white='#fff6ca',gold='#ffc352',hot='#ff6121';
 let ctx;
 function draw(name,paint){
  const c=document.createElement('canvas');c.width=c.height=32;
  ctx=c.getContext('2d');paint();
  art[name]=c;
  css.textContent+='.px-'+name+'{background-image:url('+c.toDataURL()+')}';
 }
 function r(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 function box(x,y,w,h,col,hi){
  r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,col);
  if(hi){r(x+1,y+1,w-2,1,hi);r(x+1,y+1,1,h-2,hi)}
 }
 function diamond(x,y,d,c){
  for(let j=-d;j<=d;j++){const w=d-Math.abs(j);r(x-w,y+j,w*2+1,1,c)}
 }
 function flame(x,y){
  r(x,y-3,1,3,hot);r(x-1,y-2,1,2,hot);r(x-2,y,5,2,hot);r(x+2,y-1,1,1,hot);
  r(x-1,y+2,3,1,hot);r(x,y-1,1,3,gold);r(x-1,y+1,3,1,gold);r(x,y+1,1,2,white)
 }
 function seal(t,x,y,d){
  diamond(x,y,d,ink);diamond(x,y,d-1,t===3?gold:'#90637d');
  diamond(x,y,d-2,ink);
  if(t===3){
   diamond(x,y,d-3,'#0dbba1');r(x-1,y-1,2,1,'#8effcd');r(x,y-1,1,1,white)
  }else flame(x,y)
 }
 const metal=['#8b5b39','#858091','#8084a4','#d49136','#594061','#95748f'];
 const shine=['#f5c685','#e5dbe3','#dde4ff',gold,'#bc8590','#ecbf94'];
 for(const [i,name] of ['ironKey','ancientKey','emberKey'].entries()){
  const t=i+2;
  draw(name,()=>{
   box(12,12,6,18,metal[t],shine[t]);box(16,20,8,5,metal[t],shine[t]);box(16,26,6,4,metal[t],shine[t]);
   r(15,19,2,10,metal[t]);r(14,18,1,10,shine[t]);box(10,15,10,4,metal[t],shine[t]);
   if(t===2){
    box(7,3,17,13,metal[t],shine[t]);box(6,5,19,9,metal[t],shine[t]);
    r(8,4,14,2,shine[t]);r(7,6,16,7,metal[t]);r(7,6,2,7,shine[t]);
    r(10,6,11,7,ink);ctx.clearRect(11,7,9,5);r(8,4,5,1,white)
   }else seal(t,15,9,9)
  })
 }
 draw('minePlan',()=>{
  box(6,5,20,23,'#275378','#50bfc8');
  for(let x=10;x<=22;x+=4)r(x,8,1,16,'#357795');
  for(let y=10;y<=22;y+=4)r(8,y,16,1,'#357795');
  box(4,3,24,5,'#cb8b45',white);box(4,24,24,5,'#cb8b45',white);
  r(10,12,12,2,white);r(10,14,2,7,white);r(20,14,2,7,white);
  diamond(16,17,3,gold)
 });
 // Base, half-light, edge, shadow.
 const wood=[
  ['#925034','#b96c40','#f4ad69','#522930'],
  ['#9f3829','#d85a32','#ffad5b','#562034'],
  ['#404465','#676d91','#b1bbdf','#292743'],
  ['#307968','#68ae86','#bcf696','#123942'],
  ['#39233d','#593552','#a0636b','#21182c'],
  ['#622a7f','#943ca2','#de77d7','#331335']
 ];
 for(let t=0;t<6;t++)for(let f=0;f<5;f++)draw('vault'+t+'_'+f,()=>{
  const [base,mid,hi,dark]=wood[t],band=metal[t],glint=shine[t],up=f>=2;
  const y=[11,10,6,3,3][f],bottom=[20,19,15,12,12][f];
  const rail=t===3?mid:band,edge=t===3?hi:glint;
  // Rear face, recessed cavity and rounded lid.
  r(4,11,24,15,ink);r(5,12,22,9,dark);
  if(up){r(6,13,20,6,ink);r(6,18,20,1,mid)}
  r(5,y,22,3,ink);r(3,y+2,26,7,ink);r(2,y+5,28,5,ink);
  r(5,y+1,22,2,mid);r(6,y+1,17,1,hi);r(4,y+3,24,6,base);
  if(!up){
   r(4,y+3,24,2,mid);r(4,y+5,24,1,dark);r(11,y+3,6,1,hi);
   if(t===3)for(const x of [12,18])r(x,y+1,1,6,dark)
  }else{
   r(5,y+3,22,5,dark);r(6,y+3,20,4,ink)
  }
  for(const x of [5,23]){
   box(x,y+1,4,9,rail,edge);r(x+1,y+3,2,1,white);
   if(t===2)r(x+1,y+5,2,2,glint)
  }
  box(2,bottom-2,28,4,rail,edge);
  if(up)for(const x of [6,22])box(x,bottom,4,3,rail);
  // Lower chest stays fixed during the entire transition.
  r(3,20,26,11,ink);r(4,21,24,9,base);
  for(const h of [22,26]){
   r(4,h,24,1,dark);r(4,h+1,23,1,mid);r(9,h+2,3,1,dark);r(19,h+1,4,1,hi)
  }
  r(4,29,24,1,dark);
  for(const x of [4,24]){
   box(x,20,4,11,rail,edge);r(x+1,24,2,2,rail);
   box(x-1,28,6,4,rail,edge);r(x+1,29,1,1,white)
  }
  box(2,19,28,4,rail,edge);
  for(const x of [4,8,22,26]){r(x,21,1,1,ink);r(x,20,1,1,white)}
  if(t===0){
   r(18,24,6,3,ink);r(20,23,2,6,ink);
   for(let i=0;i<10;i++){
    const h=27-Math.floor(i/2);
    r(7+i,h,1,4,ink);r(7+i,h+1,1,2,mid);r(7+i,h+1,1,1,hi)
   }
   if(!up)for(let i=0;i<15;i++){
    const h=bottom-1-Math.floor(i/2);
    r(8+i,h,1,3,dark);r(8+i,h+1,1,1,i%2?white:glint)
   }
  }
  if(t===1){
   // Crossed pick and shovel, with a small brass lamp.
   for(let j=0;j<10;j++)for(const x of [10+j,20-j]){
    r(x-1,19+j,3,3,ink)
   }
   for(let j=0;j<10;j++)for(const x of [10+j,20-j])r(x,20+j,1,1,gold);
   r(9,20,6,1,glint);r(10,19,4,1,white);r(9,21,2,2,glint);
   box(18,18,5,5,band,white);r(17,21,3,2,glint);
   box(25,21,6,8,'#ab5421',gold);r(26,23,4,4,gold);r(27,23,2,3,white)
  }
  if(t===2){
   box(9,27,14,4,band,glint);box(13,20,6,5,dark,glint);
   if(!f){
    box(12,17,8,7,dark,glint);r(14,19,4,3,ink);
    box(11,21,10,8,band,glint);r(15,23,2,4,ink);r(14,23,4,2,ink)
   }else if(f===1){box(18,22,8,7,band,glint);r(21,24,2,3,ink)}
  }
  if(t===3){
   for(const x of [8,19]){
    r(x,23,5,5,dark);r(x,24,4,3,mid);r(x+1,25,2,1,dark)
   }
   seal(3,16,up?24:21,6)
  }
  if(t===4){
   for(const x of [7,22])for(let j=0;j<8;j++){
    const k=x+[0,1,2,2,1,0,1,1][j];
    r(k,22+j,2,1,hot);r(k,22+j,1,1,gold);
    if(!up)r(k,y+1+j,2,1,j%3?hot:gold)
   }
   seal(4,16,up?24:21,6)
  }
  if(t===5){
   for(const side of [0,1]){
    const m=x=>side?31-x:x;
    for(let j=0;j<9;j++){
     const a=[4,3,2,2,1,1,2,3,4][j],w=2+Math.floor(j/2);
     for(let i=0;i<w;i++)r(m(a+i),y-2+j,1,1,i===0?ink:i===1?white:glint)
    }
    for(let i=0;i<6;i++){
     if(!up)box(m(4+2*i)-1,12+i,4,4,band,glint);
     box(m(4+2*i)-1,26-i,4,4,band,glint)
    }
   }
   const h=up?25:21;
   diamond(16,h,6,ink);diamond(16,h,5,glint);diamond(16,h,4,ink);
   r(12,h-1,9,3,'#e12a42');r(14,h-2,5,5,'#ff5635');r(16,h-2,1,5,ink);r(14,h-1,1,1,white)
  }
  if(f===1||f===3){
   const h=f===1?9:15;
   for(const x of [3,27]){r(x-2,h,5,1,gold);r(x,h-2,1,5,white)}
  }
  if(f===2||f===3){
   r(6,18,20,1,gold);r(10,17,12,2,white);
   if(f===3){
    for(const x of [8,12,18,22])r(x,15,2,3,gold);
    diamond(16,11,5,ink);diamond(16,11,4,'#1589ff');diamond(16,10,3,'#4af4ff');
    r(14,10,5,1,white);r(16,8,1,5,white);r(8,7,2,2,gold);r(22,9,1,1,white)
   }
  }
 });
 document.head.append(css)
}
