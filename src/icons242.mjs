import {choices242} from './choices242.mjs';
import {implementsByKey,technicalTools,infoTool} from './implements.mjs';
import {metal,iconMetal} from './metal.mjs';
import {gear242,iconTask} from './tasks.mjs';
import {combatBrush242,iconCombat} from './combat242.mjs';
import {zsUseHeld242,zs242Shield} from './pilotHero.mjs';

// El Taller usa 48 × 48 en todas las fichas. Las dos herramientas técnicas
// conservan su propia silueta aunque compartan familia y estadísticas.
export function zs242Icons(art){
 const sheet=document.createElement('style');
 const add=(item,draw)=>{
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=48;
  const ctx=canvas.getContext('2d');
  ctx.imageSmoothingEnabled=false;
  draw(ctx);
  art[item]=canvas;
  document.documentElement.style.setProperty('--px-'+item,'url('+canvas.toDataURL()+')');
  // toolArt dejó fondos !important en las 56 variantes del inventario.
  sheet.textContent+='.px.px-'+item+'{background-image:var(--px-'+item+')!important}'
 };
 for(const tool of [...Object.values(implementsByKey),...Object.values(technicalTools)]){
  const key=tool.exclusive?tool.k:tool.f;
  add(tool.k,ctx=>iconMetal(ctx,key,tool.t,choices242[key]))
 }
 for(const key of ['net','bucket','milk','shears'])add(key,ctx=>iconTask(ctx,key,choices242[key]));
 for(const key of ['sword','spear','bow','fists','shield'])add(key,ctx=>iconCombat(ctx,key,choices242[key]));
 document.head.append(sheet);
 zsUseHeld242(zs242Held)
}

// La pose determina el ángulo y la posición de ambas manos. La espada ya
// usa zirconBlade directamente y los puños se dejan libres. El metal se
// porta sin el destello de impacto de las poses 7 y 8.
export function zs242Held(item,action,kit=[]){
 if(!['idle','walk','run','stow'].includes(action))return null;
 const tool=infoTool(item),key=tool&&!tool.exclusive?tool.f:item,v=choices242[key];
 if(tool)return (ctx,x,y,a)=>metal(ctx,key,tool.t,v,x,y,a,0,{chipped:kit[16]});
 if(key==='spear')return (ctx,x,y,a,i)=>combatBrush242(ctx).shaft([x,y],a,v==='B',i);
 if(key==='bow')return (ctx,x,y,a)=>combatBrush242(ctx).bow([x,y],a,v==='B',8,null,0);
 if(key==='shield')return (ctx,x,y)=>zs242Shield(ctx,x,y);
 if(key==='bucket')return (ctx,x,y)=>gear242(ctx,v,0).pail(x,y+8,false,0);
 if(key==='shears')return (ctx,x,y,a)=>gear242(ctx,v,0).shears(x,y,a,1.3);
 if(key==='net')return (ctx,x,y,a,i=0)=>{
  const u=x+Math.round(21*Math.cos(a)),z=y+Math.round(21*Math.sin(a));
  gear242(ctx,v,i).net(x,y,u,z,.65,false)
 };
 return null
}
