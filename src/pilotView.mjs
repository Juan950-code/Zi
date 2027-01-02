import {zsSource,zsFrame,zsCycles,zsActions,zsJobs} from './spriteEngine.mjs';
import {zsWorld,zsOld,zsCostume,zsHeroSpec} from './pilot.mjs';
import {bakeHero,counts} from './animations.mjs';
import {siteSize} from './config.mjs';
import {zs241Gallery} from './pilotUI.mjs';
import {zs241Frame,zs241Clip} from './runtime241.mjs';
import {zs242Moves,zs242Frame,zs242Index} from './runtime242.mjs';
import {paintAnimal} from './faunaArt.mjs';

// El visor usa atlas de previsualización independientes del personaje en el mundo.
export function pilotView(scene,look,equipment,reduced){
 const el=id=>document.getElementById('art'+id),canvas=el('Stage'),g=canvas.getContext('2d');
 const meadow=scene.textures.get('meadow').getSourceImage();
 const labels={hero:'Personaje',sword:'Espada',tree:'Árbol del bosque',chest:'Cofre',workbench:'Mesa de trabajo'};
 const compass=['Este','Sureste','Sur','Suroeste','Oeste','Noroeste','Norte','Noreste'];
 const tabs=[...document.querySelectorAll('[data-art]')],slider=el('Scrub'),kit=[...equipment];
 // Se conserva el material elegido por herramienta mientras esté abierto el Taller.
 const tiers={axe:0,pickaxe:0};
 let key='hero',action='idle',armed=kit[4]==='sword',dir=2,classic=false,night=false,guides=false;
 let playing=!reduced,offset=0,epoch=performance.now(),frame=0,raf=0,source,scale=2,last=-1;
 let oldAtlas,selected,wear=false,contact,shore;
 el('Outfit').value=String(look);
 const tool=()=>({gather:'',chop:'axe',mine:'pickaxe'})[action]??(armed?'sword':'');
 const pose=()=>key==='hero'&&!classic?zs241Gallery[action]:null;
 const move=()=>key==='hero'&&!classic?selected:null;
 const tier=m=>tiers[m.key]??m.t;
 const canWear=m=>m?.material||m?.group===2;
 const hasClassic=()=>key!=='hero'||!!zsCycles[action];
 const clip=()=>move()||(pose()?zs241Clip(pose()[0]):zsCycles[key==='hero'?action:key]);
 const count=()=>move()?.n??clip().count;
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
 function atlas(texture,index='__BASE',marks){
  canvas.dataset.texture=texture;canvas.dataset.frame=index;
  return {...zsSource(scene,texture,index),marks}
 }
 function getFrame(i){
  if(classic){
   delete canvas.dataset.texture;delete canvas.dataset.frame;
   return original(i)
  }
  const m=move();
  if(m){
   const preview=kit.slice();
   preview[16]=canWear(m)&&wear;
   const read=index=>zs242Frame(scene,m.key,index,dir,look,preview,tier(m),true);
   const f=read(i);
   // Anclar el objetivo al contacto de la hoja, sin que siga al filo al volver.
   if(f[0]!==canvas.dataset.texture)contact=read(m.hit)[2].end||[64,80];
   return atlas(...f)
  }
  const spec=pose();
  if(spec){
   const [id,v]=spec,food=id===10?el('Food').value:'';
   const variant=food==='apple'?'A':v;
   return atlas(...zs241Frame(scene,id,i,dir,variant,look,kit,id<=3?tool():'',food,'dust',true))
  }
  if(key==='hero')return atlas(...zsCostume(scene,look,kit,armed&&!zsJobs[action],dir,action,i,true,tool()));
  if(key==='sword')return atlas('v3sword');
  return atlas(zsWorld[key][0],i)
 }
 // La ribera de la muestra se calcula una vez al girar o cambiar el aumento.
 function river(w,h,x,y,u,v,r){
  const tag=[w,x,y,dir,r].join('|');
  if(shore?.tag!==tag){
   const c=document.createElement('canvas');c.width=w;c.height=h;
   const ctx=c.getContext('2d');
   for(let b=0;b<h;b+=2)for(let a=0;a<w;a+=2){
    const d=(a-x)*u+(b-y)*v*1.45-r+2.7*Math.sin(((a-x)*v-(b-y)*u)*.126);
    if(d<-7)continue;
    const hash=((a*57+b*197)^((a>>3)*31+(b>>3)*43))&255;
    ctx.fillStyle=d<-4?'#2a6138':d<-2?'#d5a55e':d<1?'#8a5a3b':d<3?'#a6f9fe':
     d<8?'#36cee3':hash<10&&d>12?'#8be7ff':d<18?'#13b3db':hash%6===0?'#0783cc':'#118ed3';
    ctx.fillRect(a,b,2,2)
   }
   shore={tag,c}
  }
  g.drawImage(shore.c,0,0)
 }
 function setting(m,i,s,ax,ay,u,v){
  const w=canvas.width/s,h=canvas.height/s,x=ax/s,y=ay/s,R=Math.round,sign=u<-.2?-1:1;
  const X=x+contact[0]-64,Y=y+contact[1]-80,tip=X+R(u*5);
  const put=(f,a,b)=>g.drawImage(f.image,f.x,f.y,f.w,f.h,a,b,f.w,f.h);
  const plant=(key,a,b,width)=>{
   const img=scene.textures.get(key).getSourceImage(),height=R(img.height*width/img.width);
   g.drawImage(img,a-R(width/2),b-height,width,height)
  };
  g.save();g.scale(s,s);
  g.drawImage(meadow,310+(m.id*33)%191,165+(m.id*31)%62,w,h,0,0,w,h);
  plant('grass',44,23,27);plant('grass',w-44,27,25);
  plant('flowers',41,h-9,29);plant('grass',w-54,h-2,24);
  plant('rock',4,h-23,44);plant('bush',w-4,h-24,49);
  if(m.key==='axe')put(zsSource(scene,'zsTree',0),tip-56,Y+15-128);
  if(['pickaxe','sonarPick','perfect'].includes(m.key))
   plant(m.key==='pickaxe'?'vein0':m.key==='sonarPick'?'vein4':'vein7',tip,Y+R(v*4)+15,43);
  if(m.key==='hammer'||m.key==='heavyHammer')put(zsSource(scene,'zsBench',kit[12]?0:i%8),X+sign*23-38,Y-33);
  if(m.key==='sickle'){plant('grass',X+6,Y+7,35);plant('grass',X-5,Y+5,24)}
  if(m.key==='knife')plant('bush',tip,Y+13,33);
  if(m.key==='shovel'){
   for(let j=-5;j<=5;j++){
    const size=R(Math.sqrt(1-(j/5.2)**2)*16);
    g.fillStyle=j<0?'#563628':'#b4713b';g.fillRect(X-size,Y+j,2*size,1)
   }
   g.fillStyle='#da9856';for(const [a,b] of [[8,-3],[-10,2],[-5,5],[5,6]])g.fillRect(X+a,Y+b,4,2)
  }
  if(['rod','net','bucket'].includes(m.key))river(w,h,x,y,u,v,m.key==='bucket'?16:m.key==='net'&&dir===6?12:26);
  if(m.key==='milk'||m.key==='shears')paintStock242(g,m.key,X,Y,sign,i);
  g.restore()
 }
 // Composición del taller aprobado. El PNG conserva únicamente el recorte de Phaser.
 function composition(i,s){
  let ax=192,ay=move()?128+16*s:120+10*s,station=null,front=false,flash=null;
  const id=pose()?.[0],a=dir*Math.PI/4,u=Math.cos(a),v=Math.sin(a),R=Math.round;
  if(move()&&move().group!==3)ax-=R(u*18)*s;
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
  const px=w/2,py=hero?(classic?50:move()?80:58):item?h/2:h;
  const s=Math.min(maxScale(),scale);
  const {ax,ay,station,front,flash}=composition(i,s);
  const X=Math.round(ax-px*s),Y=hero?ay-py*s:Math.floor((240-h*s)/2);
  g.imageSmoothingEnabled=false;
  g.fillStyle='#251c2e';g.fillRect(0,0,384,canvas.height);
  if(move())setting(move(),i,s,ax,ay,Math.cos(dir*Math.PI/4),Math.sin(dir*Math.PI/4));
  else if(!item){
   g.drawImage(meadow,304,170,384,canvas.height,0,0,384,canvas.height);
   const shadow=key==='tree'?36:w*.42;
   if(!hero){g.fillStyle='#10243066';g.beginPath();g.ellipse(192,Y+py*s-2,shadow*s,Math.max(3,s*3),0,0,Math.PI*2);g.fill()}
  }else{
   g.fillStyle='#30263b';
   for(let row=0;row<15;row++)for(let col=row%2;col<24;col+=2)g.fillRect(col*16,row*16,16,16)
  }
  const lit=pose()||move();
  if(night&&lit){g.fillStyle='#10163c9c';g.fillRect(0,0,384,canvas.height)}
  if(!front)station?.();
  g.drawImage(image,x,y,w,h,X,Y,w*s,h*s);
  if(front)station?.();
  flash?.();
  if(night&&!lit){g.fillStyle='#0b123cba';g.fillRect(0,0,384,canvas.height)}
  if(guides){
   g.strokeStyle='#fff4a6';g.strokeRect(X+.5,Y+.5,w*s-1,h*s-1);
   const base=Y+py*s,d=siteSize[key];
   g.fillStyle='#ffdc56';g.fillRect(ax-5,base-1,11,2);g.fillRect(ax-1,base-5,2,11);
   if(hero||d){
    const unit=hero?s/(classic?2:zsHeroSpec.scale):s,bw=(hero?zsHeroSpec.width:d.width)*unit,bh=(hero?zsHeroSpec.depth:d.depth)*unit;
    g.strokeStyle='#5affff';g.strokeRect(Math.floor(ax-bw/2)+.5,base-bh+.5,bw,bh)
   }
   if(source.marks)for(const [k,color] of [['main','#00ffff'],['off','#ff82eb'],['end','#ffd72e']]){
    const p=source.marks[k];if(!p)continue;
    const a=X+p[0]*s,b=Y+p[1]*s;
    g.fillStyle='#15131d';g.fillRect(a-3,b-1,7,3);g.fillRect(a-1,b-3,3,7);
    g.fillStyle=color;g.fillRect(a-2,b,5,1);g.fillRect(a,b-2,1,5)
   }
  }
  slider.value=i;
  const index=moving()?(i+1)+' / '+count():'1 / 1';
  slider.setAttribute('aria-valuetext',index.replace(' / ',' de '));
  el('Frame').textContent=index;
  el('Size').textContent=w+' × '+h+' px';
  el('Pivot').textContent=px+', '+py;
  el('Scale').textContent=(hero&&s===(classic?2:1)?'Mundo ':'Escala ')+s+'×';el('Scale').disabled=maxScale()===1
 }
 function controls(){
  const hero=key==='hero',active=moving(),special=hero&&!hasClassic(),m=move();
  // A 2× la hoja de 128 necesita 256 píxeles para mostrar las guías completas.
  const height=m?256:240;
  if(canvas.height!==height)canvas.height=height;
  canvas.dataset.move=m?.key||(hero?action:key);
  for(const b of tabs)b.setAttribute('aria-pressed',b.dataset.art===key);
  el('Name').textContent=labels[key]+(classic?' · Clásico':'');
  el('Turn').hidden=el('Move').hidden=el('Outfit').hidden=!hero;
  el('Menu').hidden=!hero||action!=='eat';
  el('Tool').hidden=!canWear(m);
  el('Metal').hidden=!m?.material;
  if(m?.material)el('Material').value=String(tier(m));
  el('Wear').setAttribute('aria-pressed',wear);
  el('Wear').textContent=wear?'Con desgaste':'Sin desgaste';
  el('Hit').hidden=!m;
  if(m)el('Hit').textContent=({rod:'Ver picada',bow:'Ver disparo',fists:!playing&&frame===m.hit?'Segundo puño':'Primer puño'})[m.key]||'Ver contacto';
  el('Equip').hidden=!hero||!!zsJobs[action]||special||!!m;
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
  slider.max=active?count()-1:0;
  canvas.setAttribute('aria-label',hero?[el('Action').selectedOptions[0].text,compass[dir],el('Outfit').selectedOptions[0].text,
   action==='eat'?el('Food').selectedOptions[0].text:'',m?.material?el('Material').selectedOptions[0].text:'',
   canWear(m)?el('Wear').textContent:''].filter(Boolean).join(' · '):labels[key])
 }
 function tick(t){
  raf=0;
  if(!playing||!moving())return;
  const dt=offset+Math.max(0,t-epoch)*Number(el('Speed').value),id=key==='hero'?action:key;
  if(move()){
   const m=move();
   draw(zs242Index(m.key,dt%(m.duration+180)))
  }else if(pose()){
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
  selected=zs242Moves[e.target.selectedOptions[0].dataset.move];
  if(!hasClassic())classic=false;
  if(['openChest','craft'].includes(action)&&dir===2)dir=0;
  refresh(0)
 };
 el('Food').onchange=()=>refresh(0);
 el('Material').onchange=e=>{tiers[move().key]=Number(e.target.value);refresh()};
 el('Wear').onclick=()=>{wear=!wear;refresh()};
 el('Hit').onclick=()=>{
  const m=move(),second=m.key==='fists'&&!playing&&frame===m.hit;
  playing=false;refresh(m.hit+(second?12:0))
 };
 el('Speed').onchange=()=>refresh();
 el('Outfit').onchange=e=>{look=Number(e.target.value);oldAtlas=null;refresh()};
 for(const [id,idx] of [['Effects',12],['Pack',13]]){
  el(id).onclick=()=>{kit[idx]=!kit[idx];oldAtlas=null;refresh()}
 }
 for(const [k,n] of [['Left',-1],['Right',1]]){
  el(k).onclick=()=>{dir=(dir+n+8)%8;refresh()};
  el(n===1?'Next':'Prev').onclick=()=>{playing=false;refresh((frame+n+count())%count())}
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
  const m=move();
  if(m){
   const name=['Zirion','ZS242',m.num+m.rec,m.key,dir];
   if(m.material)name.push(el('Material').selectedOptions[0].text);
   if(canWear(m)&&wear)name.push('desgaste');
   if(kit[12])name.push('leve');
   a.download=[...name,frame+1].join('-')+'.png'
  }else{
   const suffix=action==='eat'?'-'+el('Food').value:hasClassic()&&tool()==='sword'?'-espada':'';
   a.download=['Zirion',classic?'clasico':'ZS241',key,key==='hero'?action+'-'+dir+suffix:key,frame+1].join('-')+'.png'
  }
  a.href=c.toDataURL();a.click()
 };
 select('hero');
 return ()=>{cancelAnimationFrame(raf);oldAtlas=null}
}

// La cabecera de Ganadería y el visor usan la misma posición de contacto.
export function paintStock242(g,key,X,Y,sign,i){
 const R=Math.round;
 g.save();
   const cow=key==='milk';
   g.translate(X+sign*(cow?12:7),Y+(cow?11:20));g.scale(2*sign,2);
   const ink={clear(){},fillStyle(color,alpha=1){g.fillStyle='#'+color.toString(16).padStart(6,'0');g.globalAlpha=alpha;return ink},
    fillRect(...args){g.fillRect(...args)},fillEllipse(a,b,w,h){g.fillRect(R(a-w/2),R(b-h/2),w,h)}};
   paintAnimal(ink,cow?'cow':'sheep',0,Math.floor(i*.67),'idle')
 g.restore()
}
