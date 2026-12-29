export const chestDyes=[['Ámbar',0xffb847],['Verde',0x7fea94],['Azul',0x64d9fc],['Violeta',0xcd94ff],['Rojo',0xfd6954]];
export const chestDye=s=>chestDyes[s.dye]||chestDyes[0];
export function exchangeChest(s,bag,insert){
 if(s.k!=='chest'||s.fixed||s.slots.length>30)return false;
 const index=bag.findIndex(o=>o?.k==='reinforcedChest'&&!o.favorite&&o.n>0);
 if(index<0)return false;
 const trial=bag.map(o=>o&&{...o});
 if(!--trial[index].n)trial[index]=null;
 if(insert(trial,{k:'chest',n:1,life:0}))return false;
 bag.splice(0,bag.length,...trial);
 s.k='reinforcedChest';
 while(s.slots.length<30)s.slots.push(null);
 return true
}
export function arrangeStorage(a,locked,compare,insert){
 const indices=a.map((_,i)=>i).filter(i=>!locked(i));
 const all=indices.map(i=>a[i]).filter(Boolean).sort(compare);
 const trial=indices.map(()=>null);
 const result=all.some(o=>insert(trial,{...o}))?all:trial;
 result.sort((a,b)=>!a||!b?Number(!a)-Number(!b):compare(a,b));
 indices.forEach((i,j)=>a[i]=result[j]||null)
}
// Los movimientos masivos respetan la capacidad real y no desplazan favoritos.
export function storageSweep(from,to,insert,similar=false){
 const kinds=new Set(to.filter(Boolean).map(o=>o.k));
 let moved=0,left=0,protectedCount=0;
 from.forEach((o,i)=>{
  if(!o||o.worn||similar&&!kinds.has(o.k))return;
  if(o.favorite){protectedCount++;return}
  const n=insert(to,{...o});
  moved+=o.n-n;
  if(n){o.n=n;left+=n}else from[i]=null
 });
 return {moved,left,protectedCount}
}

export function storageUI({s,z,icon,page,B,grid,bindGrid,move,sortBag,persist,take,insert,refresh}){
 const bag=z.slots,box=s.slots;
 const clean=name=>String(name||'').replace(/[^\p{L}\d _-]/gu,'').trim().slice(0,20)||'Cofre reforzado';
 const count=a=>a.filter(Boolean).length+'/'+a.length;
 const render=(status='',animate=false)=>{
  const view=msg=>{persist();refresh();render(msg)};
  const sweep=deposit=>{
   const {moved,left,protectedCount}=deposit?storageSweep(bag,box,insert,true):storageSweep(box,bag,insert);
   view((moved?'Unidades transferidas · '+moved:'Sin transferencias')+
    (left?' · Sin espacio para '+left:'')+(protectedCount?' · Pilas protegidas · '+protectedCount:''))
  };
  const title='<span class="steelLid'+(animate?' opening':'')+'">'+icon('reinforcedChest')+icon('reinforcedOpen')+'</span>'+clean(s.name);
  const pane=(label,slots,id)=>'<section><h3>'+label+' <b>'+count(slots)+'</b></h3>'+grid(slots,id)+'</section>';
  page(title,'<div class="steelStorage"><div class="steelPanes">'+pane('Mochila',bag,'left')+pane('Cofre',box,'right')+'</div>'+
   '<div class="steelActions">'+B('Depositar similares',()=>sweep(true),'green')+B('Retirar todo',()=>sweep(false),'',!box.some(Boolean))+
   ['Categoría','Cantidad','Rareza'].map((mode,i)=>B(mode,()=>{sortBag(box,i);view('Ordenado por '+mode.toLowerCase())})).join('')+
   B('<span style="color:#'+chestDye(s)[1].toString(16)+'">◆</span> '+chestDye(s)[0],()=>{s.dye=(chestDyes.indexOf(chestDye(s))+1)%chestDyes.length;view('Color · '+chestDye(s)[0])})+
   B('Renombrar',()=>{const n=prompt('Nombre del cofre',s.name);if(n?.trim()){s.name=clean(n);view('Nombre guardado')}})+
   B('Desmontar',()=>take(s),'',s.fixed||box.some(Boolean))+'</div>'+
   '<div role="status">'+(status||'Los favoritos quedan fuera de las transferencias automáticas.')+'</div>'+
   '<small>Clic para transferir · Arrastra para intercambiar · Clic derecho para marcar o quitar favorito</small></div>');
  const bind=(id,a,b)=>bindGrid(id,a,(i,e)=>{
   const o=a[i];if(!o)return;
   if(e?.type==='contextmenu'){o.favorite=!o.favorite;view(o.favorite?'Favorito protegido':'Protección retirada');return}
   move(a,i,b);view(a[i]?'Falta espacio en el destino':'Transferencia completada')
  },()=>render());
  bind('left',bag,box);bind('right',box,bag)
 };
 render('',true)
}
