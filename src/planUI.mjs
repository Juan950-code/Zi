import {planDefs} from './plans.mjs';
import {planIcon} from './planArt.mjs';

export function planPanel(p,i,inv,filter='all',labels={},packLevel=0){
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
   ${planIcon(j,!known(j))}<span>${known(j)?planDefs[j].name:types[Math.floor(j/3)]}</span>
   <small>${state}</small></button>`
 }).join('');
 let detail={new:'No quedan planos por estudiar.',learned:'Estudia un plano para aprender su receta.',favorite:'Marca un plano hallado como favorito para verlo aquí.'}[filter];
 if(i!=null){
  const t=Math.floor(i/3),d=planDefs[i];
  detail=`<div class="pl-type${t} pl-show">${planIcon(i,!known(i))}<b>${types[t]} · ${i+1}</b></div>`;
  if(!known(i))detail+='<strong>Receta desconocida</strong><div>'+hints[t]+'</div>';
  else{
   const action=(key,label,css='')=>`<button class="${css}" data-plan="${key}:${i}">${label}</button>`;
   const list=Object.entries(d.cost).map(([key,n])=>{
    const have=inv[key]||0;
    return `<div class="pl-cost"><span>${labels[key]||key}</span><b class="${have<n?'pl-low':''}">${have}/${n}</b></div>`
   }).join('');
   detail+=`<strong>${d.name}</strong><div>${d.benefit}</div>
    <b>${labels[d.station]||d.station} · ${d.time} s</b>
    <div>${list}${d.requiresPack?`<div class="pl-cost"><span>Mochila legendaria</span><b class="${packLevel<d.requiresPack?'pl-low':''}">${packLevel>=d.requiresPack?'1/1':'0/1'}</b></div>`:''}</div>
    ${p.learned[i]?action('track',p.tracked===i?'Dejar de seguir':'Seguir materiales','green'):action('learn',verbs[t]+' y aprender','green')}
    ${action('favorite',p.favorites[i]?'Quitar de favoritos':'Añadir a favoritos')}
    ${p.learned[i]&&p.counts[i]?action('recycle','Canjear 1 copia por 10 PC ('+p.counts[i]+')'):''}
    <small>${p.learned[i]?'Receta aprendida.':'El aprendizaje es permanente.'} Fabricación disponible en la próxima etapa.</small>`;
  }
 }
 return `<div id="plan-ui"><div class="pl-total">Hallados ${planDefs.filter((_,j)=>known(j)).length}/9 · Aprendidos ${p.learned.filter(Boolean).length}/9</div>
 <div class="pl-tabs">${tabsHTML}</div><div class="pl-book"><div class="pl-cards">${cards}</div>
 <div class="pl-sheet" aria-live="polite">${detail}</div></div></div>`
}
