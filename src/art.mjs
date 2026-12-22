import { siteSize,species,tackle } from './config.mjs';
export function initArt(sheet,itemArt,names){
const frames={
 wood:[1230,187,71,70],stone:[1338,193,68,63],fiber:[1436,190,82,65],
 berries:[1542,184,76,68],axe:[1230,292,84,81],
 heart:[40,33,52,52],empty:[250,33,53,52],food:[40,88,52,53],sun:[364,24,66,66],
 bag:[1190,71,111,93],star:[1056,634,59,60],craft:[481,633,59,57],
 tree:[839,104,176,199],oak:[291,269,159,188],hero:[653,331,82,117],rock:[384,118,103,78]
};
const drawings={
 apple:'......#..gg.|.....#gggg#.|.....#gg#...|..###b###...|.#rrr#rrr#..|#rwwrrrrrr#.|#rwrroorrr#.|#rrrroorrd#.|#orrrrrrro#.|.#oorrrro#..|..#oo#oo#...|...##.##....',
 mushroom:'............|....####....|..##yyyy##..|.#yywwyyyy#.|.#ywyyyyww#.|#yyyyyyyyyy#|#bbbbbbbbbb#|.###wwws###.|...#wwss#...|...#wwss#...|....####....|............',
 roast:'..w.....w...|...w...w....|.....##.....|..###bb###..|.#byyybbbb#.|#ybybbbyybb#|#bbbbbbbbbb#|.###yyyb###.|...#yybb#...|...#bbbb#...|....####....|............',
 pickaxe:'....###....|..##wws##..|.#wwssddw#.|..###sd#sw#|....#b#.#s#|...#yb#..#d|..#yb#....#|.#yb#......|#yb#.......|#b#........|.#.........',
 save:'##########.|#bwwwwww#b#|#bwwwwdd#b#|#bwwwwdd#b#|#bbbbbbbbb#|#b#######b#|#b#wwwww#b#|#b#wddd w#b#|#b#wwwww#b#|#b#sssss#b#|###########',
 pause:'...........|.####.####.|.#yw#.#yw#.|.#yy#.#yy#.|.#yy#.#yy#.|.#yy#.#yy#.|.#yy#.#yy#.|.#yy#.#yy#.|.#bb#.#bb#.|.####.####.',
 play:'.##........|.#w##......|.#www##....|.#wwwww##..|.#wwwwwww#.|.#wwwwwwww#|.#wwwwwws#.|.#wwwws##..|.#wws##....|.#s##......|.##........',
 back:'...#.......|..#w#......|.#ww######.|#wwwwwwwww#|.#ww######s#|..#w#....#s#|...#.....#s#|.........#s#|.......##s#|.......###.',
 reset:'...#####...|..#wwwww#..|.#w#####w#.|#w#.....#w#|.####..##w#|..##...####|..........#|#w#.....#w#|.#w#####w#.|..#wwwww#..|...#####...',
 close:'##.......##|#w#.....#w#|.#w#...#w#.|..#w#.#w#..|...#w#w#...|....#w#....|...#w#w#...|..#w#.#w#..|.#w#...#w#.|#w#.....#w#|##.......##',
 keys:'...........|...........|###########|#sssssssss#|#w#w#w#w#w#|#ddddddddd#|#w#w#w#w#w#|#ddddddddd#|#sswwwwwss#|###########'
};
function fishingArt(){
 for(const k of [...Object.keys(tackle),...Object.keys(names).filter(k=>/^(fish|grill)/.test(k))]){
 const pic=document.createElement('canvas');pic.width=pic.height=24;
 const g=pic.getContext('2d'),ink='#1e1427',gold='#ffc64c',cream='#fff1bd';
 function dot(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)}
 const i=Number(k.slice(-1)),c=k.startsWith('grill')?'#dd7937':species[i]?.[4];
 if(c){
 const h=[3,5,4,4,4,2,5,6][i];
 for(let pass=1;pass>=0;pass--){
 for(let x=0;x<22;x++){
 let y=13-Math.floor(x*.15)+(i===5?Math.round(Math.sin(x*.35)*2):0);
 const r=x<5?5-x:Math.round(h*Math.sqrt(Math.max(0,1-((x-13)/8.5)**2)));
 dot(x+1-pass,y-r-pass,1+2*pass,r*2+1+2*pass,pass?ink:c);
 if(!pass){dot(x+1,y+r-1,1,2,'#20172b88');dot(x+1,y-r,1,1,cream)}
 }}
 for(let x=8;x<16;x+=3)dot(x,10,1,h,'#3922398a');
 dot(17,9,3,3,ink);dot(18,9,1,1,'white');
 if(i===3)dot(19,13,5,1,ink);
 if(k.startsWith('grill')){dot(3,21,18,2,gold);for(const x of [8,13,17])dot(x,1,1,3,cream)}
 }else if(k.startsWith('rod')){
 for(let j=0;j<19;j++){dot(1+j,19-j,4,4,ink);dot(2+j,20-j,2,2,k==='rod'?gold:'#79d5f4')}
 dot(6,15,6,6,ink);dot(7,16,4,4,gold);dot(8,17,2,2,'#6d3429');dot(21,4,1,11,cream);dot(19,13,4,6,ink);dot(20,13,2,3,'#ff5836');dot(20,16,2,2,cream)
 }else if(k==='net'||k==='trap'){
 if(k==='net')for(let j=0;j<11;j++)dot(j,21-j,3,3,'#c57034');
 for(let j=0;j<=16;j+=4){dot(5+j,2,2,18,ink);dot(5,2+j,18,2,ink);dot(5+j,2,1,17,cream);dot(5,2+j,17,1,gold)}
 if(k==='trap'){dot(3,4,20,3,'#a44d26');dot(3,15,20,3,'#a44d26')}
 }else{
 for(let j=0;j<18;j++){let y=11+4*Math.sin(j*.45);dot(j+1,y,5,6,ink);dot(j+2,y+1,3,4,k==='lure'?gold:'#f26f88')}
 if(k!=='worm'){dot(8,3,4,8,cream);dot(8,3,8,2,cream);dot(14,3,2,4,cream)}
 }
 itemArt[k]=pic;document.documentElement.style.setProperty('--px-'+k,'url('+pic.toDataURL()+')')
 }
}

function makeFurniture(){
 for(const k of ['chest','workbench','bench']){
 const pic=document.createElement('canvas'),{width,height}=siteSize[k];
 pic.width=width/2;pic.height=height/2;
 const g=pic.getContext('2d'),W=pic.width,H=pic.height;
 const ink='#1c1322',bark='#542132',dark='#7d3621',oak='#b95c27',sun='#f09b42',cream='#ffdc83',steel='#596078',shine='#c6d8da',brass='#efa62c';
 const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function block(x,y,w,h,col,lit){
  r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,col);
  if(lit){r(x+1,y+1,w-2,1,lit);r(x+1,y+1,1,h-2,lit)}
 }
 function plank(x,y,w,h){
  block(x,y,w,h,oak,sun);
  r(x+2,y+1,w-4,1,cream);r(x+2,y+h-2,w-3,1,dark);
  for(let n=3;n<w-4;n+=7)r(x+n,y+2+(n%2),3,1,n%3?dark:sun)
 }
 function stud(x,y){r(x,y,2,2,ink);r(x,y,1,1,cream)}
 if(k==='chest'){
  // Arched lid, recessed boards, forged straps and brass lock.
  block(1,7,24,16,dark,sun);
  for(let y=12;y<=18;y+=3){r(2,y,22,2,oak);r(8,y,7,1,sun);r(10,y+1,5,1,dark)}
  r(2,20,22,2,bark);r(3,20,20,1,sun);
  for(let j=0;j<5;j++){
   const d=[4,2,1,0,0][j];
   r(d,2*j,W-2*d,4,ink);r(d+1,2*j+1,W-2*d-2,2,[cream,sun,'#d57831',oak,dark][j])
  }
  r(8,3,6,1,cream);r(11,6,8,1,dark);r(0,10,W,2,ink);r(1,10,W-2,1,brass);
  for(const x of [4,18]){
   block(x,2,4,20,steel,shine);r(x+1,11,2,2,ink);r(x+1,5,2,2,'#8494ac');
   for(const y of [3,8,15,19])stud(x+1,y)
  }
  for(const x of [1,21])block(x,18,4,5,steel,shine);
  block(9,8,8,8,'#ba5a1f',cream);r(11,9,4,6,brass);r(12,11,2,2,ink);r(12,13,1,1,ink);
  r(10,15,6,1,ink)
 }else{
  const saw=k==='bench',y=H-20;
  // Four legs and a lower stretcher, including the full right foot.
  for(const x of [4,W-9])block(x,y+6,5,11,dark,oak);
  plank(3,H-8,W-6,5);
  for(const x of [2,W-8]){
   block(x,H-14,6,14,dark,sun);r(x+2,H-10,1,6,oak);r(x+1,H-3,4,2,bark);stud(x+2,H-6)
  }
  if(saw){
   for(const x of [4,W-8])block(x,0,4,21,dark,sun);
   for(let n=1;n<14;n+=4)plank(2,n,36,5);
   for(let x=6;x<33;x+=8){r(x,4,2,10,ink);r(x,4,1,8,cream)}
   block(3,3,8,4,steel,shine);block(12,3,6,6,steel,shine);
   r(21,5,4,7,ink);r(22,5,2,6,shine);
   block(28,3,7,5,'#963d20',sun);r(30,5,3,2,ink)
  }
  for(let i=0;i<10;i++){
   const d=Math.max(0,4-Math.floor(i/2));r(d,y+i,W-2*d,1,ink);
   if(i)r(d+1,y+i,W-2*d-2,1,[cream,cream,sun,dark,sun,'#e58537',oak,dark,sun,sun][i])
  }
  plank(0,y+10,W,5);stud(2,y+12);stud(W-4,y+12);
  if(saw){
   for(let i=0;i<3;i++)plank(5+i*2,y+5-i*2,17,4);
   block(W-12,y+8,10,9,steel,shine);block(W-10,y+10,6,5,'#344054','#8497a5');
   r(W-8,y+12,2,8,ink);r(W-8,y+12,1,7,shine);stud(W-8,y+18)
  }else{
   // Folded plan and wooden mallet.
   r(5,7,11,6,dark);r(5,6,10,6,'#f5ce83');r(6,6,8,1,'#fff5c1');
   r(7,8,5,1,'#895346');r(7,9,1,2,'#895346');r(9,10,4,1,'#895346');
   for(let i=0;i<8;i++){r(18+i,11-i,3,3,ink)}
   for(let i=0;i<8;i++)r(19+i,12-i,1,1,cream);block(21,1,8,6,steel,shine);r(24,2,2,4,'#495069');
   block(10,15,12,5,dark,sun);r(14,16,4,2,ink);r(15,16,2,1,brass)
  }
 }
 itemArt[k]=pic;document.documentElement.style.setProperty('--px-'+k,'url('+pic.toDataURL()+')')
 }
}

function addArt(){
 let c,P=['','','','','','','#463441'];
 const ink='#190f1c',cream='#fff0d1',amber='#ffcc66';
function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function t(str,x,y,size=18,col=P[5],align='left',max=780){c.font='bold '+size+'px monospace';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(str,x,y,max)}
function line(x,y,u,z,color,w=4){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,z);c.stroke()}
function panel(x,y,w,h,bg=P[1],border=P[3]){
 r(x+4,y+6,w,h,P[8]);r(x,y,w,h,P[8]);r(x+3,y+3,w-6,h-6,border);r(x+6,y+6,w-12,h-12,bg);
 r(x+7,y+7,w-14,2,'#ffffff22');r(x+7,y+h-10,w-14,3,'#00000030');
 if(w>130&&h>90)for(let a of [x+10,x+w-15])for(let b of [y+10,y+h-15]){r(a,b,6,6,P[8]);r(a,b,4,4,P[3])}
}
function bar(x,y,w,q,color=P[7],seg=false){r(x,y,w,14,P[8]);r(x+3,y+3,w-6,8,'#54474a');r(x+3,y+3,(w-6)*q,8,color);if(seg)for(let i=1;i<8;i++)r(x+w*i/8,y,2,14,P[8])}
function btn(label,x,y,w,ok=false){panel(x,y,w,43,ok?'#367632':P[2],ok?'#a7d554':P[3]);t(label,x+w/2,y+22,17,cream,'center',w-16)}
function title(label,k='craft'){panel(14,12,772,432);r(22,20,756,57,P[0]);art(k,55,47,42);t(label,90,49,25,amber);btn('×',724,26,45)}
function art(k,x,y,size=44){
 if(itemArt[k]){c.drawImage(itemArt[k],x-size/2,y-size/2,size,size);return}
 c.save();c.translate(x,y);c.scale(size/24,size/24);c.translate(-12,-12);
 const wood='#b45c28',light='#f49d40',metal='#9cacc8',silver='#e6e5de';
 function box(x,y,w,h,a,b){r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,a);if(b)r(x+1,y+1,w-2,1,b)}
 function rod(x,y,u,z){line(x,y,u,z,ink,5);line(x,y,u,z,wood,3);line(x-1,y,u-1,z,light,1)}
  if(k==='wax'||k==='seed'){
 const sprites={
 wax:[
 '..........##........',
 '.........#y#........',
 '........#ywr#.......',
 '........#wyr#.......',
 '.......#ywwor#......',
 '......#ywyyoor#.....',
 '.....#ywyyoorr#.....',
 '....#yyyooyyorr#....',
 '...#yyoyywyyoorr#...',
 '..#yooyywwyyyoorr#..',
 '..#ooyywyyyyooyor#..',
 '.#royywyyyoooyyorr#.',
 '.#royyyyyooorryyrr#.',
 '.#royyooorrroyyorr#.',
 '.#rrooorrrrooyoorr#.',
 '..#rrrooooyyoorrb#..',
 '..#brryyyyooorrbb#..',
 '...#bbrrrrrrrbbb#...',
 '....##bbbbbbbb##....',
 '......########......'],
 seed:[
 '...........#######..',
 '...####...#gggglg#..',
 '...#lgg#.#ggllld#...',
 '....#dlg#gllddd#....',
 '.....#dd#g####......',
 '......##g#..........',
 '.......#g##.........',
 '......#sysb#...###..',
 '.....#swyab#..#as#..',
 '.....#wyabb#.#syyb#.',
 '.....#yabb#.#syyab#.',
 '......#bb#.#syyabb#.',
 '...######..#waabb#..',
 '..#swyya#..#abb##...',
 '.#syyaab#...###.....',
 '.#yaabb#...#######..',
 '.#abb##...#swyyaab#.',
 '..###....#yyyaabb#..',
 '.........#aabbb##...',
 '..........#####.....']};
 const pal={'#':'#1b0e1a',w:'#fffad0',y:'#ffd249',o:'#f58a14',r:'#c3480d',b:'#793118',s:'#f4dc93',a:'#c38139',l:'#abd830',g:'#68aa22',d:'#216340'};
 sprites[k].forEach((row,j)=>[...row].forEach((ch,i)=>{if(pal[ch])r(i+2,j+2,1,1,pal[ch])}));
 }else if(['coal','blade'].includes(k)){
 let a={wax:['#ffb728','#a74a12'],seed:['#dbb06a','#8b4620'],coal:['#585573','#29283d'],blade:[silver,metal]}[k];
 for(let i=0;i<(k==='seed'?3:1);i++){c.save();if(k==='seed'){c.translate(1+i*6,i%2?0:9);c.scale(.45,.5)}
 for(let j=0;j<16;j++){let w=Math.floor(k==='blade'?2+j*.46:k==='coal'?Math.min(9,4+j,21-j):Math.min(8,1+j*.8,29-j*1.6));r(12-w,4+j,w*2+1,2,ink);if(j>0&&j<15){r(13-w,4+j,w*2-1,1,a[1]);r(13-w,4+j,w,1,a[0])}}
 r(10,9,2,3,'#fff6cf');c.restore()}
 }else if(k==='rope'){for(let j=0;j<3;j++){c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.ellipse(11,9+j*3,8-j,5,0,0,7);c.stroke();c.lineWidth=3;c.strokeStyle='#f4bf62';c.stroke()}rod(16,15,21,21)}
 else if(k==='stick'){rod(3,18,16,3);rod(8,21,21,6)}
 else if(k==='board'){for(let j=2;j>=0;j--){box(2+j,4+j*5,18,7,wood,light);r(6+j,7+j*5,8,1,'#753712')}}
else if(k==='lock'){box(6,2,12,13,metal,silver);r(9,6,6,7,P[6]);box(3,10,18,12,'#ae7849',amber);r(11,13,3,6,ink)}
 else if(k==='fire'||k==='torch'){if(k==='fire'){rod(3,16,21,21);rod(21,16,3,21)}else rod(8,22,13,10);
 for(let j=0;j<3;j++){let a=['#de4517','#ffa419','#fff49a'][j];r(6+j*2,8+j*2,13-j*4,9-j*2,a);r(10+j,2+j*4,5-j,10-j*2,a)}}
 else{rod(4,21,17,6);let a=k.startsWith('w')?wood:metal,b=a===wood?light:silver;
 if(k==='hammer'){box(8,2,14,9,a,b);box(18,1,5,11,metal,b)}
 if(k==='waxe'){box(11,3,9,9,a,b);box(16,7,7,8,a,b)}
 if(k==='wpick'){for(let j=0;j<4;j++)box(7+j*4,1+j*2,6,5,a,b)}
 if(k==='shovel'){box(11,2,11,11,a,b);box(15,1,8,7,a,b)}
 if(k==='knife'){for(let j=0;j<6;j++){r(8+j*2,11-j*2,5,5,ink);r(9+j*2,12-j*2,3,3,b)}}
 if(k==='sickle'){box(8,1,13,5,a,b);box(17,4,6,10,a,b);box(13,12,8,4,a,b);r(7,4,3,3,metal)}
 }
 c.restore()
}

 for(const k of ['saxe','spick','fire','stick','board','rope','blade','wax','seed','coal','torch','sickle','hammer','knife','shovel','lock','axe','pickaxe']){
 const cv=document.createElement('canvas');cv.width=cv.height=72;c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const alias={axe:'waxe',pickaxe:'wpick',saxe:'axe',spick:'pickaxe'}[k]||k;
 art(alias,36,36,72);itemArt[k]=cv;
 document.documentElement.style.setProperty('--px-'+k,'url('+cv.toDataURL()+')');
 
 }
}
 const palette={g:'#5bb435',r:'#ff3435',o:'#b91c30','#':'#170f21',w:'#fff6de',s:'#a6b2cc',d:'#51516d',b:'#995023',y:'#ffbf42'};
 for(const k of [...Object.keys(frames),...Object.keys(drawings)]){
  const c=document.createElement('canvas'),ctx=c.getContext('2d');
  if(drawings[k]){
   c.width=c.height=12;
   drawings[k].split('|').forEach((row,y)=>[...row].forEach((v,x)=>{
    if(palette[v]){ctx.fillStyle=palette[v];ctx.fillRect(x,y,1,1)}
   }));
  }else{
   const [x,y,w,h]=frames[k];c.width=w;c.height=h;
   ctx.drawImage(sheet,x,y,w,h,0,0,w,h);
   const img=ctx.getImageData(0,0,w,h),d=img.data;
   for(let i=0;i<d.length;i+=4){
    const r=d[i],g=d[i+1],b=d[i+2];
    const u=i/4%w,v=Math.floor(i/4/w);
    const corner={wood:[42,47],stone:[45,41],fiber:[56,48],berries:[46,52],axe:[53,53],sun:[0,61]}[k];
    if(corner&&u>=corner[0]&&v>=corner[1])d[i+3]=0;
    if(k==="sun"&&(v<5||u<4||u>60))d[i+3]=0;
    if(k==="craft"&&(v<3||v>54||u<2||u>56))d[i+3]=0;
    if((['tree','oak','rock','hero'].includes(k)?g>139&&r>48&&g>r*1.04&&g>b*1.12:
       r>=23&&r<83&&g<68&&b>=g&&Math.abs(r-b)<21)|| (k==='bag'&&g>r*1.15))d[i+3]=0;
   }
   ctx.putImageData(img,0,0);
  }
  itemArt[k]=c;
  document.documentElement.style.setProperty('--px-'+k,'url('+c.toDataURL()+')')
 }
 addArt();fishingArt();makeFurniture();
}
