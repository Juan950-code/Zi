export const counts=[4,6,8,6,8,8], duration=[360,120,69,130,105,100];
export function bakeHero(scene){
 const tex=scene.textures.createCanvas('motion',32*48,9*48);
 let m,d,f,attack=-1;
const ink='#211322',skin='#ffbd80',shade='#bc633d',blue='#1884ed',navy='#193f85',hair='#68311e';
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function figure(c,x,y,fall=0){
c.save();c.translate(x,y);if(d===3)c.scale(-1,1);
const side=d%2,back=d===2,run=m===2,move=m===1||run,a=2*Math.PI*f/counts[m],stride=move?Math.sin(a):0,hit=m>=3?([0,-1,-2,1,3,3,2,1][f]):0,bob=move?-Math.round(Math.abs(stride)*(run?2:1)):m===0?[0,-1,-1,0][f]:hit;
const striking=attack>=0,reach=striking?[0,-1,2,6,4,1][f]:0;
const ax=striking?Math.cos(attack*Math.PI/4)*(d===3?-1:1):0,ay=striking?Math.sin(attack*Math.PI/4):0;
const r=(...args)=>rect(c,...args),box=(x,y,w,h,color)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,color)};
r(-8,-1,16,2,'#18353666');r(-6,-2,12,4,'#18353655');
function limb(x,y,X,Y,w,color){
 for(let k=0;k<2;k++)for(let i=0;i<=16;i++)r(x+(X-x)*i/16-w/2+k,y+(Y-y)*i/16-w/2+k,w-2*k,w-2*k,k?color:ink)
}
for(let i of [-1,1]){
 let z=i*stride,lift=move?Math.max(0,Math.cos(a)*i)*(run?4:2):0,X=side?z*(run?6:4):i*3,Y=-2-lift+(side?0:z*1.6);
 if(striking){X+=ax*reach*i*.45;Y+=ay*reach*i*.45}
 if(fall){X-=Math.round(11*fall);Y-=Math.round(fall*2)}
 limb(side?0:i*2,-8+bob+5*fall,X,Y-1,5,i===-1?navy:'#2763b4');box(X-2,Y-1,5,4,hair);r(X-1,Y,3,1,'#df8a38')
}
c.translate(side?(run?1:0)+Math.max(hit,0):0,-8+bob);
if(striking)c.translate(Math.round(ax*reach*.55),Math.round(ay*reach*.45));
if(fall){c.translate(-5*fall,4*fall);c.rotate(1.57*fall)}
const arm=i=>{
 let X=side?-stride*i*(run?6:4):i*6,Y=-2+(side?-Math.abs(stride)*2:stride*i*2);
 if(fall){X=i*10;Y=-6*fall}
 if(m>=3){X=side?5+hit*.5:i*(m===3?2:4);Y=-5+hit*1.5}
 if(striking){X=i===1?ax*(6+reach):side?-3:-4;Y=i===1?-4+ay*(6+reach):-3}
 limb(side?0:i*5,-7,X,Y,4,skin);box((side?0:i*5)-2,-9,5,5,blue);box(X-2,Y-1,4,4,skin)
};
if(side)arm(-1);
box(side?-5:-6,-11,side?10:12,12,blue);r(side?-4:-5,-2,side?8:10,2,navy);r(-3,-8,2,5,'#52c5fa');if(!back)r(-2,-10,4,3,skin);
if(!side)arm(-1);
const rows=[
'....########....','..##hhhhhhhh##..','. #hhlllhhlhhhh#.','.#hllhhhhhhdhh#.','#hhhhhhhdhhhhhd#','#hdhhhdhhhdhhdd#','#dhhhddhhdddddd#','#ddhdssddssdhdd#','.#dssssspssssd#.','.#ss#sssss#sss#.','.#ps#sssss#ssp#.','..#pssssssssp#..','...#pss##ssp#...','....##pppp##....','......####......'];
const palette={g:'#5bb435',r:'#ff3435',o:'#b91c30','#':ink,h:hair,l:'#a85125',d:'#421e19',s:skin,p:shade};
rows.forEach((row,j)=>[...row.replace(' ','')].forEach((v,k)=>{
 if(!palette[v])return;
 if(back&&j>=6&&v!=='#')v=j>10?'d':(k+j)%5?'h':'d';
 if(back&&j>=8&&j<13&&k>=4&&k<=11)v=j>=13?'#':j>10?'d':'h';
 if(side&&j>=7&&k<9&&v!=='.')v=k<3?'d':j<11?'h':k<6?'d':'p';
 if(side&&j>=8&&k===10)v='s';
 if(side&&k===12&&(j===9||j===10))v='#';
 if(fall>.25&&j===9&&(k===4||k===10))v="s";
 r(k-8,j-24,1,1,palette[v])
}));
if(side){r(-5,-15,3,3,skin);r(6,-14,2,2,skin)}
arm(1);
if(m>=4){
 const angle=[-1,-1.4,-1.65,-.45,.86,1.38,1,.1][f]+(side?0:.36);
 c.save();c.translate(side?5+hit*.5:4,-5+hit*1.5);c.rotate(angle);
 box(-1,-13,3,17,'#ce7930');
 if(m===4){box(-3,-14,8,6,'#8294b0');r(3,-14,3,7,ink);r(3,-13,2,5,'#e3f4ff')}
 else{box(-5,-14,12,4,'#cbdcec');for(let i of [-1,1]){r(i*6,-13,2,5,ink);r(i*6,-12,1,3,'#8da3b9')}}
 c.restore()
}
c.restore()
}

 for(m=0;m<counts.length;m++)for(d=0;d<4;d++)for(f=0;f<counts[m];f++){
  const x=(8*d+f)*48,y=m*48;
  figure(tex.context,x+24,y+40);
  tex.add(m*32+d*8+f,0,x,y,48,48)
 }
 m=0;d=0;f=0;
 for(let n=0;n<10;n++){
  const x=n*48,y=6*48;
  figure(tex.context,x+24,y+40,[0,.03,.08,.16,.28,.45,.67,.86,1,.98][n]);
  tex.add(192+n,0,x,y,48,48)
 }
 m=3;
 for(attack=0;attack<8;attack++){
  d=[1,1,0,3,3,3,2,1][attack];
  for(f=0;f<6;f++){
   const x=((attack%4)*8+f)*48,y=(7+Math.floor(attack/4))*48;
   figure(tex.context,x+24,y+40);
   tex.add(224+attack*8+f,0,x,y,48,48);
  }
 }
 tex.refresh()
}
