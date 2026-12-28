// El índice de cada reliquia identifica su dibujo, su capítulo y su lugar en la partida.
export const relicDefs=[
 {type:'camp',name:'Brújula rota',room:'Campamento',benefit:'+15 % de alcance del minimapa',
  hint:'Busca entre los enseres de los primeros exploradores.',
  chapter:'I · Antes de la oscuridad',
  story:'Cada noche, siete guardianes encendían las balizas del valle. La última vez, la aguja de la vigía dejó de señalar el norte y apuntó al suelo.'},
 {type:'store',name:'Pesa sellada',room:'Almacén minero',benefit:'+10 % de capacidad por pila',
  hint:'Sigue los rieles hasta las antiguas provisiones.',
  chapter:'II · El descubrimiento de la Ascua',
  story:'Una piedra roja llegó al almacén. Pesaba menos que una pluma, pero fundió el plato de la balanza. En el registro la llamaron Ascua.'},
 {type:'forge',name:'Martillo ceremonial',room:'Herrería',benefit:'−10 % de tiempo de fabricación',
  hint:'Busca el lugar donde se templaban los picos.',
  chapter:'III · La primera expedición',
  story:'Con siete golpes, la herrera marcó los cascos de la primera cuadrilla. Acordaron repetir la señal al encontrar el origen de la piedra.'},
 {type:'library',name:'Códice',room:'Biblioteca',benefit:'+10 % de puntos de conocimiento',
  hint:'Consulta los registros del capataz.',
  chapter:'IV · La desaparición de los mineros',
  story:'Llegaron seis golpes. Tras un largo silencio, el séptimo sonó bajo los pies del escriba. Cuando bajó a buscarlos, solo encontró los cascos.'},
 {type:'treasure',name:'Corona hundida',room:'Cámara del tesoro',benefit:'Mayor probabilidad de botín raro',
  hint:'Examina la cámara del cofre, incluso si ya lo vaciaste.',
  chapter:'V · El nacimiento del Guardián',
  story:'La vigía hundió su corona en la roca ardiente y juró proteger el valle. Al amanecer, un gigante de piedra custodiaba el paso.'},
 {type:'shrine',name:'Llama cautiva',room:'Santuario',benefit:'−15 % de consumo de iluminación',
  hint:'Busca el altar de los tres braseros.',
  chapter:'VI · El sello de las profundidades',
  story:'Los otros seis guardianes encerraron una chispa azul en una jaula de bronce. A su luz, los signos del muro se unieron y la galería quedó sellada.'},
 {type:'crystal',name:'Prisma',room:'Cámara de cristales',benefit:'+10 % de minerales extraídos',
  hint:'Sigue el resplandor de las geodas.',
  chapter:'VII · La Primera Llama',
  story:'Al cruzar el prisma, la chispa dibujó siete puntos sobre el pergamino. Más allá del último, entre montañas de ceniza, aún ardía la Primera Llama.'}
];

const relicIndex=i=>Number.isInteger(i)&&i>=0&&i<relicDefs.length;

export function relicState(z){
 if(!z.relics||typeof z.relics!=='object'||Array.isArray(z.relics))z.relics={};
 const s=z.relics;
 for(const k of ['found','unread','slots']){
  if(!Array.isArray(s[k]))s[k]=[];
  s[k].length=k==='slots'?3:relicDefs.length;
 }
 for(let i=0;i<s.found.length;i++){
  s.found[i]=s.found[i]===true;
  s.unread[i]=s.found[i]&&s.unread[i]===true;
 }
 for(let j=0;j<3;j++){
  const i=s.slots[j];
  if(!relicIndex(i)||!s.found[i]||s.slots.indexOf(i)!==j)s.slots[j]=null;
 }
 s.mapRead=s.mapRead===true&&s.found.every(Boolean);
 return s
}

export function discoverRelic(s,i){
 if(!relicIndex(i)||s.found[i])return false;
 s.found[i]=s.unread[i]=true;
 return true
}

export function equipRelic(s,slot,i){
 if(!Number.isInteger(slot)||slot<0||slot>=3)return 'Ranura inválida.';
 if(i!==null){
  if(!relicIndex(i)||!s.found[i])return 'Primero debes encontrar la reliquia.';
  const previous=s.slots.indexOf(i);
  if(previous>=0)s.slots[previous]=s.slots[slot]
 }
 s.slots[slot]=i;
 return ''
}

export function activeRelic(z,i){
 return relicIndex(i)&&z?.relics?.found?.[i]===true&&z.relics.slots.includes(i)
}
