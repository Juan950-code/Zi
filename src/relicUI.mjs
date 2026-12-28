// La colección es permanente. El controlador valida cualquier cambio de ranura.
export function relicPanel({state,defs,icon,modal,back,equip,read,map}){
 const total=state.found.filter(Boolean).length,complete=total===7;
 const tabs=['Todas','Halladas','Pendientes','Activas'];
 let filter=0,current=state.found.indexOf(true),swap=false;
 if(current<0)current=0;
 const name=i=>i===7?'Mapa de la Primera Llama':defs[i].name;
 const known=i=>i===7?complete:state.found[i];
 const visible=i=>i>=0&&[true,known(i),!known(i),state.slots.includes(i)][filter];
 const art=i=>icon('relic'+i);
 const ids=[0,1,2,3,4,5,6,7];
 modal('RELIQUIAS · '+total+'/7','<div id="relic-ui" role="dialog" aria-labelledby="modal-title"></div>');
 const root=document.getElementById('relic-ui');
 function draw(msg='',target=''){
  const slots=state.slots.map((i,j)=>'<button data-slot-relic="'+j+'" '+(i==null?'disabled':'')+'><small>'+['I','II','III'][j]+'</small>'+(i==null?'Vacía':art(i)+'<span>'+name(i)+'</span>')+'</button>').join('');
  const tabsHTML=tabs.map((s,j)=>'<button data-relic-tab="'+j+'" aria-pressed="'+(j===filter)+'">'+s+'</button>').join('');
  const cards=ids.filter(visible).map(i=>{
   const badge=i===7?complete&&!state.mapRead:state.unread[i],s=state.slots.indexOf(i);
   return '<button data-relic="'+i+'" aria-pressed="'+(current===i)+'" class="'+(known(i)?'':'rl-unknown')+'">'+art(i)+'<span>'+(known(i)?name(i):i===7?'Recompensa':defs[i].room)+'</span>'+
    (badge?'<em>Nueva</em>':s>=0?'<em>Activa '+(s+1)+'</em>':'')+'</button>'
  }).join('');
  let detail='';
  if(current>=0){
   const i=current,d=defs[i],slot=state.slots.indexOf(i);
   detail='<div class="rl-display '+(known(i)?'':'rl-unknown')+'">'+art(i)+'</div><strong>'+(known(i)||i===7?name(i):'Reliquia desconocida')+'</strong>';
   if(i===7)detail+=complete?'<p>Las siete runas se han unido.</p><button class="green" id="relic-map">Ver mapa</button>':'<p>Reúne las siete reliquias. Te faltan '+(7-total)+'.</p>';
   else if(!known(i))detail+='<b>'+d.room+'</b><p>'+d.hint+'</p>';
   else{
    detail+='<div class="rl-benefit">'+d.benefit+'</div>';
    if(slot>=0)detail+='<button id="relic-remove">Quitar de la ranura '+(slot+1)+'</button>';
    else if(!swap)detail+='<button class="green" id="relic-equip">'+(state.slots.includes(null)?'Equipar':'Cambiar reliquia')+'</button>';
    else detail+='<b>Elige qué reliquia sustituir</b>'+state.slots.map((v,j)=>'<button data-swap="'+j+'">'+(j+1)+' · '+name(v)+'</button>').join('')+'<button id="relic-cancel">Cancelar</button>';
    detail+='<div class="rl-story"><b>'+d.chapter+'</b><p>'+d.story+'</p></div>'
   }
  }else detail=filter===3?'Equipa una reliquia desde Halladas.':filter===2?'Colección completa.':'Explora las salas para encontrar reliquias.';
  root.innerHTML='<div class="rl-slots">'+slots+'</div><div class="rl-layout"><div><div class="rl-tabs">'+tabsHTML+'</div><div class="rl-cards">'+cards+'</div></div><div class="rl-detail">'+detail+'</div></div><div class="rl-foot"><button id="relic-back">Personaje</button><span role="status"></span></div>';
  root.querySelector('[role=status]').textContent=msg||'Hasta tres efectos activos. No ocupan espacio en la mochila.';
  const button=(target&&root.querySelector(target))||root.querySelector('[data-relic][aria-pressed=true]')||root.querySelector('[data-relic-tab]');
  button.focus({preventScroll:true});
  if(target)button.scrollIntoView({block:'nearest'})
 }
 function apply(slot,id){
  const error=equip(slot,id);
  swap=false;
  if(!visible(current))current=ids.find(visible)??-1;
  draw(error||(id==null?'Reliquia retirada.':'Reliquia equipada.'),'[data-relic][aria-pressed=true]')
 }
 root.addEventListener('click',e=>{
  const btn=e.target.closest('button');if(!btn||btn.disabled)return;
  const d=btn.dataset;
  if(btn.id==='relic-back')return back();
  if(btn.id==='relic-map')return map();
  if(btn.id==='relic-remove')return apply(state.slots.indexOf(current),null);
  if(d.swap!=null)return apply(+d.swap,current);
  if(btn.id==='relic-equip'){
   const slot=state.slots.indexOf(null);
   if(slot>=0)return apply(slot,current);
   swap=true;return draw('','[data-swap]')
  }
  swap=false;
  if(d.relicTab!=null){
   filter=+d.relicTab;
   if(!visible(current))current=ids.find(visible)??-1;
   return draw('','[data-relic-tab="'+filter+'"]')
  }
  if(d.relic!=null||d.slotRelic!=null){
   current=d.relic!=null?+d.relic:state.slots[+d.slotRelic];
   if(!visible(current))filter=0;
   if(current!==7&&known(current))read(current)
  }
  draw('','#relic-equip,#relic-remove,#relic-map');
  if(root.clientWidth<705)root.querySelector('.rl-detail').scrollIntoView({block:'nearest'})
 });
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&swap){e.stopPropagation();swap=false;draw('','#relic-equip')}
  if(e.key==='Enter'||e.key===' ')e.stopPropagation()
 });
 draw();
 root.closest('.modal-card').scrollTop=0
}
