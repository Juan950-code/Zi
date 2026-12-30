// La coordinación conecta los controles con los mismos fotogramas que usa Phaser.
export function pilotHTML(){
 const tabs=[['hero','Personaje'],['sword','Espada'],['tree','Árbol'],['chest','Cofre'],['workbench','Mesa']];
 return `<div class="artLab">
   <nav aria-label="Diseños del piloto">${tabs.map(([k,name])=>`<button type="button" data-art="${k}" aria-pressed="${k==='hero'}"><i aria-hidden="true" class="px px-${k}"></i>${name}</button>`).join('')}</nav>
   <div class="artSpread">
    <div class="artScreen">
     <div class="artBorder"><canvas id="artStage" width="384" height="240" aria-label="Escena de prueba del diseño seleccionado"></canvas></div>
     <div class="artTimeline">
      <button type="button" id="artPrev" aria-label="Fotograma anterior" title="Fotograma anterior">−</button>
      <button type="button" id="artPlay">Pausa</button>
      <button type="button" id="artNext" aria-label="Fotograma siguiente" title="Fotograma siguiente">+</button>
      <input id="artScrub" type="range" min="0" max="7" step="1" value="0" aria-label="Elegir fotograma">
     </div>
    </div>
    <div class="artSpec">
      <div class="artHero"><strong id="artName" aria-live="polite">Personaje</strong><span id="artSize"></span></div>
      <dl>
       <div><dt>Fotograma</dt><dd id="artFrame"></dd></div>
       <div><dt>Duración</dt><dd id="artDuration"></dd></div>
       <div><dt>Pivote</dt><dd id="artPivot"></dd></div>
      </dl>
      <label id="artMove" for="artAction">Acción<select id="artAction">
       <option value="idle">Reposo</option><option value="walk">Caminar</option>
       <option value="run">Correr</option><option value="attack">Atacar</option>
       <option value="gather">Recoger a mano</option><option value="chop">Talar con hacha</option>
       <option value="mine">Picar roca</option>
      </select></label>
      <div id="artTurn">
       <button type="button" id="artLeft" aria-label="Girar a la izquierda">◀</button>
       <span id="artDirection" aria-live="polite"></span>
       <button type="button" id="artRight" aria-label="Girar a la derecha">▶</button>
      </div>
      <button type="button" id="artEquip">Empuñar espada</button>
      <div class="artTools">
       <button type="button" id="artLight">Luz</button>
       <button type="button" id="artScale">Escala</button>
       <button type="button" id="artBounds">Guías</button>
       <button type="button" id="artReference">Ver clásico</button>
      </div>
    </div>
   </div>
   <div class="artBottom"><span>Vista de prueba · Sin cambios en la partida</span><button type="button" id="artExport">Exportar PNG</button></div>
  </div>`
}
