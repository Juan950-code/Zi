// Room clocks use simulation seconds. The integrator advances each restored site.
const mineRenovations={
 fire:[10,{wood:5,stone:3}],
 workbench:[20,{wood:8,ironBar:2}],
 furnace:[30,{stone:12,iron:4}],
 anvil:[35,{ironBar:5}],
 smithy:[45,{stone:15,ironBar:6}]
};
const mineBoons=[
 ['Luz ancestral','+40 % de iluminación',300],
 ['Fuerza del minero','+25 % de daño de extracción',240],
 ['Fortuna subterránea','+15 % de minerales',180],
 ['Resistencia','−30 % de desgaste',300],
 ['Vitalidad','Recupera 30 de vida',0]
];
export function roomPanel(type,r,ctx){
 r.sites??=[];
 const {z,clock,page,B,icon,names,bag,can,pay,close,save,notify,heal,openSite,loot,unseal,seed,level,hp}=ctx;
 const title={camp:'Campamento abandonado',store:'Almacén minero',forge:'Herrería abandonada',library:'Biblioteca antigua',shrine:'Santuario',crystal:'Cámara de cristales',seal:'Sello de luz',depot:'Depósito oculto',sanctum:'Santuario secreto'}[type];
 const ore=['copper','iron','silver','obsidian','emberGem'][level];
 const list=items=>Object.entries(items).map(([k,n])=>icon(k)+' '+names[k]+' ×'+n).join(' · ');
 const section=(name,body)=>'<section><h3>'+name+'</h3>'+body+'</section>';
 const hint='«Primero el anillo sin esquinas, después la cumbre de tres puntas y al final la piedra de cuatro lados».';
 const delay=until=>Math.max(0,Math.ceil((until||0)-clock));
 function show(msg=''){
  let body='',used=false;
  const button=(text,fn,green=false,disabled=false)=>B(text,()=>{
   if(disabled||used)return;
   used=true;fn()
  },green?'green':'',disabled);
  const refresh=txt=>{save();show(txt)};
  function reward(items,label){
   const available=r.stock??items;
   if(!Object.values(available).some(n=>n>0))return section(label,'Ya recogiste todo.');
   return section(label,'<p>'+list(available)+'</p>'+button('Recoger',()=>{
    const left=loot(available);
    refresh(Object.values(left).some(n=>n>0)?'Mochila llena. El resto sigue aquí.':'Recogiste el botín.')
   },true))
  }
  function restore(k){
   const site=r.sites.find(s=>s.k===k),[duration,cost]=mineRenovations[k];
   const name=icon(k)+' '+names[k];
   if(!site)return section(name,'<p>'+list(cost)+'</p>'+button('Restaurar · '+duration+' s',()=>{
    if(r.sites.some(s=>s.k===k)||!can(cost)||!pay(cost))return show('Revisa los materiales.');
    r.sites.push({k,duration,remaining:duration});
    refresh('Restauración iniciada. Puedes seguir explorando.')
   },true,!can(cost)));
   if(site.remaining>0)return section(name,'Restaurando · '+Math.ceil(site.remaining)+' s restantes<p><progress max="'+duration+'" value="'+(duration-site.remaining)+'"></progress></p>Cierra el panel para que avance el tiempo.');
   return section(name,button('Usar '+names[k],()=>openSite(site),true))
  }
  function sequence(seal){
   const labels=seal?['Círculo','Triángulo','Rombo']:['Izquierda','Centro','Derecha'];
   const order=seal?[0,1,2]:[[1,2,0],[2,0,1],[0,2,1]][(seed>>>0)%3];
   const step=r.step||0;
   const clue=seal?(z.mineClue?hint:'Recorre las figuras de menos a más esquinas. La biblioteca conserva la pista.'):'Las marcas indican el orden en que ardían los tres braseros.';
   const controls=[1,2,0].map(i=>{
    const pos=order.indexOf(i);
    const label=seal?labels[i]:icon('torch')+' '+labels[i]+' · '+['I','II','III'][pos];
    return button(label,()=>{
     const ok=order[step]===i;
     r.step=ok?step+1:0;
     if(r.step===3){
      r.solved=true;
      if(seal){save();return unseal()}
      return refresh('Se encendieron los tres braseros.')
     }
     refresh(ok?'El mecanismo responde.':'El mecanismo vuelve a su posición inicial.')
    },pos<step)
   }).join('');
   return section((seal?'Runas':'Braseros')+' · '+step+'/3','<p>'+clue+'</p>'+controls)
  }
  function blessings(){
   const wait=Math.max(delay(z.nextBless),delay(z.blessing?.until));
   return section('Elige una bendición','<p>'+(wait?'El altar se recarga · '+wait+' s':'Una bendición cada 5 minutos de juego.')+'</p>'+
    mineBoons.map(([name,info,time],id)=>button(name+' · '+info+(time?' · '+(time/60)+' min':''),()=>{
     if(delay(z.nextBless)||delay(z.blessing?.until))return show();
     z.nextBless=clock+300;z.blessing={id,until:clock+time};
     if(id===4)heal(30);
     save();close();notify(name)
    },true,!!wait||(id===4&&hp>=100))).join(''))
  }
  switch(type){
   case 'camp':{
    const wait=delay(z.nextMineRest);
    body=section('Saco de dormir',button(wait?'Descanso en '+wait+' s':'Descansar · +15 de vida',()=>{
     if(delay(z.nextMineRest))return show();
     z.nextMineRest=clock+120;heal(15);refresh('Recuperaste fuerzas.')
    },true,!!wait||hp>=100))+reward({berries:3,mushroom:1},'Provisiones')+restore('fire')+restore('workbench');
    break
   }
   case 'forge':body=['furnace','anvil','smithy'].map(restore).join('');break;
   case 'library':
    body=section('Diario del capataz','<p>La última cuadrilla ocultó la llama bajo tres signos. Solo la luz revelará el camino.</p><p>'+hint+'</p>'+
     (z.mineClue?'Pista memorizada.':button('Memorizar pista',()=>{z.mineClue=true;refresh('Recordarás estos signos junto al sello.')},true)))+
     reward({minePlan:1},'Plano de minería');break;
   case 'seal':if(r.solved)return unseal();body=sequence(true);break;
   case 'shrine':body=r.solved?blessings():sequence(false);break;
   case 'sanctum':body=blessings()+reward({minePlan:1,[ore]:2},'Ofrendas del santuario');break;
   case 'crystal':body=reward({[ore]:3},'Extraer la geoda');break;
   case 'store':{
    const objects=['Cajas','Barriles','Vagoneta'],choice=(seed>>>0)%3;
    const clues=['Hay un hueco detrás de la madera apilada.','Una de las tapas vibra sobre su aro.','Entre las ruedas asoma un resorte.'];
    body=r.solved?reward({wood:4,coal:3,[ore]:2},'Compartimento abierto'):section('Encuentra el interruptor','<p>'+clues[choice]+'</p>'+objects.map((label,i)=>button(label,()=>{
     r.solved=i===choice;refresh(r.solved?'Una palanca libera el cierre.':'Solo hay polvo. Sigue buscando.')
    })).join(''));break
   }
   case 'depot':
    body=r.solved?reward({[ore]:3,minCoal:2,rope:1},'Vagoneta oculta'):section('Placa de presión','<p>El contrapeso necesita una piedra. Se quedará en la placa.</p>'+button(icon('stone')+' Colocar piedra ×1',()=>{
     if(r.solved||!can({stone:1})||!pay({stone:1}))return show();
     r.solved=true;refresh('Se abrió la vagoneta.')
    },true,!bag.stone));break
  }
  page(title,'<div class="split">'+body+'</div><div class="tray" role="status">'+msg+' '+button('Salir',close)+'</div>')
 }
 show()
}
