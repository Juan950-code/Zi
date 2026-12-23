// Index centers once per structural edit. Queries expand by the largest footprint.
export function spatialIndex(items,size=128){
 const columns=new Map();
 for(const item of items){
  const x=Math.floor(item.x/size),y=Math.floor(item.y/size);
  if(!columns.has(x))columns.set(x,new Map());
  const column=columns.get(x);
  if(!column.has(y))column.set(y,[]);
  column.get(y).push(item);
 }
 return (left,top,right,bottom)=>{
  const matches=[];
  for(let x=Math.floor(left/size);x<=Math.floor(right/size);x++){
   const column=columns.get(x);if(!column)continue;
   for(let y=Math.floor(top/size);y<=Math.floor(bottom/size);y++){
    const bucket=column.get(y);if(!bucket)continue;
    for(const p of bucket)if(p.x>=left&&p.x<=right&&p.y>=top&&p.y<=bottom)matches.push(p);
   }
  }
  return matches;
 };
}

// Segment against an expanded rectangle. Catches narrow rails even at low FPS.
export function crosses(a,b,box,radius=0){
 let lo=0,hi=1;
 for(const axis of ['x','y']){
  const v=b[axis]-a[axis],min=box[axis]-radius,max=box[axis]+box[axis==='x'?'w':'h']+radius;
  if(!v){if(a[axis]<min||a[axis]>max)return false;continue}
  const p=(min-a[axis])/v,q=(max-a[axis])/v;
  lo=Math.max(lo,Math.min(p,q));hi=Math.min(hi,Math.max(p,q));
  if(lo>hi)return false;
 }
 return true;
}
export function segmentBlocked(query,a,b,radius=0){
 const pad=48+radius;
 const near=query(Math.min(a.x,b.x)-pad,Math.min(a.y,b.y)-pad,Math.max(a.x,b.x)+pad,Math.max(a.y,b.y)+pad);
 return near.some(w=>crosses(a,b,w.box,radius));
}
