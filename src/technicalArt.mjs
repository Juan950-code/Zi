// Los metales comparten tonos entre la ficha y la silueta que lleva el personaje.
export function technicalArt(itemArt){
 const sheet=document.createElement('style');
 const ink='#190f24',steel='#74789e',lite='#d4e3f7',dark='#3a365d',gold='#f49a24',glint='#fff186';
 for(const k of ['sonarPick','heavyHammer','reinforcedChest','reinforcedOpen']){
  const c=document.createElement('canvas'),chest=k.startsWith('reinforced');
  c.width=32;c.height=chest?28:32;
  const g=c.getContext('2d');
  const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
  const b=(x,y,w,h,color)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,color)};
  const band=(x,y,w,h)=>{b(x,y,w,h,gold);r(x+1,y+1,w-2,1,glint);r(x+w-2,y+2,1,h-3,'#ae511e')};
  if(chest){
   const open=k==='reinforcedOpen';
   b(1,11,30,16,'#683126');
   for(const y of [13,17,21]){r(2,y,28,3,'#a44a22');r(2,y,26,1,'#d87c34');r(12,y+1,5,1,'#753026')}
   if(open){
    b(2,0,28,11,'#85402d');b(5,2,22,8,'#492237');r(6,3,20,1,'#a4532e');
    b(1,9,30,7,'#3e1c2c');r(4,10,24,3,ink);
    for(const x of [5,8,17,23]){r(x,12,3,2,gold);r(x,12,2,1,glint)}
    r(12,10,4,4,'#1472d1');r(13,9,2,4,'#20e5ff');r(13,10,1,1,'#f4ffff');
   }else{
    b(1,6,30,9,'#8f3927');b(3,4,26,7,'#bf6028');r(4,5,24,1,'#ffad4a');
    r(2,9,28,2,'#c6682d');r(9,9,9,1,'#fa9848');
   }
   for(const x of [2,25]){
    const y=open?14:6;
    b(x,y,5,26-y,dark);r(x+1,y+1,2,24-y,steel);r(x+1,y+1,1,23-y,lite);
    if(!open){r(x+2,5,4,2,ink);r(x+2,6,3,1,lite)}
   }
   for(const y of [open?14:11,23]){
    b(1,y,30,4,steel);r(2,y+1,27,1,lite);for(const x of [3,15,27])r(x,y+1,2,2,dark)
   }
   for(const x of [7,19]){
    band(x,open?15:11,6,7);r(x+2,open?18:14,2,2,ink);r(x+2,open?18:14,1,1,'#ae511e');
   }
   r(3,26,5,2,ink);r(24,26,5,2,ink);
  }else{
   // Mango diagonal con empuñadura de cuero y remaches.
   for(let i=0;i<18;i++)r(6+i,5+i,6,7,ink);
   for(let i=0;i<18;i++)r(7+i,6+i,4,5,i<11?'#a75324':'#612327');
   for(let i=0;i<18;i++)r(9+i,6+i,2,1,i<11?'#ffb150':'#bf5d38');
   for(const i of [5,11,14,17])for(let j=0;j<4;j++)r(i+6+j,i+9-j,2,2,i===14?'#bc5c31':j===3?glint:gold);
   if(k==='sonarPick'){
    for(const [x,y] of [[2,9],[9,2]]){
     for(let i=0;i<8;i++)r(x+i,y+i,5,5,ink);
     for(let i=0;i<8;i++){r(x+i+1,y+i+1,3,3,steel);r(x+i+2,y+i+1,2,1,lite)}
    }
    band(10,10,6,6);r(12,12,2,2,'#a94d2d');
    for(let i=-4;i<=4;i++){
     const w=4-Math.abs(i);r(7-w,7+i,2*w+1,1,ink);
     if(w)r(8-w,7+i,2*w-1,1,i<0?'#8efafa':'#0472fa');
    }
    r(6,6,2,3,'#00dfff');r(6,6,1,2,'#ffffff');
   }else{
    for(let i=0;i<12;i++)r(1+i,12-i,9,9,ink);
    for(let i=0;i<12;i++){r(2+i,13-i,7,7,dark);r(2+i,13-i,5,5,steel);r(2+i,13-i,2,2,lite)}
    for(const i of [3,9])for(let j=0;j<7;j++)r(i+j+1,12-i+j,2,2,j<2?glint:j<5?gold:'#b45521');
    r(8,10,2,2,ink);r(8,10,1,1,glint)
   }
  }
  itemArt[k]=c;
  sheet.textContent+='.px-'+k+'{background-image:url('+c.toDataURL()+')}';
 }
 sheet.textContent+='@media(prefers-reduced-motion:no-preference){.px-reinforcedOpen{animation:openStrongbox .34s steps(1)}@keyframes openStrongbox{0%{background-image:url('+itemArt.reinforcedChest.toDataURL()+')}45%{filter:brightness(1.45)}100%{filter:none}}}';
 document.head.append(sheet)
}
