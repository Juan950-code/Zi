import {counts,duration} from './animations.mjs';
// El índice del modo pertenece a la lógica del juego. El contacto visual empieza en la pose 8.
export const zsJobs=Object.freeze({gather:3,chop:4,mine:5});
export const zsJobName=mode=>Object.keys(zsJobs).find(name=>zsJobs[name]===mode);
export const zsContact=mode=>duration[mode]*(mode===3?4:5);
export const zsEnd=mode=>duration[mode]*counts[mode];
function zsWorkCycle(mode){
 const contact=zsContact(mode),end=zsEnd(mode);
 const at=i=>i<=7?Math.round(i*contact/7):contact+Math.round((i-7)*(end-contact)/5);
 return zsCycle(Array.from({length:12},(_,i)=>at(i+1)-at(i)))
}
// Reloj en milisegundos. La lógica de impactos permanece en combate y recolección.
function zsCycle(times){
 const starts=[];
 let duration=0;
 for(const t of times){starts.push(duration);duration+=t}
 return Object.freeze({starts:Object.freeze(starts),duration,count:times.length})
}
export const zsCycles=Object.freeze({
 gather:zsWorkCycle(3),chop:zsWorkCycle(4),mine:zsWorkCycle(5),
 idle:zsCycle(Array(8).fill(180)),walk:zsCycle(Array(10).fill(72)),run:zsCycle(Array(12).fill(46)),
 attack:zsCycle([16,16,16,16,16,36,16,16,16,16,16,24]),
 tree:zsCycle(Array(8).fill(180)),chest:zsCycle(Array(6).fill(65)),
 workbench:zsCycle(Array(8).fill(100)),sword:zsCycle([1])
});
export const zsActions=['idle','walk','run','attack'];
const zsOffsets={};
let zsCount=0;
for(const action of zsActions){zsOffsets[action]=zsCount;zsCount+=zsCycles[action].count}
export const posesPerDirection=zsCount;
export function zsFrame(action,ms,loop=true){
 const {starts,count,duration}=zsCycles[action];
 const t=loop?Math.max(0,ms)%duration:Math.max(0,ms);
 for(let i=count-1;i>0;i--)if(t>=starts[i])return i;
 return 0
}
export function zsPose(dir,action,i){
 if(!Number.isInteger(dir)||dir<0||dir>7||!zsActions.includes(action)||
    !Number.isInteger(i)||i<0||i>=zsCycles[action].count)throw RangeError('Pose fuera del atlas');
 return dir*posesPerDirection+zsOffsets[action]+i
}
export function zsLayout(w,h,n){
 if(![w,h,n].every(v=>Number.isInteger(v)&&v>0)||w>128||h>128)throw RangeError('Tamaño de sprite inválido');
 const cols=Math.min(Math.ceil(Math.sqrt(n*h/w)),Math.floor(2048/w),n);
 const rows=Math.ceil(n/cols);
 if(rows*h>2048)throw RangeError('Atlas demasiado grande');
 return {width:w*cols,height:h*rows,cols}
}
// Un lienzo de trabajo por atlas aísla cada pose. Se sube la textura una vez por lote.
export function zsAtlas(scene,key,w,h,n,paint){
 const {width,height,cols}=zsLayout(w,h,n);
 const fresh=!scene.textures.exists(key);
 const tex=fresh?scene.textures.createCanvas(key,width,height):scene.textures.get(key);
 if(!tex||tex.canvas.width!==width||tex.canvas.height!==height)throw Error('Atlas incompatible '+key);
 const tile=document.createElement('canvas');tile.width=w;tile.height=h;
 const ctx=tile.getContext('2d');
 ctx.imageSmoothingEnabled=tex.context.imageSmoothingEnabled=false;
 tex.context.clearRect(0,0,width,height);
 for(let i=0;i<n;i++){
  const x=i%cols*w,y=Math.floor(i/cols)*h;
  ctx.clearRect(0,0,w,h);ctx.save();paint(ctx,i);ctx.restore();
  tex.context.drawImage(tile,x,y);
  if(fresh)tex.add(String(i),0,x,y,w,h)
 }
 tex.refresh();return tex
}
export function zsSource(scene,key,index){
 const t=scene.textures.get(key),id=index==null?'__BASE':String(index);
 if(!t.has(id))throw Error('Falta la pose '+key+' '+id);
 const f=t.get(id);
 return {image:t.getSourceImage(id),x:f.cutX,y:f.cutY,w:f.cutWidth,h:f.cutHeight}
}
