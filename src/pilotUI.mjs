import {species} from './config.mjs';
import {outfits} from './wardrobe.mjs';
import {grades} from './implements.mjs';
import {zs242Moves} from './runtime242.mjs';

// Cada acción comparte identificador y variante con el pintor del juego.
export const zs241Gallery={
 idle:[1,'B','Respiración'],walk:[2,'B','Caminar'],run:[3,'B','Correr'],
 dodge:[4,'A','Esquiva'],guard:[5,'B','Defensa'],parry:[6,'B','Bloqueo perfecto'],
 hurt:[7,'A','Daño leve'],heavy:[7,'B','Daño fuerte'],death:[8,'B','Muerte'],
 respawn:[9,'A','Primera Llama'],eat:[10,'B','Alimentación'],
 openChest:[11,'A','Abrir cofre'],craft:[11,'B','Trabajar en mesa'],
 pace:[12,'A','Cambio de ritmo'],swap:[12,'B','Sacar y guardar hacha'],
 trail:[4,'B','Esquiva con estela'],seal:[9,'B','Sello de renacimiento']
};
export function pilotHTML(){
 const tabs=[['hero','Personaje'],['sword','Espada'],['tree','Árbol'],['chest','Cofre'],['workbench','Mesa']];
 const option=([value,name])=>`<option value="${value}">${name}</option>`;
 const poses=reserved=>Object.entries(zs241Gallery)
  .filter(([k])=>['trail','seal'].includes(k)===reserved)
  .map(([k,[id,,name]])=>option([k,String(id).padStart(2,'0')+' · '+name])).join('');
 // Se mantienen los valores de las tres acciones que ya tenía el piloto.
 const aliases={axe:'chop',pickaxe:'mine',sword:'attack'};
 const groups=['Oficios','Río y granja','Minería y taller','Combate'].map((name,group)=>{
  const options=Object.values(zs242Moves).filter(m=>m.group===group).map(m=>
   `<option value="${aliases[m.key]||m.key}" data-move="${m.key}">${m.num}${m.rec} · ${m.name}</option>`).join('');
  return `<optgroup label="${name} · ZS.2.4.2">${options}</optgroup>`
 });
 const materials=grades.map(([name],i)=>option([i,name[0].toUpperCase()+name.slice(1)])).join('');
 const meals=[['berries','Bayas'],['apple','Manzana'],['mushroom','Hongo'],['roast','Hongo asado'],
  ['milk','Leche'],['omelet','Tortilla'],['custard','Flan'],...species.map(([name],i)=>['grill'+i,name+' a la parrilla'])];
 return `<div class="artLab">
   <nav aria-label="Diseños del taller">${tabs.map(([k,name])=>`<button type="button" data-art="${k}" aria-pressed="${k==='hero'}"><i aria-hidden="true" class="px px-${k}"></i>${name}</button>`).join('')}</nav>
   <div class="artSpread">
    <div class="artScreen">
     <div class="artBorder"><canvas id="artStage" width="384" height="240" role="img" aria-label="Escena de prueba del diseño seleccionado"></canvas></div>
     <div class="artTimeline">
      <button type="button" id="artPrev" aria-label="Fotograma anterior" title="Fotograma anterior">−</button>
      <button type="button" id="artPlay">Pausa</button>
      <button type="button" id="artNext" aria-label="Fotograma siguiente" title="Fotograma siguiente">+</button>
      <input id="artScrub" type="range" min="0" max="7" step="1" value="0" aria-label="Elegir fotograma">
     </div>
     <div class="artPlayback">
      <select id="artSpeed" aria-label="Velocidad de reproducción" style="background:#352037">
       <option value="1">1×</option><option value=".5">0,5×</option><option value=".25">0,25×</option>
      </select>
      <select id="artOutfit" aria-label="Atuendo de prueba" style="background:#352037">
       ${outfits.map((name,i)=>option([i,name])).join('')}
      </select>
      <button type="button" id="artHit" hidden>Ver contacto</button>
     </div>
    </div>
    <div class="artSpec">
      <div class="artHero"><strong id="artName" aria-live="polite">Personaje</strong><span id="artSize"></span></div>
      <dl>
       <div><dt>Fotograma</dt><dd id="artFrame"></dd></div>
       <div><dt>Duración</dt><dd id="artDuration"></dd></div>
       <div><dt>Pivote</dt><dd id="artPivot"></dd></div>
      </dl>
      <label id="artMove" for="artAction">Acción<select id="artAction" style="flex:1">
       <optgroup label="Movimiento · ZS.2.4.1">${poses(false)}</optgroup>
       <option value="gather">Recoger a mano</option>
       ${groups.join('')}
       <optgroup label="Solo en el taller">${poses(true)}</optgroup>
      </select></label>
      <label id="artMenu" for="artFood" style="display:flex;align-items:center;gap:6px" hidden>Comida<select id="artFood" style="flex:1;background:#352037">${meals.map(option).join('')}</select></label>
      <div id="artTool" hidden>
       <label id="artMetal" for="artMaterial">Material<select id="artMaterial">${materials}</select></label>
       <button type="button" id="artWear" aria-pressed="false">Sin desgaste</button>
      </div>
      <div id="artTurn">
       <button type="button" id="artLeft" aria-label="Girar a la izquierda">◀</button>
       <span id="artDirection" aria-live="polite"></span>
       <button type="button" id="artRight" aria-label="Girar a la derecha">▶</button>
      </div>
      <button type="button" id="artEquip">Empuñar espada</button>
      <div class="artTools">
       <button type="button" id="artPack">Mochila</button>
       <button type="button" id="artEffects">Efectos</button>
       <button type="button" id="artLight">Luz</button>
       <button type="button" id="artScale">Escala</button>
       <button type="button" id="artBounds">Guías</button>
       <button type="button" id="artReference">Ver clásico</button>
      </div>
    </div>
   </div>
   <div class="artBottom"><span>Prueba visual · Sin cambios en la partida</span><button type="button" id="artExport">Exportar PNG</button></div>
  </div>`
}
