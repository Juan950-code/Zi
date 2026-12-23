const diets={
 deer:['bush','fruit'],ember:['fruit','bush'],cow:['bush'],sheep:['bush'],
 rabbit:['bush','mushroom'],chicken:['bush','fruit'],squirrel:['fruit','tree'],
 boar:['mushroom','fruit'],butterfly:['bush','fruit']
};
const social=['deer','cow','sheep','chicken','wolf'];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function nearest(a,items,limit,accept){
 let best;
 for(const obj of items){
  if(obj===a||!accept(obj))continue;
  const d=distance(a,obj);
  if(d<limit){limit=d;best=obj}
 }
 return best;
}
function reachable(a,r){
 const {l,r:right,t,b}=a.box;
 return r.active&&r.x>=l&&r.x<=right&&r.y>=t&&r.y<=b;
}

// Decisions use the game clock. Foraging never spends the player's harvest.
export function decide(a,player,world,animals){
 const {id}=a,range=distance(a,player);
 const {hour,storm,resources,running,noise}=world;
 const guard=id==='wolf'||id==='boar';
 const face=(p,away=false)=>Math.atan2(p.y-a.y,p.x-a.x)+(away?Math.PI:0);
 const go=(state,mode,target,away=false)=>({state,mode,dir:target?face(target,away):a.dir});
 const startled=noise&&distance(a,noise)<215;
 const predator=!world.penAt?.(a)&&nearest(a,animals,145,o=>!o.down&&o.id==='wolf'&&['deer','rabbit','sheep','chicken','squirrel'].includes(id));
 if(predator)return go('escape',3,predator,true);
 if(guard&&range<118&&distance(a,a.origin)<125)return go('guard',2,player);
 if(!guard&&(startled||range<(running?136:60)))return go('escape',3,startled?noise:player,true);
 if(!guard&&range<(running?175:100))return go('alert',2,player);
 if(storm){
  const cover=nearest(a,resources,Infinity,r=>reachable(a,r)&&['tree','rock','bush'].includes(r.type))||a.origin;
  const sheltered=distance(a,cover)<(cover.type==='tree'?70:32);
  return go(sheltered?'sheltered':'shelter',sheltered?0:1,cover);
 }
 const nocturnal=['wolf','frog','ember'].includes(id);
 if(nocturnal?hour>=10&&hour<16:hour>=21||hour<5)return go('sleep',0);
 if(guard&&distance(a,a.origin)>110)return go('return',1,a.origin);
 if(a.energy<.44||a.state==='eat'&&a.energy<.98){
  const source=nearest(a,resources,270,r=>reachable(a,r)&&diets[id]?.includes(r.type));
  if(source&&distance(a,source)>(source.type==='tree'?70:28))return go('forage',1,source);
  // Grass, insects and small prey are ambient food in sectors without a matching node.
  return go('eat',0,source);
 }
 if(social.includes(id)){
  const peer=nearest(a,animals,460,o=>o.id===id&&reachable(a,{...o,active:true}));
  if(peer){
   if(distance(a,peer)<35)return go('space',1,peer,true);
   if(peer.uid<a.uid&&distance(a,peer)>68)return go('follow',1,peer);
   if(peer.uid<a.uid&&peer.mode===1)return {state:'herd',mode:1,dir:peer.dir};
  }
 }
 if(guard&&distance(a,a.origin)>65)return go('patrol',1,a.origin);
 return go(a.wait>0?'idle':'walk',a.wait>0?0:1);
}

export function updateEnergy(a,dt){
 const change=a.state==='eat'?.22:a.state==='sleep'?-.001:a.mode===3?-.024:-.012;
 a.energy=Math.min(1,Math.max(0,a.energy+dt*change));
}
