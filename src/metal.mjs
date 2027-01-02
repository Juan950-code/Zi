// ZS.2.4.2 · Herramientas originales de Zirion. El mismo patrón se usa en mano e inventario.
// Cada fila se lee con el mango vertical. u avanza hacia la punta, v hacia el filo.
const zsForgeColors=[
 // Sombra, cara, plano iluminado, filo, destello, engaste, cinta de la empuñadura.
 ['#773921','#bd7837','#eaa555','#ffcf85','#fff2bd','#bde278','#9f4925'],
 ['#494054','#867d88','#aba4a8','#d9d4d1','#fff4de','#ffd999','#936156'],
 ['#832432','#da5021','#f87d3d','#ffb869','#fff2b9','#75ffcf','#b63720'],
 ['#673129','#ae671a','#e79124','#ffd563','#fff5b1','#77ffd8','#a45521'],
 ['#38354e','#626177','#9194a9','#c6c5cb','#fff9ef','#ffd05f','#883f34'],
 ['#233355','#426492','#7fa9cf','#d8f3ff','#ffffff','#42ffe3','#137b8e'],
 ['#251838','#402363','#803ab3','#ce7dff','#ffdeff','#f18bff','#983bb1'],
 ['#411429','#82202b','#d7371a','#ffab26','#fff892','#ff6413','#c4251d'],
 ['#19334d','#397899','#52b7cb','#77faff','#ebffff','#38fffd','#1f8ea4'],
 ['#27243a','#48506a','#8892a8','#c8d2e3','#fffadd','#ffc95e','#9b542b']
];

const zsForgeSources=new Map();
function zsForgePattern(key,t,v,i){
 const B=v==='B',sonar=key==='sonarPick',mass=key==='heavyHammer',pick=sonar||key==='pickaxe'||key==='perfect';
 const n=sonar?8:mass?9:t,rod=key==='rod',knife=key==='knife',hoe=key==='sickle';
 const [s,m,l,e,h,j,c]=zsForgeColors[n],flash=i===7||i===8;
 const id=[key,n,B,flash].join('|');
 if(zsForgeSources.has(id))return zsForgeSources.get(id);
 const dark=n===6||n===7,brass=n<2;
 const pal={s,m,l,e,h,j,c,'#':'#191326',d:'#612e26',g:brass?'#c68952':'#e98a29',G:brass?'#ffe1ab':'#ffd361',
  w:dark?'#bc7356':'#f1a658',a:dark?'#673743':'#a6522f',b:dark?'#371f36':'#65302a',
  r:flash&&n>=5?h:j,o:n===7?'#ffe650':n===6?'#e7a2ff':j};
 // Rejilla de color sin contorno. El borde se traza tras el giro para conservar un píxel.
 const pixels=new Array(48*32);
 const put=(u,y,k)=>{pixels[(u+12)*32+16+y]=pal[k]};
 const rows=(u,y,...lines)=>lines.forEach((line,r)=>{
  for(let q=0;q<line.length;q++)if(line[q]!=='.')put(u-r,y+q,line[q])
 });
 const collar=(u,wide=false)=>wide?rows(u,-2,'#GGg#','Ggggd','#s##s'):rows(u,-1,'Ggg','gsd');
 const seal=(u,y=0)=>{
  if(!B){rows(u,y-1,'Ggs','ghd','sss');return}
  rows(u+2,y-2,'..G..','.G#g.','G#r#g','.g#d.','..d..');
  if(n===0)rows(u+1,y-1,'wj#','jja','#ab');
  if(n===1)rows(u+1,y-1,'Gel','g#e','sgg');
  if(n===4||mass)rows(u+1,y-1,'#g#','Gjg','#g#');
  if(n===5||sonar)rows(u+1,y-1,'#e#','jrj','#j#');
  if(n===6||n===7)rows(u+1,y-1,'#o#','jrj','#c#')
 };
 const tail=knife?-5:hoe?-6:pick||rod||mass?-9:-8;
 const neck=rod?10:knife?5:hoe?12:18;
 for(let u=tail;u<=neck;u++){
  const wrap=u<=3;
  rows(u,-1,wrap?((u-tail)%3===0?'gab':(u-tail)%3===1?'wcb':'acb'):u%6===0?'aab':'wab');
 }
 if(B){
  rows(tail+2,-2,'.s#s.','Gelmg','.gmd.');
  if(!knife)collar(5);
  if(neck>12)rows(9,-1,'Ggg','lms','ejs','ms#')
 }else rows(tail+1,-1,'Ggd','asb');
 let tip;
 if(key==='axe'){
  if(B){
   rows(23,-6,
    '............ehee',
    '..ee...hellllmlhe',
    '.hesmllellmmmmmlhe',
    'eemmmllmmmlmsmsmle',
    'llssssmmlmmssmsmle',
    'ms..sssmmlmmmmsmle',
    's....#sssssmlmsmle',
    '...........smmmlhe',
    '............slmhe',
    '............slhe',
    '............she',
    '...........she',
    '...........se');
   collar(16,true);seal(19);tip=[19,11]
  }else{
   rows(21,-4,
    '.....eeeeelle',
    'heelhllllllle',
    'llmlmmmmmmlmhe',
    'mmmmmmsmmmmsle',
    'ssssssssmlmsle',
    '.........smmhe',
    '.........slhe',
    '.........she');
   collar(16);seal(19);tip=[18,9]
  }
 }else if(pick){
  if(B){
   rows(23,-12,
    '..........ehee',
    '......eeellllleeee',
    '....ehlmmmlmlmmmlhee',
    '...hlmmsssmlmssssmlhe',
    '..elms..ssmmsmss..smle',
    '.elm...ss.ssss.ss...mle',
    '.em...s..........s...me',
    'eh....................he',
    'e......................e');
   collar(17,true);seal(20);tip=[15,11];
   if(sonar)rows(23,-4,'lj.#h#.jl','jm#jjj#mj','smsehemss');
  }else{
   rows(21,-10,
    '......eeehheeee',
    '....ehlllmmmlllhe',
    '...elmmssmmmsmmlle',
    '..elms..sssss..smle',
    '.els.............sle',
    'eh.................he',
    'e...................e');
   collar(17);seal(20);tip=[15,10];
   if(sonar)rows(21,-4,'GjeehhejG','gjmmjmmlg','sjssjssjs');
  }
  if(sonar){
   rows(15,-2,'GlllG','sljls','.sj#.');
   rows(11,-1,'ejg','mjs','mjs')
  }
 }else if(key==='shovel'){
  if(B){
   rows(24,-6,
    '......h',
    '.....ehe',
    '....ehlhe',
    '..eelmlmlee',
    '.ehmmlelmmhe',
    'elmmslelssmle',
    'elsmmlelsmsle',
    'elmmmlhlmmsle',
    'emms#Ggg#smme',
    'es..#sms#..se',
    's...Gglmg...s');
   seal(16);collar(13);tip=[24,0]
  }else{
   rows(23,-5,
    '.....h',
    '...eehee',
    '..elmlmle',
    '.elmmlmmle',
    'elmmslsmmle',
    'elmmsesmmle',
    'elmmlelsmme',
    'emmsGggsmme',
    '.ss.slm.ss');
   collar(14);tip=[23,0]
  }
  rows(-3,-4,'..lgGgg..','.lg...mg.','el.....ms','ls.....ms','lm.....ms','elGGgggms','.sesmsss.');
  // Hueco de la empuñadura en D.
  for(let u=-4;u>=-7;u--)for(let q=-1;q<=1;q++)put(u,q,'.')
 }else if(key==='hammer'||mass){
  if(mass){
   rows(23,-10,
    '.eee.............eee',
    'heleelllleeeelllleehe',
    'elmGgggggggggggggGmle',
    'elm#lmsmllmllmsml#mle',
    'lmmsGmsmmmmmmmmsGsmml',
    'mms#dmssssmssssmd#smm',
    'mms#slmsmmmmmmsls#smm',
    'lmsgggggggggggggggsml',
    '.lss....#sms#....ssl');
   if(B)rows(24,-7,'.he.........eh','hllm..ehe..mllh','GsggGllmlGggssG');
   collar(15,true);seal(19);tip=[19,10]
  }else if(B){
   rows(22,-9,
    '...............eee',
    '...ehhleeeeeeeheleh',
    '..elmmlGgggggG#lmle',
    '.elssssmlmlmlmsmlme',
    'em....smmsmsmmsmlml',
    's.....#sssssss#smsl',
    '.......smsssms#smsl',
    '..............ssms');
   collar(16,true);seal(19);tip=[19,9]
  }else{
   rows(21,-8,
    '.ee...........ee',
    'heleleeeeeeelleeh',
    'll#lmmlmmmlmms#le',
    'mm#mmmsmmsmssm#ml',
    'lm#sssssssssss#ml',
    '.ss...........ss');
   collar(16);seal(20);tip=[19,8]
  }
 }else if(hoe){
  if(B){
   rows(23,-3,
    '.......eeheee',
    '.....ehlllmmlle',
    '....elmslmmmmsle',
    '...elmsseehhemsle',
    '..elmseh.....emle',
    '..lmse........eme',
    '.elms.........eh',
    '.ems..........ee',
    '.lms.........ee',
    '.mms........eh',
    '.sms.......ee',
    '..........ee',
    '.........e');
   collar(11,true);seal(14);tip=[11,6]
  }else{
   rows(21,-2,
    '.....eeheee',
    '...ehllmmmlle',
    '..elmsseeeemle',
    '.elmse.....eme',
    '.lmse.......ee',
    'elmse.......eh',
    'lms........eh',
    'sms.......ee',
    '.ss.....ee',
    '.......e');
   collar(12);seal(14);tip=[12,5]
  }
 }else if(knife){
  if(B){
   rows(21,-4,
    '.h','.he','.ele','.emle','.elmhe','.elmmhe','.elmmlhe','.elmsmle',
    '.elmsmle','..lmssle','.slmsmhe','.elmmlhe','.elmmhe','..smsme','..ssms');
   rows(7,-5,'G....g....G','gGgGGGGGgGg','.ggggggggg.','..dssssd..');
   seal(6);tip=[21,-3]
  }else{
   rows(18,-2,'h','eh','ele','elhe','elmhe','elmmhe','elmsle','elmsle','emsmle','emsmle','emsmle','smmms','ssms');
   rows(6,-4,'GGGGGgggg','gggGggggd');tip=[18,-2]
  }
 }else if(rod){
  for(let u=9;u<=32;u++){
   if(u<17)rows(u,-1,'wms');
   else if(u<25)rows(u,-1,'el');
   else put(u,0,u>29?'e':'l')
  }
  for(const u of [12,19,26,31]){
   if(u<28)rows(u,-1,'Ggg','sms');
   rows(u,1,'Gg','sg');
  }
  if(B){
   rows(10,1,'.ehee','ellmle','lm#G#ls','lmGrgms','lm#g#ms','slmmms','.ssms');
   if(t>=5)rows(16,-2,'GejG','smms');
   rows(6,7,'Gg','.d')
  }else{
   rows(9,1,'.ehe','elmls','lmgms','smlms','.sss');
   rows(6,5,'Gg')
  }
  put(32,0,'h');tip=[32,0]
 }else return null;
 // Vetas y remaches por material. Se conservan libres los biseles de los filos.
 for(let u=8;u<=24;u++)for(let q=-13;q<=13;q++){
  const k=(u+12)*32+16+q;
  if(pixels[k]!==m&&pixels[k]!==l)continue;
  const stripe=u+q+40;
  if(n===0&&(u+Math.floor(q/4))%4===0)pixels[k]=s;
  if(n===1&&(u*11+q*7)%13===0)pixels[k]=e;
  if(n===2&&stripe%8===0)pixels[k]=e;
  if(n===3&&stripe%9===0)pixels[k]=e;
  if(n===4&&stripe%8===0)pixels[k]=s;
  if(n===5&&stripe%7<2)pixels[k]=stripe%7===0?e:l;
  if(n===6&&stripe%5===0)pixels[k]=l;
  if(n===7&&(u+Math.abs(q)+Math.floor(q/3))%5===0)pixels[k]=l;
  if(B&&dark&&Math.abs(q)>=2&&(u+Math.abs(q)+Math.floor(q/3))%6===0)pixels[k]=e
 }
 const points=[];
 for(let u=-10;u<=32;u++)for(let q=-14;q<=14;q++){
  const color=pixels[(u+12)*32+16+q];
  if(color)points.push({u,q,color})
 }
 const pattern={pixels,pal,tip,points};
 zsForgeSources.set(id,pattern);
 return pattern
}

// Las muescas se indican en el mismo eje (u,q) que el patrón. Solo oscurecen
// metal existente, sin desplazar el filo, el contacto o la curvatura de la caña.
const zsForgeCracks={
 axe:[[22,4],[21,4],[20,5],[19,5],[19,6],[18,6]],
 pickaxe:[[20,5],[19,5],[19,6],[18,6],[17,7]],
 shovel:[[19,6],[19,5],[18,4],[18,3],[17,3]],
 hammer:[[20,3],[19,3],[19,4],[18,4],[17,5]],
 sickle:[[23,5],[22,5],[21,4],[21,3],[20,3]],
 knife:[[11,3],[11,2],[10,1],[10,0],[9,-1]],
 rod:[[9,4],[9,5],[8,5],[7,6],[6,6]],
 sonarPick:[[22,3],[21,3],[21,4],[20,4],[20,5]],
 heavyHammer:[[22,3],[21,3],[20,4],[19,4],[18,3]]
};
function zsForgeRaster(key,t,v,i,a,bend,chipped=false){
 const pattern=zsForgePattern(key,t,v,i);
 if(!pattern)return null;
 const {pixels,pal,tip,points}=pattern;
 const C=Math.cos(a),S=Math.sin(a),R=Math.round;
 const curve=u=>key==='rod'&&u>9?bend*((u-9)/23)**2:0;
 const pos=(u,y)=>[R(u*C-(y+curve(u))*S),R(u*S+(y+curve(u))*C)];
 const radius=36+Math.ceil(Math.abs(bend)),stride=radius*2+1;
 const field=new Array(stride*stride),index=(x,y)=>(y+radius)*stride+x+radius;
 let x0=0,y0=0,x1=0,y1=0;
 for(const {u,q,color} of points){
  const [x,y]=pos(u,q);
  field[index(x,y)]=color;
  x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
 }
 // Muestreo inverso con refuerzo de filigranas de un píxel en las diagonales.
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
  const u=R(x*C+y*S),q=R(y*C-x*S-curve(u));
  if(q< -14||q>14||u< -10||u>32)continue;
  const color=pixels[(u+12)*32+16+q];
  if(color)field[index(x,y)]=color
 }
 if(chipped){
  const shape=key==='perfect'?'sonarPick':key;
  for(const [u,q] of zsForgeCracks[shape]){
   const k=index(...pos(u,q));
   if(field[k])field[k]=pal['#']
  }
 }
 const [tx,ty]=pos(...tip);
 field[index(tx,ty)]=pal.h;
 return {field,index,stride,x0:x0-1,y0:y0-1,x1:x1+1,y1:y1+1,tx,ty,ink:pal['#']}
}
function zsForgePaint(ctx,stamp,x,y){
 const {field,index,stride,x0,y0,x1,y1,tx,ty,ink}=stamp;
 x=Math.round(x);y=Math.round(y);
 for(let py=y0;py<=y1;py++){
  let start=x0,last='';
  for(let px=x0;px<=x1+1;px++){
   const k=index(px,py);
   const color=field[k]||((field[k-1]||field[k+1]||field[k-stride]||field[k+stride])?ink:'');
   if(last===color)continue;
   if(last){ctx.fillStyle=last;ctx.fillRect(x+start,y+py,px-start,1)}
   last=color;start=px
  }
 }
 return {x:x+tx,y:y+ty}
}
export function metal(ctx,key,t,v,x,y,a,i=7,opts={}){
 const stamp=zsForgeRaster(key,t,v,i,a,opts.bend||0,opts.chipped);
 return stamp?zsForgePaint(ctx,stamp,x,y):{x,y}
}
export function iconMetal(ctx,key,t,v,i=7){
 const stamp=zsForgeRaster(key,t,v,i,-Math.PI/4,0);
 if(stamp)return zsForgePaint(ctx,stamp,Math.floor((47-stamp.x0-stamp.x1)/2),Math.floor((47-stamp.y0-stamp.y1)/2))
}
