import {motion241} from './motion.mjs';
import {acro241} from './acro.mjs';
import {guard241} from './guard.mjs';
import {ritual241} from './ritual.mjs';
import {zsHeldPainter} from './pilotHero.mjs';
import {infoTool} from './implements.mjs';

// Cada llamada pinta un solo cuadro de 96 × 96 sobre el pivote (48,58).
// Los gestos no consumen objetos ni aplican daño. El reloj vive en la escena.
export function paint241(ctx,id,i,dir,v,look=0,kit=[],item='',food='',terrain='dust'){
 if(id===4||id===8)return acro241(ctx,id,i,dir,v,look,kit);
 if(id>=5&&id<=7)return guard241(ctx,id,i,dir,v,look,kit);
 if(id===9||id===10){
  const choice=id===10&&food?(food==='apple'?'A':'B'):v;
  return ritual241(ctx,id,i,dir,choice,look,kit,food)
 }
 function act(type,j,held=item,mode='',strength=1){
  motion241(ctx,type,dir,j,look,kit,held==='sword',zsHeldPainter(held,mode==='stow'&&!item?'preview241':type,kit),held,v,mode,strength)
 }
 if(id<=3){
  act(['','idle','walk','run'][id],i);
  if(v==='B'&&id===3&&!kit[12]&&terrain==='dust'){
   const n=i%6,ang=dir*Math.PI/4;
   for(let j=0;j<4;j++){
    const t=(n+j)%6;
    ctx.fillStyle=t>=4?'#fff2b36e':'#ffdb7ace';
    ctx.fillRect(48-Math.round((10+3*t)*Math.cos(ang))+j%2*3,57-Math.round((10+2*t)*Math.sin(ang)*.5)-t-j%3,4-Math.round(t/2),t>2?1:2)
   }
  }
  return
 }
 const work=infoTool(item)?.f==='pickaxe'?'mine':'chop';
 if(id===11)return v==='A'?act('gather',i,'','chest'):act(work,i,item||'hammer');
 // 12A enlaza reposo, caminata y carrera, y conserva el objeto activo.
 if(v==='A'){
  if(i<3||i>=29)return act('idle',i<3?i:i-27);
  if(i<10)return act('walk',(i+5)%10,item,'',Math.min(1,.4+.2*(i-3)));
  if(i<22)return act('run',(i-4)%12);
  return act('walk',(i-17)%10,item,'',Math.min(1,.2+.2*(28-i)))
 }
 // 12B. Desenfunde 4–9, arco 10–21, contacto 17 y recogida 22–27.
 if(i<4||i>27)return act('idle',i%4,'');
 if(i<10)return act('idle',9-i,item||'axe','stow');
 if(i<22)return act(work,i-10,item||'axe');
 return act('idle',i-22,item||'axe','stow')
}
