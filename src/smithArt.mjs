import {works,metalJobs} from './smith.mjs';
export function smithArt(art){
 const css=document.createElement('style');
 for(const k of [...Object.keys(works),'ironKiln','fireKiln',...Object.keys(metalJobs)]){
  if(k==='ironKey'||k==='emberKey')continue; // Dibujadas en treasureArt.
  const c=document.createElement('canvas');c.width=c.height=40;
  const g=c.getContext('2d'),ink='#1a1121',gold='#ffc458',wood='#93502c',oak='#e39247',iron='#615568',light='#ccc3ce';
  const r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
  const b=(x,y,w,h,col)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,col)};
  function gem(x,y,col){
   b(x-4,y-4,9,10,col);b(x-2,y-7,5,5,col);r(x-2,y-3,5,3,col);r(x-2,y-4,2,5,'#fff6b5');r(x,y+2,2,3,gold)
  }
  if(['furnace','ironKiln','fireKiln','emberForge'].includes(k)){
   const magic=k==='fireKiln'||k==='emberForge',brick=k==='ironKiln';
   b(14,3,12,10,brick?'#ad492b':iron);b(12,2,16,4,brick?'#ed8650':light);
   for(let j=0;j<6;j++){
    const a=[10,6,4,3,2,1][j],y=10+5*j;
    r(a,y,40-a*2,5,ink);
    for(let x=a+1;x<39-a;x+=8){
     const w=Math.min(7,39-a-x);
     r(x,y+1,w,4,magic?'#352644':brick?'#a63d27':'#77676b');
     r(x,y+1,w,1,magic?'#795181':brick?'#fd8b4f':'#d5b897');
     r(x,y+2,w,1,magic?'#59406a':brick?'#d35c36':'#aa9690')
    }
    if(brick&&j%2){b(a,y,40-2*a,4,iron);for(let x=a+2;x<38-a;x+=6)r(x,y+1,1,1,gold)}
   }
   b(9,25,22,14,iron);b(12,22,16,9,iron);r(11,28,18,10,ink);r(14,25,12,8,ink);
   r(12,36,16,2,'#7b2923');b(1,37,38,3,iron);
   if(magic){gem(20,7,'#fc3822');for(const x of [6,34])gem(x,19,'#d8293d');r(19,13,2,8,gold);r(16,16,8,2,gold)}
   if(brick){b(26,13,9,9,gold);r(28,15,5,5,'#fff8c0');r(30,16,1,3,ink);r(31,16,1,1,ink)}
  }else if(k==='anvil'){
   b(8,21,24,19,wood);for(let x=10;x<31;x+=5)r(x,25,2,13,oak);
   b(6,22,28,5,iron);b(13,13,13,11,iron);b(7,8,23,9,iron);r(8,9,21,3,light);
   for(let j=0;j<8;j++)r(29+j,9,1,8-j,light);
   b(28,20,4,17,oak);b(24,18,13,7,light);r(26,20,9,2,iron)
  }else if(k==='smithy'){
   for(const x of [4,25])b(x,10,3,30,iron);
   b(10,1,10,10,iron);for(let i=0;i<8;i++)r(10-i,6+i,10+i*2,1,iron);
   b(1,12,29,4,light);b(2,26,28,12,iron);b(1,25,30,5,light);
   for(let j=0;j<4;j++)b(28+j,21+j*3,11-j,5,oak);
   r(5,24,21,2,'#99321a')
  }else if(k==='tannery'){
   for(const x of [2,25])b(x,4,4,36,wood);
   b(0,6,31,4,oak);
   for(let y=0;y<23;y++){const x=Math.round(7+3*Math.sin(y/7));r(x,10+y,30-2*x,1,'#f1bd78');r(x,10+y,2,1,wood)}
   b(23,22,17,17,wood);b(22,21,18,5,oak);r(25,23,12,2,'#6f2228');r(24,33,15,2,iron)
  }else if(k==='jeweler'){
   for(const x of [3,32])b(x,23,5,17,wood);
   b(2,23,36,11,wood);b(0,18,40,7,oak);r(15,24,12,11,'#941b35');r(20,26,2,7,gold);r(18,28,6,2,gold);
   b(9,8,4,13,gold);b(5,3,13,11,gold);r(7,5,9,7,'#7dacc6');r(9,6,2,4,'#ffffff');gem(25,15,'#2778ef')
  }else if(k==='silverRing'){
   for(let i=0;i<64;i++)r(17+Math.round(11*Math.cos(i)),19+Math.round(11*Math.sin(i)),5,5,light);
   gem(20,10,'#5ca1ff')
  }else if(k==='leather'){
   for(let y=4;y<36;y++){const x=Math.round(4+6*Math.sin((y-4)*.105));r(x,y,40-x*2,1,wood);r(x+2,y,36-x*2,1,oak)}
  }else if(k==='emberCore')gem(20,20,'#ff4534');
  else if(k==='rivets'){for(const x of [5,16,27]){b(x,15,6,17,iron);b(x-2,10,10,8,light)}}
  else{
   const col=metalJobs[k][5];
   for(let i=0;i<27;i++){
    const y=18-Math.floor(i*.38);
    const x=5+i,h=i<4?4-i:i>22?i-22:0;
    r(x,y+h,1,16-h,ink);
    if(i>0&&i<26){
     r(x,y+h+1,1,13-h,col);r(x,y+h+2,1,2,'#fff3c5');
     r(x,y+9,1,5,'#23133288');r(x,y+8,1,1,'#ffe9ac')
    }
   }
   if(k.endsWith('Bar')){
    const glyph=['011101010101','000111000000','000101000000','110100100110','010111111010','101101101101','010101101010'][Object.keys(metalJobs).indexOf(k)];
    for(let i=0;i<12;i++)if(glyph[i]==='1')r(16+i%3*2,12+Math.floor(i/3)*2,2,2,ink)
   }
  }
  art[k]=c;css.textContent+='.px-'+k+'{background-image:url('+c.toDataURL()+')}'
 }
 document.head.append(css)
}
