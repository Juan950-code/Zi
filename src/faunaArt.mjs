// Índices 0–6: borde, sombra, base, luz, crema, oro y brillo.
const coats={
 deer:[0x71372c,0xc16a31,0xef9f48],ember:[0x422450,0x823564,0xeb6850],
 rabbit:[0x817080,0xcbad97,0xffebc2],squirrel:[0x773129,0xd4571c,0xff9934],
 frog:[0x216447,0x66b940,0xc4ee5e],butterfly:[0xae3526,0xf47f29,0xffda51],
 cow:[0x513336,0xdac6aa,0xfff1dd],sheep:[0x574346,0xcba88e,0xffecd1],
 chicken:[0xad202c,0xdfb181,0xfff3dd],boar:[0x422032,0x784336,0xaf7042],
 wolf:[0x342b45,0x656183,0xa6adca]
};
export function paintAnimal(g,id,mode,frame,state,age=2,owned=false){
 const t=frame*Math.PI/4,step=Math.sin(t),move=mode===1||mode===3,alert=mode===2,magic=id==='ember';
 const pal=[0x21152a,...coats[id],0xfff1c7,0xffab25,0xfff686,0xf39389];
 let dy=0;
 function r(i,x,y,w=1,h=1){g.fillStyle(pal[i],1).fillRect(Math.round(x),Math.round(y+dy),w,h)}
 function stamp(x,y,...lines){
  lines.forEach((line,j)=>{
   for(let i=0,end;i<line.length;i=end){
    end=i+1;while(line[end]===line[i])end++;
    if(line[i]!=='.')r(+line[i],x+i,y+j,end-i);
   }
  });
 }
 g.clear();
 const small=['frog','rabbit','squirrel','chicken','butterfly'].includes(id);
 g.fillStyle(0x102934,.36).fillEllipse(0,0,small?12:21,3);
 const top=small?-19:magic||id==='deer'?-27:-21;
 if(state==='guard'){
  stamp(1,top-3,'000','050','050','050','000','050','000');
 }else if(state==='sleep'){
  stamp(1,top-4-Math.round(step),'00000','04440','00400','04000','04440','00000');
 }else if(state==='eat'){
  g.fillStyle(0x234224,1).fillRect(7,-3,5,3);
  g.fillStyle(0xc0eb50,1).fillRect(8,-4,2,3).fillRect(11,-4-Math.round(step),2,2);
 }
 if(owned){
  stamp(-3,top-4,'.00.00.','0660660','0555550','.05550.','..050..','...0...');
 }
 if(age===0){pal[2]=pal[3];pal[3]=0xffe8aa}
 const hop=move?Math.max(0,step):0;
 dy=-Math.round(hop*(id==='rabbit'||id==='frog'?5:mode===3?2:1));
 if(magic)for(let n=0;n<6;n++){
  const q=(frame/8+n*.37)%1;
  r(n%2?5:6,-8+Math.sin(n*4+q)*6,-4-q*13);
 }
 const breathe=mode===0&&step>.6?1:0;
 if(id==='butterfly'){
  dy=state==='sleep'||state==='sheltered'||state==='eat'?-3:-14-Math.round(3*step);
  for(const side of [-1,1]){
   const w=3+Math.round(step*2),x=side<0?-w-1:1;
   r(0,x,-6,w,5);r(0,x,-1,w-1,3);
   if(w>1){r(2,x+1,-5,w-1,3);r(3,x+1,-4);r(1,x+1,-1);r(4,x,-6)}
  }
  stamp(-2,-7,'0...0','.0.0.','..0..','..0..','..0..','..0..','..0..');
 }else if(id==='frog'){
  dy-=breathe;
  stamp(-6,-8,'......00.00','.....0340340','..0000320320','.03333222220','032222222110','02211224440','0122114440','.00000000');
  r(0,-5,-1,4,1);r(0,2,-1,4,1);if(hop>.3)r(1,-7,0,4,1);
 }else if(id==='chicken'){
  for(const s of [-1,1])r(5,s*2,-4,1,4-(move&&step*s>0?2:0));
  dy-=breathe;
  stamp(-7,-12,'.........101','........01110','00......03330','030....033030','02300003333355','.023333333310','.03222333300','..032233320','...0222220','....00000');
 }else if(id==='rabbit'||id==='squirrel'){
  const rabbit=id==='rabbit';
  if(!rabbit)stamp(-11,-15+Math.round(step),'..00000','.0333330','032222230','032110220','0210.0120','02100.00','012330','.012230','..012230','...012220','....00000');
  else stamp(-8,-6,'.00','0440','0440','.00');
  dy-=breathe;
  stamp(-6,-9,'.........000','...0000003230','..03333332220','.032222224020','03222222200400','0222222244440','0123322444400','01222241110','.000000000');
  r(0,-5-hop*2,-2,6,2);r(3,-4-hop*2,-2,4);r(0,2+hop,-2,4,2);r(4,3+hop,-2,2);
  if(rabbit){
   const a=alert?0:move?Math.round(step):1;
   for(const i of [1,5]){r(0,i-a,-15,3,7);r(0,i,-11,3,4);r(7,i+1-a,-14,1,5)}
  }else stamp(1,-11,'0...0','020020','022220');
  r(4,4,-6);
 }else{
  for(let n=0;n<4;n++){
   const x=[-6,-4,4,6][n],d=move?Math.round((n===0||n===3?1:-1)*step*(mode===3?2:1)):0;
   r(0,x-1,-8,3,5);r(0,x+d-1,-4,3,4-Math.max(d,0));r(n%2?2:1,x,-7,1,4);r(1,x+d,-4,1,3-Math.max(d,0))
  }
  dy-=breathe;
  if(id==='deer'||magic){
 stamp(-11,-15,'00.............0000','0440..........02330','0444000000000023330','.013333333333233320','..02322222222233220','..03242242242232210','..0222242222222210','..012222222222110','...0111444411110','....00000000000')
 dy+=(state==='eat'?4:alert?-2:mode===0&&step<-.6?1:0)
 if(age===0)stamp(3,-19,'00......00','0300000030','.02333320','..0322220','..0224020','..012002000','...01444400','...0244440','...020000');
 else stamp(3,-23,'0..0....0','02.0..0.0','.000..000','...0..0..','00.0..0.00','0300000030','.02333320','..0322220','..0224020','..012002000','...01444400','...0244440','...020000')
 r(4,9,-15);if(magic){stamp(3,-23,'5..6....6','65.5..5.5','.555..555','...5..5');r(6,9,-14)}
  }else{
   const sheep=id==='sheep',cow=id==='cow',wolf=id==='wolf';
   stamp(-9,-13,'..00000000000000','.0333333333333320','03222222222222220','03222222222222220','02222222222222210','02222222222221110','.011111111111110','..0000000000000');
   if(cow){
    stamp(-8,-12,'..1111.....11','.11111....111','11111.....111','1111.......11','.11..11......');
    r(1,-10,-11,1,6);r(0,-11,-6,2,2);
   }else if(sheep){
    for(let i=-8;i<6;i+=4)stamp(i,-14,'.000','03330','33333','33333','33333','33333','23332','.222.');
   }else if(wolf)stamp(-14,-13,'00','030','023000','0122220','.011110','..0000');
   else stamp(-7,-15,'..0..0..0','.010110110','01111111110');
   dy+=alert?-2:mode===0&&step<-.6?1:0;
   if(cow)stamp(3,-17,'0......0','04....40','.000000','01233220','01233020','.02222000','.01777770','..0700700','...00000');
   else if(sheep)stamp(4,-15,'.00000','0333330','00111100','.010140','.011110','..0110','...00');
   else if(wolf)stamp(3,-17,'0...0','030.030','0320320','0322220','.02205000','.01244440','..014440','...0000');
   else stamp(3,-14,'00..00','020020','0122220','0222022000','0122240770','.01144000','..00000');
  }
 }
 if(age===0){
  stamp(-4,-7,'44..4','...44');
  if(!small)r(4,-2,-10,2,2);
 }
}
