// All positions use the same world coordinates as the player's feet.
export function sanctuaryState(z){
 if(z.sanctuary?.expanded)return z.sanctuary;
 const old=z.sanctuary;
 let x=old?.x||3220,y=350;
 const occupied=[...z.farm,...z.sites,...(old?[]:z.floor)];
 while(occupied.some(p=>Math.abs(p.x-x)<500&&Math.abs(p.y-y)<315))x+=2700;
 const cleared=z.combat.fallen.warden===-1||!!z.combat.kills.warden;
 return z.sanctuary={x,y,expanded:true,found:old?.found||false,stage:old?.stage||(cleared?'claimed':'quiet')};
}
export function reserved(s,b){
 return b.x<s.x+450&&b.x+b.w>s.x-450&&b.y<s.y+210&&b.y+b.h>s.y-350;
}
export function arenaInside(s,p){
 return ((p.x-s.x)/392)**2+((p.y-s.y)/193)**2<1;
}
export function nearAltar(s,p){
 return Math.abs(p.x-s.x)<57&&p.y>=s.y-129&&p.y<s.y-75;
}
export function shrineWalls(s){
 const out=[];
 function box(x,y,w,h){out.push({x:s.x+x-w/2,y:s.y+y-h/2,w,h})}
 box(0,-182,210,104);
 for(let i=0;i<112;i++){
  const t=i*Math.PI/56,x=Math.round(379*Math.cos(t)),y=Math.round(186*Math.sin(t));
  if(y>0&&Math.abs(x)<82)continue;
  box(x,y,29,22);
 }
 for(const sign of [-1,1]){
  box(sign*408,0,58,172);
  box(sign*156,-147,55,34);
  box(sign*98,184,48,28);
 }
 return out;
}
export function changeStage(s,from,to){
 const next={quiet:'calling',calling:'battle',battle:'reward',reward:'claimed'};
 if(s.stage!==from||next[from]!==to)return false;
 s.stage=to;return true;
}

// A claimed chest is the permanent checkpoint for all subsequent challenges.
export function recall(z){
 const s=z.sanctuary,c=z.combat;
 if(s.stage!=='claimed')return false;
 c.kills.warden=Math.max(1,c.kills.warden||0);
 delete c.fallen.warden;
 delete c.life.warden;
 s.rematch=true;
 s.stage='calling';
 return true;
}
export function retreat(z){
 const s=z.sanctuary;
 if(!['battle','calling'].includes(s.stage))return false;
 s.stage=s.rematch?'claimed':'quiet';
 if(s.rematch)z.combat.fallen.warden=-1;
 delete z.combat.life.warden;
 return true;
}
export function altarLoot(s,first){
 const loot={cinderShard:ranks[s.rank]?.loot??first.cinderShard};
 return s.rematch?loot:{...first,...loot};
}

export const ranks=[
 {name:'Fácil',base:500,step:100,loot:5,color:'#8fdbbc'},
 {name:'Normal',base:750,step:150,loot:8,color:'#ffc66a'},
 {name:'Difícil',base:1000,step:200,loot:12,color:'#ff8756'},
 {name:'Extrema',base:1500,step:300,loot:18,color:'#ed9bff'}
];
export function prepareRanks(z){
 const s=z.sanctuary;
 if(s.wins)return;
 s.wins=[0,0,0,0];s.legacyWins=z.combat.kills.warden||0;
 s.rank=1;
 if(['battle','calling','reward'].includes(s.stage)){
  s.maximum=280;s.legacyBattle=true;
 }
}
export function nextHealth(s,i){
 const r=ranks[i];
 return r.base+Math.min(5,s.wins[i])*r.step;
}
export function summonRank(z,i){
 const s=z.sanctuary;
 if(!Number.isInteger(i)||!ranks[i]||!['quiet','claimed'].includes(s.stage))return false;
 if(s.stage==='claimed')recall(z);
 else changeStage(s,'quiet','calling');
 delete z.combat.life.warden;
 delete z.combat.fallen.warden;
 s.legacyBattle=false;s.rank=i;s.maximum=nextHealth(s,i);
 return true;
}
export function rankVictory(s){
 if(!changeStage(s,'battle','reward'))return false;
 if(s.legacyBattle)s.legacyWins++;
 else s.wins[s.rank]++;
 return true;
}
