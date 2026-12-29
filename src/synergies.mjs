const synergyDefs=[
 ['miner','Minero experto',['sonarPick','digGloves'],'Sondeo · 13 s de recarga y 1,7 de desgaste','Al sondear'],
 ['night','Explorador nocturno',['mineLamp','explorerBoots'],'−10 % de consumo del farol','Con el farol encendido'],
 ['seeker','Buscador ancestral',['mineCompass','mineLamp'],'Señal reforzada · mismo alcance de 4,5 casillas','En minas con luz'],
 ['smith','Maestro artesano',['heavyHammer','digGloves'],'+20 % de velocidad de reparación en total','Al encargar una reparación'],
 ['depth','Expedición profunda',['expeditionPack','explorerBoots','mineCompass'],'−10 % de hambre · −23,5 % al correr en total','En minas'],
 ['ember','Protección de Ascua',['runeCharm','cape'],'37 % de resistencia total al fuego','Ante daño de fuego']
];
export function synergyRows(keys,pack,compass,lit,underground,history=[]){
 const equipped=new Set(keys);
 if(pack)equipped.add('expeditionPack');
 if(compass)equipped.add('mineCompass');
 return synergyDefs.map(([id,name,items,effect,condition])=>{
  const have=items.map(k=>equipped.has(k)),complete=have.every(Boolean);
  const active=complete&&(!items.includes('mineLamp')||!!lit)&&(!['depth','seeker'].includes(id)||underground);
  return {id,name,keys:items,have,complete,active,effect,condition,found:Array.isArray(history)&&history.includes(id)}
 })
}
export function discoverSets(z,rows){
 const fresh=rows.filter(r=>r.active&&!r.found);
 if(fresh.length)z.synergyHistory=[...new Set([...(Array.isArray(z.synergyHistory)?z.synergyHistory:[]),...fresh.map(r=>r.id)])];
 return fresh
}
export const depthFactor=(boots,deep,running)=>boots?(running?.85:1)*(deep?.9:1):1;
export const lampFactor=(isMineLamp,boots)=>isMineLamp&&boots?.9:1;
