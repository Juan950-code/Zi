// Índices persistentes. Cada grupo de tres corresponde a un soporte A, B o C.
// Los costes son de consulta. El aprendizaje nunca descuenta materiales.
export const planDefs=[
 {name:'Farol de mina',benefit:'50 min de luz con mayor alcance.',station:'smithy',time:25,cost:{ironBar:3,coal:2,wax:2}},
 {name:'Botas de explorador',benefit:'+12 % de velocidad en minas.',station:'tannery',time:20,cost:{leather:4,rope:2,rivets:4}},
 {name:'Guantes de excavación',benefit:'−15 % de desgaste de herramientas.',station:'tannery',time:25,cost:{leather:3,plate:2}},
 {name:'Pico de sondeo',benefit:'Detecta minerales cercanos con pulsaciones.',station:'anvil',time:40,cost:{steelBar:3,wood:2,emberGem:1}},
 {name:'Martillo reforzado',benefit:'−20 % de coste de reparación.',station:'anvil',time:35,cost:{steelBar:3,wood:2,rivets:4}},
 {name:'Cofre reforzado',benefit:'30 espacios de almacenamiento.',station:'bench',time:45,cost:{wood:20,plate:4,rivets:8}},
 {name:'Brújula minera',benefit:'Orienta hacia salas cercanas sin explorar.',station:'jeweler',time:45,cost:{copperBar:2,silverBar:2,emberGem:1}},
 {name:'Amuleto de Ascua rúnico',benefit:'−30 % de daño de fuego.',station:'emberForge',time:60,cost:{charm:1,obsidian:3,goldBar:2,emberCore:1}},
 {name:'Mochila de expedición',benefit:'Amplía la mochila a 45 espacios.',station:'tannery',time:75,cost:{leather:8,rope:4,emberCore:2},requiresPack:4}
];

const validPlanIndex=i=>Number.isInteger(i)&&i>=0&&i<planDefs.length;
export function normalizePlans(raw){
 const learned=planDefs.map((_,i)=>raw?.learned?.[i]===true);
 const counts=planDefs.map((_,i)=>{
  const n=raw?.counts?.[i];
  return Number.isSafeInteger(n)&&n>0?n:0;
 });
 const favorites=planDefs.map((_,i)=>raw?.favorites?.[i]===true&&(learned[i]||counts[i]>0));
 const tracked=validPlanIndex(raw?.tracked)&&learned[raw.tracked]?raw.tracked:-1;
 const sources=Object.fromEntries(Object.entries(raw?.sources??{}).filter(([,i])=>validPlanIndex(i)));
 return {counts,learned,favorites,tracked,sources};
}

// Una oportunidad por origen, independiente del botín normal de la sala.
// Muestreo sin reemplazo hasta descubrir el grupo completo, incluso sin estudiar.
export function findPlan(state,tier,source,rng=Math.random){
 if(!Number.isInteger(tier)||tier<0||tier>2||typeof source!=='string'||!source)return -1;
 const key='plan:'+source;
 if(Object.hasOwn(state.sources,key))return -1;
 const all=[3*tier,3*tier+1,3*tier+2];
 const missing=all.filter(i=>!state.learned[i]&&!state.counts[i]);
 const pool=missing.length?missing:all;
 const index=pool[Math.floor(rng()*pool.length)];
 if(!validPlanIndex(index))return -1;
 state.sources[key]=index;
 state.counts[index]++;
 return index;
}

export function learnPlan(state,i){
 if(!validPlanIndex(i)||state.learned[i]||!state.counts[i])return false;
 state.counts[i]--;
 state.learned[i]=true;
 return true;
}

export function recyclePlan(state,i){
 if(!validPlanIndex(i)||!state.learned[i]||!state.counts[i])return false;
 state.counts[i]--;
 return true;
}

export const expeditionKeys=['mineLamp','explorerBoots','digGloves','sonarPick','heavyHammer','reinforcedChest','mineCompass','runeCharm','expeditionPack'];
export function registerExpedition(product,jobs,baseSpeed){
 for(const [i,k] of expeditionKeys.entries()){
  const d=planDefs[i];
  delete product[k];
  jobs[k]=[d.name,d.station,d.cost,1,d.time*(d.station==='emberForge'?2:baseSpeed),null,-1];
 }
}
