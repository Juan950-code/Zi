export const lamps={
 torch:{name:'Antorcha básica',life:600,r:118,station:'workbench',cost:{wood:1,coal:1},glow:'#ff912946'},
 resinTorch:{name:'Antorcha de resina',life:1200,r:148,station:'workbench',cost:{wood:1,fiber:2,wax:2},glow:'#ffbf3654'},
 mineLamp:{name:'Farol de mina',life:3000,r:198,station:'smithy',cost:{ironBar:3,coal:2,wax:2},glow:'#ffb33954',recharge:{coal:1,wax:1}},
 ironLamp:{recharge:{coal:1,wax:1},name:'Farol de hierro',life:2100,r:178,station:'smithy',cost:{ironBar:2,coal:2,wax:1},glow:'#ffda773e'},
 emberLamp:{name:'Farol de Ascua',life:1,r:211,station:'emberForge',cost:{steelBar:2,obsidian:3,emberGem:2},glow:'#ff602d44'}
};
export const isLamp=k=>Object.hasOwn(lamps,k);
export function lampTime(o){
 if(o.k==='emberLamp')return 'Permanente';
 const s=Math.ceil(o.life);
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
}
export const partialFuel=o=>Math.min(lamps.mineLamp.life,o.life+1200);
export function burnLamp(o,dt){
 if(o.k==='emberLamp'||!o.life)return '';
 const threshold=lamps[o.k].life*.15,prev=o.life;
 o.life=Math.max(0,o.life-dt);
 return !o.life?'out':prev>threshold&&o.life<=threshold?'low':''
}
export function takeLamp(slots,o){
 if(!o||!slots.includes(o)||!isLamp(o.k)||o.worn||o.favorite||!o.life)return;
 const item={...o,n:1};if(--o.n===0)slots[slots.indexOf(o)]=null;
 return item
}
export function replacement(slots,key){
 return slots.filter(o=>isLamp(o?.k)&&!o.worn&&o.life&&!o.favorite&&(o.n===1||slots.includes(null)))
 .sort((a,b)=>Number(b.k===key)-Number(a.k===key)||lamps[b.k].r-lamps[a.k].r)[0]
}
export function lampMount(plan,k){
 const x=k%plan.w,y=Math.floor(k/plan.w);
 for(const [dx,dy] of [[0,-1],[-1,0],[1,0],[0,1]])if(!plan.grid[y+dy]?.[x+dx])return [dx*12,dy*12];
 return [0,0]
}
export function migrateLamps(data,plan){
 data.flames=data.flames.map(o=>typeof o==='number'?{cell:o,k:'torch',life:600,n:1,mount:lampMount(plan,o)}:o);
}
// March in world pixels, stop at the first solid tile. Mask is half resolution.
export function lightReach(grid,x,y,dx,dy,r){
 for(let t=4;t<r;t+=6)if(!grid[Math.floor((y+dy*t)/32)]?.[Math.floor((x+dx*t)/32)])return Math.min(r,t+12);
 return r
}
export function clipLamp(c,grid,u,v,x,y,r,quality){
 const rays=[24,48,84][quality]||48;
 c.beginPath();
 for(let i=0;i<rays;i++){
 const a=i*Math.PI*2/rays,dx=Math.cos(a),dy=Math.sin(a),d=lightReach(grid,x,y,dx,dy,r*2)*.5;
 c.lineTo(u+dx*d,v+dy*d)
 }
 c.closePath();c.clip()
}
export function lampArt(art){
 const css=document.createElement('style');
 for(const k in lamps){
 if(k==='mineLamp')continue;
 const a=document.createElement('canvas');a.width=a.height=32;const c=a.getContext('2d');
 const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const ink='#190f21',gold='#ffb02d',hot='#fff8ac',red='#f44410',ember=k==='emberLamp';
 if(k.endsWith('Lamp')){
 const metal=ember?'#e99829':'#8697b5',edge=ember?'#fff685':'#d6edff';
 r(10,1,12,9,ink);r(12,3,8,5,metal);r(14,4,4,4,ink);
 r(6,9,20,19,ink);r(4,25,24,5,ink);r(4,7,24,5,ink);r(6,8,20,2,metal);r(6,26,20,2,metal);
 r(8,12,16,12,metal);r(10,12,12,12,ember?'#c31a30':'#cf550e');r(12,14,8,9,ember?red:gold);
 r(14,16,4,6,hot);r(8,12,1,11,edge);r(6,8,9,1,edge);
 if(ember)for(let i=0;i<5;i++){r(3+i,14+i,2,3,gold);r(27-i,14+i,2,3,gold);r(15,11+i,2,3,hot)}
 }else{
 for(let i=0;i<18;i++){const x=17-Math.floor(i*.65);r(x-2,10+i,7,4,ink);r(x,11+i,4,2,'#a45525');r(x,11+i,1,2,'#ffba5e')}
 for(let i=0;i<12;i++){const w=Math.min(6,1+i,13-i),x=21+Math.round(Math.sin(i*.56)*2);r(x-w-1,i+1,w*2+2,3,ink);r(x-w,i+2,w*2,2,k==='torch'?red:'#e47b11');r(x-w/2|0,i+3,w,2,i>6?hot:gold)}
 r(13,14,12,4,ink);r(14,15,10,2,k==='torch'?'#c89876':'#ffe551')
 }
 art[k]=a;css.textContent+='.px-'+k+'{background-image:url('+a.toDataURL()+')}'
 }
 document.head.append(css)
}
