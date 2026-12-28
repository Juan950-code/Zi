// Iconos del pergamino. Cuadrícula nativa de 28 píxeles, sin fuentes externas.
export function expeditionArt(itemArt){
 const style=document.createElement('style');
 const ink='#1c1022',gold='#f2a739',brass='#ae5123',shine='#ffeb98';
 for(const k of ['mineLamp','explorerBoots','digGloves']){
  const c=document.createElement('canvas');c.width=c.height=28;
  const g=c.getContext('2d');
  const r=(x,y,w,h,v)=>{g.fillStyle=v;g.fillRect(x,y,w,h)};
  const b=(x,y,w,h,v)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,v)};
  if(k==='mineLamp'){
   for(let y=-8;y<=8;y++){
    const w=Math.floor(Math.sqrt(65-y*y));
    r(18-w,15+y,w*2+1,1,ink);r(19-w,15+y,w*2-1,1,y<0?gold:brass)
   }
   r(23,12,1,6,shine);b(7,0,10,7,gold);r(9,2,6,4,ink);
   b(6,5,12,4,brass);b(3,8,18,15,'#823627');b(2,8,20,4,gold);
   r(4,9,12,1,shine);r(5,12,14,9,'#f5650b');r(7,14,10,7,gold);
   r(10,12,2,9,shine);r(9,16,6,5,shine);r(11,17,3,4,'#fffde5');
   for(const x of [6,16]){r(x,12,2,10,ink);r(x,12,1,10,brass)}
   b(2,21,20,5,brass);r(4,22,15,1,gold);r(5,22,5,1,shine);b(9,21,6,5,gold)
  }else for(const n of [0,1]){
   g.save();g.translate(1+n*12,1+3*n);
   if(k==='explorerBoots'){
    b(3,2,10,16,'#5a6232');b(2,0,12,6,'#798344');r(3,1,8,1,'#b0b955');
    r(5,6,2,7,'#939243');b(2,11,11,10,'#873a22');b(0,16,13,7,'#6b2c20');
    r(2,15,6,4,'#ab512a');r(2,17,4,1,'#f08d46');r(1,21,11,1,'#391f26');
    for(const y of [6,12]){b(3,y,10,4,'#773722');b(7,y,5,4,gold);r(8,y+1,2,1,shine)}
   }else{
    if(n){g.translate(14,0);g.scale(-1,1)}
    b(1,5,11,15,'#8d2033');b(9,8,5,8,'#cb3a2b');r(8,12,3,4,'#e44d30');
    for(let i=0;i<3;i++){
     const x=1+3*i,y=i===1?0:2;
     b(x,y,5,10,'#ac2631');r(x+1,y+1,2,5,'#eb5137');r(x+1,y+1,2,1,'#ff9360');
     b(x,9,5,5,'#8990ae');r(x+1,9,3,2,'#e3ebff')
    }
    b(1,17,12,6,'#832227');r(2,18,9,1,'#fa5836');b(6,17,5,5,gold)
   }
   g.restore()
  }
  itemArt[k]=c;
  style.textContent+='.px-'+k+'{background-image:url('+c.toDataURL()+')}';
 }
 document.head.append(style)
}

// X e Y son las articulaciones de la animación en cada fotograma.
export function expeditionOverlay(ctx,x,y,{boots,gloves,lamp,low,strike,walking,time=0,dir=0,lit=true,reduced=false}){
 const r=(a,b,w,h,v)=>{ctx.fillStyle=v;ctx.fillRect(Math.round(x+a),Math.round(y+b),w,h)};
 const ink='#211322',gold='#ffb639';
 if(boots){
  r(-2,-3,5,3,ink);r(-1,-2,3,2,'#849139');r(1,-2,1,1,gold);
  r(-1,0,3,2,'#904326');r(-1,0,2,1,'#df8345');
  if(walking&&!reduced){
   const dx=dir%2?-1:0,dy=dir===0?-1:dir===2?1:0;
   r(dx*9,1+dy*9,3,2,'#8ffec593');r(dx*14,1+dy*14,2,1,'#8ffec556')
  }
 }
 if(gloves){
  r(-2,-2,5,5,ink);r(-1,-1,3,3,'#990f2b');r(-1,1,3,1,'#f4502b');
  r(-1,-1,3,1,'#8589a0');r(-1,-1,1,1,'#fff4de');r(1,-1,1,1,'#fff4de');
  if(strike&&!reduced){r(3,-5,1,5,gold);r(1,-3,5,1,gold);r(3,-3,1,1,'#fffadf')}
 }
 if(lamp){
  const a=walking&&!reduced?Math.round(Math.sin(time*.008)):0;
  const dim=low&&!reduced&&Math.floor(time/120)%2;
  r(-2,0,5,5,ink);r(-1,1,3,3,gold);
  r(-5+a,3,11,7,ink);r(-4+a,4,9,5,'#b54e18');
  r(-4+a,2,9,9,ink);r(-3+a,3,7,7,'#b16327');r(-3+a,3,7,1,gold);
  r(-2+a,4,5,5,!lit?'#392536':dim?'#ad2f1f':'#ff941f');
  if(lit){
   r(-1+a,6,3,3,dim?'#ff7821':'#fff89a');
   r(a,5+Number(!reduced&&time%240>=120),1,2,dim?gold:'#fffadd')
  }
  r(-3+a,9,7,1,gold)
 }
}
