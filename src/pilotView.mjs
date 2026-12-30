import {zsSource,zsFrame,zsCycles,zsActions,zsJobs} from './spriteEngine.mjs';
import {zsWorld,zsOld,zsCostume,zsHeroSpec} from './pilot.mjs';
import {bakeHero,counts} from './animations.mjs';
import {siteSize} from './config.mjs';
import {zs241Gallery} from './pilotUI.mjs';
import {zs241Frame,zs241Clip} from './runtime241.mjs';

// El visor usa atlas de previsualización independientes del personaje en el mundo.
export function pilotView(scene,look,equipment,reduced){
 const el=id=>document.getElementById('art'+id),canvas=el('Stage'),g=canvas.getContext('2d');
 const meadow=scene.textures.get('meadow').getSourceImage();
 const labels={hero:'Personaje',sword:'Espada',tree:'Árbol del bosque',chest:'Cofre',workbench:'Mesa de trabajo'};
 const compass=['Este','Sureste','Sur','Suroeste','Oeste','Noroeste','Norte','Noreste'];
 const tabs=[...document.querySelectorAll('[data-art]')],slider=el('Scrub'),kit=[...equipment];
 let key='hero',action='idle',armed=kit[4]==='sword',dir=2,classic=false,night=false,guides=false;
 let playing=!reduced,offset=0,epoch=performance.now(),frame=0,raf=0,source,scale=2,last=-1;
 let oldAtlas;
 el('Outfit').value=String(look);
 const tool=()=>({gather:'',chop:'axe',mine:'pickaxe'})[action]??(armed?'sword':'');
 const pose=()=>key==='hero'&&!classic?zs241Gallery[action]:null;
 const hasClassic=()=>key!=='hero'||!!zsCycles[action];
 const clip=()=>pose()?zs241Clip(pose()[0]):zsCycles[key==='hero'?action:key];
 const moving=()=>key!=='sword'&&(!classic||key==='hero');
 const maxScale=()=>key==='hero'?2:Math.min(8,Math.floor(240/source.h),Math.floor(384/source.w));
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
  const spec=pose();
  if(spec){
   const [id,v]=spec,food=id===10?el('Food').value:'';
   const variant=food==='apple'?'A':v;
   return zsSource(scene,...zs241Frame(scene,id,i,dir,variant,look,kit,id<=3?tool():'',food,'dust',true))
  }
  if(key==='hero')return zsSource(scene,...zsCostume(scene,look,kit,armed&&!zsJobs[action],dir,action,i,true,tool()));
  if(key==='sword')return zsSource(scene,'v3sword');
  return zsSource(scene,zsWorld[key][0],i)
 }
 // Composición del taller aprobado. El PNG conserva únicamente el recorte de Phaser.
 function composition(i,s){
  let ax=192,ay=120+10*s,station=null,front=false,flash=null;
  const id=pose()?.[0],a=dir*Math.PI/4,u=Math.cos(a),v=Math.sin(a),R=Math.round;
  if(id===4){
   const t=[-34,-33,-29,-23,-15,-6,5,15,24,30,33,34][i];
   ax+=R(u*t)*s;ay+=R(v*t*.49)*s
  }
  if(id===11){
   const chest=action==='openChest',f=chest?[0,0,0,0,0,1,3,4,5,5,5,5][i]:0;
   const obj=zsSource(scene,chest?'zsChest':'zsBench',f);
   const sx=R(u*(chest?43:60)),sy=R(v*(chest?32:36));
   ax-=R(sx*.64)*s;ay+=(9-R(sy*.45)-(chest?3:6))*s;
   const ox=ax+(sx-obj.w/2)*s,oy=ay+(sy+(chest?4:14)-obj.h)*s;
   front=v>.5;
   station=()=>g.drawImage(obj.image,obj.x,obj.y,obj.w,obj.h,ox,oy,obj.w*s,obj.h*s);
   if(!chest&&!kit[12]&&i>=7&&i<=9)flash=()=>{
    for(let j=-1;j<=1;j++){
     const x=ax+R(u*32+(v<-.5?17:0)+j*(5+3*(i-7)))*s,y=ay+R(-14+v*19-4*(i-6)-(j?0:4))*s;
     g.fillStyle='#ff9726';g.fillRect(x-s,y-2*s,3*s,5*s);
     g.fillStyle='#fffcc6';g.fillRect(x-2*s,y,5*s,s);g.fillRect(x,y-2*s,s,5*s)
    }
   }
  }
  return {ax,ay,station,front,flash}
 }
 function draw(i){
  if(last===i)return;
  frame=last=i;source=getFrame(i);
  const {image,x,y,w,h}=source,hero=key==='hero',item=key==='sword';
  const px=w/2,py=hero?(classic?50:58):item?h/2:h;
  const s=Math.min(maxScale(),scale);
  const {ax,ay,station,front,flash}=composition(i,s);
  const X=Math.round(ax-px*s),Y=hero?ay-py*s:Math.floor((240-h*s)/2);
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
  if(night&&pose()){g.fillStyle='#10163c9c';g.fillRect(0,0,384,240)}
  if(!front)station?.();
  g.drawImage(image,x,y,w,h,X,Y,w*s,h*s);
  if(front)station?.();
  flash?.();
  if(night&&!pose()){g.fillStyle='#0b123cba';g.fillRect(0,0,384,240)}
  if(guides){
   g.strokeStyle='#fff4a6';g.strokeRect(X+.5,Y+.5,w*s-1,h*s-1);
   const base=Y+py*s,d=siteSize[key];
   g.fillStyle='#ffdc56';g.fillRect(ax-5,base-1,11,2);g.fillRect(ax-1,base-5,2,11);
   if(hero||d){
    const unit=hero?s/(classic?2:zsHeroSpec.scale):s,bw=(hero?zsHeroSpec.width:d.width)*unit,bh=(hero?zsHeroSpec.depth:d.depth)*unit;
    g.strokeStyle='#5affff';g.strokeRect(Math.floor(ax-bw/2)+.5,base-bh+.5,bw,bh)
   }
  }
  slider.value=i;
  const index=moving()?(i+1)+' / '+clip().count:'1 / 1';
  slider.setAttribute('aria-valuetext',index.replace(' / ',' de '));
  el('Frame').textContent=index;
  el('Size').textContent=w+' × '+h+' px';
  el('Pivot').textContent=px+', '+py;
  el('Scale').textContent=(hero&&s===(classic?2:1)?'Mundo ':'Escala ')+s+'×';el('Scale').disabled=maxScale()===1
 }
 function controls(){
  const hero=key==='hero',active=moving(),special=hero&&!hasClassic();
  for(const b of tabs)b.setAttribute('aria-pressed',b.dataset.art===key);
  el('Name').textContent=labels[key]+(classic?' · Clásico':'');
  el('Turn').hidden=el('Move').hidden=el('Outfit').hidden=!hero;
  el('Menu').hidden=!hero||action!=='eat';
  el('Equip').hidden=!hero||!!zsJobs[action]||special;
  el('Equip').textContent=armed?'Guardar espada':'Empuñar espada';
  el('Pack').hidden=el('Effects').hidden=!hero||classic;
  el('Pack').setAttribute('aria-pressed',!!kit[13]);
  el('Pack').textContent=kit[13]?'Con mochila':'Sin mochila';
  el('Effects').setAttribute('aria-pressed',!kit[12]);
  el('Effects').textContent=kit[12]?'Efectos leves':'Efectos plenos';
  el('Direction').textContent=compass[dir];
  el('Duration').textContent=active?clip().duration+' ms':'Estático';
  el('Reference').hidden=special;
  el('Reference').textContent=classic?'Ver actual':'Ver clásico';
  el('Reference').setAttribute('aria-pressed',classic);
  el('Light').textContent=night?'Noche':'Día';
  el('Light').setAttribute('aria-pressed',night);
  el('Bounds').setAttribute('aria-pressed',guides);
  el('Play').textContent=active&&playing?'Pausa':'Reproducir';
  for(const id of ['Prev','Play','Next','Scrub','Speed'])el(id).disabled=!active;
  slider.max=active?clip().count-1:0;
  canvas.setAttribute('aria-label',hero?[el('Action').selectedOptions[0].text,compass[dir],el('Outfit').selectedOptions[0].text,action==='eat'?el('Food').selectedOptions[0].text:''].filter(Boolean).join(' · '):labels[key])
 }
 function tick(t){
  raf=0;
  if(!playing||!moving())return;
  const dt=offset+Math.max(0,t-epoch)*Number(el('Speed').value),id=key==='hero'?action:key;
  if(pose()){
   const {starts,duration,count}=clip(),code=pose()[0];
   const time=dt%(duration+(code===8?650:code>3&&code<12?420:0));
   let i=count-1;
   while(i>0&&time<starts[i])i--;
   draw(i)
  }else{
   const loop=key==='chest'?dt%1420:key==='hero'&&action==='attack'?dt%820:dt;
   draw(key==='chest'?zsFrame(id,Math.min(loop,1420-loop),false):
     id==='attack'&&loop>=220?0:zsFrame(id,loop))
  }
  raf=requestAnimationFrame(tick)
 }
 function refresh(i=frame){
  cancelAnimationFrame(raf);last=-1;epoch=performance.now();
  frame=moving()?i:0;offset=clip().starts[frame];
  controls();draw(frame);
  if(playing&&moving())raf=requestAnimationFrame(tick)
 }
 function select(k){
  key=k;if(!hasClassic())classic=false;
  scale=({hero:classic?2:1,sword:3,tree:1,chest:4,workbench:3})[k];
  refresh(0)
 }
 for(const b of tabs)b.onclick=()=>select(b.dataset.art);
 el('Action').onchange=e=>{
  action=e.target.value;
  if(!hasClassic())classic=false;
  if(['openChest','craft'].includes(action)&&dir===2)dir=0;
  refresh(0)
 };
 el('Food').onchange=()=>refresh(0);
 el('Speed').onchange=()=>refresh();
 el('Outfit').onchange=e=>{look=Number(e.target.value);oldAtlas=null;refresh()};
 for(const [id,idx] of [['Effects',12],['Pack',13]]){
  el(id).onclick=()=>{kit[idx]=!kit[idx];oldAtlas=null;refresh()}
 }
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
  const suffix=action==='eat'?'-'+el('Food').value:hasClassic()&&tool()==='sword'?'-espada':'';
  a.download=['Zirion',classic?'clasico':'ZS241',key,key==='hero'?action+'-'+dir+suffix:key,frame+1].join('-')+'.png';
  a.href=c.toDataURL();a.click()
 };
 select('hero');
 return ()=>{cancelAnimationFrame(raf);oldAtlas=null}
}
