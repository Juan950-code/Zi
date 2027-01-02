import {metal} from './metal.mjs';
import {zirconHair} from './pilotHero.mjs';
const inkless242={save(){},restore(){},translate(){},scale(){},fillRect(){}};
// ZS.2.4.2 · Todas las coordenadas salen del pivote común de los pies.
export function work242(ctx,key,tier,v,i,dir,look=0,kit=[],lite=false,hit242=null){
 const {round:R,cos,sin,abs,max,PI}=Math;
 const B=v==='B',bold=true,strength=1,move=false,run=false,breath=0,attack=0,t=0,mode='',action='chop',reachChest=false;
 const phase=PI*i/6,probe=key==='sonarPick',mace=key==='heavyHammer',perfect=key==='perfect';
 const axe=key==='axe',pick=probe||perfect||key==='pickaxe',spade=key==='shovel',low=key==='sickle',cut=key==='knife',hammer=key==='hammer'||mace;
 const mir=dir===3||dir===4||dir===5,angle=(mir?(12-dir)%8:dir)*PI/4;
 const dx=R(cos(angle)*100)/100,dy=R(sin(angle)*100)/100;
 const side=!dy,back=dy<0,diag=dx>.1&&!side;

 const point=(x,y)=>[64+(mir?-1-x:x),80+y];
 const pose={main:null,off:null,end:null};
 const forward=[0,0,-.07,-.16,-.18,.08,.6,1,.91,.55,.21,0][i];
 const dip=[0,0,-1,-2,-2,-1,1,2,2,1,0,0][i];
 const tx=R(dx*forward*(B?6:4)),ty=R(dip*(spade||low?2:cut?.5:1)+forward*dy*2),sway=0;
 const ranger=look===1,fire=look===2,ink='#191326',skin='#ffc58a',tan='#dc8150',lit='#ffda9f',deep='#813535',gold='#ffb634',shine='#ffed9a';
 const [shadow,coat,seam,light]=kit[1]?['#52233a','#983d28','#dc7830','#ffcf72']:
   ranger?['#163044','#195044','#45964d','#97d85d']:fire?['#272039','#443452','#796082','#c799ae']:['#16265a','#164691','#147cd0','#37dafa'];
 const scarf=fire?'#f82538':ranger?'#e3a543':'#ff6328';
 const r=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(R(x),R(y),w,h)};
 const box=(x,y,w,h,color)=>{r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,color)};
 const bar=(x,y,u,v,w,color)=>{
  const n=max(abs(u-x),abs(v-y),1);
  for(let j=0;j<=n;j++)r(x+R(j*(u-x)/n)-(w>>1),y+R(j*(v-y)/n)-(w>>1),w,w,color)
 };
 ctx.save();ctx.translate(64,80);if(mir)ctx.scale(-1,1);
 r(-14,-2,28,4,'#10172955');r(-11,-4,22,7,'#10172955');r(-8,-2,16,3,'#15102a66');
 const cape=(look||kit[6]==='cape')&&kit[6]!=='hidden';
 const cloth=()=>{
  if(!back&&bold&&!fire&&mode!=='chest'){
   const len=run?27:move?23:20;
   for(let j=0;j<len;j++){
    const x=tx-3-j,y=ty-23+R((run?-.18:move?.04:.27)*j+Math.min(2,j*.23)*sin(phase*(move?2:1)-j*.28));
    r(x,y,1,6,ink);r(x,y+1,1,4,j>len-4?gold:scarf);r(x,y+1,1,1,j>len-4?shine:'#ffae59');
   }
  }
  if(!cape)return;
  for(let j=0;j<17;j++){
   const end=j/16,s=R(tx-dx*(6+end*(run?(bold?18:11):move?(bold?10:6):3))+end*2*sin(phase-j*.26));
   const w=R((side?4:7)+end*3),y=ty-21+j-(bold&&move?R(end*(run?7:3)):0);
   r(s-w,y,2*w,1,ink);
   if(j>0&&j<16){r(s-w+1,y,2*w-2,1,j===14?gold:fire?'#871833':'#145041');r(s-2,y,4,1,fire?'#c62334':'#268060')}
  }
 };
 const leg=sign=>{
  const front=t*sign,lift=move?max(0,cos(phase)*sign):0;
  const x=R(sign*(side?3:diag?4:4)+dx*front*(run?(bold?11:8):(bold?7:5))+attack*sign*dx*.6);
  const y=R(-1+dy*front*2-lift*strength*(run?(bold?7:5):(bold?4:3))+(side?sign:0));
  const heel=kit[3]==='explorerBoots'?'#698239':kit[3]?'#462138':'#8f4027';
  const sx=R(tx/2)+sign*3;
  const kx=R((sx+x)/2+dx*lift*(run?6:3)),ky=R((ty-12+y-4)/2-lift*1.5);
  for(const [width,col] of [[7,ink],[5,kit[2]?'#914c30':'#203460']]){
   bar(sx,-12+ty,kx,ky,width,col);bar(kx,ky,x,y-4,width,col)
  }
  r(x-2,y-7,4,2,kit[2]?'#de8340':'#365b88');
  box(x-3,y-5,7,5,heel);box(x-3,y-3,side?9:8,5,heel);
  r(x-2,y-4,5,1,kit[3]?gold:'#dd7130');r(x-2,y-2,4,1,'#e68a39');r(x+1,y,3,1,'#542431');
 };
 const bag=()=>{
  if(!kit[13])return;
  const x=tx-(side?15:diag?12:7)-sway,y=ty-22+(move?R((bold?2:1)*cos(phase*2-.7)):breath?1:0);
  box(x,y,14,15,'#864027');box(x-1,y+3,16,8,'#0a615e');box(x+1,y-1,13,7,'#a7562f');
  r(x+2,y,10,2,'#fdb748');r(x+5,y+3,4,7,gold);r(x+6,y+4,2,3,'#24e7e1');
  r(x+2,y+11,10,1,'#ffd36d');r(x+1,y+3,1,6,'#5cced0')
 };
 if(!back)cloth();
 leg(-1);leg(1);
 if(side||diag&&!back)bag();
 if(!back&&fire){
  for(let j=0;j<18;j++){const h=R(2*sin(phase-j*.32));r(tx-4-j,ty-24+h,1,5,ink);r(tx-4-j,ty-23+h,1,3,scarf)}
 }

 const target=Math.atan2(dy,dx);
 const lift=[0,.14,.48,.85,1,.84,.42,0,0,0,0,0][i];
 const drive=[0,0,0,0,0,.08,.53,1,1,.67,.25,0][i];
 const swing=low?[0,-.22,-.55,-.81,-.94,-.75,-.44,0,.5,.56,.21,0][i]:
   cut?[0,-.05,-.15,-.19,-.18,-.12,-.06,0,.1,.14,.11,0][i]:
   [0,0,0,0,0,0,-.04,0,.09,-.08,-.04,0][i];
 const rest=low?-.35:cut?-.49:spade?-.42:-.94;
 const impact=target*(back?.92:hammer||axe?.59:.8)+(low?-.05:spade?.52:cut?.2:pick?-.28:axe?-.22:-.16)*dx;
 const arc=(cut||low?0:spade?.35:hammer?.85:axe?.94:.76)*(B?1.19:.76);
 const a=rest+drive*(impact-rest)-lift*arc+swing*(B?1.2:.72);
 const pair=pick||spade||mace||(axe||hammer)&&B;
 const behind=back&&i>=2&&i<=9;
 const arm=sign=>{
  if(sign<0&&pair)return;
  const weapon=sign===1;
  const sx=tx+sign*(side?1:diag?6:8),sy=ty-21;
  const restX=side?9:diag?10:11;
  let x=tx+sign*(side?5:diag?7:9),y=ty-13;
  if(weapon){
   const reach=(B?16:14)+(low||cut?2:0);
   x=tx+R(restX*(1-drive)+dx*reach*drive+lift*(cut?-5:low?0:7)+drive*(back?11:hammer?21:axe?16:9)*(1-dx));
   y=ty-15+R(dy*drive*reach*(back?.76:.78)+lift*(low?3:cut?-3:spade?-5:B?-13:-10)+drive*(low?5:spade?3:cut?2:axe?-3:0));
  }else{x-=R(forward*(side?7:2));y-=R(4*lift+forward*3)}
  const ex=R((sx+x)/2-2*dx),ey=R((sy+y)/2+2);
  for(const [width,color] of [[7,ink],[5,coat]]){
   bar(sx,sy,ex,ey,width,color);bar(ex,ey,x,y,width,color)
  }
  box(sx-3,sy-2,7,6,seam);r(sx-2,sy-1,4,1,light);
  r(x-2,y-4,5,2,'#af5130');r(x-2,y-4,5,1,kit[7]?light:gold);

  if(weapon){
   const bx=x-R(cos(a)*7),by=y-R(sin(a)*7);
   if(pair){bar(tx-3,sy,bx,by,7,ink);bar(tx-3,sy,bx,by,5,coat)}
   if(B&&!lite&&i>=5&&i<=7&&!probe){
    const length=low?15:cut?18:spade?21:20;
    for(let k=0;k<8;k++){
     const u=a-.075*k;
     r(x+cos(u)*length,y+sin(u)*length,2,2,k>4?'#fff1ad70':'#fffac5d0')
    }
   }
   const h=metal(ctx,key,tier,v,x,y,a,i,{chipped:kit[16]});
   pose.end=point(h.x,h.y);
   if(pair){
    box(bx-3,by-3,7,7,tan);r(bx-2,by-2,5,3,skin);r(bx-2,by-2,3,1,lit);
    if(!behind||bx>tx+11)pose.off=point(bx,by)
   }
  }
  if((weapon?!behind:!side&&!back)||x>tx+11||x<tx-11)pose[weapon?'main':'off']=point(x,y);
  box(x-3,y-3,7,7,kit[9]?'#a62a36':tan);
  r(x-2,y-2,5,3,kit[9]?'#e04d28':skin);r(x-2,y-2,3,1,kit[9]?'#ffc369':lit);
  if(kit[9])r(x-2,y+1,5,1,'#8ca5ba')
 };
 if(side||back)arm(-1);
 if(behind)arm(1);
 // Chaqueta, solapas, cinturón y hebilla.
 const w=(side?6:8)+(bold&&breath===2?1:0);
 box(tx-w,ty-24,w*2+1,15,shadow);
 r(tx-w+1,ty-23,w*2-2,11,coat);r(tx-w+1,ty-23,w*2-4,7,seam);
 r(tx-w+1,ty-21,2,6,light);r(tx+R(dx*3),ty-20,2,6,shadow);
 r(tx-w+1,ty-14,w*2-1,3,'#65272a');r(tx-w+1,ty-14,w*2-2,1,'#c7702a');
 const clasp=tx+R(dx*3);r(clasp-2,ty-14,5,3,gold);r(clasp-1,ty-13,3,1,'#703128');
 if(back){cloth();bag()}
 if(!back&&!side)arm(-1);
 box(tx-w,ty-25,2*w+1,6,'#ab2732');r(tx-w+1,ty-23,w*2-1,2,scarf);r(tx-w+2,ty-23,5,1,shine);
 if(!back&&kit[6]!=='hidden'){
  const knot=tx-(side?5:diag?5:4);
  box(knot-2,ty-23,5,5,scarf);r(knot-1,ty-22,2,2,shine)
 }
 if(kit[8]&&!back){box(clasp-2,ty-21,5,6,gold);r(clasp-1,ty-20,3,3,'#ec2f20');r(clasp,ty-20,1,2,shine)}
 // Cabeza y flequillo escalonados. Los ojos nunca se interpolan.
 ctx.save();ctx.translate(tx+R(dx*(run?(bold?4:2):1)),ty-46+R(move?-.6*cos(phase*2):0)+(reachChest&&i>2&&i<9?2:0));
 const hair=fire?'#422339':'#712f24',dark=fire?'#261a33':'#401d23';
 box(-11,5,22,15,dark);box(-9,9,19,13,back?hair:tan);
 if(back){
  for(let m=0;m<7;m++){const x=-10+3*m,y=14+(m*3)%4;r(x,y,3,4,dark);r(x,y-2,2,4,hair)}
  r(-7,20,15,2,dark);r(-7,22,15,1,ink)
 }else{
  const left=side?1:diag?-5:-8;
  r(left,10,10-left,10,skin);r(left+1,11,8-left,6,lit);
  r(left+1,20,8-left,2,skin);r(left+2,22,6-left,1,ink);
  const eyes=side?[7]:diag?[-1,7]:[-5,4];
  for(const ex of eyes){
   r(ex-1,13,4,1,deep);r(ex,15,3,action==='idle'&&i===6?1:4,ink);
   if(action!=='idle'||i!==6){r(ex,15,1,1,'#fff');r(ex+1,18,1,1,'#156783')}
   r(ex-1,19,3,1,'#ee8b5b')
  }
  if(!side)r(diag?3:-1,20,3,1,deep);
  if(side||diag){box(left-3,14,5,5,tan);r(left-2,15,2,2,skin)}
 }
 const palette={'#':ink,L:fire?'#8a3d39':'#b95826',t:fire?'#d7743c':'#f49a4b',e:hair,d:dark,E:'#da712b'};
 zirconHair.forEach((row,y)=>{for(const [x,n,k] of row)r(x-12+(bold&&y<6?R((6-y)*.23*sin(phase-.7)):0),y,n,1,palette[k])});
 if(kit[0]){
  box(-12,4,25,9,'#414160');box(-8,1,17,6,'#8596ba');r(-10,6,21,4,'#90afd2');r(-8,5,10,2,'#e0effa');r(-11,11,23,2,gold);
  box(-2,8,6,6,gold);r(0,9,2,3,'#2be1e3')
 }
 ctx.restore();

 if(!behind)arm(1);
 ctx.restore();
 if(i>=7){
  // Las partículas quedan en el mundo aunque se retire la mano.
  const j=i-7;
  const [x,y]=j?(hit242||work242(inkless242,key,tier,v,7,dir,look,kit,true).end):pose.end;
  const hue=probe?'#36f5ff':mace?'#ff952e':perfect?['#ffbd58','#ece3ea','#ff814d','#ffc025','#d1ccff','#88ffff','#ed7dff','#ff5020'][tier]:axe?'#ffac50':spade?'#d08035':low?'#b5ff4d':cut?'#ffe586':hammer?'#ffb132':'#a0ebff';
  const pix=(u,w,n,k,col)=>{if([pose.main,pose.off].some(p=>p&&u<p[0]+3&&u+n>p[0]-3&&w<p[1]+3&&w+k>p[1]-3))return;if(u>=1&&w>=1&&u+n<=127&&w+k<=127)r(u,w,n,k,col)};
  const star=(u,w,d,col)=>{
   for(let z=-d;z<=d;z++){const b=max(0,R(d*.38-abs(z)*.72));pix(u-b,w+z,2*b+1,1,col);pix(u+z,w-b,1,2*b+1,col)}
  };
  if((probe&&kit[17]!=='mine')||perfect||mace){
   if(!lite)for(let z=0;z<(B&&probe?2:1);z++){
    const size=4+j*(probe?5:3)-z*8;
    if(size<=0||!B&&!probe)continue;
    for(let k=0;k<90;k++){
     if(!probe&&k%10>=7)continue;
     const a=k*PI/45;
     const u=x+R(size*cos(a)),w=y+R(size*sin(a)*(perfect?1:.53));
     pix(u,w,2,2,hue+(j===4?'9e':'ed'))
    }
   }
   if(perfect&&j<4){star(x,y,8-j*2,'#482144');star(x,y,7-j*2,hue);star(x,y,max(1,4-j),'#fffcd0')}
  }
  if(!lite){
   const bits=B?9:4;
   for(let k=0;k<bits;k++){
    const w=(k*.618+.17)*2*PI,range=(j+1)*(2+k%4);
    const u=R(x+cos(w)*range),z=R(y+sin(w)*range*.76-j*3+j*j*.63);
    if(j===4&&k%2)continue;
    if(k%4===0&&(perfect||probe||mace))star(u,z,2,hue);
    else{pix(u-1,z-1,4,3,spade||axe?'#71322b':'#352642');pix(u,z-1,2,2,k%3===0?'#fff9c0':hue)}
   }
  }
  if(!perfect&&j<2){star(x,y,(lite?2:B?6:4)-j,hue);star(x,y,2-j,'#fffdd2')}
 }
 return pose
}
