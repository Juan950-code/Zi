import { builds,ranchNames } from './ranch.mjs';
export function ranchArt(art){
 const style=document.createElement('style');document.head.append(style);
 const palette=['#221626','#653423','#a9582d','#e69a44','#ffe199','#4a435e','#87809a','#c6c4c4','#fff9dd','#4097cd','#7bdbff','#488029','#a9d145','#9c3331','#ee5c38'];
 for(const k of [...Object.keys(ranchNames),...Object.keys(builds),'openGate']){
  const c=document.createElement('canvas');c.width=16;c.height=16;const g=c.getContext('2d');
  const r=(i,x,y,w=1,h=1)=>{g.fillStyle=palette[i];g.fillRect(x,y,w,h)};
  const box=(i,x,y,w,h)=>{r(0,x,y,w,h);r(i,x+1,y+1,w-2,h-2)};
  if(['fence','gate','openGate'].includes(k)){
   if(k!=='openGate'){
    for(const y of [5,10]){r(0,0,y,16,4);r(2,0,y+1,16,2);r(3,0,y+1,16)}
    if(k==='gate'){for(let i=0;i<10;i++)r(4,3+i,12-Math.floor(i*.7),2,2);r(5,11,8,3,2)}
   }
   for(const x of [0,12]){box(2,x,3,4,13);r(4,x+1,4,2);r(3,x+1,5,1,9)}
  }else if(k==='wall'){
   r(0,0,5,16,11);
   for(let y=0;y<2;y++)for(let x=-1;x<3;x++){const a=x*8+y*4;r(6,a,6+y*5,7,4);r(7,a,6+y*5,7);r(5,a,9+y*5,7)}
  }else if(['barn','coop','silo'].includes(k)){
   box(k==='silo'?6:2,1,6,14,10);
   for(let i=2;i<14;i+=3)r(k==='silo'?7:3,i,8,1,7);
   for(let i=0;i<6;i++){r(0,5-i,i+1,6+i*2,3);r(i%2?13:14,6-i,i+1,4+i*2,2)}
   if(k==='silo'){r(5,2,9,12);r(5,2,13,12);r(4,7,2,2,4)}
   else{box(1,5,9,6,7);r(3,7,10,1,5);r(4,9,12);if(k==='coop'){box(4,1,9,4,4);r(8,12,13,2,2)}}
  }else if(['trough','basin','bucket','water','milk','custard','omelet'].includes(k)){
   const wide=['trough','basin','custard','omelet'].includes(k),x=wide?0:2;
   if(k==='bucket')box(7,4,1,8,8);
   box(k==='trough'?2:6,x,wide?7:5,16-2*x,9);
   r(5,x+1,12,14-2*x);r(7,x+1,11,14-2*x);
   r(({trough:12,basin:9,water:9,milk:8,omelet:3,custard:4})[k]??5,x+1,wide?8:6,14-2*x,3);
   r(k==='custard'?14:8,5,wide?8:6,3);
  }else if(k==='shears'){
   for(let i=0;i<9;i++){r(5,3+i,i+1,2,2);r(7,12-i,i+1,2,2)}
   box(14,1,9,6,6);box(14,9,9,6,6);r(4,7,6,2,2);
  }else{
   const color=({egg:8,wool:7,compost:2,fodder:11})[k];
   for(let y=0;y<12;y++){
    const w=Math.round(Math.sqrt(36-(y-6)**2)*(k==='egg'?.8:1.15));
    r(0,7-w,y+2,2*w+2);r(color,8-w,y+2,w*2);
   }
   for(let i=0;i<4;i++)r(k==='fodder'?12:k==='compost'?3:8,5+i*2,5+i%2*3,2,2);
   if(k==='fodder')r(4,2,10,12,2);
  }
  art[k]=c;style.textContent+='.px-'+k+'{background-image:url('+c.toDataURL()+')}';
 }
}
