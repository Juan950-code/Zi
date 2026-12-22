export const favorites={
 deer:['Ciervo','apple'],ember:['Ciervo de Ascua','grill6'],rabbit:['Conejo','berries'],
 cow:['Vaca','fiber'],sheep:['Oveja','fiber'],chicken:['Gallina','seed'],
 squirrel:['Ardilla','seed'],frog:['Rana','worm'],butterfly:['Mariposa','berries'],
 wolf:['Lobo','grill0'],boar:['Jabalí','mushroom']
};
export const visits=id=>id==='ember'?5:3;
export const stage=(p,t)=>p.born==null||t-p.born>=300?2:t-p.born>=120?1:0;
export function care(p,t){
 const dt=Math.max(0,t-p.updated);
 p.updated=t;
 p.full=Math.max(0,p.full-dt/9);
 p.joy=Math.max(0,p.joy-dt*(p.full<20?.16:.025));
 p.health=Math.min(100,Math.max(20,p.health+dt*(p.full<10?-.09:p.full>65?.06:0)));
}
export function feed(p,t,pay){
 if(t<p.next||(!p.tame&&!p.away))return false;
 if(!pay({[favorites[p.id][1]]:1}))return false;
 care(p,t);
 p.full=Math.min(100,p.full+45);p.health=Math.min(100,p.health+12);p.joy=Math.min(100,p.joy+22);
 p.away=false;
 if(!p.tame&&++p.trust>=visits(p.id)){p.tame=true;p.home={x:p.x,y:p.y};p.order='wait'}
 p.next=t+(p.tame?8:15);
 return true;
}
export function bond(a,t){
 return {uid:a.uid,id:a.id,x:a.x,y:a.y,home:{x:a.x,y:a.y},name:'',trust:0,tame:false,away:true,
  full:55,health:100,joy:40,updated:t,next:0,breedAt:0,parents:[]};
}
export function compatible(p,q,t){
 return p.uid!==q.uid&&p.id===q.id&&p.id!=='ember'&&[p,q].every(v=>
  v.tame&&stage(v,t)===2&&v.breedAt<=t&&v.health>=70&&v.joy>=60&&v.full>=60)
  &&Math.hypot(p.x-q.x,p.y-q.y)<=135
  &&!p.parents.includes(q.uid)&&!q.parents.includes(p.uid)&&!p.parents.some(k=>q.parents.includes(k));
}
export function breed(p,q,t,uid,pay){
 if(!compatible(p,q,t)||!pay({[favorites[p.id][1]]:2}))return null;
 for(const v of [p,q]){v.full-=20;v.breedAt=t+300}
 return {...bond({uid,id:p.id,x:p.x,y:p.y},t),born:t,parents:[p.uid,q.uid],trust:visits(p.id),
  order:'wait',tame:true,joy:90,full:95};
}
