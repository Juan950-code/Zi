// El controlador del juego es dueño de las transferencias y del guardado.
export function treasureUI({kind,title,items,bag,capacity,icon,name,take,close,modal,rarities,colors,slots=15}){
 let quick=kind<2, selected=quick?-1:items.findIndex(o=>o.n>0), amount=1;
 const symbols=['I','II','III','IV','V','VI'];
 const cell=(id,n)=>icon(id)+'<b>×'+n+'</b>';
 const label=o=>name(o.id)+' · '+rarities[o.r]+' · '+o.n;
 const cap=()=>typeof capacity==='function'?capacity():capacity;
 modal(title,'<div id="vault-ui" role="dialog" aria-labelledby="modal-title"><div id="vault-panels"></div><div id="vault-msg" role="status"></div></div>');
 const root=document.getElementById('vault-ui'),panels=root.firstChild;
 const focus=selector=>root.querySelector(selector)?.focus({preventScroll:true});
 function contents(){
  const source=typeof slots==='function'?slots():slots;
  const cells=Array.isArray(source)?source:Object.entries(bag).filter(([,n])=>n>0).map(([k,n])=>({k,n}));
  const size=Array.isArray(source)?source.length:Math.max(source,cells.length);
  return Array.from({length:size},(_,i)=>{
   const o=cells[i];
   return o?'<span class="vt-cell" title="'+name(o.k)+' ×'+o.n+'" role="img" aria-label="'+name(o.k)+' ×'+o.n+'">'+cell(o.k,o.n)+'</span>':'<span class="vt-cell" aria-hidden="true"></span>';
  }).join('');
 }
 function draw(){
  root.className=quick?'vt-quick':'vt-full';
  const o=items[selected];
  const loot=items.map((x,i)=>x.n>0?
   '<button type="button" class="vt-cell" style="--tier:'+colors[x.r]+'" data-vault-item="'+i+'" title="'+label(x)+'" aria-label="'+label(x)+'" aria-pressed="'+(selected===i)+'"><small>'+symbols[x.r]+'</small>'+cell(x.id,x.n)+'</button>':'').join('');
  const details=o?'<div class="vt-inspect" style="--tier:'+colors[o.r]+'"><div class="vt-sample">'+icon(o.id)+'</div><div><strong>'+name(o.id)+'</strong><span class="vt-rarity">'+symbols[o.r]+' · '+rarities[o.r]+'</span></div></div>'+
    '<div class="vt-quantity"><button id="vault-less" aria-label="Disminuir cantidad">−</button><output>'+amount+' / '+o.n+'</output><button id="vault-more" aria-label="Aumentar cantidad">+</button></div>'+
    '<button id="vault-take">Recoger ×'+amount+'</button>':'';
  panels.innerHTML='<div class="vt-loot"><div class="vt-head">'+(quick?'Vista rápida':'Cofre')+'</div><div class="vt-objects">'+loot+'</div>'+details+
   '<button class="green" id="vault-all">Recoger todo</button>'+(quick?'<button id="vault-expand">Ver mochila · '+cap()+'</button>':'')+'</div>'+
   (quick?'':'<div class="vt-bag"><div class="vt-head">'+icon('bag')+' Mochila <small>'+cap()+'</small></div><div class="vt-grid">'+contents()+'</div></div>');
 }
 function collect(all){
  const expected=all?items.reduce((n,x)=>n+x.n,0):amount;
  const moved=take(all?-1:selected,expected);
  if(!items.some(x=>x.n>0)){root.inert=true;close();return}
  root.lastChild.textContent=moved<expected?'Mochila llena · El resto sigue en el cofre':'Recogido ×'+moved;
  if(!quick&&!items[selected]?.n)selected=items.findIndex(x=>x.n>0);
  amount=1;
  draw();
  focus(all?'#vault-all':'#vault-take');
 }
 root.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(!b||root.inert)return;
  if(b.id==='vault-all'||b.id==='vault-take')return collect(b.id==='vault-all');
  if(b.id==='vault-expand'||b.hasAttribute('data-vault-item')){
   selected=b.id==='vault-expand'?items.findIndex(x=>x.n>0):Number(b.dataset.vaultItem);
   quick=false;amount=1;
   draw();focus('[data-vault-item="'+selected+'"]');
  }else if(b.id==='vault-more'||b.id==='vault-less'){
   amount=Math.min(items[selected].n,Math.max(1,amount+(b.id==='vault-more'?1:-1)));
   root.querySelector('output').textContent=amount+' / '+items[selected].n;
   root.querySelector('#vault-take').textContent='Recoger ×'+amount;
  }
 });
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.stopPropagation();close();return}
  if(e.key==='Tab'){
   const buttons=[...root.querySelectorAll('button')];
   if((e.shiftKey&&e.target===buttons[0])||(!e.shiftKey&&e.target===buttons.at(-1))){
    e.preventDefault();document.getElementById('close').focus();
   }
  }
  if(e.key===' '||e.key==='Enter')e.stopPropagation();
 });
 draw();
 focus(quick?'#vault-all':'[data-vault-item]');
}
