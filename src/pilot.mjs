import {paint241} from './art241.mjs';
import {zsActions,zsPose,zsFrame,zsCycles,zsJobs,zsAtlas,posesPerDirection,zsSource} from './spriteEngine.mjs';
import {paintHeroFrame,paintSword,zsHeldPainter} from './pilotHero.mjs';
import {paintWorldFrame} from './pilotWorld.mjs';
export const zsWorld={tree:['zsTree',112,128],chest:['zsChest',56,48],workbench:['zsBench',76,64]};
export const zsOld={};
export const zsHeroSpec=Object.freeze({size:96,x:48,y:58,scale:1,width:18,depth:10});
export function initPilotIcons(art){
 for(const key of ['hero','sword',...Object.keys(zsWorld)]){
  const [,w,h]=zsWorld[key]||[null,key==='hero'?96:64,key==='hero'?96:64];
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  if(key==='hero')paintHeroFrame(ctx,'idle',2,0,0,[],false);
  else if(key==='sword')paintSword(ctx);
  else paintWorldFrame(ctx,key,0);
  if(art[key])zsOld[key]=art[key];
  if(key!=='hero')art[key]=c;
  document.documentElement.style.setProperty('--px-'+key,'url('+c.toDataURL()+')')
 }
}
const zsPoses=zsActions.flatMap(action=>zsCycles[action].starts.map((_,i)=>[action,i]));
function zsBodyAtlas(scene,key,armed,look=0,kit=[],direction=null,item=''){
 return zsAtlas(scene,key,96,96,posesPerDirection*(direction===null?8:1),(ctx,n)=>{
  const [action,i]=zsPoses[n%posesPerDirection];
  paintHeroFrame(ctx,action,direction??Math.floor(n/posesPerDirection),i,look,kit,armed,zsHeldPainter(item,action,kit),item)
 })
}
export function installPilot(scene){
 for(const [id,[key,w,h]] of Object.entries(zsWorld))
  zsAtlas(scene,key,w,h,zsCycles[id].count,(ctx,i)=>paintWorldFrame(ctx,id,i));
 zsBodyAtlas(scene,'zsHero',false);
 zsBodyAtlas(scene,'zsSwordHero',true);
 scene.zsVariants=new Map()
}
// Caché acotada a un atuendo por orientación. No acumula atlas al cambiar equipo.
export function zsCostume(scene,look,kit,armed,dir,action,i,preview=false,item=''){
 const work=!!zsJobs[action],other=item&&item!=='sword'&&item!=='fists';
 if(!work&&!other&&!look&&!(armed&&kit[12])&&!kit.some((v,j)=>v&&![4,10,11,12,14,16].includes(j)))
  return [armed?'zsSwordHero':'zsHero',String(zsPose(dir,action,i))];
 // Cada orientación reutiliza una hoja con equipo y otra para la acción en curso.
 const key=(work?'zsWork':'zsOutfit')+(preview?'Preview':dir);
 const id=[look,armed,dir,item,work?action:'',...kit].join('|');
 if(scene.zsVariants.get(key)!==id){
  if(work){
   const paint=zsHeldPainter(item,action,kit);
   // El contacto usa el mismo arco y el mismo puño que la transición 12B.
   zsAtlas(scene,key,96,96,zsCycles[action].count,(ctx,n)=>{
    if(action==='chop'||action==='mine')paint241(ctx,12,10+n,dir,'B',look,kit,item);
    else paintHeroFrame(ctx,action,dir,n,look,kit,false,paint,item)
   })
  }else zsBodyAtlas(scene,key,armed,look,kit,dir,item);
  scene.zsVariants.set(key,id)
 }
 return [key,String(work?i:zsPose(0,action,i))]
}
export function zsShowBody(img,look,kit,armed,dir,action,ms,item=''){
 img.zs242=null;img.zs241=null;
 const i=zsFrame(action,ms,action!=='attack'&&!zsJobs[action]);
 const [key,frame]=zsCostume(img.scene,look,kit,armed,dir,action,i,false,item);
 const {size,x,y,scale}=zsHeroSpec;
 if(img.texture.key!==key)img.setTexture(key,frame);
 else if(img.frame.name!==frame)img.setFrame(frame);
 img.setOrigin(x/size,y/size).setScale(scale).setRotation(0)
}
export function classicBody(img){
 img.zs242=img.zs241=null;
 if(img.texture.key!=='motion')img.setTexture('motion','0').setOrigin(.5,50/88);
 img.setScale?.(1.35);
 return img
}
export function zsPortrait(ctx,scene,kit,look,dir,i){
 const [key,f]=zsCostume(scene,look,kit,kit[4]==='sword',dir,'idle',i,true,kit[4]||'');
 const p=zsSource(scene,key,f);
 ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.imageSmoothingEnabled=false;
 ctx.drawImage(p.image,p.x,p.y,96,96,Math.floor(ctx.canvas.width/2)-48,Math.floor(ctx.canvas.height/2)-34,96,96)
}
export function zsPlaceImage(img,key,d){
 const spec=zsWorld[key];
 if(spec)return img.setTexture(spec[0],'0').setScale(1);
 return img.setTexture('v3'+key).setDisplaySize(d.width,d.height)
}
