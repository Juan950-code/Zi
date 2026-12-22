export function createFauna(scene,entities,faunaState,depthFor){
 const kinds=[
  {id:'deer',name:'Ciervo',color:0xb8753d,light:0xe2ad69,size:1.05,shy:true},
  {id:'rabbit',name:'Conejo',color:0xd8c7a5,light:0xf4e7d1,size:.72,shy:true},
  {id:'squirrel',name:'Ardilla',color:0xb85c2c,light:0xe69a4e,size:.62,shy:true},
  {id:'frog',name:'Rana',color:0x65b94b,light:0xa1dc63,size:.58,shy:false},
  {id:'butterfly',name:'Mariposa',color:0xf1a6db,light:0xffe0a7,size:.48,shy:false}
 ];
 const spots=[[ 'deer',350,260],['deer',760,330],['rabbit',250,350],['rabbit',520,470],['squirrel',160,260],['squirrel',680,190],['frog',105,490],['frog',185,520],['butterfly',440,210],['butterfly',790,390]];
 const group=entities.register('wildlife',moveAnimal,a=>({id:a.id,x:a.x,y:a.y,dir:a.dir,energy:a.energy,wait:a.wait,phase:a.phase}));
 for(const [index,[id,x,y]] of spots.entries()){
  const uid=id+'-'+index;
  const k=kinds.find(v=>v.id===id),saved=faunaState.find(v=>v.uid===uid)??(faunaState[index]?.id===id&&!faunaState[index].uid?faunaState[index]:null);
  const g=scene.add.graphics();g.setDepth(depthFor(y));
  const s=k.size,px=(a)=>Math.round(a*s);
  g.fillStyle(0x174b32,.28).fillEllipse(0,px(2),px(24),px(7));
  g.fillStyle(k.color,1).fillRect(px(-9),px(-12),px(18),px(10));
  g.fillStyle(k.light,1).fillRect(px(-7),px(-11),px(9),px(3));
  g.fillStyle(k.color,1).fillRect(px(5),px(-16),px(8),px(8));
  if(id==='deer'){
   g.fillStyle(k.color,1).fillRect(px(8),px(-23),px(2),px(9)).fillRect(px(12),px(-23),px(2),px(9));
   g.fillStyle(k.light,1).fillRect(px(7),px(-25),px(2),px(5)).fillRect(px(13),px(-25),px(2),px(5));
  }else if(id==='rabbit'){
   g.fillStyle(k.light,1).fillRect(px(6),px(-26),px(3),px(11)).fillRect(px(11),px(-25),px(3),px(10));
   g.fillStyle(0xffffff,1).fillCircle(px(-10),px(-10),px(3));
  }else if(id==='squirrel'){
   g.lineStyle(px(4),k.color,1).strokeCircle(px(-12),px(-15),px(7));
  }else if(id==='frog'){
   g.fillStyle(k.light,1).fillCircle(px(6),px(-16),px(3)).fillCircle(px(12),px(-16),px(3));
  }else{
   g.fillStyle(k.light,1).fillEllipse(px(-8),px(-15),px(11),px(8)).fillEllipse(px(9),px(-15),px(11),px(8));
  }
  g.fillStyle(0x211322,1).fillRect(px(10),px(-13),px(2),px(2));
  const a={id,x:saved?saved.x:x,y:saved?saved.y:y,dir:saved?.dir??(Math.random()*Math.PI*2),energy:saved?.energy??1,wait:saved?.wait??Math.random()*2,graphic:g,kind:k,phase:saved?.phase??Math.random()*6};
  g.setPosition(a.x,a.y);group.add(uid,a);
 }
 function moveAnimal(a,dt,player){
  a.wait-=dt;a.phase+=dt*5;
  const d=Math.hypot(player.x-a.x,player.y-a.y);
  if(a.kind.shy&&d<105){a.dir=Math.atan2(a.y-player.y,a.x-player.x);a.wait=Math.min(a.wait,0)}
  if(a.wait<=0){
   const speed=a.kind.id==='deer'?35:a.kind.id==='rabbit'?29:a.kind.id==='squirrel'?24:a.kind.id==='frog'?12:18;
   const fleeing=a.kind.shy&&d<105;
   a.x+=Math.cos(a.dir)*speed*dt*(fleeing?2.3:1);
   a.y+=Math.sin(a.dir)*speed*dt*(fleeing?2.3:1);
   if(!fleeing&&Math.random()<dt*.8){a.dir+=(Math.random()-.5)*1.8;a.wait=.8+Math.random()*2.5}
   if(a.x<24||a.x>875||a.y<85||a.y>535){a.dir+=Math.PI;a.x=Math.max(24,Math.min(875,a.x));a.y=Math.max(85,Math.min(535,a.y));a.wait=.5}
  }
  const bob=Math.sin(a.phase)*(a.kind.id==='frog'||a.kind.id==='rabbit'?1.5:.6);
  a.graphic.setPosition(a.x,a.y+bob).setDepth(depthFor(a.y));
  a.graphic.setScale(Math.cos(a.phase*.35)<-.94?-.98:1,1);
 }
}
