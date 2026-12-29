import {planDefs} from './plans.mjs';
import {planIcon} from './planArt.mjs';

export function planPanel(p,i,inv,filter='all',labels={},packLevel=0,ctx={}){
 const gear=['mineLamp','explorerBoots','digGloves','sonarPick','heavyHammer','reinforcedChest','mineCompass','runeCharm','expeditionPack'];
 const abilities=['Luz reveladora','Paso firme','Agarre firme','Resonancia mineral','Maestro del taller','Almacenamiento avanzado','Orientación ancestral','Última Ascua','Bolsillos de expedición'];
 const hintsGear=['Mano secundaria · Recarga con carbón y resina. Aviso al 15 %. La forja requiere combustible aparte.','Pies · Ignora escombros y ahorra un 15 % de hambre al correr en minas.','Guantes · Protegen las herramientas sin ocupar ninguna mano.',
  'Mano principal · '+(ctx.sonarKey||'Z')+' · Pulso de 9 casillas durante 5 s. Coste 2 y recarga 15 s. Con guantes, 1,7 y 13 s.',
  'Mano principal · Equípalo antes de reparar para ver el ahorro de materiales.',
  'Colócalo desde la mochila. Deposita similares, ordena y protege favoritos.',
  'Equipa en I y pulsa la brújula del cinturón para cambiar de modo. Alcance de 10 casillas.',
  'Guarda el amuleto básico en la mochila para mejorarlo. 37 % con capa. Rescate cada 10 min por 15 % de durabilidad.',
  'Requiere la mochila legendaria. Al recoger el pedido se desbloquean 45 espacios de forma permanente.'];
 const image=j=>gear[j]&&p.learned[j]&&ctx.icon?ctx.icon(gear[j]):planIcon(j,!known(j));
 const types=['Pergamino','Plano técnico','Placa rúnica'];
 const verbs=['Estudiar','Analizar','Descifrar'];
 const hints=['Busca en los cofres de la mina.','Investiga la herrería y la biblioteca.','Busca en el depósito oculto y el santuario secreto.'];
 const tabs={all:'Todos',new:'Por estudiar',learned:'Aprendidos',favorite:'Favoritos'};
 const known=j=>p.learned[j]||p.counts[j]>0;
 const ids=planDefs.map((_,j)=>j).filter(j=>({
  all:true,new:!p.learned[j]&&known(j),learned:p.learned[j],favorite:p.favorites[j]
 })[filter]);
 if(!ids.includes(i))i=ids[0];
 const tabsHTML=Object.entries(tabs).map(([key,label])=>
  `<button data-plan="filter:${key}" aria-pressed="${filter===key}">${label}</button>`).join('');
 const cards=ids.map(j=>{
  const state=p.tracked===j?'En seguimiento':p.learned[j]?'Aprendido':known(j)?'Por estudiar':'Sin hallar';
  return `<button class="pl-type${Math.floor(j/3)}" data-plan="select:${j}" aria-pressed="${i===j}">
   <small>${p.favorites[j]?'Favorito · ':''}${String(j+1).padStart(2,'0')}</small>
   ${image(j)}<span>${known(j)?planDefs[j].name:types[Math.floor(j/3)]}</span>
   <small>${state}</small></button>`
 }).join('');
 let detail={new:'No quedan planos por estudiar.',learned:'Estudia un plano para aprender su receta.',favorite:'Marca un plano hallado como favorito para verlo aquí.'}[filter];
 if(i!=null){
  const t=Math.floor(i/3),d=planDefs[i];
  const unlocked=gear[i]&&p.learned[i];
  detail=`<div class="pl-type${t} pl-show${unlocked?' pl-gear':''}">${image(i)}<b>${unlocked?abilities[i]:types[t]+' · '+(i+1)}</b></div>`;
  if(!known(i))detail+='<strong>Receta desconocida</strong><div>'+hints[t]+'</div>';
  else{
   const action=(key,label,css='')=>`<button class="${css}" data-plan="${key}:${i}">${label}</button>`;
   const list=Object.entries(d.cost).map(([key,n])=>{
    const have=inv[key]||0;
    return `<div class="pl-cost"><span>${labels[key]||key}</span><b class="${have<n?'pl-low':''}">${have}/${n}</b></div>`
   }).join('');
   const station=labels[d.station]||d.station;
   const seconds=unlocked&&ctx.seconds?ctx.seconds(i):d.time;
   const near=unlocked&&ctx.near?.(i);
   const packIssue=d.requiresPack&&(packLevel<d.requiresPack?'Desbloquea la mochila legendaria.':packLevel>d.requiresPack?'Ya tienes la mochila de expedición.':'');
   const reason=unlocked&&(packIssue||ctx.reason?.(i)||(!near?'Acércate a la estación para encolar.':''));
   const compare=unlocked?`<div class="pl-compare"><b>${i===5?'Referencia':'En uso'}</b> · ${i===5?'Cofre básico · 15 espacios':ctx.comparison?.(i)||'Ranura vacía'}<br>${hintsGear[i]}</div>`:'';
   const craft=unlocked?`<button class="green" data-plan="craft:${i}" ${reason?'disabled':''}>Encolar ×1 · ${seconds} s</button>
     <small class="pl-prompt">${reason||'Recoge el pedido en esta estación cuando esté listo.'}</small>`:'';
   detail+=`<strong>${d.name}</strong> ${ctx.rarityLabel?.(gear[i])||""}<div>${d.benefit}</div>
    ${compare}<b>${station} · ${seconds} s${unlocked&&near?' · Cerca':''}</b>
    <div>${list}${d.requiresPack?`<div class="pl-cost"><span>Mochila legendaria</span><b class="${packLevel<d.requiresPack?'pl-low':''}">${packLevel>=d.requiresPack?'1/1':'0/1'}</b></div>`:''}</div>
    ${craft}<div class="pl-actions">${p.learned[i]?action('track',p.tracked===i?'Dejar de seguir':'Seguir materiales',unlocked?'':'green'):action('learn',verbs[t]+' y aprender','green')}
    ${action('favorite',p.favorites[i]?'Quitar de favoritos':'Añadir a favoritos')}</div>
    ${p.learned[i]&&p.counts[i]?action('recycle','Canjear 1 copia por 10 PC ('+p.counts[i]+')'):''}
    ${unlocked?'':'<small>El aprendizaje es permanente. Podrás encolar el objeto en su estación.</small>'}`;
  }
 }
 return `<div id="plan-ui"><div class="pl-total">Hallados ${planDefs.filter((_,j)=>known(j)).length}/9 · Aprendidos ${p.learned.filter(Boolean).length}/9 · Fabricados ${ctx.made??0}/9</div>
 <div class="pl-tabs">${tabsHTML}</div><div class="pl-book"><div class="pl-cards">${cards}</div>
 <div class="pl-sheet" aria-live="polite">${detail}</div></div></div>`
}
