// Emblemas de sondeo, luz, orientación, taller, expedición y protección.
const synSeals=[
 '001111100/010000010/100000001/000111000/001000100/010000010/000010000/000111000/000010000',
 '000111000/001000100/011111110/010000010/010010010/010111010/010010010/011111110/001111100',
 '000010000/000111000/001010100/010010010/111111111/010010010/001010100/000111000/000010000',
 '000111000/001111100/010111110/000011111/000110010/001100000/011000000/110000000/100000000',
 '000010000/000111000/001101000/001001010/010001110/010010011/100100001/101000001/111111111',
 '111111111/100010001/100111001/101111101/101101101/010111010/010000010/001101100/000010000'
];
function synSeal(i){
 const path=synSeals[i].split('/').map((row,y)=>Array.from(row,(bit,x)=>bit==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');
 return '<svg aria-hidden="true" viewBox="0 0 9 9" shape-rendering="crispEdges"><path fill="currentColor" d="'+path+'"/></svg>'
}
export function synergyPanel(rows,index,icon,names){
 const r=rows[index],count=a=>a.have.filter(Boolean).length+'/'+a.keys.length;
 const selectors=rows.map((a,i)=>({a,i})).sort((u,v)=>Number(v.a.active)-Number(u.a.active)||Number(v.a.complete)-Number(u.a.complete)).map(({a,i})=>`<button type="button" data-syn="${i}" aria-pressed="${i===index}" class="${a.active?'syLive':''}">${synSeal(i)}<span>${a.name}</span><small>${a.active?'Activa':count(a)}</small></button>`).join('');
 const locs=r.keys.length===3?[[19,34],[50,23],[81,34]]:[[23,29],[77,29]];
 const links=locs.map(([x,y],i)=>`<line x1="${x}" y1="${y}" x2="50" y2="75" class="${r.have[i]?'syLit':''}"/>`).join('');
 const nodes=r.keys.map((k,i)=>`<span class="syNode ${r.have[i]?'syOn':''}" style="left:${locs[i][0]}%;top:${locs[i][1]}%">${icon(k)}</span>`).join('');
 const items=r.keys.map((k,i)=>`<div class="syPart">${icon(k)}<b>${names[k]||k}</b>${r.have[i]?'<small>En uso</small>':'<button data-missing="'+k+'">Ver receta</button>'}</div>`).join('');
 const status=r.active?'Activa':r.complete?'En espera':'Incompleta';
 return `<div class="syBook"><nav aria-label="Elegir sinergia">${selectors}</nav>
 <div class="sySpread"><div class="sySky" aria-hidden="true">
 <svg class="syLinks" preserveAspectRatio="none" viewBox="0 0 100 100">${links}</svg>${nodes}
 <span class="syNode syCore ${r.active?'syOn':''}">${synSeal(index)}</span></div>
 <div class="sySheet" aria-live="polite"><div class="syTitle"><strong>${r.name}</strong><small class="${r.active?'syLive':''}">${status}</small></div>
 ${items}<div class="syEffect">${r.effect}</div><div class="syRule">${r.condition||''}</div></div></div>
 <div class="syFoot"><button type="button" data-back-kit>Volver al equipo</button>
 <span>${r.found?'Descubierta':'Por descubrir'} · ${rows.filter(a=>a.found).length}/${rows.length}</span></div></div>`
}
