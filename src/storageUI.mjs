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

export function storageUI({s,z,icon,page,B,grid,bindGrid,move,sortBag,persist,take,insert}){
 const bag=z.slots,box=s.slots;
 const clean=name=>String(name||'').replace(/[^\p{L}\d _-]/gu,'').trim().slice(0,20)||'Cofre reforzado';
 const count=a=>a.filter(Boolean).length+'/'+a.length;
 const render=(status='',animate=false)=>{
  const view=msg=>{persist();render(msg)};
  const sweep=deposit=>{
   const {moved,left,protectedCount}=deposit?storageSweep(bag,box,insert,true):storageSweep(box,bag,insert);
   view((moved?'Unidades transferidas · '+moved:'Sin transferencias')+
    (left?' · Sin espacio para '+left:'')+(protectedCount?' · Pilas protegidas · '+protectedCount:''))
  };
  const title='<span class="steelLid'+(animate?' opening':'')+'">'+icon('reinforcedChest')+icon('reinforcedOpen')+'</span>'+clean(s.name);
  const pane=(label,slots,id)=>'<section><h3>'+label+' <b>'+count(slots)+'</b></h3>'+grid(slots,id)+'</section>';
  page(title,'<div class="steelStorage"><div class="steelPanes">'+pane('Mochila',bag,'left')+pane('Cofre',box,'right')+'</div>'+
   '<div class="steelActions">'+B('Depositar similares',()=>sweep(true),'green')+B('Retirar todo',()=>sweep(false),'',!box.some(Boolean))+
   B('Ordenar',()=>{sortBag(box);view('Cofre ordenado')})+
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
