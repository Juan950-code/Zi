import { settings } from './config.mjs';

// Each system owns its sprites and supplies its update and serialization handlers.
export function createEntities(){
  const systems=new Map();
  function register(type,update,serialize){
    if(systems.has(type))throw Error('Grupo duplicado: '+type);
    const members=new Map();
    systems.set(type,{members,update,serialize});
    return {
      add(uid,entity){
        if(members.has(uid))throw Error('Entidad duplicada: '+uid);
        members.set(uid,entity);
      },
      remove(uid){members.get(uid)?.graphic?.destroy();members.delete(uid)}
    };
  }
  function tick(delta,camera,player){
    const pad=settings.activeMargin;
    for(const {members,update} of systems.values())for(const e of members.values()){
      if(!e.traveling&&(e.x<camera.scrollX-pad||e.y<camera.scrollY-pad||
         e.x>camera.scrollX+camera.width+pad||e.y>camera.scrollY+camera.height+pad))continue;
      update(e,Math.min(delta,80)/1000,player);
    }
  }
  function snapshot(type){
    const s=systems.get(type);
    if(!s)return [];
    return Array.from(s.members,([uid,e])=>({...s.serialize(e),uid}));
  }
  return {register,tick,snapshot,count:()=>Array.from(systems.values()).reduce((sum,s)=>sum+s.members.size,0)};
}
