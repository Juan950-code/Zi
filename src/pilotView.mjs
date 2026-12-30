import {zsSource,zsFrame,zsCycles,zsActions,zsJobs} from './spriteEngine.mjs';
import {zsWorld,zsOld,zsCostume,zsHeroSpec} from './pilot.mjs';
import {bakeHero,counts} from './animations.mjs';
import {siteSize} from './config.mjs';

// El visor lee los recortes de Phaser. El único dibujo adicional son el suelo y las guías.
export function pilotView(scene,look,kit,reduced){
 const el=id=>document.getElementById('art'+id),canvas=el('Stage'),g=canvas.getContext('2d');
 const meadow=scene.textures.get('meadow').getSourceImage();
 const labels={hero:'Personaje',sword:'Espada',tree:'Árbol del bosque',chest:'Cofre',workbench:'Mesa de trabajo'};
 const compass=['Este','Sureste','Sur','Suroeste','Oeste','Noroeste','Norte','Noreste'];
 const tabs=[...document.querySelectorAll('[data-art]')],slider=el('Scrub');
 let key='hero',action='idle',armed=kit[4]==='sword',dir=2,classic=false,night=false,guides=false;
 let playing=!reduced,offset=0,epoch=performance.now(),frame=0,raf=0,source,scale=2,last=-1;
 // Una copia aislada evita modificar el atlas clásico activo cuando se mira el otro aspecto.
 let oldAtlas;
 const tool=()=>({gather:'',chop:'axe',mine:'pickaxe'})[action]??(armed?'sword':'');
 function original(i){
  if(key==='tree')return zsSource(scene,'tree');
  if(key!=='hero'){
   const image=zsOld[key];return {image,w:image.width,h:image.height,x:0,y:0}
  }
  if(!oldAtlas||oldAtlas.item!==tool()){
   const c=document.createElement('canvas');c.width=2816;c.height=792;
   oldAtlas={item:tool(),context:c.getContext('2d'),add(id,_,x,y,w,h){this[id]={image:c,x,y,w,h}},refresh(){}};
   bakeHero(null,look,tool(),!!kit[14],oldAtlas,false,kit,false,kit[15])
  }
  const mode=zsJobs[action]??zsActions.indexOf(action),d=[1,1,0,3,3,3,2,1][dir];
  return oldAtlas[action==='attack'?224+dir*8+Math.floor(i/2):mode*32+d*8+Math.floor(i*counts[mode]/zsCycles[action].count)]
 }
 function getFrame(i){
  if(classic)return original(i);
  if(key==='hero')return zsSource(scene,...zsCostume(scene,look,kit,armed&&!zsJobs[action],dir,action,i,true,tool()));
  if(key==='sword')return zsSource(scene,'v3sword');
  return zsSource(scene,zsWorld[key][0],i)
 }
 const clip=()=>zsCycles[key==='hero'?action:key];
 const moving=()=>key!=='sword'&&(!classic||key==='hero');
 const maxScale=()=>key==='hero'?2:Math.min(8,Math.floor(240/source.h),Math.floor(384/source.w));
 function draw(i){
  if(last===i)return;
  frame=last=i;source=getFrame(i);
  const {image,x,y,w,h}=source,hero=key==='hero',item=key==='sword';
  const px=w/2,py=hero?(classic?50:58):item?h/2:h;
  const s=Math.min(maxScale(),scale);
  const X=Math.round(192-px*s),Y=hero?120+(10-py)*s:Math.floor((240-h*s)/2);
  g.imageSmoothingEnabled=false;
  g.fillStyle='#251c2e';g.fillRect(0,0,384,240);
  if(!item){
   g.drawImage(meadow,304,170,384,240,0,0,384,240);
   const shadow=key==='tree'?36:w*.42;
   if(!hero){g.fillStyle='#10243066';g.beginPath();g.ellipse(192,Y+py*s-2,shadow*s,Math.max(3,s*3),0,0,Math.PI*2);g.fill()}
  }else{
   g.fillStyle='#30263b';
   for(let row=0;row<15;row++)for(let col=row%2;col<24;col+=2)g.fillRect(col*16,row*16,16,16)
  }
  g.drawImage(image,x,y,w,h,X,Y,w*s,h*s);
  if(night){g.fillStyle='#0b123cba';g.fillRect(0,0,384,240)}
  if(guides){
   g.strokeStyle='#fff4a6';g.strokeRect(X+.5,Y+.5,w*s-1,h*s-1);
   const base=Y+py*s,d=siteSize[key];
   g.fillStyle='#ffdc56';g.fillRect(187,base-1,11,2);g.fillRect(191,base-5,2,11);
   if(hero||d){
    const unit=hero?s/(classic?2:zsHeroSpec.scale):s,bw=(hero?zsHeroSpec.width:d.width)*unit,bh=(hero?zsHeroSpec.depth:d.depth)*unit;
    g.strokeStyle='#5affff';g.strokeRect(Math.floor(192-bw/2)+.5,base-bh+.5,bw,bh)
   }
  }
  slider.value=i;
  el('Frame').textContent=moving()?(i+1)+' / '+clip().count:'1 / 1';
  el('Size').textContent=w+' × '+h+' px';
  el('Pivot').textContent=px+', '+py;
  el('Scale').textContent=(hero&&s===(classic?2:1)?'Mundo ':'Escala ')+s+'×';el('Scale').disabled=maxScale()===1
 }
 function controls(){
  const hero=key==='hero',active=moving();
  for(const b of tabs)b.setAttribute('aria-pressed',b.dataset.art===key);
  el('Name').textContent=labels[key]+(classic?' · Clásico':'');
  el('Turn').hidden=el('Move').hidden=el('Equip').hidden=!hero;
  el('Equip').hidden=!hero||!!zsJobs[action];
  el('Equip').textContent=armed?'Guardar espada':'Empuñar espada';
  el('Direction').textContent=compass[dir];
  el('Duration').textContent=active?clip().duration+' ms':'Estático';
  el('Reference').textContent=classic?'Ver piloto':'Ver clásico';
  el('Reference').setAttribute('aria-pressed',classic);
  el('Light').textContent=night?'Noche':'Día';
  el('Light').setAttribute('aria-pressed',night);
  el('Bounds').setAttribute('aria-pressed',guides);
  el('Play').textContent=active&&playing?'Pausa':'Reproducir';
  for(const id of ['Prev','Play','Next','Scrub'])el(id).disabled=!active;
  slider.max=active?clip().count-1:0
 }
 function tick(t){
  raf=0;
  if(!playing||!moving())return;
  const dt=offset+Math.max(0,t-epoch),id=key==='hero'?action:key;
  // La animación del cofre reproduce la apertura y el cierre con una pausa en cada extremo.
  const loop=key==='chest'?dt%1420:key==='hero'&&action==='attack'?dt%820:dt;
  draw(key==='chest'?zsFrame(id,Math.min(loop,1420-loop),false):
    id==='attack'&&loop>=220?0:zsFrame(id,loop));
  raf=requestAnimationFrame(tick)
 }
 function refresh(i=frame){
  cancelAnimationFrame(raf);last=-1;epoch=performance.now();
  frame=moving()?i:0;offset=clip().starts[frame];
  controls();draw(frame);
  if(playing&&moving())raf=requestAnimationFrame(tick)
 }
 function select(k){
  key=k;scale=({hero:classic?2:1,sword:3,tree:1,chest:4,workbench:3})[k];
  refresh(0)
 }
 for(const b of tabs)b.onclick=()=>select(b.dataset.art);
 el('Action').onchange=e=>{action=e.target.value;refresh(0)};
 for(const [k,n] of [['Left',-1],['Right',1]]){
  el(k).onclick=()=>{dir=(dir+n+8)%8;refresh()};
  el(n===1?'Next':'Prev').onclick=()=>{playing=false;refresh((frame+n+clip().count)%clip().count)}
 }
 slider.oninput=()=>{playing=false;refresh(+slider.value)};
 el('Play').onclick=()=>{playing=!playing;refresh()};
 el('Light').onclick=()=>{night=!night;refresh()};
 el('Bounds').onclick=()=>{guides=!guides;refresh()};
 el('Reference').onclick=()=>{classic=!classic;if(key==='hero')scale=classic?2:1;refresh()};
 el('Equip').onclick=()=>{armed=!armed;refresh()};
 el('Scale').onclick=()=>{scale=scale>=maxScale()?1:scale+1;refresh()};
 el('Export').onclick=()=>{
  const {image,x,y,w,h}=source;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').drawImage(image,x,y,w,h,0,0,w,h);
  const a=document.createElement('a');
  a.download=['Zirion',classic?'clasico':'ZS23',key,key==='hero'?action+'-'+dir+(tool()==='sword'?'-espada':''):key,frame+1].join('-')+'.png';
  a.href=c.toDataURL();a.click()
 };
 select('hero');
 return ()=>{cancelAnimationFrame(raf);oldAtlas=null}
}
