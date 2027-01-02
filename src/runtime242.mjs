import {zsAtlas,zsCycles} from './spriteEngine.mjs';
import {choices242} from './choices242.mjs';
import {work242} from './work242.mjs';
import {task242} from './tasks.mjs';
import {combat242} from './combat242.mjs';

// Tiempos de la muestra aprobada, sin la pausa entre repeticiones del Taller.
// El contacto es una referencia visual. La partida conserva el reloj de cada acción.
export const zs242Moves=(()=>{
 const intervals=({starts,duration})=>starts.map((t,i)=>(starts[i+1]??duration)-t);
 const chop=intervals(zsCycles.chop),mine=intervals(zsCycles.mine),gather=intervals(zsCycles.gather);
 const slash=[36,36,40,38,40,36,30,44,40,36,36,36];
 const rows=[
  ['axe','Hacha',2,chop],
  ['pickaxe','Pico',5,mine],
  ['shovel','Pala',3,gather],
  ['hammer','Martillo',4,gather],
  ['sickle','Hoz',6,gather],
  ['knife','Cuchillo',1,gather],
  ['rod','Caña de pescar',7,[70,72,75,85,98,60,60,90,140,175,165,110,150,90,78,84,105,85],12],
  ['net','Red de pesca',0,[75,70,68,78,92,74,69,76,78,105,90,78,80,88,80,70],9],
  ['bucket','Cubeta de agua',0,[65,70,74,76,78,75,85,112,82,71,70,64]],
  ['milk','Ordeño',0,[90,85,95,80,100,95,94,105,85,90,90,95]],
  ['shears','Esquila',0,[60,60,70,67,65,80,62,90,70,65,58,55]],
  ['sonarPick','Pico de sondeo',5,mine],
  ['heavyHammer','Martillo reforzado',4,mine],
  ['perfect','Golpe perfecto',6,mine],
  ['sword','Espada',5,slash],
  ['spear','Lanza',5,[55,55,60,64,70,65,42,68,68,64,64,65]],
  ['bow','Arco',0,[50,50,55,60,65,72,72,38,48,50,45,45]],
  ['fists','Puños',0,slash.concat(slash)],
  ['shield','Escudo',0,[38,42,45,40,48,65,40,60,60,55,48,42]]
 ];
 return Object.freeze(Object.fromEntries(rows.map(([key,name,t,ms,hit=7],j)=>{
  const id=j+1,starts=[];
  let duration=0;
  for(const dt of ms){starts.push(duration);duration+=dt}
  return [key,Object.freeze({key,id,num:String(id).padStart(2,'0'),name,rec:choices242[key],t,
   group:id<=6?0:id<=11?1:id<=14?2:3,material:id<=7||key==='perfect',
   n:ms.length,ms:Object.freeze(ms),duration,hit,starts:Object.freeze(starts),contact:starts[hit]})]
 })))
})();

export function zs242Index(key,ms){
 const move=zs242Moves[key];
 if(!move?.n)throw new RangeError('Acción desconocida');
 for(let i=move.n-1;i>0;i--)if(ms>=move.starts[i])return i;
 return 0
}

// Cada caché conserva sus propias hojas. Girar en el visor nunca desaloja al explorador.
export function zs242Frame(scene,key,i,dir,look=0,kit=[],tier=0,preview=false,miss=false){
 const move=zs242Moves[key];
 if(!move?.n||!Number.isInteger(i)||i<0||i>=move.n||!Number.isInteger(dir)||dir<0||dir>7)
  throw new RangeError('Acción, pose o dirección fuera de la hoja');
 const t=move.material?tier:move.t,v=move.rec,lite=!!kit[12];
 if(!Number.isInteger(t)||t<0||t>7)throw new RangeError('Material fuera de la paleta');
 const store=preview?(scene.zs242Preview??=new Map()):(scene.zs242Live??=new Map());
 const tag=[key,dir,look,t,+miss,...kit].join('|');
 let sheet=store.get(tag);
 if(sheet)store.delete(tag);
 else{
  if(store.size>=(preview?4:18)){
   const [old,atlas]=store.entries().next().value;
   store.delete(old);scene.textures.remove(atlas.texture)
  }
  const texture='zs242'+(preview?'View':'Body')+move.num+v+'_'+dir+'_'+(scene.zs242Seq=(scene.zs242Seq||0)+1);
  const marks=[];
  zsAtlas(scene,texture,128,128,move.n,(ctx,j)=>{
   if(move.group===3)marks[j]=combat242(ctx,key,v,j,dir,look,kit,lite);
   else if(move.group===1)marks[j]=task242(ctx,key,t,v,j,dir,look,kit,lite,miss);
   // Al retirar la herramienta, las partículas siguen en el contacto original.
   else marks[j]=work242(ctx,key,t,v,j,dir,look,kit,lite,marks[move.hit]?.end)
  });
  sheet={texture,marks}
 }
 store.set(tag,sheet);
 return [sheet.texture,String(i),sheet.marks[i]]
}

export function zs242Show(img,key,i,dir,look=0,kit=[],tier=0,miss=false){
 const [texture,frame,marks]=zs242Frame(img.scene,key,i,dir,look,kit,tier,false,miss);
 if(img.texture.key!==texture)img.setTexture(texture,frame);
 else if(img.frame.name!==frame)img.setFrame(frame);
 img.setPosition(0,0).setOrigin(64/128,80/128).setScale(1).setRotation(0);
 img.zs241=null;
 img.zs242={key,i,dir,tier,marks,v:zs242Moves[key].rec,miss}
}
