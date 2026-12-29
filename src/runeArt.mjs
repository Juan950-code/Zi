// Iconos en rejilla entera. El icono de la mejora y el de la galería comparten textura.
export function runeArt(itemArt){
 const sheet=document.createElement('style');
 const ink='#170e24',gold='#ee9927',hi='#fff18a',copper='#b04f2b',ice='#90ffff',blue='#18bddb',deep='#111932';
 for(const key of ['mineCompass','runeCharm','expeditionPack']){
  const c=document.createElement('canvas');c.width=c.height=32;
  const g=c.getContext('2d');
  const r=(x,y,w,h,v)=>{g.fillStyle=v;g.fillRect(x,y,w,h)};
  const b=(x,y,w,h,v)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,v)};
  if(key==='expeditionPack'){
   b(5,6,22,25,'#155163');r(7,8,17,18,'#197678');
   b(8,18,16,12,'#134052');r(9,19,14,3,'#268787');
   for(const x of [1,25]){
    b(x,15,6,13,'#105664');r(x+1,16,4,4,'#218e82');r(x+1,19,4,1,ice);
    r(x+2,20,2,3,copper);r(x+2,20,2,1,hi)
   }
   b(3,2,26,8,'#aa5322');r(5,3,22,4,gold);r(6,3,18,1,hi);
   b(22,2,7,8,'#df7427');r(24,4,3,4,'#853722');r(25,5,2,1,hi);
   for(const x of [8,20]){
    b(x,1,4,26,copper);r(x+1,2,1,23,'#ea8140');r(x,22,4,3,gold);
    r(x+1,23,2,1,ink);r(x,22,4,1,hi);b(x,26,4,4,'#bbad9b')
   }
   b(11,10,10,10,'#c6d9d5');r(12,12,8,7,deep);
   r(15,11,2,7,ice);for(let i=1;i<4;i++)for(const s of [-1,1])r(15+s*i,11+i,2,1,ice);
   b(13,19,6,5,gold);r(15,20,2,2,copper)
  }else{
   const charm=key==='runeCharm';
   if(charm)for(let i=0;i<9;i++)for(const s of [-1,1]){
    b(15+s*(11-i),i,3,4,gold);r(16+s*(11-i),i+1,1,1,hi)
   }
   b(12,0,8,8,gold);b(14,2,4,4,copper);
   for(let j=-13;j<=13;j++)for(let i=-14;i<=14;i++){
    const d=charm?Math.hypot(i,j):Math.max(Math.abs(j),Math.abs(i)*.88+Math.abs(j)*.5);
    if(d>13.6)continue;
    r(16+i,18+j,1,1,d>12.5?ink:d>10.1?(i+j<-7?hi:i+j<7?gold:copper):d>9?ink:deep)
   }
   if(charm){
    for(let i=0;i<10;i++){
     const a=i*Math.PI/5,x=15+Math.round(Math.cos(a)*9),y=17+Math.round(Math.sin(a)*9);
     r(x,y,2,2,blue);r(x,y,1,1,ice);r(x+1,y-1,1,1,blue)
    }
    const flame=['.....r.....','....rr.....','...roo.....','...roor....','...rooor.r.','.r.royorrro','.roroyyooro','.rooyyyyoor','rooyywwyoor','rooyywwyyor','.royywwyor.','..royyyor..','...rooor...'];
    flame.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='.')r(11+i,11+j,1,1,({r:'#e23b1a',o:'#ff8111',y:'#ffdd2a',w:'#fffac1'})[v])}))
   }else{
    for(const d of [-1,1]){
     r(16,18+d*9,1,4,ink);r(16,18+d*7-1,1,3,hi);r(16+d*7-1,18,3,1,hi);
     for(let i=1;i<=7;i++){
      const w=i===7?1:i>=5?2:3;
      r(16+d*i-w+1,18-d*i,w*2-1,1,d===1?blue:'#0873a1');r(16+d*i,18-d*i,1,1,ice)
     }
    }
    b(14,16,5,5,gold);r(15,17,2,1,hi)
   }
  }
  itemArt[key]=c;
  if(key==='expeditionPack')itemArt.pack5=c;
  sheet.textContent+='.px-'+key+(key==='expeditionPack'?',.px-pack5':'')+'{background-image:url('+c.toDataURL()+')}'
 }
 document.head.append(sheet)
}
