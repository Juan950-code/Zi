export const grades=[
 ['madera','wood',40,1,0,'#bd7837','#ffcf85',''],
 ['piedra','stone',100,2,5,'#867d88','#d9d4d1',''],
 ['cobre','copperBar',150,3,12,'#da5021','#ffb869',''],
 ['bronce','bronzeBar',220,4,20,'#ae671a','#ffd563','10 % de probabilidad de evitar desgaste.'],
 ['hierro','ironBar',320,5,30,'#626177','#c6c5cb','10 % de probabilidad de recurso extra.'],
 ['acero','steelBar',480,7,45,'#426492','#d8f3ff','Trabajo acelerado.'],
 ['obsidiana','obsidian',650,9,55,'#402363','#ce7dff','60 % de recurso extra en golpe perfecto.'],
 ['Ascua','emberCore',900,12,70,'#82202b','#ffab26','12 % de obtener un lingote extra al terminar una veta metálica.']
];
export const families={
 axe:['Hacha','axe','saxe'],pickaxe:['Pico','pickaxe','spick'],shovel:['Pala',null,'shovel'],hammer:['Martillo',null,'hammer'],sickle:['Hoz',null,'sickle'],knife:['Cuchillo',null,'knife'],rod:['Caña', 'rod','rod2']
};
export const implementsByKey={};
export const toolId=(f,t)=>families[f][1+t]||f+'Lv'+t;
export const requiredPick=[1,1,1,3,4,4,5,6];
for(const [f,[label]] of Object.entries(families)){
 grades.forEach(([material,mat,life,power,speed,color,edge,bonus],t)=>{
  const k=toolId(f,t);
  const name=label+' de '+material;
  const cost=t===0?{wood:3,fiber:2}:{[mat]:t===7?2:4,stick:2,rope:1};
  implementsByKey[k]={k,f,t,name,mat,life,power,speed,color,edge,bonus,cost}
 })
}
// El taller y el arte genérico recorren solo las 56 variantes de materiales.
// Estas dos piezas usan las reglas del acero y su propia receta, icono y habilidad.
export const technicalTools={
 sonarPick:{...implementsByKey[toolId('pickaxe',5)],k:'sonarPick',exclusive:true,
  name:'Pico de sondeo',cost:{steelBar:3,wood:2,copperBar:2},color:'#397899',edge:'#77faff',
  bonus:'Resonancia mineral · Detecta vetas a 9 casillas durante 5 s. Consume 2 usos y se recarga en 15 s.'},
 heavyHammer:{...implementsByKey[toolId('hammer',5)],k:'heavyHammer',exclusive:true,
  name:'Martillo reforzado',cost:{steelBar:3,wood:2,rivets:4},color:'#48506a',edge:'#ffc95e',
  bonus:'Maestro del taller · Equipado, acelera un 15 % la reparación en taller. Recupera 1 de cada 5 unidades de cada material.'}
};
export const infoTool=k=>technicalTools[k]??implementsByKey[k];
export function bestTool(slots,fs,min=0,except){
 let best;
 for(const o of slots){
  const m=infoTool(o?.k);
  if(!m||o===except||!o.life||!fs.includes(m.f)||m.t<min)continue;
  if(!best||m.t>infoTool(best.k).t||m.t===infoTool(best.k).t&&o.worn)best=o
 }
 return best
}
export function salvageTool(m,cost){
 const rate=[.25,.25,.35,.35,.4,.4,.5,.5][m.t],out={};
 for(const [k,n] of Object.entries(cost)){
  const count=Math.round(rate*n);
  if(count)out[k]=count
 }
 if(!Object.keys(out).length)out[Object.keys(cost)[0]]=1;
 return out
}
export function pickDrops(i,t,count,rand=Math.random){
 const raw=['copper','tin','minCoal','iron','silver','goldOre','obsidian','emberGem'][i];
 const drops={[raw]:count+(t===4&&rand()<.1?1:0)};
 if(t===7&&[0,1,3,4,5].includes(i)&&rand()<.12)drops[(i===5?'gold':raw)+'Bar']=1;
 return drops
}
export function toolArt(art){
 const css=document.createElement('style');
 for(const {f,k,color,edge,t} of Object.values(implementsByKey)){
  const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');
  const ink='#170e21',gold=t<2?'#e1b67e':'#ffcb51',grip=['#bd8d56','#e7bf91','#c35b2b','#e59427','#814126','#28797e','#983db9','#bf3426'][t];
  const r=(x,y,w,h,v)=>{g.fillStyle=v;g.fillRect(x,y,w,h)};
  const b=(x,y,w,h,v)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,v)};
  const x=f==='rod'?6:14;
  b(x,3,5,28,t>5?'#39253d':'#ae5928');r(x+1,5,1,22,'#e69750');
  for(let y=20;y<29;y+=3){b(x-1,y,7,4,grip);r(x,y+1,2,1,edge)}
  if(f==='pickaxe'){
   for(let j=-14;j<=14;j++){
    const a=Math.abs(j),y=3+Math.floor(j*j/22),h=7-Math.floor(a/3);
    r(16+j,y,1,h,ink);r(16+j,y+1,1,h-2,color);r(16+j,y+1,1,1,edge)
   }
   b(13,3,7,8,color)
  }else if(f==='axe'){
   for(let j=0;j<14;j++){
    const y=Math.floor(Math.sin(j/5)*3);
    r(4+j,1+y,1,16-2*y,ink);r(4+j,2+y,1,14-2*y,j<3?edge:color)
   }
   b(14,4,9,8,color)
  }else if(f==='hammer'){b(4,2,25,11,color);r(6,3,21,2,edge);for(const j of [5,24])b(j,1,4,13,edge)}
  else if(f==='shovel'){
   b(11,1,11,7,grip);r(13,3,7,3,ink);b(9,16,15,10,color);
   for(let j=0;j<7;j++){r(9+j,24+j,15-2*j,2,ink);r(10+j,24+j,13-2*j,1,edge)}
   r(15,17,2,10,edge)
  }else if(f==='knife'){
   r(11,0,12,18,'#00000000');b(13,3,8,15,color);r(18,3,2,14,edge);r(15,1,6,4,edge);b(10,16,14,4,gold)
  }else if(f==='sickle'){
   g.clearRect(0,0,32,18);
   for(let j=0;j<=36;j++){const a=1.58+j*.133,u=Math.round(15+10*Math.cos(a)),v=Math.round(10+8*Math.sin(a));b(u-2,v-2,5,5,color);r(u-1,v-1,2,2,edge)}
  }else{
   r(9,3,17,1,edge);r(25,3,1,19,'#d0ddd6');b(22,20,7,8,'#e12e33');r(23,22,5,2,'white');b(8,14,9,9,color);b(10,16,5,5,edge);r(7,4,2,10,color)
  }
  if(f!=='shovel'&&f!=='sickle')r(x+1,6,3,2,gold);
  if(t>=6){b(x-1,16,7,5,edge);r(x+1,17,3,3,t===7?'#ff4313':'#8223ee')}
  art[k]=c;css.textContent+='.px-'+k+'{background-image:url('+c.toDataURL()+')!important}'
 }
 document.head.append(css)
}
