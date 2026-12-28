// Keep the 56-column stride of stored lamps, map pins and explored tiles.
// Carve only previously solid ground. The scene owns the three removable walls.
export function addPassages(plan,level,floor,seed){
 const {grid,rooms,w}=plan;
 const dig=(x,y,cells)=>{
  if(!grid[y][x]){
   grid[y][x]=1;
   cells?.push(y*w+x);
  }
 };
 const rect=(left,top,right,bottom,cells)=>{
  for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++)dig(i,j,cells)
 };
 const solid=(left,top,right,bottom)=>{
  for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++)if(grid[j][i])return false;
  return true
 };
 // Seek intact stone between the columns. Keep a continuous one-tile border
 // so the original corridors cannot enter a hidden room through its sides.
 const annex=(axis,side)=>{
  let best,score=-Infinity;
  for(let r=3;r>=1;r--)for(let h=5;h>=2;h--){
   for(let y=22;y>=14;y--)for(let x=axis-4;x<=axis+4;x++){
    const value=Math.min(h,4)*20+r*10+h-Math.abs(axis-x)-Math.abs(y-21);
    if(value<=score||!solid(x-r-1,y-h-1,x+r+1,y))continue;
    best={x,y,r,h};score=value
   }
  }
  if(!best)throw Error('No hay espacio para la cámara '+axis+' · '+seed);
  const {x,y,r,h}=best,cells=[];
  rect(x-r,y-h,x+r,y-1,cells);
  rect(x-1,y,x+1,y,cells);
  // Join the original vertical corridor from below the threshold.
  const target=rooms[side],j=Math.min(y+2,target.y);
  rect(x-1,y+1,x+1,j+1);
  rect(Math.min(target.x,x),j-1,Math.max(target.x,x),j+1);
  rect(target.x-1,j,target.x+1,target.y);
  return {x,y,tx:x,ty:y-Math.max(2,h-2),cells}
 };
 const west=annex(18,0),east=annex(36,4);
 // Stagger the two approaches so no new tile skirts the blocked row.
 const left=rooms[1],right=rooms[4];
 let gate;
 for(const y of [31,32,33,30,29,28,27,26])if(!gate)for(const x of [36,35,37,34,38,33,39,32,40]){
  if(!solid(x-2,y,x+2,y))continue;
  if(y<33&&!solid(x-2,y-2,x+2,y+1))continue;
  const cells=[];
  rect(x-1,y,x+1,y,cells);
  rect(left.x-1,left.y,left.x+1,y+1);
  rect(left.x,y+1,x+1,Math.min(34,y+3));
  rect(x-1,y-2,right.x,y-1,cells);
  rect(right.x-1,Math.min(right.y,y-1),right.x+1,Math.max(right.y,y-1),cells);
  gate={x,y,tx:right.x,ty:right.y,cells};
  break
 }
 if(!gate)throw Error('No hay espacio para el atajo · '+seed);
 return ((seed^level^floor)&1)?[gate,west,east]:[gate,east,west]
}
