export function setupDebug(scene,info){
  if(!new URLSearchParams(location.search).has('debug'))return;
  const panel=document.createElement('pre');
  panel.id='diagnostics';
  document.body.append(panel);
  const boxes=scene.add.graphics().setDepth(950);
  let visible=true;
  window.addEventListener('keydown',e=>{
    if(e.code==='F3'){e.preventDefault();visible=!visible;panel.hidden=!visible;boxes.clear()}
  });
  scene.events.on('postupdate',()=>{
    if(!visible)return;
    const {player,entities,sites,farm,farmBox,footprint,zones,slot}=info();
    const {x,y,width,height}=player.body;
    boxes.clear().lineStyle(1,0x67fffa).strokeRect(x,y,width,height);
    for(const site of sites){
      const b=footprint(site);
      boxes.lineStyle(1,0xffab4f).strokeRect(b.x,b.y,b.w,b.h);
    }
    for(const p of farm){const b=farmBox(p);boxes.lineStyle(1,p.open?0x8df58d:0xf27668).strokeRect(b.x,b.y,b.w,b.h)}
    const line='F3  ·  '+Math.round(scene.game.loop.actualFps)+' FPS  ·  '+Math.round(player.x)+', '+Math.round(player.y)+'  ·  Sectores '+zones.size+'  ·  Entidades '+entities.count()+'  ·  Partida '+slot;
    if(panel.textContent!==line)panel.textContent=line;
  });
}
