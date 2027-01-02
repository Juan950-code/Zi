import {zs242Moves,zs242Index,zs242Show,zs242Frame} from './runtime242.mjs';
import {zs242Icons} from './icons242.mjs';
import {zs241Show,zs241Clip,zs241Index,zs241Hurt,zs241Vector,zs241Ground,zs241Breath,zs241Gait,zs241Lid,zs241Interaction} from './runtime241.mjs';
import {initPilotIcons,installPilot,zsShowBody,zsPlaceImage,zsPortrait,zsWorld,zsHeroSpec} from './pilot.mjs';
import {zsSource,zsFrame,zsJobName,zsContact,zsEnd,zsCycles} from './spriteEngine.mjs';
import {pilotView,paintStock242} from './pilotView.mjs';
import {pilotHTML} from './pilotUI.mjs';
import {synergyRows,discoverSets,depthFactor,lampFactor} from './synergies.mjs';
import {synergyPanel} from './synergyUI.mjs';
import {rarityRank,rarityName,rarityLabel,rarityBadge} from './rarity.mjs';
import {runeArt} from './runeArt.mjs';
import {compassGuide,compassModes,lastEmber,packReason,unlockPack} from './runes.mjs';
import {storageUI,chestDye,exchangeChest,arrangeStorage} from './storageUI.mjs';
import {technicalArt} from './technicalArt.mjs';
import {scanCost,scanTint,veinInSight,startScan,scanOres,repairCredit} from './technical.mjs';
import {expeditionArt} from './expeditionArt.mjs';
import {migrateExpedition,serviceSeconds,registerExpedition,expeditionKeys,planDefs,normalizePlans,findPlan,learnPlan,recyclePlan} from './plans.mjs';
import {planIcon} from './planArt.mjs';
import {planPanel} from './planUI.mjs';
import {relicArt} from './relicArt.mjs';
import {relicPanel} from './relicUI.mjs';
import {relicState,relicDefs,discoverRelic,equipRelic,activeRelic} from './relics.mjs';
import {relicTime,relicSight,relicStack,relicLight,relicYield,crownLoot} from './relicEffects.mjs';
import {roomPanel} from './roomLogic.mjs';
import {roomArt,roomIcon} from './roomArt.mjs';
import {addPassages} from './passages.mjs';
import {chamberPlan,chamberNames,wallBlow,roomCollect} from './roomPlan.mjs';
import {treasureArt} from './treasureArt.mjs';
import {treasureUI} from './treasureUI.mjs';
import {vaultNames,vaultRanks,vaultColors,vaultKeys,vaultCurses,vaultCreate,vaultTransfer} from './treasures.mjs';
import {partialFuel,lamps,isLamp,lampTime,burnLamp,takeLamp,replacement,lampMount,migrateLamps,clipLamp,lampArt} from './lighting.mjs';
import {caverns,portalAt,cavePlan,cavernArt} from './caves.mjs';
import {grades,infoTool,technicalTools,implementsByKey,requiredPick,bestTool,toolArt,toolId,salvageTool,pickDrops} from './implements.mjs';
import {stationJobs,registerJobs,orderTime,pendingTime,reserveService,works,fuels,metalJobs,hotWork,heatLevels,smithState,stockCount,workState,advanceWork,refundOrder,fuelDemand,autoFuel} from './smith.mjs';
import {smithArt} from './smithArt.mjs';
import {ores,deposits,veinBox,veinAt,oreStrike,oreArt,cueState} from './mining.mjs';
import {sizes,packs,parts,extraGear,dockItem,partOf,changePack,worn,dress,loadKit,gearStats,kitArt,wearTool,expeditionSpeed} from './kit.mjs';
import { advanceWarden,attackNames } from './warden.mjs';
import { drawWarden,shatterWarden } from './wardenArt.mjs';
import { prepareRanks,ranks,nextHealth,summonRank,rankVictory,retreat,altarLoot,sanctuaryState,reserved,arenaInside,nearAltar,shrineWalls,changeStage } from './sanctuary.mjs';
import { shrineArt } from './shrineArt.mjs';
import { outfits,available,mayIgnite,igniteOutfit } from './wardrobe.mjs';
import { combatVisuals,octant,elementColor } from './combatVisuals.mjs';
import { spatialIndex,segmentBlocked } from './spatial.mjs';
import { arsenal,foes,lairs,lore,encounter,hostile,defend,advanceCombat } from './combat.mjs';
import { battleArt,impactPlayer } from './battleArt.mjs';
import { faunaNotes,faunaIds,observe,completeEntry,fieldPrize,syncBonds } from './fieldGuide.mjs';
import { createCalls } from './calls.mjs';
import { builds,ranchNames,stock,farmBox,partKey,planLine,price,enclosures,ranchTick } from './ranch.mjs';
import { ranchArt } from './ranchArt.mjs';
import { favorites,bond,feed,stage,visits,compatible,breed } from './bonds.mjs';
import { paintAnimal } from './faunaArt.mjs';
import { settings,siteSize,species,tackle,foods,cycles } from './config.mjs';
import { initArt } from './art.mjs';
import { bakeHero } from './animations.mjs';
import { createAudio } from './audio.mjs';
import { createFauna } from './wildlife.mjs';
import { createEntities } from './entities.mjs';
import { createSaves } from './saves.mjs';
import { setupDebug } from './debug.mjs';
(()=>{
const impacts=[],itemArt={};
document.querySelector('link[rel=apple-touch-icon]').href=document.querySelector('link[rel=icon]').href;
const defaults={wood:0,stone:0,fiber:0,berries:0,axe:0,pickaxe:0,workbench:0,apple:0,mushroom:0,roast:0};
let bag={...defaults},player,resources=[],keys={};
const names={wood:'Madera',stone:'Piedra',fiber:'Fibra',berries:'Bayas',axe:'Hacha',pickaxe:'Pico',workbench:'Mesa de trabajo',apple:'Manzana',mushroom:'Hongo',roast:'Cocinado'};
// Render UI sprites from the same pixel-art sheet as the forest.
const sheet=new Image();
const atlasSrc='assets/atlas.webp';
function icon(k){return '<i aria-hidden="true" class="px px-'+k+'"></i>'}
Object.assign(names,{axe:'Hacha de madera',pickaxe:'Pico de madera',saxe:'Hacha de piedra',spick:'Pico de piedra',bench:'Carpintería',fire:'Fogata',chest:'Cofre',stick:'Palo',board:'Tabla',rope:'Cuerda',blade:'Piedra afilada',wax:'Resina',seed:'Semilla',coal:'Carbón',torch:'Antorcha',sickle:'Hoz',hammer:'Martillo',knife:'Cuchillo',shovel:'Pala'});
Object.assign(names,tackle,ranchNames,{sword:'Espada',spear:'Lanza',bow:'Arco',arrow:'Flecha',shield:'Escudo',armor:'Armadura',hide:'Piel',cinderShard:'Fragmento de Ascua',flameHeart:'Corazón de la Llama'});
for(const [k,[name]] of Object.entries(extraGear))names[k]=name;
species.forEach(([name],i)=>{names['fish'+i]=name;names['grill'+i]=name+' a la brasa'});
for(const [k,name] of ores)names[k]=name;
for(const [k,[name]] of Object.entries({...works,...metalJobs}))names[k]=name;
names.mineCompass='Brújula minera';names.expeditionPack='Mochila de expedición';
names.reinforcedChest='Cofre reforzado';
names.coal='Carbón vegetal';
names.minePlan='Plano de minería';
names.ancientKey='Llave antigua';
for(const m of Object.values({...implementsByKey,...technicalTools}))names[m.k]=m.name;
for(const k in lamps)names[k]=lamps[k].name;
for(const k in names)defaults[k]??=0;
bag={...defaults};
const icons=Object.fromEntries(Object.keys(names).map(k=>[k,icon(k)]));
sheet.onload=()=>{initArt(sheet,itemArt,names);ranchArt(itemArt);battleArt(itemArt);kitArt(itemArt);oreArt(itemArt);smithArt(itemArt);toolArt(itemArt);lampArt(itemArt);treasureArt(itemArt);relicArt(itemArt);expeditionArt(itemArt);technicalArt(itemArt);runeArt(itemArt);initPilotIcons(itemArt);zs242Icons(itemArt);new Phaser.Game(config)};
const ui=id=>document.getElementById(id);
let night=0,hp=100,food=100,preferred='berries',equipped='auto',timer=0,hurt=0,starve=0,clock=0,auto=0,restored={},meal=null,ready=false,lastHUD='',faunaState=[];

const entities=createEntities();
let saves,storageError,started=false;
// El campamento de demostración se carga en otra instancia y nunca abre el almacenamiento real.
const zsCamp=new URLSearchParams(location.search).get('campamento')==='zs23';
let zsDepart=false;
window.addEventListener('pageshow',()=>{zsDepart=false});
function zsCampLink(open){
 const url=new URL(location.href);
 if(open)url.searchParams.set('campamento','zs23');else url.searchParams.delete('campamento');
 zsDepart=open;location.assign(url.href)
}
try{if(!zsCamp)saves=createSaves(localStorage)}catch{storageError='Almacenamiento deshabilitado'}
function load(){
 try{
  const v=saves?.read()?.data;if(!v)return;
  // MVP 1 stored the inventory directly. Keep its contents and initialize survival at 100.
  if(!v.bag){
   for(const k of Object.keys(defaults))if(Number.isSafeInteger(v[k])&&v[k]>=0)bag[k]=v[k];
   return
  }
  bag={...defaults,...v.bag};hp=v.hp;food=v.food;preferred=v.preferred;equipped=v.equipped;restored=v;
  timer=v.timer;hurt=v.hurt;starve=v.starve;clock=v.clock;faunaState=Array.isArray(v.fauna)?v.fauna:[];Object.assign(run,v.run||{})
 }catch(e){storageError=e.message}
}
function save(quiet=false){
 if(zsCamp||zsDepart||!ready||(!started&&!ui('volume')))return true;
 const stored={...bag};
 for(const e of impacts)for(const [k,n] of Object.entries(e.items))stored[k]+=n;
 try{
 if(storageError)throw Error(storageError);
 if(cave){z.underground.x=player.x;z.underground.y=player.y}
 saves.save({run,bag:stored,hp,food,preferred,equipped,timer,hurt,starve,clock,x:cave?.d.x??player.x,y:cave?cave.d.y+26:player.y,remaining:(cave?.surface||resources).slice(0,baseCount).map(r=>r.left),fauna:entities.snapshot('wildlife')});
 if(quiet!==true)ui('status').textContent='Partida guardada en este navegador.';
 return true;
 }catch(e){ui('status').textContent='Error al guardar · '+e.message;notify('No se pudo guardar');return false}
}
let stopPilot=null,zsDirection=2,zsOpen=null;
const zsSites=new Map();
// Estado visual local. No forma parte de la partida ni altera el reloj de combate.
const strides241={phase:0,mode:0,age:0,from:0};
let gesture241=null,station241=null,stowing241=null,breath241=0,guardDir241=2;
function begin241(id,v,dir=zsDirection){
 gesture241={id,v,dir,age:0};stowing241=null
}
function reaction241(delta,cancelRise=false){
 const a=gesture241;
 if(!a)return false;
 if(a.age>=zs241Clip(a.id).duration||a.id===9&&cancelRise){
  gesture241=null;return false
 }
 const img=player.getAt(0);
 zs241Show(img,a.id,zs241Index(a.id,a.age),a.dir,a.v,z.look,showGear());
 if(a.id===9)img.setAlpha(1);
 a.age+=delta;return true
}
// El reloj del gesto no concede objetos ni modifica los tiempos de la simulación.
let job242=null,gesture242=null,impact242=null,punch242=0,offset242=0;
const rich242=()=>!z.reduceFX&&z.quality!==0;
function toolPose242(r){
 const m=infoTool(handTool);
 if(!m)return null;
 const key=r.perfect?'perfect':m.exclusive?m.k:m.f;
 if(!zs242Moves[key])return null;
 const kit=showGear(handTool);
 if(key==='sonarPick')kit[17]='mine';
 return {key,kit,tier:m.t,shown:false}
}
function cancelAction242(){
 const r=action;
 if(!r||r.hit)return;
 if(r.type==='vein'||r.barrier)r.start=clock+.31;
 r.pick=r.using=null;r.queued=0;r.perfect=false;
 if(handTool)stowing241={item:handTool,dir:zsDirection,age:0};
 action=hold=job242=null;mode=elapsed=0;repeating241=false;
 say('Acción cancelada')
}
function pose242(key,dir,tool,first=0,miss=false){
 const k=tool?.k||'';
 return {key,dir,age:zs242Moves[key].starts[first],tier:infoTool(k)?.t||0,kit:showGear(k),miss,frame:-1}
}
function startGesture242(...args){
 gesture242=pose242(...args);stowing241=null
}
function showPose242(a,i){
 zs242Show(player.getAt(0),a.key,i,a.dir,z.look,a.kit,a.tier,a.miss)
}
function tickGesture242(dt,busy){
 const a=gesture242;
 if(!a)return false;
 if(a.age>=zs242Moves[a.key].duration||busy&&!(a.key==='shield'&&guarding)){
  gesture242=null;return false
 }
 showPose242(a,zs242Index(a.key,a.age));a.age+=dt;return true
}
function stationHammer242(){
 const o=worn(z,4);
 return infoTool(o?.k)?.f==='hammer'&&o.life?o:bestTool(carried(),['hammer'])
}
const hammerKey242=o=>o?.k==='heavyHammer'?'heavyHammer':'hammer';
function panel242(key,dir,tool,first=0,miss=false,site=null,freeze=false,kit=null){
 if(!inMenu()||!player||!hp)return;
 clearSite241();
 const canvas=document.createElement('canvas');
 canvas.width=152;canvas.height=96;canvas.className='use241';canvas.setAttribute('aria-hidden','true');
 ui('close').before(canvas);
 station241={...pose242(key,dir,tool,first,miss),canvas,s:site,freeze};
 if(kit)station241.kit=kit;
 stowing241=gesture242=null;zsDirection=dir;player.body.setVelocity(0,0);
 siteTick241(0)
}
function panelTick242(a,dt){
 if(!a.freeze)a.age+=dt;
 const i=zs242Index(a.key,a.age);
 if(i===a.frame)return;
 a.frame=i;showPose242(a,i);
 const body=player.getAt(0);
 if(a.s)return zs241Interaction(a.canvas,body,false,i,a.kit,a.s.k);
 const c=a.canvas.getContext('2d'),f=zsSource(scene,body.texture.key,body.frame.name);
 c.imageSmoothingEnabled=false;c.clearRect(0,0,152,96);
 const ranch=a.key==='milk'||a.key==='shears';
 const [u]=zs241Vector(a.dir),sign=u<-.2?-1:1;
 const x=ranch?76-sign*17:76;
 if(ranch){
  const [, ,marks]=zs242Frame(scene,a.key,7,a.dir,z.look,a.kit,a.tier);
  paintStock242(c,a.key,x+marks.end[0]-64,70+marks.end[1]-80,sign,i)
 }
 c.drawImage(f.image,f.x,f.y,f.w,f.h,x-64,-10,128,128)
}
function siteMotion241(s,point=s,hammer=stationHammer242()){
 if(!s||!player||!hp||!inMenu()||!['chest','reinforcedChest','workbench','bench','anvil','smithy','emberForge'].includes(s.k))return;
 const chest=s.k==='chest'||s.k==='reinforcedChest';
 const dir=Number.isFinite(point?.x)&&Number.isFinite(point?.y)?octant(Math.atan2(point.y-player.y-(chest?4:14),point.x-player.x)):zsDirection;
 if(!chest)return panel242(hammerKey242(hammer),dir,hammer,0,false,s);
 clearSite241();
 const canvas=document.createElement('canvas');
 canvas.width=152;canvas.height=96;canvas.className='use241';canvas.setAttribute('aria-hidden','true');
 ui('close').before(canvas);
 station241={s,chest,dir,canvas,age:0,frame:-1};stowing241=null;
 player.body.setVelocity(0,0);
 siteTick241(0)
}
function siteTick241(dt){
 const a=station241;
 if(!a||!inMenu())return;
 if(a.key)return panelTick242(a,dt);
 a.age=Math.min(900,a.age+dt);
 const i=zs241Index(11,a.age);
 if(i===a.frame)return;
 a.frame=i;
 const body=player.getAt(0),kit=showGear();
 zsDirection=a.dir;
 zs241Show(body,11,i,a.dir,a.chest?'A':'B',z.look,kit);
 zs241Interaction(a.canvas,body,a.chest,i,kit,a.s.k)
}
function clearSite241(){
 station241?.canvas.remove();station241=null
}
function leavePilot(){
 if(stopPilot){stopPilot();stopPilot=null}
 overlay.classList.remove('pilotStage');zsOpen=null;clearSite241()
}
function openPilot(){
 page('TALLER DE ARTE · ZS.2.4.2',pilotHTML(),'pilotStage');
 const kit=visualKit(kitKeys());
 kit[14]=!!z.lit;kit[15]=zsDraft();
 if(frontMenu&&!zsCamp){
  const test=document.createElement('button');
  test.id='testCamp';test.textContent='Probar en el bosque';
  test.onclick=()=>{if(!storageError||!started)zsCampLink(true);else showSlots()};
  ui('artExport').before(test)
 }
 stopPilot=pilotView(scene,z.look,kit,z.reduceFX||z.quality===0);
 ui('artPlay').focus({preventScroll:true})
}
function slotButton(){
 const button=document.createElement('button');
 button.id='slotManager';
 button.textContent=saves?'Partidas · '+saves.id:'Sin guardado local';
 button.onclick=showSlots;
 if(!zsCamp)ui('modal-content').append(button);
 else{
  button.textContent='Salir de la prueba';button.onclick=()=>zsCampLink(false);
  ui('modal-content').append(button)
 }
 if(!hp)return;
 const lab=document.createElement('button');
 lab.className='pilotLaunch';lab.id='openPilot';lab.textContent='Taller de arte';
 lab.onclick=openPilot;ui('modal-content').append(lab);
}
function switchSlot(n,action){
 if(!saves)return alert(storageError);
 try{
  const old=action==='restore'?null:saves.read(n);
  if(action==='reset'&&old&&!confirm('¿Reiniciar la partida '+n+'? El progreso actual reemplazará su copia anterior.'))return;
  if(action==='restore'&&!confirm('¿Recuperar la copia de la partida '+n+'? Se conservarán los datos actuales en el navegador.'))return;
  if(!(action==='restore'&&n===saves.id)&&!save(true))throw Error(ui('status').textContent);
  sessionStorage.setItem('zirionNew','1');
  if(action==='reset')saves.reset(n);
  if(action==='restore')saves.restore(n);
  saves.select(n);
  ready=false;location.reload();
 }catch(e){try{sessionStorage.removeItem('zirionNew')}catch{}alert('No se pudo cambiar de partida. '+e.message)}
}
function showSlots(){
 if(!saves)return alert(storageError);
 let html='<div class="save-list">';
 for(let n=1;n<=settings.slots;n++){
  html+='<section><b>Partida '+n+(n===saves.id?' · Actual':'')+'</b>';
  try{
   const entry=saves.read(n),live=n===saves.id&&started;
   const occupied=entry||live;
   const date=entry?.at?new Date(entry.at).toLocaleString('es-CR'):entry?'Guardado anterior':live?'En curso':'Vacía';
   html+='<small>'+date+'</small>';
   html+=B(occupied?'Continuar':'Crear',()=>live?(frontMenu?(titleScreen(),ui('enterForest').click()):hp?closeModal():deathMenu()):switchSlot(n,'open'),'green');
   if(occupied)html+=B('Reiniciar',()=>switchSlot(n,'reset'));
   if(entry?.backup&&saves.recoverable(n))html+=B('Recuperar copia',()=>switchSlot(n,'restore'));
  }catch{html+='<small>Guardado incompatible o dañado. Se conserva intacto.</small>';if(saves.recoverable(n))html+=B('Recuperar copia',()=>switchSlot(n,'restore'))}
  html+='</section>';
 }
 page('PARTIDAS',html+'</div>'+B('Volver',()=>hp?(frontMenu?titleScreen():openPause()):deathMenu()));
}
function meter(key,value,label){
 const n=Math.ceil(value/10),total=Math.ceil(value);
 return '<div class="hud-box" title="'+label+' '+total+' / 100">'+Array.from({length:5},(_,i)=>'<span class="unit">'+icon(key==='heart'?'empty':'food')+'<span style="width:'+Math.min(100,Math.max(0,50*(n-i*2)))+'%">'+icon(key)+'</span></span>').join('')+'<b>'+total+'</b></div>'
}
function paint(){
 const key=[Math.ceil(hp),Math.ceil(food),preferred,bag[preferred],equipped,Math.floor(clock)].join('/');
 if(key===lastHUD)return;lastHUD=key;
 const h=ui('hud');
 h.innerHTML=meter('heart',hp,'Vida')+meter('food',food,'Alimentación')+'<div class="hud-box">'+icon(night>.5?'moon':'sun')+' '+worldTime()+'</div>';
 h.classList.toggle('critical',hp<=20);
 const state=hp<=0?'Sin vida':hp<=20?'Crítico':hp<=40?'Grave':hp<=60?'Herido':hp<=80?'Herido leve':'Saludable';
 const fed=food===0?'Inanición':food<=20?'Sin carrera':food<=40?'Hambriento':food<=60?'Hambre leve':food<=80?'Alimentado':'Saciado';
 ui('condition').textContent=state+' · '+fed;
 if(z?.blessing?.until>clock)h.innerHTML+='<div class="hud-box" style="color:#8af9ec">'+['Luz','Fuerza','Fortuna','Resistencia'][z.blessing.id]+' · '+Math.ceil(z.blessing.until-clock)+' s</div>';
 if(z?.curse?.until>clock)h.innerHTML+='<div class="hud-box" style="color:#ffacde">'+vaultCurses[z.curse.id]+' · '+Math.ceil(z.curse.until-clock)+' s</div>';
 ui('quick').innerHTML=icon(preferred)+' F · '+names[preferred]+' × '+bag[preferred];
 ui('tool').textContent='Herramientas · '+(equipped==='auto'?'Automáticas':names[equipped]);
}
function changeHP(n,cause='Inanición',fire=false){
 if(n<0&&run.shield)return;
 if(fire&&z.emberShield>clock)return;
 const rescued=fire&&lastEmber(z,clock,hp,-n,worn(z,8),limits.runeCharm);
 const prev=hp;hp=rescued?1:Math.max(0,Math.min(100,hp+n));paint();
 if(rescued){
  notify('Última Ascua · 1 PV · Inmunidad al fuego durante 3 s');tone(730);save(true)
 }else if(n<0&&fire&&cause!=='Fuego')wear(worn(z,8));
 if(hp<prev){
  hurt=10;timer=0;
  if(hp>0)begin241(7,zs241Hurt(prev-hp));
  ui('hud').firstChild.classList.add('damage');
  if(!z.reduceFX&&z.quality!==0)ui('injury').animate([{boxShadow:'inset 0 0 65px #fa2626'},{boxShadow:'none'}],450)
 }else if(hp>prev)ui('hud').firstChild.classList.add('restored');
 if(prev!==hp)spark(hp<prev?0xff7467:0x84ffa6,(hp>prev?'+':'')+(hp-prev));
 if(!hp&&prev)outOfHealth(cause)
}
function spend(n){food=Math.max(0,food-n);paint()}
function step(dt,moving,running){
 clock+=dt;auto+=dt;
 spend(dt*depthFactor(!!cave&&worn(z,3)?.k==='explorerBoots',z.slots.length===45&&!!z.compass,running)*(vaultAffliction(0)?2:1)/(running?(food<=40?6:8):moving?20:60));
 hurt=Math.max(0,hurt-dt);
 if(food===0){
  starve+=dt;
  if(starve>=5){starve-=5;changeHP(-5)}
 }else starve=0;
 if(hp>0&&hp<100&&food>80&&!running&&!hurt){
  timer+=dt;
  if(timer>=5){timer-=5;const amount=Math.min(100-hp,food>99?5:2);spend(amount/5);changeHP(amount)}
 }else timer=0;
 if(auto>=settings.autosaveSeconds){auto=0;save(true)}
}
const run={deaths:0,life:0,total:0,shield:0,fire:0,cause:'',lost:[],cook:0};
let dying=0,markers=[],effects=[],warning='';
const fireDistance=()=>Math.min(Math.hypot(player.x-653,player.y-128),...z.sites.filter(s=>s.k==='fire').map(distanceTo));
const burning=()=>z.sites.some(s=>s.k==="fire"&&distanceTo(s)<19)||Math.hypot((player.x-653)/23,(player.y-128)/17)<1;
const distanceTo=p=>Math.hypot(player.x-p.x,player.y-p.y);
const nearestPack=()=>run.lost.findIndex(p=>distanceTo(p)<=52);
const timeLabel=t=>Math.floor(t/60)+' min '+Math.floor(t%60)+' s';
function worldTime(){
 const minutes=settings.startMinute+Math.floor(clock);
 return 'Día '+(1+Math.floor(minutes/1440))+' · '+[Math.floor(minutes/60)%24,minutes%60].map(n=>String(n).padStart(2,'0')).join(':')
}
function dropMarkers(){
 markers.forEach(o=>o.destroy());markers=[];
 for(const p of run.lost){
  const sc=player.scene;
  const obj=sc.add.container(p.x,p.y).setDepth(690);
  obj.add([sc.add.ellipse(0,0,38,10,0x24112a,.55),sc.add.image(0,-22,'lostBag').setDisplaySize(40,34),
   sc.add.triangle(0,-50,0,0,14,0,7,8,0xffdd64).setStrokeStyle(2,0x552622)]);
  markers.push(obj)
 }
 ui('lost').textContent=markers.length?'Mochilas por recuperar · '+markers.length:'';
}
function recover(i){
 const [p]=run.lost.splice(i,1);
 for(const [k,v] of Object.entries(p.items))bag[k]+=v;
 dropMarkers();renderBag();receive(p.items);save();say('Recuperaste tu mochila.');spark(0xffd454,'Recuperado')
}
function spark(color,text){
 const sc=player.scene,obj=sc.add.container(player.x,player.y-57).setDepth(710);
 obj.add(sc.add.text(0,0,text,{fontFamily:'monospace',fontSize:'16px',fontStyle:'bold',color:'#'+color.toString(16).padStart(6,'0'),stroke:'#211626',strokeThickness:4}).setOrigin(.5));
 for(let j=0;j<8;j++)obj.add(sc.add.rectangle(0,0,4,4,color));
 effects.push({obj,t:0})
}
function surroundings(dt){
 run.life+=dt;
 run.shield=Math.max(0,run.shield-dt);
 markers.forEach((m,i)=>m.getAt(1).y=-22+2*Math.sin(clock*4+i));
 for(let i=effects.length-1;i>=0;i--){
  const e=effects[i],o=e.obj;e.t+=dt;const a=e.t;
  if(a>=.85){o.destroy();effects.splice(i,1);continue}
  o.getAt(0).y=-a*38;o.alpha=Math.min(1,3-3*a);
  for(let j=1;j<=8;j++)o.getAt(j).setPosition(Math.sin(j*2.4)*(15+32*a),22-55*a+45*a*a+Math.cos(j*2.4)*12)
 }
 ui('pan').hidden=true;
 if(burning()&&!run.shield){
  run.fire+=dt;
  if(run.fire>=1){run.fire-=1;if(!run.shield)fireRune();changeHP(-5*(1-gearStats(kitKeys()).fire/100),'Fuego',true);if(!hp)return}
 }else run.fire=0;
 const hint=run.shield?'Protección · '+Math.ceil(run.shield)+' s':burning()?'¡Fuego! Sal de las llamas':run.cook?'Cocinando…':food===0?'Inanición · Come ahora':food<=20?'Hambre crítica · F para comer':hp<=20?'Vida crítica':'';
 if(hint!==warning){ui('danger').textContent=warning=hint}
 player.getAt(0).setAlpha(run.shield>0&&!z.reduceFX&&z.quality!==0?.65+.35*Math.cos(16*run.shield):1);
}
function outOfHealth(cause='Inanición'){
 if(cave)caveTravel(null);
 if(['calling','battle'].includes(shrine.stage)){retreat(z);chant=0}
 resetBattle();
 player.body.setVelocity(0,0);
 cast=null;run.cause=cause;run.deaths++;run.cook=0;
 meal=null;gesture241=stowing241=job242=gesture242=impact242=null;clearSite241();
 cancelPlace();hold=null;z.lit=false;action=null;mode=0;elapsed=0;
 for(const e of impacts.splice(0)){
  for(const [k,n] of Object.entries(e.items))bag[k]+=n;
  releaseEffect(e)
 }
 const items={};
 for(const k of ['wood','stone','fiber','stick','board','blade','seed','wax','coal','rope',...Object.keys(foods)]){
  const n=Math.floor(bag[k]/2);
  if(n){bag[k]-=n;items[k]=n}
 }
 run.last=items;
 if(Object.keys(items).length)run.lost.push({x:player.x,y:player.y,items});
 renderBag();save(true);
 dying=1;drawFall241(0);player.setDepth(720);player.getAt(0).setAlpha(1);
 ui('game-wrap').classList.add('fading')
}
function drawFall241(ms){
 zs241Show(player.getAt(0),8,zs241Index(8,ms),zsDirection,'B',z.look,showGear())
}
function deathMenu(){
 const items=Object.entries(run.last||{}).map(([k,n])=>icon(k)+' × '+n).join('  ');
 modal('HAS MUERTO','<p class="cause">'+run.cause+'</p><div class="report"><span>Tiempo con vida</span><b>'+timeLabel(run.life)+'</b><span>Días completos</span><b>'+Math.floor(run.life/1440)+'</b><span>Recursos obtenidos</span><b>'+run.total+'</b><span>Muertes</span><b>'+run.deaths+'</b></div><p>'+(items?'Vuelve a la mochila y pulsa E para recuperar':'Conservaste todos tus objetos.')+'</p><div class="dish">'+items+'</div><button class="green" id="again">Reaparecer</button> <button id="return">Menú</button>');
 ui('again').onclick=respawn;slotButton();
 ui('return').onclick=()=>{modal('Zirion: The First Flame','<p>Partida guardada · '+worldTime()+'</p><button id="again">Reaparecer</button> <button id="newGame">Nueva partida</button>');ui('again').onclick=respawn;ui('newGame').onclick=ui('reset-btn').onclick}
}
function respawn(){
 hp=100;food=60;starve=hurt=timer=run.fire=run.life=run.total=0;run.shield=5;run.cause='';
 player.body.reset(settings.spawn.x,settings.spawn.y);player.setDepth(281);facing=0;zsDirection=2;
 begin241(9,'A',2);reaction241(0);
 Object.assign(strides241,{phase:0,mode:0,age:0,from:0});breath241=0;
 ui('close').hidden=false;ui('game-wrap').classList.remove('fading');dropMarkers();paint();save();closeModal();
 spark(0x94ffbd,'+100');say(run.lost.length?'Busca la mochila dorada y pulsa E.':'Has reaparecido.')
}
function startAdvanced(){
 player.scene.textures.addCanvas('lostBag',itemArt.bag);dropMarkers();
 if(!hp){if(run.cause){drawFall241(1200);deathMenu()}else outOfHealth()}

}
function eat(k){
 if(cast||roll||swing||guarding||placing)return;if(run.cook){say('Espera a que termine la cocción.');return}if(!hp||meal||action||!foods[k]||!bag[k]||food>99){
  say(food>99?'Ya estás completamente alimentado.':action?'Termina de recolectar primero.':'Elige un alimento disponible en la mochila.');return
 }
 preferred=k;if(inMenu())closeModal();
 meal={k,ms:0,dir:zsDirection};stowing241=null;
 player.body.setVelocity(0,0);paint()
}
function chew(delta){
 const a=meal;
 // El bocado conserva los 850 ms de la partida y la escala del cuerpo.
 if(!reaction241(delta,true)){
  const i=zs241Index(10,a.ms*900/850);
  zs241Show(player.getAt(0),10,i,a.dir,a.k==='apple'?'A':'B',z.look,showGear(),'',a.k)
 }
 a.ms+=delta;
 if(a.ms<850)return;
 meal=null;
 if(!(bag[a.k]>0)||!sum(z.slots,a.k)){say('El alimento ya no está en la mochila.');return}
 bag[a.k]--;
 const [f,h]=foods[a.k];food=Math.min(100,food+f);starve=0;changeHP(h);
 renderBag();save();say('Consumiste '+names[a.k]+'.')
}
function chooseItem(k){
 const edible=foods[k],tool=['axe','pickaxe'].includes(k);
 modal(icon(k)+' '+names[k].toUpperCase(),'<p>'+descriptions[k]+'</p><p>En la mochila · '+bag[k]+'</p>'+
 (edible?'<p>Alimento +'+edible[0]+' · Vida +'+edible[1]+'</p><button id="use" class="green" '+(food>99||action||meal?'disabled':'')+'>'+(food>99?'Estás saciado':'Comer')+'</button> <button id="select">Asignar a F</button>':
 tool?'<button id="use">'+(equipped===k?'Volver a automático':'Equipar')+'</button>':'')+' <button id="backpack">Volver</button>');
 ui('backpack').onclick=openInventory;
 if(edible){
  ui('use').onclick=()=>eat(k);ui('select').onclick=()=>{preferred=k;paint();save();closeModal()}
 }else if(tool)ui('use').onclick=()=>{equipped=equipped===k?'auto':k;paint();save();closeModal()}
}
function setupSurvival(){
 ready=true;
 if(restored.x!=null)player.body.reset(restored.x,restored.y);
 resources.forEach((r,i)=>{r.left=restored.remaining?.[i]||0;r.active=!r.left;grow(r)});
 paint();startAdvanced();
 ui('quick').onclick=()=>eat(preferred);
 window.addEventListener('pagehide',()=>save(true));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){save(true);player.body.setVelocity(0,0);player.scene.input.keyboard.resetKeys()}});
 window.addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!inMenu())eat(preferred)})
}
function grow(r){
 if(r.type==='vein'){
  if(r.active&&intersects(veinBox(r),{x:player.x-9,y:player.y-10,w:18,h:10})){
   r.active=false;r.left=2;z.recovery[r.uid]=clock+2
  }
  r.wall.body.enable=r.active;
 if(!r.rubble){
 const rubble=r.rubble=r.container.scene.add.graphics();r.container.add(rubble);
 for(let j=0;j<9;j++){
 const x=(j*13%33)-16,y=-(j*7%9);
 rubble.fillStyle(0x241f32).fillRect(x,y-4,8,5).fillStyle(j%3?0x786978:0xada4a2).fillRect(x+1,y-4,5,3)
 }
 }
 r.container.list.forEach((child,i)=>{if(i)child.setVisible(child===r.rubble?!r.active:r.active)});
  r.container.setPosition(r.x,r.y).setRotation(0).setAlpha(1).setScale(r.active?1:.68).setVisible(true);
  if(!r.damage)r.lines.clear();
  return
 }
 const {type,container:c,left}=r;
 const progress=1-left/cycles[type],stage=r.active?5:Math.min(4,Math.floor(progress*5));
 if(stage===r.stage)return;r.stage=stage;
 c.setPosition(r.x,r.y).setRotation(0).setAlpha(1).setVisible(true);
 const img=c.getAt(1),tree=type==='tree',fruit=type==='fruit';
 c.setScale(1);
 if(tree||type==='rock'){
  const stump=tree&&stage<2;
  img.setVisible(!stump);if(tree)r.remains.setVisible(stump);
  if(tree)c.getAt(2).setVisible(!stump);
  if(!r.active&&!stump)c.setScale(tree?.15+stage*.15:.23+stage*.12)
 }else if(type==='bush'){
  img.setTexture(r.active?'bush':'bare');c.setScale(.78+.044*stage)
 }else if(fruit){
  r.fruits.forEach((a,i)=>a.setVisible(stage>i).setDisplaySize(6+stage*2,6+stage*2))
 }else c.setScale(r.active?1:.1+stage*.15)
}
function seasons(dt){
 let miningHint=false,closest=65,txt='Acércate a un recurso y pulsa E.';
 for(const r of resources){
  if(!r.active){
   r.left=Math.max(0,r.left-dt);r.active=r.left===0;
   if(!r.shaking&&(r.type!=='vein'||r.active))grow(r)
  }
  const dist=veinDistance(r);
  if(dist<closest){
   closest=dist;miningHint=r.type==='vein';
   const name={tree:'Árbol',rock:'Roca',bush:'Arbusto',fruit:'Manzano',mushroom:'Hongo'}[r.type];
   if(r.type==='vein'){
    const cue=cueState(r,clock);
    txt=ores[r.ore][1]+' · '+deposits[r.tier][0]+' · '+(!r.active?'Vuelve en '+Math.ceil(r.left)+' s':!chooseTool(r)?'Necesitas un pico de '+ores[r.ore][6]:cue.visible?cue.ready?'¡E ahora!':'Pulsa E al destellar':'E · Minar');
   }else txt=name+(r.active?' · E para recolectar':' · Vuelve en '+Math.ceil(r.left)+' s')
  }
 }
 if(fireDistance()<=66)txt=burning()?'Fuego · −5 de vida/s':'Fogata · E para cocinar';
 if(nearestPack()>=0)txt='Mochila · E para recuperar';
 if(riverNear()&&!cast)txt='P · Pescar o abrir el álbum';const station=nearestSite(),pickup=z.floor.find(a=>a.caveId===cave?.id&&distanceTo(a)<52);
 if(station)txt='E · '+(station.k==='reinforcedChest'?station.name+' · '+station.slots.filter(Boolean).length+'/30'+(station.slots.every(Boolean)?' · Lleno':''):names[station.k]);
 if(pickup)txt='E · Recoger '+names[pickup.o.k]+' · '+rarityName(pickup.o.k);
 if(nearestPack()>=0)txt='Mochila · E para recuperar';
 const animal=wildlife&&nearbyPets()[0];
 if(animal&&!cast&&!placing&&!miningHint)txt='V · '+favorites[animal.id][0]+(closest<65?' · E para recolectar':' · Animales');
 const farmPiece=nearestFarm();if(farmPiece&&!placing&&!miningHint)txt='G · '+builds[farmPiece.k][0]+(closest<65?' · E para recolectar':' · Gestionar');
 const gate=!cave&&atDoor();if(gate)txt='E · Entrar · '+caverns[gate.level][0];
 if(cave&&nearC())txt='E · '+nearC().label;
 if(ui('near').textContent!==txt)ui('near').textContent=txt
}
function renderBag(){sync();draw3()}
let messageUntil=0;
function say(t){messageUntil=performance.now()+2400;ui('message').textContent=t}
const overlay=document.getElementById('modal'),card=overlay.querySelector('.modal-card');
let closing,job;
function stopJob(){
 clearTimeout(job);job=null
}
function modal(title,html){leavePilot();workPanel=null;overlay.classList.remove('smith','toolRoom');clearInterval(portraitTimer);overlay.classList.remove('forge');guarding=false;calls.stop();overlay.classList.remove("fieldOpen");if(placing)cancelPlace();reelStop=null;overlay.classList.remove("angling");drawer(false);ui('radar').classList.remove('large');overlay.classList.remove('welcome','brandDialog');
 ui('close').hidden=!hp;
 stopJob();clearTimeout(closing);overlay.classList.remove('pack','newpage','book','tech','leather');
 overlay.classList.remove('leaving');
 document.getElementById('modal-title').innerHTML=title;
 document.getElementById('modal-content').innerHTML=html;
 overlay.style.display='flex';
}
function closeModal(){
 const a=station241;
 if(a?.key==='rod'||a?.key==='net'){
  const first=a.key==='rod'?13:9;
  if(a.freeze)gesture242={key:a.key,dir:a.dir,kit:a.kit,tier:a.tier,miss:true,age:zs242Moves[a.key].starts[first]};
  else if(a.age<zs242Moves[a.key].duration)gesture242={key:a.key,dir:a.dir,kit:a.kit,tier:a.tier,miss:a.miss,age:a.age}
 }
 leavePilot();workPanel=null;clearInterval(portraitTimer);calls.stop();if(!hp)return;
 if(frontMenu){if(!overlay.classList.contains('welcome'))titleScreen();return}reelStop=null;
 if(overlay.classList.contains('leaving'))return;
 stopJob();overlay.classList.add('leaving');
 closing=setTimeout(()=>{overlay.style.display='none';overlay.classList.remove('leaving')},145)
}
function receive(items){
 for(const [key,n] of Object.entries(items)){
  const slot=document.querySelector('[data-slot="'+key+'"]');
  if(!slot)continue;
  slot.classList.add('reward');
  const label=document.createElement('span');
  label.className='bonus';label.textContent='+'+n;
  slot.append(label);
  setTimeout(()=>{label.remove();slot.classList.remove('reward')},1050)
 }
}
function can(cost){return Object.entries(cost).every(([k,v])=>bag[k]>=v)}
function costText(cost){return Object.entries(cost).map(([k,v])=>icons[k]+' '+v).join('　')}
function drawPack(c){
const ink='#1b101a',gold='#ffc265',level=sizes.indexOf(z.slots.length),[,tan,hi,lo]=packs[level],extra=(z.slots.length/5-3)*35;
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function box(x,y,w,h,col,b=2){
 r(x+b,y,w-2*b,h,col);r(x,y+b,w,h-2*b,col);
 if(b>2)r(x+2,y+2,w-4,h-4,col)
}
function leather(x,y,w,h){
 box(x,y,w,h,ink,6);box(x+2,y+2,w-4,h-5,lo,5);box(x+3,y+3,w-6,h-9,hi,4);box(x+5,y+5,w-10,h-12,tan,3);
 for(let i=x+8;i<x+w-8;i+=5)r(i,y+5,3,1,'#ffb962')
}
leather(79,3,67,40);box(87,11,51,31,ink,4);box(89,13,47,30,'#192622',3);
for(let x of [3,187]){
 leather(x,77,35,79);leather(x,79,35,23);r(x+5,102,22,2,lo);r(x+6,111,23,1,hi)
}
leather(15,21,195,160+extra);leather(18,17,189,42);
for(let x of [35,176]){
 box(x,17,15,44,ink);r(x+2,18,11,40,'#713420');r(x+3,18,2,38,'#ab5229');r(x+10,18,1,38,'#552219');
 for(let y of [22,28,34,53])r(x+6,y,3,2,ink);
 box(x-2,37,19,14,ink);box(x,39,15,10,gold,1);r(x+2,41,11,6,lo);r(x+6,41,3,7,'#ffe69a')
}
box(55,27,115,21,lo);box(56,28,113,18,ink);box(57,29,111,16,'#412129');
for(let x of [60,162]){r(x,36,3,3,lo);r(x,35,2,2,gold)}
if(level===2)for(let x=20;x<207;x+=12)box(x,18,5,5,hi);
if(level===3){box(55,3,115,16,ink);box(57,5,111,12,'#dcb077');for(let x of [75,145])r(x,4,7,14,lo)}
if(level===5){box(55,3,115,16,ink);box(57,5,111,12,'#dfa552');for(const x of [75,145])r(x,4,7,14,lo);box(102,1,21,23,ink);r(111,5,3,15,hi);r(107,9,11,3,hi)}
if(level===4){box(100,2,25,24,ink);box(102,4,21,20,gold);box(106,10,13,12,'#f34415');r(111,6,4,13,'#fff199')}
box(20,61,185,113+extra,lo,4);box(21,62,183,110+extra,hi,3);box(22,63,181,108+extra,lo);
for(let i=27;i<197;i+=5)r(i,174+extra,3,1,hi)
for(let i=0;i<z.slots.length;i++){
 let x=24+i%5*36,y=65+Math.floor(i/5)*35;
 box(x,y,33,33,'#e18b43');box(x,y,33,32,ink);box(x+1,y+1,31,30,'#211b29');box(x+2,y+3,29,28,'#332c39');
}
}
const descriptions={
 apple:'Manzana del bosque. Recupera 15 de alimento y 2 de vida.',
 mushroom:'Hongo comestible. Recupera 8 de alimento.',
 roast:'Hongo cocinado. Recupera 18 de alimento y 3 de vida.',
 wood:'Se obtiene de los árboles. Sirve para fabricar herramientas y la mesa de trabajo.',
 stone:'Se extrae de las rocas. Convierte dos piedras en un filo.',
 fiber:'Tres fibras permiten fabricar una cuerda.',
 berries:'Fruto de arbusto. Recupera 10 de alimento.',
 axe:'Al talar un árbol obtienes 3 unidades de madera en lugar de 1.',
 pickaxe:'Al picar una roca obtienes 3 unidades de piedra en lugar de 1.',
 workbench:'Colócala en una casilla libre. Acércate para fabricar herramientas.'
};
const limits={rod:35,rod2:85,net:30,axe:40,pickaxe:40,saxe:100,spick:100,hammer:100,shovel:80,knife:60,sickle:80,torch:600};
const stations=['reinforcedChest','workbench','fire','bench','chest'];
const product={
 stick:[4,{wood:1},0],board:[2,{wood:1},0],rope:[1,{fiber:3},1],blade:[1,{stone:2},2],
 axe:[1,{stick:2,wood:3,rope:1},3],pickaxe:[1,{stick:2,wood:3,rope:1},3],
 workbench:[1,{board:6,stick:4,rope:2},4],fire:[1,{stone:5,wood:3,stick:2},-1],
 saxe:[1,{blade:2,stick:2,rope:1},6,'workbench'],spick:[1,{blade:3,stick:2,rope:1},6,'workbench'],
 hammer:[1,{stone:3,stick:2,rope:1},4,'workbench'],shovel:[1,{board:2,stick:2,stone:1},7,'workbench'],
 knife:[1,{blade:1,stick:1,rope:1},6,'workbench'],sickle:[1,{blade:2,stick:1,rope:1},7,'workbench'],
 bench:[1,{board:10,stick:4,rope:3},5,'workbench'],chest:[1,{board:8,rope:2},8,'bench'],
 coal:[1,{wood:2},-1,'fire'],torch:[1,{stick:1,wax:1,coal:1},9,'workbench'],roast:[1,{wood:1,mushroom:1},-1,'fire']
};
Object.assign(product,{rod:[1,{wood:5,fiber:3},-1],rod2:[1,{board:3,rope:2,wax:2},4,'workbench'],bait:[1,{berries:2},-1],lure:[1,{worm:1,berries:1},-1],net:[1,{fiber:8,rope:3},1],trap:[1,{stick:5,fiber:4},0]});
Object.assign(descriptions,{rod:'35 lances. Pulsa P en la orilla del río.',rod2:'85 lances. Atrae peces raros.',net:'Duplica las tres capturas más comunes.',bait:'Atrae especies menos frecuentes.',worm:'Aparece al recoger arbustos.',lure:'Aumenta la probabilidad de peces raros.',trap:'Instálala con P en la orilla. Revisa cada dos minutos de juego.'});
species.forEach(([name,,,points],i)=>{
 const k='fish'+i,out='grill'+i;
 foods[out]=[points,0];product[out]=[1,{[k]:1,wood:1},-1,'fire'];
 descriptions[k]='Cocina en la fogata con una madera.';descriptions[out]='Recupera '+points+' de alimento.'
});
Object.assign(limits,{bucket:50,shears:40});
Object.assign(foods,{milk:[12,2],omelet:[32,5],custard:[45,8]});
Object.assign(product,{
 bucket:[1,{wood:3,fiber:2},-1],shears:[1,{blade:2,stick:2},-1],
 fodder:[4,{fiber:2},-1],omelet:[1,{egg:2,wood:1},-1,'fire'],
 custard:[1,{milk:1,egg:1,berries:2,wood:1},-1,'fire']
});
Object.assign(descriptions,{bucket:'Recoge agua junto al río y leche de vacas adultas con G.',shears:'Recoge lana de ovejas adultas con G.',wool:'Lana de oveja.',milk:'Bebida o ingrediente de flan.',egg:'Ingrediente para cocinar en la fogata.',fodder:'Almacena en un comedero o silo.',water:'Llena el bebedero desde Ganadería.',compost:'Abono producido por animales del corral.',omelet:'Recupera 32 de alimento y 5 de vida.',custard:'Recupera 45 de alimento y 8 de vida.'});
Object.assign(limits,{sword:90,spear:65,bow:80,shield:60,armor:95});
Object.assign(product,{
 sword:[1,{wood:2,stone:4,fiber:1},-1],spear:[1,{wood:3,stone:2},-1],
 bow:[1,{wood:4,fiber:4},-1],arrow:[6,{wood:1,stone:1},-1],
 shield:[1,{wood:5,fiber:2},-1],armor:[1,{hide:2,fiber:4},-1]
});
Object.assign(descriptions,{sword:'Espada rápida · H para equipar.',spear:'Mayor alcance y daño · H para equipar.',bow:'Dispara con J. Requiere flechas.',arrow:'Munición del arco.',shield:'Mantén K para bloquear.',armor:'Reduce el daño un 35 %.',hide:'Se usa para confeccionar armaduras.',cinderShard:'Brasa recuperada de la sierra.',flameHeart:'Trofeo del Guardián de la Brasa.'});
for(const [k,[name,slot,cost,desc]] of Object.entries(extraGear)){product[k]=[1,cost,-1];limits[k]=80;descriptions[k]=desc}
for(const [k,name,time,d,m,l,pick] of ores)descriptions[k]=name+' en bruto · Pico de '+pick+'. Pulsa E al destellar la marca para duplicar el daño.';
for(const [k,[name,cost,width,height,depth]] of Object.entries(works)){
 siteSize[k]={width,height,depth};stations.push(k);product[k]=[1,cost,-1];
 descriptions[k]='Coloca desde la mochila y pulsa E para gestionar pedidos.'
}
for(const [k,[name,site,cost,num,time]] of Object.entries(metalJobs))descriptions[k]=names[site]+' · '+time+' s · '+Object.entries(cost).map(([m,n])=>n+' '+names[m]).join(' + ')+' → '+num+' '+name;
descriptions.mineCompass='Eco del explorador · Equípala en el cinturón. Pulsa su icono para alternar exploración, retorno y descenso descubierto. Alcance de 10 casillas. Aro dorado cerca de secretos.';
descriptions.reinforcedChest='30 espacios · Deposita similares y protege favoritos con clic derecho.';
descriptions.minePlan='Estúdialo en la mochila para obtener 25 puntos de conocimiento.';
descriptions.ancientKey='Botín de cueva. Abre un cofre antiguo.';
descriptions.ironKey='Abre un cofre reforzado. Forja · 8 s · 1 lingote de hierro y 1 remache.';
descriptions.emberKey='Abre un cofre de Ascua. Forja de Ascua · 10 s · 1 lingote de acero y 1 obsidiana.';
limits.silverRing=100;descriptions.silverRing+=' · 8 % de crítico.';
for(const m of Object.values({...implementsByKey,...technicalTools})){
 const {k,t}=m;
 if(!product[k])product[k]=[1,m.cost,-1,t===0?undefined:t<4?'workbench':t===7?'emberForge':'smithy'];
 limits[k]=m.life;
 descriptions[k]='Potencia '+m.power+' · '+m.life+' usos · +'+m.speed+' % velocidad. '+m.bonus
}
for(const [k,l] of Object.entries(lamps)){
 limits[k]=l.life;product[k]=[1,l.cost,9,l.station];
 descriptions[k]=(k==='emberLamp'?'Luz permanente':l.life/60+' min de luz')+' · Mano secundaria. '+(lamps[k]?.recharge?'Recarga con carbón y resina. ':'')+'N para instalar o recoger en cuevas.'
}
// Solo las estaciones conocen estas recetas. El libro accede por la colección.
registerExpedition(product,stationJobs,heatLevels[1][1]);
function availableRecipe(k){
 const i=expeditionKeys.indexOf(k);
 return i<0||z.plans.learned[i]
}
registerJobs(product,names);
const research=[['Madera',5],['Fibras',5],['Piedra',10],['Herramientas básicas',15,0,1],['Mesa de trabajo',20,3],['Carpintería',30,4],['Herramientas de piedra',35,4,2],['Técnicas agrícolas',25,6],['Almacenamiento',20,5],['Iluminación',15,4]];
const goals=[['Recolecta 5 maderas','wood',5],['Recolecta 5 piedras','stone',5],['Fabrica 4 palos','stick',4],['Fabrica una cuerda','rope'],['Fabrica un hacha','axe'],['Fabrica un pico','pickaxe'],['Coloca una mesa','+workbench'],['Fabrica una herramienta de piedra','stoneTool'],['Coloca un banco de carpintería','+bench'],['Coloca un cofre','+chest'],['Sobrevive tres días','days',3]];
goals.push(['Fabrica una caña','rod'],['Captura cinco peces','fishing',5],['Cocina pescado','fishMeal'],['Descubre tres especies','species',3]);
const emptySlots=()=>Array(15).fill(null);
let wardenGround,shrine,ruins,blocks,chant=0;
let z,scene,selected=0,hand,placing,ghost,hitBar,halo,sprites=[],artMap={},audioCtx,callbacks=[],ticks=0,hold=null;
const {tone,soundscape}=createAudio(()=>audioCtx,()=>z,()=>clock,()=>player);
const sum=(a,k)=>a.reduce((n,o)=>n+(o?.k===k?o.n:0),0);
const mineralKeys=new Set(ores.map(o=>o[0]));
const cap=(k,bagSlot=true)=>relicStack(z,baseCap(k))+(bagSlot&&z.slots.length===45&&mineralKeys.has(k)?6:0);
const positionLock=(a,i)=>a===z.slots&&a.length===45&&z.bagLocks?.[i]===true;
const baseCap=k=>['torch','resinTorch'].includes(k)?16:limits[k]?1:stations.includes(k)?5:foods[k]||k==='rope'?32:64;
const tool=o=>o&&limits[o.k];
const pieces=(o,bagSlot=true)=>isLamp(o.k)&&o.life<limits[o.k]?1:cap(o.k,bagSlot);
function insert(a,o,bagSlot=a===z.slots){
 for(let b of a)if(!o.worn&&!b?.worn&&!!o.favorite===!!b?.favorite&&b?.k===o.k&&b.life===o.life&&o.n){let n=Math.min(o.n,Math.max(0,pieces(b,bagSlot)-b.n));o.n-=n;b.n+=n}
 while(o.n&&a.includes(null)){let n=Math.min(o.n,pieces(o,bagSlot));a[a.indexOf(null)]={...o,n};o.n-=n}
 return o.n
}
function drop(o,x=player?.x||restored.x||450,y=player?.y||restored.y||280){if(o.n){const obj={x,y,o:{...o}};if(cave){obj.caveId=cave.id;caveBag(obj)}z.floor.push(obj);if(scene)worldObjects()}}
function sync(){
 for(let k in names){
 let n=(bag[k]||0)-sum(z.slots,k);
 if(n>0){const o={k,n,life:limits[k]||0};if(insert(z.slots,o)){drop(o);bag[k]-=o.n;say('Mochila llena · Libera espacio y pulsa E')}}
 if(n<0)for(let i=z.slots.length-1;i>=0&&n<0;i--){let o=z.slots[i];if(o?.k===k){const v=Math.min(o.n,-n);o.n-=v;n+=v;if(!o.n)z.slots[i]=null}}
 }
}
function recount(){for(let k in names)bag[k]=sum(z.slots,k)}
function notify(msg){ui('notice').textContent=msg;ui('notice').animate([{opacity:1},{opacity:1,offset:.72},{opacity:0}],2300)}
function award(n,label){n=relicYield(z,n);z.pc+=n;notify(label+' · +'+n+' PC');tone(870,.22)}
function track(k,n=1,kind='find'){
 z.stats[k]=(z.stats[k]||0)+n;
 if(k.startsWith('grill')&&kind==='make')z.stats.fishMeal=1;
 if(['saxe','spick','knife','sickle'].includes(k))z.stats.stoneTool=1;
 const id=kind+k;
 if(!z.seen[id]){z.seen[id]=1;award(kind==='build'?20:kind==='make'?limits[k]?15:10:5,names[k.replace('+','')]||'Descubrimiento')}
}
function goalsTick(){
 while(z.goal<goals.length){const [label,k,n=1]=goals[z.goal];if((z.stats[k]||0)<n)break;z.goal++;award(25,'Objetivo '+z.goal+' completado')}
 const g=goals[z.goal];ui('task').textContent=g?g[0]+' · '+(z.stats[g[1]]||0)+' / '+(g[2]||1):'Diario completo';
 ui('task').textContent+=trackedPlanText();
 ui('points').textContent='T · '+z.pc+' PC';
}
function init3(){bag={...defaults,...bag};
 z=run.v3??={slots:emptySlots(),floor:[],sites:[],tech:[],pc:0,stats:{},seen:{},goal:0,queue:[],hot:['axe','pickaxe','hammer','shovel','knife','sickle','torch','berries'],vol:settings.hearing.volume,days:0};
 z.plans=normalizePlans(z.plans);relicState(z);z.farm??=[];
 z.combat??={weapon:'fists',life:{},fallen:{},kills:{},seen:{}};
 if(!available(z,z.look))z.look=0;
 shrine=sanctuaryState(z);prepareRanks(z);blocks=shrineWalls(shrine);
 z.field??={entries:{}};
 syncBonds(z.field,z.bonds);
 if(!z.initialized){
  z.initialized=true;
  for(const k of Object.keys(bag))if(bag[k]){track(k,bag[k],product[k]?'make':'find');if(k==='axe'||k==='pickaxe'||k==='workbench')z.tech=[0,1,3,4]}
 }
 selected=z.sel||0;sync();loadKit(z,equipped);recount();migrateOrders();migrateExpedition(z);goalsTick();
}
const label=o=>names[o.k]+' × '+o.n+(isLamp(o.k)?' · '+lampTime(o):tool(o)?' · '+Math.ceil(o.life)+' / '+tool(o):'');
function tile(o,i,selected=false){
 let p=tool(o)?o.life/tool(o):0;
 return '<button class="cell '+(selected?'active':'')+(o?.worn?' wearing':'')+(o?.favorite?' favTool':'')+(infoTool(o?.k)&&p<.35?' chipped':'')+'" '+(o?'data-rank="'+rarityRank(o.k)+'" ':'')+'data-idx="'+i+'" draggable="'+!!o+'" title="'+(o?label(o)+' · '+rarityName(o.k):'Vacío')+'">'+(o?rarityBadge(o.k)+icon(o.k)+(o.n>1||!tool(o)?'<b>'+o.n+'</b>':'')+(o?.life&&infoTool(o.k)&&worn(z,9)?'<i class="wearGuard" title="Guantes · −15 % de desgaste"></i>':'')+(tool(o)?'<em><u style="width:'+100*p+'%;background:'+(p>.6?'#86d247':p>.3?'#f8ce45':p>.15?'#f38c34':p?'#fa4847':'#948995')+'"></u></em>':''):'')+'</button>'
}
function grid(a,id,sel){return '<div class="slots" id="'+id+'">'+a.map((o,i)=>tile(o,i,i===sel)).join('')+'</div>'}
// Índices de taller: primero las casillas físicas y luego las ranuras del personaje.
function carried(){return z.slots.concat(z.equipment)}
function removeCarried(i){
 if(i>=z.slots.length)dockItem(z,i-z.slots.length,null);
 else if(i>=0)z.slots[i]=null
}
function hotItem(i=selected){const k=z.hot[i];return z.equipment.find(o=>o?.k===k&&o.life>0)||z.slots.find(o=>o?.k===k&&(!tool(o)||o.life>0))||z.slots.find(o=>o?.k===k)}
function draw3(){
 if(!z)return;
 ui('inventory').innerHTML=grid(z.slots,'mini');
 ui('belt').innerHTML=z.hot.map((k,i)=>tile(hotItem(i),i,selected===i).replace('title=', 'data-number="'+(i+1)+'" title=')).join('');
 ui('belt').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>selectHot(i));
 if(z.compass){
  const pin=document.createElement('button');pin.className='cell wearing';pin.title='Brújula · '+(compassModes[z.compassMode]||compassModes[0])+' · Clic para cambiar modo · Guarda desde la mochila';pin.dataset.rank=rarityRank('mineCompass');pin.innerHTML=rarityBadge('mineCompass')+icon('mineCompass');
  pin.onclick=()=>{
   if(inMenu())return;
   z.compassMode=((z.compassMode||0)+1)%3;
   persist();say('Brújula · '+compassModes[z.compassMode]+(cave?'':' · Solo en minas'));if(cave)cave.guideState=null
  };ui('belt').append(pin)
 }
 goalsTick();paint()
}
function selectHot(i){if(cast)return;
 if(placing)cancelPlace();if(z.lit&&z.hot[i]===worn(z,5)?.k){const err=equipSlot(5,null);if(err)say(err);return}
 if(inMenu()||!hp)return;
 z.sel=selected=i;
 const o=hotItem();equipped=tool(o)?o.k:'auto';if(o?.life&&!isLamp(o.k)&&!o.worn){if(!dress(z,partOf(o.k),o))return;persist()}
 if(o){
 if(foods[o.k])preferred=o.k;
 if(stations.includes(o.k)){beginPlace(z.slots.indexOf(o));draw3();return}
 else if(isLamp(o.k)){
 const err=equipSlot(5,o);if(err)return say(err)
 }
 say(label(o))
 }else say('Casilla vacía · Asigna un objeto desde la mochila')
 draw3();save(true)
}
function persist(){equipped=worn(z,4)?.k||'auto';if(!isLamp(worn(z,5)?.k))z.lit=false;lampHUD();recount();draw3();checkSets();save(true)}
function B(txt,fn,style='',disabled=false){return '<button class="'+style+'" data-do="'+(callbacks.push(fn)-1)+'" '+(disabled?'disabled':'')+'>'+txt+'</button>'}
function page(title,body,style='leather'){
 modal(title,body);overlay.classList.add('newpage',style);
 for(const b of card.querySelectorAll('[data-do]'))b.onclick=callbacks[b.dataset.do];
 callbacks=[]
}
function removeCompass(){
 const i=z.slots.indexOf(null);
 if(i<0){say('Mochila llena · Libera una casilla');return false}
 if(!z.compass)return false;
 z.slots[i]=z.compass;delete z.compass;persist();return true
}
function openInventory(i=0){if(frontMenu)return;
 if(!hp||cast)return;
 if(typeof i!=='number')i=0;
 const a=z.slots,o=a[i];
 let side='<h3>Casilla vacía</h3>Arrastra un objeto hasta aquí.';
 if(o){
 const k=o.k;
 side='<h3>'+icon(k)+' '+names[k]+'</h3>'+rarityLabel(k)+'<p>'+o.n+' / '+pieces(o)+' · '+(descriptions[k]||usage(k))+'</p>';
 if(infoTool(k)){
  const m=infoTool(k),old=infoTool(worn(z,4)?.k);
  if(old?.f===m.f&&old.k!==k)side+='<p>Potencia '+old.power+' → '+m.power+' · Durabilidad máxima '+old.life+' → '+m.life+'</p>';
  side+=B(o.favorite?'Quitar de favoritas':'Marcar favorita',()=>{o.favorite=!o.favorite;persist();openInventory(i)})
 }
 if(isLamp(k)){
 side+='<p>Luz · '+lampTime(o)+'</p>';
 if(lamps[k].recharge&&o.life<limits[k])side+=B('Recargar · 1 carbón vegetal + 1 resina',()=>{
 if(pay({coal:1,wax:1})){o.life=limits[k];persist();openInventory(i)}
 },'green',!can({coal:1,wax:1}));
 if(k==='mineLamp'&&o.life<limits[k])side+=partialButtons(o,()=>z.slots[i]===o,()=>openInventory(i));
 if(cave&&o.life&&!o.worn&&!o.favorite)side+=B('Instalar aquí',()=>{installLamp(o);closeModal()})
 }else if(tool(o))side+='<p>'+Math.ceil(o.life)+' / '+tool(o)+' usos</p>';
 if(k==='minePlan')side+=B('Estudiar · +25 PC',()=>{
 if(z.slots[i]!==o||o.n<1)return;
 if(!--o.n)z.slots[i]=null;
 award(25,'Plano de minería');persist();openInventory(i)
 },'green');
 if(foods[k])side+=B('Comer',()=>eat(k),'green',food>99)+B('Asignar a F',()=>{preferred=k;persist();closeModal()});
 if(tool(o))side+=B(o.worn?'Desequipar':'Equipar',()=>{const err=equipSlot(partOf(k),o.worn?null:o);if(err)character(partOf(k),i,err);else closeModal()},'green',!o.life)+B('Comparar',()=>character(partOf(k),i))+(isLamp(k)?'':B('Taller',()=>repair(i)));
 if(stations.includes(k))side+=B('Colocar',()=>beginPlace(i),'green');
 if(o.n>1)side+='<div>Dividir · <input type="number" id="part" min="1" max="'+(o.n-1)+'" value="'+Math.floor(o.n/2)+'">'+B('Dividir',()=>{let n=Math.floor(+ui('part').value);if(n>0&&n<o.n){o.n-=n;a[a.indexOf(null)]={...o,n};persist();openInventory(i)}},'',!a.includes(null))+'</div>';
 if(k==='mineCompass'&&!z.compass)side+=setPreview(kitKeys(),z.lit,z.slots.length===45,true);
 if(k==='mineCompass')side+=B(z.compass?'Brújula equipada':'Equipar en cinturón',()=>{
  if(z.compass||a[i]!==o)return;
  z.compass={...o,n:1};if(!--o.n)a[i]=null;persist();openInventory(i)
 },'green',!!z.compass);
 side+=B('Soltar',()=>{discard(i);openInventory(i)})+(k==='mineCompass'?'':'<h4>Asignar al cinturón</h4>'+z.hot.map((_,j)=>B(j+1,()=>{z.hot[j]=k;persist();openInventory(i)},z.hot[j]===k?'green':'')).join(''))
 }
 if(a.length===45)side+=B(positionLock(a,i)?'Desbloquear posición':'Fijar posición',()=>{
  z.bagLocks??={};z.bagLocks[i]=!positionLock(a,i);persist();openInventory(i)
 })+'<small>Fija la casilla al ordenar y arrastrar. Minerales · +10 % de apilamiento.</small>';
 page(icon('bag')+' MOCHILA · '+a.filter(Boolean).length+'/'+a.length,'<div class="split"><div>'+B('Mejoras',()=>packMenu())+B('Personaje · U',()=>character())+planButton()+(z.compass?B(icon('mineCompass')+' Guardar brújula',()=>{if(removeCompass())openInventory()},'',!a.includes(null)):'')+'<div class="bagScroll"><div class="leatherPack"><canvas width="225" height="'+(185+(a.length/5-3)*35)+'"></canvas><strong>'+packs[sizes.indexOf(a.length)][0]+'</strong>'+grid(a,'personal',i)+'</div></div>'+B('Ordenar',()=>{sortBag(a);persist();openInventory(0)})+'<small> Arrastra para mover.</small></div><section>'+side+'</section></div>');
 drawPack(card.querySelector('.leatherPack canvas').getContext('2d'));
 bindGrid('personal',a,i=>openInventory(i),()=>openInventory(i))
}
function discard(i){const o=z.slots[i];if(!o)return;delete o.worn;drop(o);z.slots[i]=null;persist()}
function sortBag(a,mode=0){
 const group=k=>foods[k]?1:stations.includes(k)?2:infoTool(k)?3:tool({k})?4:0;
 const rank=rarityRank;
 arrangeStorage(a,i=>positionLock(a,i),(u,v)=>(mode===1?v.n-u.n:mode===2?rank(v.k)-rank(u.k):group(u.k)-group(v.k))||names[u.k].localeCompare(names[v.k]),(trial,o)=>insert(trial,o,a===z.slots))
}
let dragging;
function bindGrid(id,a,click,redraw){
 ui(id).querySelectorAll('button').forEach((b,i)=>{
 if(positionLock(a,i)){b.style.outline='2px solid #fdb84b';b.title+=' · Posición fija';b.draggable=false}
 b.onclick=e=>click(i,e);b.oncontextmenu=e=>{e.preventDefault();click(i,e)};
 b.ondragstart=e=>{dragging={a,i};e.dataTransfer.setData('text/plain',i)};
 b.ondragover=e=>e.preventDefault();b.ondragend=()=>dragging=null;
 b.ondrop=e=>{e.preventDefault();if(!dragging)return;
 const {a:from,i:j}=dragging;dragging=null;
 if(a===from&&i===j||positionLock(a,i)||positionLock(from,j))return;
 const o=from[j],p=a[i];if(!o)return;
 if(p&&!o.worn&&!p.worn&&!!o.favorite===!!p.favorite&&p.k===o.k&&o.life===p.life&&p.n<pieces(p,a===z.slots)){const n=Math.min(o.n,pieces(p,a===z.slots)-p.n);p.n+=n;o.n-=n;if(!o.n)from[j]=null}
 else {if(from!==a){if(o.n>pieces(o,a===z.slots)||p&&p.n>pieces(p,from===z.slots))return notify('La pila supera la capacidad de destino. Usa clic para dividirla.');delete o.worn;if(p)delete p.worn} [from[j],a[i]]=[p,o]}
 persist();redraw()}
 })
}
function chest(s){
 function move(a,i,b){const o=a[i];if(o){const copy={...o,worn:false};if(!insert(b,copy))a[i]=null;else o.n=copy.n}}
 if(s.k==='reinforcedChest')return storageUI({s,z,icon,page,B,grid,bindGrid,move,sortBag,persist,take,insert,refresh:()=>worldObjects()});
 const view=()=>{persist();chest(s)};
 page(icon('chest')+' '+s.name,'<div class="split"><section><h3>Mochila</h3>'+grid(z.slots,'left')+'</section><section><h3>Cofre</h3>'+grid(s.slots,'right')+'</section></div><p>Clic o Mayús + clic para transferir. Arrastra para intercambiar.</p>'+
 B('Ordenar',()=>{sortBag(s.slots);view()})+B('Transferir materiales',()=>{z.slots.forEach((o,i)=>{if(o&&!tool(o)&&!foods[o.k]&&!stations.includes(o.k))move(z.slots,i,s.slots)});view()},'green')+
 B('Mejorar · Intercambiar por cofre reforzado',()=>{
  const cam=scene.cameras.main,prev=placing;
  placing={k:'reinforcedChest',moving:s};
  const {ok,reason}=locationAt({x:s.x-cam.scrollX,y:s.y-cam.scrollY-siteSize.reinforcedChest.depth/2});
  placing=prev;
  if(!ok)return notify('Hace falta más espacio · '+reason);
  if(!exchangeChest(s,z.slots,(a,o)=>insert(a,o,true)))return notify('Libera espacio para recuperar el cofre anterior');
  worldObjects();view()
 },'green',s.fixed||!z.slots.some(o=>o?.k==='reinforcedChest'&&!o.favorite))+
 B('Renombrar',()=>{let n=prompt('Nombre del cofre',s.name);if(n?.trim())s.name=n.replace(/[^\p{L}\d _-]/gu,'').slice(0,20)||'Cofre';view()})+B('Recoger',()=>take(s),'',s.slots.some(Boolean)));
 zsOpen=s;
 bindGrid('left',z.slots,i=>{move(z.slots,i,s.slots);view()},view);bindGrid('right',s.slots,i=>{move(s.slots,i,z.slots);view()},view)
}
function usage(k){if(k==='ancientKey'||k==='minePlan')return descriptions[k];if(k==="reinforcedChest"||isLamp(k)||infoTool(k))return descriptions[k];if(works[k]||metalJobs[k])return descriptions[k];if(extraGear[k])return descriptions[k];if(ranchNames[k])return descriptions[k];if(descriptions[k]&&(tackle[k]||k.startsWith("grill")||k.startsWith("fish")))return descriptions[k];return ({stick:'Mangos y estructuras',board:'Carpintería y cofres',rope:'Uniones para herramientas',wax:'Resina de árbol para antorchas',seed:'Reserva para agricultura futura',blade:'Componente de piedra tallada',coal:'Combustible para antorchas',shovel:'Excava semillas en suelo libre con E',sickle:'Cuatro fibras y dos bayas por arbusto',knife:'Dos fibras por arbusto',hammer:'Úsalo para reparar desde cualquier lugar',torch:'Ilumina durante diez minutos',bench:'Construye cofres',fire:'Cocina y produce carbón',chest:'Guarda hasta 15 pilas',saxe:'Cinco maderas en dos golpes',spick:'Cinco piedras en dos golpes'})[k]||names[k]}
const near=k=>mineRoomSite(k)||z.sites.filter(s=>s.k===k&&reach(s)<=54).sort((a,b)=>reach(a)-reach(b)||distanceTo(a)-distanceTo(b))[0];
function jobSite(k){
 if(!k)return null;
 if(cave)return mineRoomSite(k);
 if(k!=='fire')return near(k);
 if(burning())return null;
 return [...z.sites.filter(s=>s.k==='fire'),z.camp].filter(s=>distanceTo(s)<=70).sort((a,b)=>distanceTo(a)-distanceTo(b))[0]
}
function queueFull(s){const w=smithState(s);return w.orders.length>=heatLevels[w.level][2]}
function migrateOrders(){
 z.camp??={k:'fire',fixed:true,x:653,y:128};
 const locate=k=>[...z.sites,z.camp].filter(s=>s.k===k).sort((a,b)=>Math.hypot(a.x-restored.x,a.y-restored.y)-Math.hypot(b.x-restored.x,b.y-restored.y))[0];
 z.queue=z.queue.filter(q=>{
 const job=stationJobs[q.k];if(!job)return true;
 const site=locate(job[1]);
 if(!site){
  for(const [k,v] of Object.entries(job[2]))bag[k]+=v*q.n;
  sync();return false
 }
 smithState(site).orders.push({...q,left:job[4]*Math.max(0,Math.min(1,q.left/2.5))});return false
 });
 if(run.cook>0&&pay(product.roast[1])){
 const w=smithState(locate('fire'));w.orders.push({k:'roast',n:1,left:run.cook*heatLevels[w.level][1]})
 }
 run.cook=0
}
function hammerActive(item){
 const h=worn(z,4);return h?.k==='heavyHammer'&&h!==item
}
function repairDuration(a,n){
 return serviceSeconds(n,hammerActive(a),worn(z,9)?.k==='digGloves')
}
function repairLabel(a,n){return +(repairDuration(a,n)*relicTime(z)).toFixed(2)+' s'}
function repairNote(item,cost){
 if(!hammerActive(item))return '';
 return '<div style="color:#ffe9a1;background:#402a28;padding:5px">'+icon('heavyHammer')+' Maestro del taller · +'+(worn(z,9)?.k==='digGloves'?20:15)+' % de velocidad en estación<br>'+
 Object.entries(cost).map(([k,n])=>{
  const prev=z.repairBank?.[k]||0;
  return names[k]+' · '+prev+'/5 acumulados · Pagas '+n+' · Retorno estimado '+Math.floor((prev+n)/5)
 }).join('<br>')+'<br>Pagas al iniciar. Recuperas 1 de cada 5 al terminar, según el orden de entrega.</div>'
}
function hammerReward(cost,stock){
 const back=repairCredit(z,cost),summary=Object.entries(back);
 if(stock){for(const [k,n] of summary)stock[k]=(stock[k]||0)+n}
 else if(summary.length){grant(back);notify('Recuperado · '+summary.map(([k,n])=>names[k]+' ×'+n).join(' · '))}
 tone(720,.12);
 if(!z.reduceFX&&z.quality!==0){
  for(let i=0;i<6;i++){
   const spark=scene.add.rectangle(player.x,player.y-18,3,3,0xffc143).setDepth(705);
   scene.tweens.add({targets:spark,x:player.x-20+i*8,y:player.y-32-(i%3)*7,alpha:0,duration:390,onComplete:()=>spark.destroy()})
  }
 }
 return summary
}
function service(s,i,a,cost,key,life,seconds,label){
 if(!s||carried()[i]!==a||queueFull(s))return say('Sin espacio en la cola');
 if(!pay(cost))return;
 const result={...a,k:key,life};delete result.worn;
 if(['Reparación','Restauración'].includes(label))seconds=repairDuration(a,seconds);
 reserveService(s,a,cost,result,seconds,label);
 if(['Reparación','Restauración'].includes(label)&&hammerActive(a))s.work.orders.at(-1).rebate=true;
 if(hotWork(s.k)&&s.work.automatic){autoFuel(s.work,bag);sync()}
 removeCarried(i);
 if(a.worn&&partOf(a.k)===4)z.combat.weapon='fists';
 persist();workshop(s,'',1,true,label+' en cola · '+ +(seconds*relicTime(z)).toFixed(2)+' s');siteMotion241(s)
}


const known=n=>n<0||z.tech.includes(n);
const needs=(cost,m=1)=>Object.entries(cost).map(([k,n])=>'<div class="ingredient '+(bag[k]<n*m?'lack':'')+'">'+icon(k)+names[k]+'<b>'+bag[k]+' / '+n*m+'</b></div>').join('');
function pay(cost,n=1){if(Object.entries(cost).some(([k,v])=>bag[k]<v*n))return false;for(const [k,v] of Object.entries(cost))bag[k]-=v*n;sync();return true}
function grant(items){
 for(const [k,n] of Object.entries(items))bag[k]+=n;
 sync();draw3();save(true)
}
function category(k){if(infoTool(k)?.f==='rod')return 'Pesca';if(works[k])return 'Herrería';if(extraGear[k])return 'Combate';if(['bow','spear','sword','shield','armor','arrow'].includes(k))return 'Combate';if(foods[k])return 'Comida';return tackle[k]?'Pesca':k.startsWith('grill')||k==='roast'?'Comida':isLamp(k)?'Luz':stations.includes(k)?'Obras':limits[k]?'Útiles':'Piezas'}
function openCraft(k='stick',cat='Todo',n=1){if(frontMenu)return;
 if(!hp||run.cook||cast)return;
 if(!product[k])k='stick';
 const list=Object.keys(product).filter(a=>cat==='Todo'||category(a)===cat);
 const [amount,cost,tech,station]=product[k],site=jobSite(station);
 let reason=!known(tech)?'Investiga '+research[tech][0]:station&&!site?'Acércate a '+names[station]:!Object.entries(cost).every(([a,b])=>bag[a]>=b*n)?'Faltan materiales':(site?queueFull(site):z.queue.length>=5)?'Bandeja llena':'';
 const tabs=['Todo','Herrería','Combate','Piezas','Útiles','Obras','Comida','Pesca','Luz'].map(a=>B(a,()=>openCraft(Object.keys(product).find(b=>category(b)===a)||'stick',a),a===cat?'green':'')).join('');
 const items=list.map(a=>B(icon(a)+' '+names[a]+(known(product[a][2])?'':icon('lock')),()=>openCraft(a,cat),a===k?'recipeChoice current':'recipeChoice')).join('');
 const side='<div class="heroArt"><span class="sample">'+icon(k)+'</span><div><h3>'+names[k]+' × '+n*amount+'</h3><small>'+rarityLabel(k)+' '+usage(k)+'</small></div></div><b class="stationTitle">'+icon(station||'craft')+(names[station]||'Fabricación manual')+'</b>'+needs(cost,n)+
 '<p>'+B('−',()=>openCraft(k,cat,n-1),'',n===1)+' '+n+' '+B('+',()=>openCraft(k,cat,n+1),'',n>=32)+' '+B(site?'Encolar · '+Number(((k==='roast'?3:2.5)*n*relicTime(z)).toFixed(2))+' s':'Fabricar',()=>{
 if(site&&queueFull(site)||!pay(cost,n))return;
 if(site){
 const w=smithState(site);w.orders.push({k,n,left:stationJobs[k][4]});
 if(hotWork(site.k)&&w.automatic){autoFuel(w,bag);sync()}
 persist();workshop(site,k,1,true,'Pedido añadido');return siteMotion241(site)
 }
 z.queue.push({k,n,left:2.5});draw3();save();openCraft(k,cat)
 },'green',!!reason)+'</p><b class="lack">'+reason+'</b>';
 const queue=Array.from({length:5},(_,i)=>{let a=z.queue[i];return a?B(icon(a.k)+' ×'+a.n+' ×',()=>{z.queue.splice(i,1);grant(Object.fromEntries(Object.entries(product[a.k][1]).map(([u,b])=>[u,b*a.n])));openCraft(k,cat)},'ticket'): '<span class="ticket">—</span>'}).join('');
 page(icon('craft')+' LIBRO DE RECETAS',planButton()+tabs+'<div class="split"><section class="catalog">'+items+'</section><section>'+side+'</section></div><div class="tray">Bandeja manual · '+z.queue.length+'/5 · Pulsa un pedido para cancelar<br>'+queue+'<br><small>Las estaciones trabajan mientras exploras. Vuelve a la misma estación para recoger.</small></div>','book')
 const selectedRow=card.querySelector('.recipeChoice.current');
 if(selectedRow){const box=selectedRow.parentElement;box.scrollTop=selectedRow.getBoundingClientRect().top-box.getBoundingClientRect().top-box.clientHeight/2+22}
}
function toolBench(i){
 const a=carried()[i],m=infoTool(a.k),max=tool(a),next=!m.exclusive&&m.t<7?infoTool(toolId(m.f,m.t+1)):null;
 const anvil=near('anvil'),hammer=bestTool(carried(),['hammer'],0,a);
 const boost=hammer?infoTool(hammer.k).t:0;
 const fast=Math.min(max,a.life+Math.ceil(max*(.5+boost*.025)));
 const cost={[m.mat]:1},fullCost={[m.mat]:Math.ceil((max-a.life)/max*2)};
 const refund=salvageTool(m,m.exclusive?m.cost:product[a.k][1]);
 const list=Object.keys(refund).map(k=>icon(k)+' '+refund[k]+' '+names[k]).join(' + ');
 const capacity=()=>{const slots=z.slots.map(o=>o?{...o}:null);if(i<slots.length)slots[i]=null;
 return Object.entries(refund).every(([k,n])=>!insert(slots,{k,n,life:limits[k]||0}))};
 const again=()=>toolBench(i);
 const meter=v=>'<div class="lifeTrack"><i style="width:'+v/max*100+'%;background:'+(v===0?'gray':v/max<=.15?'#ff4848':v/max<=.35?'#ed8630':v/max<=.6?'#f3c143':'#68bf38')+'"></i><b>'+v+' / '+max+'</b></div>';
 function finish(){
  persist();tone(960,.18);tone(1550,.08,'sine');again();
  card.querySelector('.toolHero').classList.add('forged')
 }
 function dismantle(last=false){
  page('RECICLAJE · '+names[a.k],'<div class="toolHero">'+icon(a.k)+' → <div>Recuperarás<br>'+list+'</div></div><p>'+
   (last?'Última confirmación · Herramienta de Ascua. ':'')+(a.worn?'Esta herramienta está equipada. ':'')+'Se destruirá la herramienta.</p>'+
   (!capacity()?'Libera espacio en tu mochila.':'')+B('Cancelar',again)+B(last?'Confirmar destrucción':'Desmantelar',()=>{
    if(a.favorite||a!==carried()[i]||!capacity())return;
    if(m.t===7&&!last)return dismantle(true);
    removeCarried(i);recount();grant(refund);persist();openInventory(i<z.slots.length?i:0)
   },'danger',!capacity()||a.favorite),'toolRoom')
 }
 let upgrade='';
 if(next){
  const price=next.t===1?{stone:2,stick:1}:{[next.mat]:next.t===7?1:3,board:1};
  const site=next.t===7?'emberForge':next.t<=3&&!anvil?'workbench':'anvil';
  const unlock=m.f==='pickaxe'?ores.filter((o,j)=>requiredPick[j]===next.t).map(o=>o[1]).join(', '):'';
  upgrade='<section><h3>Mejorar · '+names[site]+'</h3><div class="toolHero">'+icon(a.k)+icon('anvil')+' → '+icon(next.k)+'</div><b>'+next.name+'</b>'+
   '<div>Potencia '+m.power+' → '+next.power+' · Durabilidad '+max+' → '+limits[next.k]+'</div>Velocidad +'+m.speed+' % → +'+next.speed+' %'+(unlock?'<div>Desbloquea '+unlock+'</div>':'')+needs(price)+
   B('Mejorar · 6 s',()=>{
    return service(near(site),i,a,price,next.k,limits[next.k],6,'Mejora');
   },'green',!near(site)||queueFull(near(site))||!can(price))+(near(site)?'':'Acércate a '+names[site])+ '</section>'
 }else upgrade='<section><h3>'+(m.exclusive?'Plano técnico':'Nivel máximo · Ascua')+'</h3><div class="toolHero">'+icon(a.k)+'</div>'+m.bonus+'</section>';
 const repairs='<section class="repairNote"><h3>Ficha de taller</h3>'+meter(a.life)+
 '<b>Reparación rápida · '+(near('workbench')?'Mesa':'Martillo')+'</b>'+meter(fast)+repairNote(a,cost)+needs(cost)+B(near('workbench')?'Reparar en mesa · '+repairLabel(a,3):'Reparar',()=>{
  if(near('workbench'))return service(near('workbench'),i,a,cost,a.k,fast,3,'Reparación');
  if(a!==carried()[i]||!hammer||!pay(cost))return;
  a.life=fast;if(hammerActive(a))hammerReward(cost);wear(hammer);finish();panel242(hammerKey242(hammer),zsDirection,hammer)
 },'green',(near('workbench')?queueFull(near('workbench')):!hammer)||a.life>=max||!can(cost))+
 '<hr><b>Restauración completa · Yunque</b>'+meter(max)+(a.life<max?repairNote(a,fullCost)+needs(fullCost):'')+B('Restaurar · '+repairLabel(a,4),()=>{
  service(anvil,i,a,fullCost,a.k,max,4,'Restauración')
 },'green',!anvil||queueFull(anvil)||a.life>=max||!can(fullCost))+'</section>';
 page('TALLER · '+m.name,carried().map((o,j)=>tool(o)&&!isLamp(o.k)?B('<span title="'+names[o.k]+'">'+icon(o.k)+'</span>',()=>repair(j),j===i?'green':''):'').join('')+
 '<div class="split">'+upgrade+repairs+'</div>'+B(a.favorite?'Quitar de favoritas':'Marcar favorita',()=>{a.favorite=!a.favorite;persist();again()})+
 B('Reciclar',()=>dismantle(),'',a.favorite||!anvil)+B('Mochila',()=>openInventory(i<z.slots.length?i:0))+
 '<small>'+(a.favorite?'Protegida contra reciclaje.':!anvil?'Acércate al yunque para reciclar.':'')+'</small>','toolRoom')
}

function repair(i){
 if(!hp)return;
 const o=carried()[i];if(!tool(o)||isLamp(o.k)){i=carried().findIndex(a=>tool(a)&&!isLamp(a.k)&&a.life<tool(a));if(i<0)i=carried().findIndex(a=>tool(a)&&!isLamp(a.k))}
 if(i<0){page('TALLER','<p>No hay herramientas para reparar.</p>','book');return}
 if(infoTool(carried()[i].k))return toolBench(i);
 const a=carried()[i],k=a.k,max=limits[k],cost=({rod:{wood:2,fiber:1},rod2:{board:1,wax:1},net:{fiber:3},axe:{wood:2,fiber:1},pickaxe:{wood:2,fiber:1},hammer:{stone:2,wood:1},shovel:{wood:2,stone:1},knife:{blade:1}})[k]||{stone:2,stick:1};
 const repairSite=near('anvil')||near('workbench');
 const possible=!!repairSite||!!bestTool(carried(),['hammer'],0,a);
 const [mat,n]=Object.entries(product[k]?.[1]||stationJobs[k][2]).sort((a,b)=>b[1]-a[1])[0],num=Math.max(1,Math.round(n/4));
 page('FICHA DE TALLER · '+names[k],carried().map((b,j)=>tool(b)&&!isLamp(b.k)?B(icon(b.k),()=>repair(j),j===i?'green':''):'').join('')+
 '<div class="split"><section><h3>Reparar</h3>'+a.life+' → '+Math.min(max,a.life+max/2)+' / '+max+repairNote(a,cost)+needs(cost)+B(repairSite?'Reparar +50 % · '+repairLabel(a,3):'Reparar +50 %',()=>{
 if(repairSite)return service(repairSite,i,a,cost,k,Math.min(max,a.life+max/2),3,'Reparación');
 if(!pay(cost))return;a.life=Math.min(max,a.life+max/2);
 if(hammerActive(a))hammerReward(cost);const mallet=bestTool(carried(),['hammer'],0,a);wear(mallet);
 persist();tone();repair(i);panel242(hammerKey242(mallet),zsDirection,mallet)},'green',!possible||repairSite&&queueFull(repairSite)||a.life===max||!can(cost))+'</section><section><h3>Desmantelar</h3><p>Recupera '+num+' '+names[mat]+'</p>'+B('Desmantelar',()=>{removeCarried(i);recount();grant({[mat]:num});openInventory()},'',!possible)+'</section></div>'+(possible?'':'Necesitas una mesa cercana o un martillo funcional.'),'book')
}
function techMap(){
 if(!hp)return;
 const node=i=>{let [name,cost,...pre]=research[i],state=known(i)?'done':z.study?.i===i?'study':pre.some(n=>!known(n))?'locked':cost>z.pc?'short':'able';
 return B(name+'<br>'+(known(i)?'Lista':cost+' PC')+(pre.length?'<small style="display:block;font-size:11px">↳ '+pre.map(n=>research[n][0]).join(' + ')+'</small>':''),()=>investigate(i),state)};
 page('TECNOLOGÍAS · '+z.pc+' PC','<div class="eras"><section><h3>I · Primitiva</h3>'+[0,1,2,3,4].map(node).join('')+'</section><section><h3>II · Piedra</h3>'+[5,6,7,8,9].map(node).join('')+'</section><section><h3>III – VI</h3>'+icon('lock')+' Metalurgia y eras posteriores<p>'+B('Galería de eras',eras)+'</p>'+B('Ver objetivos',journal)+'</section></div><small>Verde · aprendida / Dorado · disponible / Azul · en curso / Gris · bloqueada / Rojo · faltan PC</small>','tech')
}
function investigate(i){
 let [name,cost,...pre]=research[i];
 const out=Object.keys(product).filter(k=>product[k][2]===i);
 page('CUADERNO · '+name,'<div class="split"><section><h3>Requisitos</h3>'+pre.map(a=>'<p>'+(known(a)?'✓ ':'Falta · ')+research[a][0]+'</p>').join('')+'<p>Coste · '+cost+' PC</p> Disponibles · '+z.pc+' PC</section><section><h3>Desbloquea</h3>'+out.map(k=>'<div>'+icon(k)+' '+names[k]+'</div>').join('')+'</section></div>'+B('Volver',techMap)+B(known(i)?'Investigada':z.study?'Investigación en curso':'Investigar',()=>{z.pc-=cost;z.study={i,left:2};save();closeModal()},'green',known(i)||z.study||pre.some(a=>!known(a))||cost>z.pc),'book')
}
function eras(){page('GALERÍA DE ERAS','<div class="eras">'+['Primitiva','Piedra','Metalurgia','Mecánica','Industrialización','Tecnología avanzada'].map((s,i)=>'<section>'+icon(i>1?'lock':i?'saxe':'wood')+'<h3>'+s+'</h3>'+(i>1?'Bloqueada':i&&!known(4)?'Investiga Mesa':'Disponible')+'</section>').join('')+'</div>'+B('Mapa',techMap),'tech')}
function journal(){page('DIARIO · '+z.goal+' / '+goals.length,'<div class="split">'+[0,6,12].map(start=>'<section>'+goals.slice(start,start+6).map(([s],i)=>'<p>'+icon(i+start<z.goal?'star':i+start===z.goal?'craft':'lock')+' '+s+'</p>').join('')+'</section>').join('')+'</div>+25 PC por objetivo · '+B('Investigar',techMap),'book')}
function guide(k='wood'){
 if(!names[k])k='wood';
 const materials=['wood','stone','fiber','stick','board','rope','wax','coal','blade','seed','mushroom'];
 const sources=['Tala árboles.','Extrae piedra de las rocas.','Recoge arbustos.','Procesa madera.','Procesa madera.','Trenza tres fibras.','Puede aparecer al talar árboles.','Procesa madera en una fogata.','Afila dos piedras.','Recoge arbustos o usa la pala.','Busca hongos en el bosque.'];
 for(const id of ['berries','worm',...species.map((_,i)=>'fish'+i).filter(id=>z.stats[id])]){materials.push(id);sources.push(descriptions[id])}
 for(const id of [...ores.map(o=>o[0]),...Object.keys(metalJobs),'ancientKey','minePlan']){materials.push(id);sources.push(descriptions[id])}
 const results=Object.keys(product).filter(id=>product[id][1][k]);
 const uses=Object.keys(metalJobs).filter(id=>metalJobs[id][2][k]);
 const tabs=materials.map(id=>B(icon(id)+'<span>'+names[id]+'</span>',()=>guide(id),'matTab '+(k===id?'current':''))).join('');
 const details=uses.map(id=>B(icon(id)+names[id],()=>guide(id),'useCard')).join('')+results.map(id=>B('<span class="sample">'+icon(id)+'</span><span>'+names[id]+'<small>'+product[id][1][k]+' × '+names[k]+'</small></span>',()=>openCraft(id),'useCard')).join('');
 page(icon('board')+' GUÍA DE CAMPO','<div class="folio"><section class="matList">'+tabs+'</section><section><div class="heroArt"><div class="sample">'+icon(k)+'</div><div><h3>'+names[k]+'</h3>'+rarityLabel(k)+' '+sources[materials.indexOf(k)]+'</div></div><h4>'+(details?'Qué puedes fabricar':k.endsWith('Key')?'Cerradura':'Uso futuro')+'</h4><div class="uses">'+details+'</div>'+(details?'<small>Selecciona una receta.</small>':k.endsWith('Key')?'<p>Usa E junto al cofre. Se consume una llave por cerradura.</p>':'<p>Reserva este material para próximas mejoras.</p>')+'</section></div>','book')
}
function controls(){page('CUADERNO DE CONTROLES','<div class="split"><section><h3>Sonido</h3>General<p><input id="volume" type="range" value="'+z.vol+'"></p>Efectos<p><input id="effects" type="range" value="'+(z.effects??settings.hearing.effects)+'"></p>Ambiente<p><input id="ambient" type="range" value="'+(z.ambient??settings.hearing.ambient)+'"></p>'+B(z.vol?'Silenciar':'Activar',()=>{z.vol=z.vol?0:settings.hearing.volume;tone();save();controls()})+'<p><label>Efectos visuales <select id="quality"><option>Baja</option><option>Media</option><option>Alta</option></select></label></p><p><label><input type="checkbox" id="reduceGear"> Reducir partículas y destellos del personaje</label></p><p>Sondeo · <select id="scanKey"><option>Z</option><option>X</option><option>Y</option></select><br>Se guarda automáticamente.</p></section><section>WASD · Mover / Shift · Correr<p>E · Mantener para golpear</p>I · Mochila / C · Recetas<p>T · Investigar / R · Reparar</p>F · Comer / Q · Soltar<p>1–8 o rueda · Cinturón</p>H · Equipo / J · Atacar / K · Bloquear / L · Esquivar<br>B · Bestiario<br>G · Ganadería<br>V · Animales y vínculos<br>P · Pesca en la orilla / Espacio · Parar el carrete<p>Esc · Cancelar o pausar</p><p>Cuevas · E entrar o usar escaleras · M marcar · N instalar o recoger una luz de reserva. Dorado indica salida y azul descenso.</p><p>Busca la primera gruta al este de la fogata. El mundo crece hacia el este y el sur. La flecha dorada del minimapa indica cómo volver a la fogata.</p></section></div>','book');ui('scanKey').value=sonarKey();ui('scanKey').onchange=e=>{z.scanKey=e.target.value;save(true)};ui('reduceGear').checked=!!z.reduceFX;ui('reduceGear').onchange=e=>{z.reduceFX=e.target.checked;save(true)};ui('quality').selectedIndex=z.quality??1;ui('quality').onchange=e=>{z.quality=e.target.selectedIndex;save(true)};for(const k of ['effects','ambient'])ui(k).oninput=e=>{z[k]=+e.target.value;tone(350,.2,'triangle',k==='ambient');save(true)};ui('volume').oninput=e=>{z.vol=+e.target.value;tone();save(true)}}
let barriers,preview;
function footprint(o){
 const d=siteSize[o.k];
 return {x:o.x-d.width/2,y:o.y-d.depth,w:d.width,h:d.depth}
}
function intersects(a,b,gap=0){
 return a.x<b.x+b.w+gap&&b.x<a.x+a.w+gap&&a.y<b.y+b.h+gap&&b.y<a.y+a.h+gap
}
function reach(s){
 const b=footprint(s);
 return Math.hypot(Math.max(b.x-player.x,0,player.x-b.x-b.w),Math.max(b.y-player.y,0,player.y-b.y-b.h))
}
function nearestSite(){
 return localSites.filter(o=>reach(o)<=54).sort((a,b)=>reach(a)-reach(b)||distanceTo(a)-distanceTo(b))[0]
}
let farmIndex=spatialIndex([]),siteIndex=spatialIndex([]),floorIndex=spatialIndex([]),solidIndex=spatialIndex([]);
let localSites=[],localFarm=[],viewKey='',farmVersion=null;
function indexStructures(){
 const signature=z.farm.map(p=>p.k+p.x+','+p.y+(p.open?'o':'')+(p.axis||'')).join('|');
 if(signature!==farmVersion){
  farmVersion=signature;
  pasture=enclosures(z.farm);
  farmIndex=spatialIndex(z.farm);
 }
 siteIndex=spatialIndex(z.sites);
 solidIndex=spatialIndex([...z.sites.map(p=>({x:p.x,y:p.y,box:footprint(p)})),
  ...z.farm.filter(p=>!p.open).map(p=>({x:p.x,y:p.y,box:farmBox(p)}))]);
}
function zsAnimateSites(delta){
 const reduced=z.reduceFX||z.quality===0;
 for(const [o,state] of zsSites){
  const {img}=state;
  if(!img.active)continue;
  if(o.k==='workbench'&&inMenu()&&!workPanel)continue;
  if(o.k==='chest'){
   const open=zsOpen===o;
   if(open&&station241?.s===o){
    state.ms=zs241Lid(station241.frame)*65;
    img.setFrame(String(state.ms/65));continue
   }
   state.ms=reduced?(open?325:0):Math.max(0,Math.min(325,state.ms+(open?delta:-delta)))
  }else state.ms=station241?.s!==o&&!reduced&&o.work&&workState(o)==='Trabajando'?(state.ms+delta)%800:0;
  const id=String(zsFrame(o.k,state.ms,false));
  if(img.frame.name!==id)img.setFrame(id)
 }
}
function worldObjects(edit=true){
 if(!scene)return;
 if(edit){indexStructures();floorIndex=spatialIndex(z.floor)}
 const cam=scene.cameras.main;
 const x=Math.floor(cam.scrollX/160)*160,y=Math.floor(cam.scrollY/160)*160;
 const key=x+','+y;
 if(cave)return;
 if(!edit&&viewKey===key)return;
 viewKey=key;
 const bounds=[x-128,y-128,x+cam.width+288,y+cam.height+288];
 localFarm=farmIndex(...bounds);localSites=siteIndex(...bounds);
 sprites.forEach(s=>s.destroy());sprites=[];zsSites.clear();
 barriers.clear(true,true);drawFarm();
 if(reserved(shrine,{x:bounds[0],y:bounds[1],w:bounds[2]-bounds[0],h:bounds[3]-bounds[1]})){
  for(const b of blocks)barriers.add(scene.add.zone(b.x,b.y,b.w,b.h));
 }
 for(const o of [...localSites,...floorIndex(...bounds)]){
 const k=o.k||o.o.k,d=o.k?siteSize[k]:{width:26,height:26};
 if(o.k&&o.k!=='fire'){
  const b=footprint(o);
  const wall=scene.add.zone(b.x+b.w/2,b.y+b.h/2,b.w,b.h);
  barriers.add(wall);
  sprites.push(scene.add.ellipse(o.x,o.y-b.h/2+2,b.w+6,b.h+4,0x132318,.33).setDepth(1))
 }
 const id=works[o.k]?stationKey(o):k;
 const img=scene.add.image(o.x,o.y,'v3'+id).setOrigin(.5,1).setDepth(depthFor(o.y));
 if(o.k==='chest'||o.k==='workbench'){
  zsPlaceImage(img,id,d);zsSites.set(o,{img,ms:0})
 }else img.setDisplaySize(d.width,d.height);
 sprites.push(img)
 }
}
function locationAt(p){
 const cam=scene.cameras.main,k=placing.k,d=siteSize[k];
 const x=Math.round((p.x+cam.scrollX)/8)*8,y=Math.round((p.y+cam.scrollY+d.depth/2)/8)*8;
 const b=footprint({k,x,y}),w=zsWorld[k]?.[1]||d.width,h=zsWorld[k]?.[2]||d.height;
 let reason='';
 if(b.x<16||b.y<68||x+d.width/2>scene.physics.world.bounds.right||y>scene.physics.world.bounds.bottom)reason='Fuera del terreno';
 else if(cave||protectedDoor(b))reason='Acceso de cueva';
 else if(reserved(shrine,b))reason='Santuario protegido';
 else if(b.x<211&&y>=449+b.x*.48&&b.y<562)reason='Orilla del río';
 else if(intersects(b,{x:519,y:66,w:218,h:26},3)||intersects(b,{x:626,y:115,w:54,h:28},4))reason='Campamento';
 else if(intersects(b,{x:432,y:263,w:36,h:28}))reason='Punto de reaparición';
 else if(intersects(b,{x:player.x-9,y:player.y-10,w:18,h:10},3))reason='Estás en medio';
 else if(z.farm.some(q=>intersects(b,farmBox(q),4))||z.sites.some(o=>o!==placing.moving&&intersects(b,footprint(o),3)))reason='Otra estructura';
 else if(resources.some(o=>{
  if(o.type==='vein')return intersects(b,veinBox(o),5);
  const radius={tree:18,fruit:18,mushroom:8,bush:17,rock:20}[o.type]||12;
  return intersects(b,{x:o.x-radius,y:o.y-radius*1.3,w:2*radius,h:radius*1.3},3)
 }))reason='Hay un recurso';
 else if(z.floor.concat(run.lost).some(o=>intersects(b,{x:o.x-12,y:o.y-16,w:24,h:16})))reason='Hay objetos en el suelo';
 else if(x-w/2<cam.scrollX||x+w/2>cam.scrollX+900||y-h<cam.scrollY||y>cam.scrollY+560)reason='Acerca la cámara';
 return {x,y,b,reason,ok:!reason}
}
function beginPlace(i){
 if(cave)return say('Disponible en la superficie');
 if(!hp||!stations.includes(z.slots[i]?.k))return;
 if(inMenu())closeModal();
 drawer(false);placing={i,k:z.slots[i].k};
 const d=siteSize[placing.k];
 zsPlaceImage(preview,placing.k,d);
 placeTime()
}
function cancelPlace(){placing=null;ghost.clear();preview.setVisible(false);ui('buildHint').hidden=true}
function placeTime(){
 ghost.clear();if(!placing)return;if(placing.farm)return previewFarm();
 const {x,y,b,ok,reason}=locationAt(scene.input.activePointer),color=ok?0x86ff79:0xff5745;
 const {scrollX:X,scrollY:Y}=scene.cameras.main;
 ghost.lineStyle(1,0xf9eecc,.16);
 for(let a=X-X%32;a<X+900;a+=32)ghost.lineBetween(a,Y,a,Y+560);
 for(let a=Y-Y%32;a<Y+560;a+=32)ghost.lineBetween(X,a,X+900,a);
 for(const o of z.sites){const r=footprint(o);ghost.lineStyle(1,0xffcb69,.75).strokeRect(r.x,r.y,r.w,r.h)}
 preview.setVisible(true).setPosition(x,y).setTint(ok?0xffffff:0xff8b85);
 ghost.fillStyle(color,.23).fillRect(b.x,b.y,b.w,b.h).lineStyle(2,color,1).strokeRect(b.x,b.y,b.w,b.h);
 const hint=ui('buildHint');hint.hidden=false;hint.classList.toggle('invalid',!ok);
 const label=names[placing.k]+' · '+(reason||'Clic para colocar')+' · Esc para cancelar';
 if(hint.textContent!==label)hint.textContent=label
}
// Older saves may have the player standing inside the new, wider bench.
function clearSavedPosition(){
 const solids=blocks.map(b=>({...b,x:b.x-b.w/2,y:b.y-b.h/2})).concat(z.sites.filter(o=>o.k!=='fire').map(footprint).concat(z.farm.filter(p=>!p.open).map(farmBox)));
 const free=(x,y)=>x>=25&&y>=78&&!(x<210&&y>450+x*.51&&y<565)&&!solids.some(b=>intersects({x:x-9,y:y-10,w:18,h:10},b));
 if(free(player.x,player.y))return;
 for(let r=4;r<=160;r+=4)for(let a=0;a<16;a++){
  const x=player.x+Math.round(Math.cos(a*Math.PI/8)*r),y=player.y+Math.round(Math.sin(a*Math.PI/8)*r);
  if(free(x,y)){player.body.reset(x,y);return}
 }
 player.body.reset(settings.spawn.x,settings.spawn.y)
}
let workPanel=null,workFX,workBeat=0,workPose=0,workClock=0;
const stationKey=s=>s.k==='furnace'?['furnace','ironKiln','fireKiln'][smithState(s).level]:s.k;
function workName(s){return names[s.k]+(s.k==='furnace'?' · '+heatLevels[smithState(s).level][0]:'')}
function smithBook(back){
 const leaf=k=>{
  const [name,,cost,n,time]=metalJobs[k];
  return '<section><h3>'+name+'</h3>'+Object.entries(cost).map(([key,num])=>'<div>'+icon(key)+' '+num+' '+names[key]+'</div>').join(' + ')+'<hr>'+icon(k)+' × '+n+' · '+time+' s</section>'
 };
 page('ALEACIONES','<div class="split alloyBook">'+leaf('bronzeBar')+leaf('steelBar')+'</div>El combustible del horno se añade aparte. '+B('Volver',back),'book')
}
function workshop(s,key='',n=1,detail=false,msg=''){
 if(s!==z.camp&&!z.sites.includes(s)&&s!==mineRoomSite(s.k))return;
 if(cave)s.fixed=true;
 const w=smithState(s),fire=hotWork(s.k),[tier,speed,limit,rate,upgrade]=heatLevels[w.level];
 const choices=Object.keys(stationJobs).filter(k=>stationJobs[k][1]===s.k&&availableRecipe(k));
 if(!choices.includes(key))key=choices[0];
 const [title,,cost,yieldN,secs,,tech=-1]=stationJobs[key],q=w.orders[0],state=workState(s);
 const reopen=(text='')=>workshop(s,key,n,detail,text);
 function commit(text=''){persist();reopen(text)}
 function fuel(){
  const opts=Object.entries(fuels).map(([k,v])=>'<div class="fuelLine">'+icon(k)+'<b>'+names[k]+' × '+bag[k]+'</b><meter min="0" max="90" value="'+v+'"></meter>'+v+' s '+B('Usar',()=>{
   if(!pay({[k]:1}))return;
   w.heat+=v;commit()
  },'green',!bag[k])+'</div>').join('');
  page('COMBUSTIBLES · '+Math.ceil(w.heat)+' s de reserva',opts+'<p>Duración por unidad. La carga automática prioriza carbón mineral, carbón vegetal, tablas, madera y palos. Solo toma materiales al activar o añadir pedidos.</p>'+
   B(w.automatic?'Desactivar automático':'Activar automático',()=>{w.automatic=!w.automatic;if(w.automatic){autoFuel(w,bag);sync()}commit()})+
   B('Completar carga',()=>{autoFuel(w,bag);sync();commit()},'',!fuelDemand(w))+B('Volver',()=>reopen()),'smith')
 }
 const lock=key==='expeditionPack'?packReason(z):key==='runeCharm'&&!z.slots.some(o=>o?.k==='charm'&&!o.favorite)?'Guarda el amuleto básico sin favorito en la mochila':'';
 const single=key==='expeditionPack'||key==='runeCharm';
 const max=lock?0:Math.min(single?1:Infinity,...Object.entries(cost).map(([k,v])=>Math.floor(bag[k]/v)));
 const queue=()=>{
  if(!availableRecipe(key)||!known(tech)||w.orders.length>=limit||!reserveRecipe(w,key,n,cost,secs))return reopen('Revisa los materiales y el espacio de la cola.');

  if(fire&&w.automatic){autoFuel(w,bag);sync()}
  commit('Pedido añadido');siteMotion241(s)
 };
 const collectAll=()=>{
  const upgraded=unlockPack(z,w);
  w.finished=(w.finished||[]).filter(({item,original,equipped})=>{
   const slot=partOf(item.k);
   if(equipped&&slot>=0&&!z.equipment[slot])dockItem(z,slot,item);
   else{
    const i=z.slots.indexOf(null);if(i<0)return true;
    z.slots[i]=item
   }
   if(original!==item.k)z.hot=z.hot.map(k=>k===original?item.k:k);
   return false
  });
  for(const [k,num] of Object.entries(w.stock)){
   const pending=insert(z.slots,{k,n:num,life:limits[k]||0});
   if(pending)w.stock[k]=pending;else delete w.stock[k]
  }
  if(upgraded){persist();return packMenu('Expedición · Cinco espacios nuevos',true)}
  commit(stockCount(w)?'Mochila llena. El resto sigue en la estación.':'Producción recogida')
 };
 const output=(w.finished||[]).map(o=>icon(o.item.k)+' '+names[o.item.k]).join(' ')+Object.keys(w.stock).map(k=>icon(k)+' ×'+w.stock[k]).join(' ');
 const progress=q?1-q.left/orderTime(q):0;
 const active=q?'<b>'+icon(q.k)+(q.label?q.label+' · ':'')+names[q.k]+' ×'+q.n+'</b>':'Sin pedidos';
 const head='<div class="workHero"><div class="machine '+(state==='Trabajando'?'running':'')+'">'+icon(stationKey(s))+(fire?'<i class="heatGauge" title="Temperatura"><u style="height:'+(state==='Trabajando'?60+20*w.level:w.heat?25:0)+'%"></u></i>':'')+'</div>'+
 '<div>'+active+'<div class="workTrack"><i id="jobBar" style="width:'+100*progress+'%"></i></div><strong id="jobTime"></strong></div>'+
 '<div class="outbox">'+(output||'Depósito vacío')+'<br>'+B('Recoger todo',collectAll,'green',!output)+'</div></div>';
 const recipe='<section class="spec"><h3>'+icon(key)+' '+title+' ×'+yieldN*n+'</h3>'+rarityLabel(key)+needs(cost,n)+
 '<small>'+Number((secs*n*relicTime(z)/speed).toFixed(1))+' s · '+(fire?'Calor necesario · '+ +(secs*n*rate/speed).toFixed(2)+' · Carga para '+'<span id="yieldFuel">'+Math.floor(w.heat*speed/(rate*secs))*yieldN+'</span> uds. de esta receta':'Sin combustible')+'</small><br>'+
 (lock?'<p>'+lock+'</p>':'')+(single?[]:[1,5,10,max]).map((m,i)=>B(i===3?'Máx. '+max:'×'+m,()=>workshop(s,key,m,detail),m===n?'green':'',!m)).join('')+
 B(known(tech)?'Encolar ×'+n:'Investiga '+research[tech][0],queue,'green',!known(tech)||max<n||w.orders.length>=limit)+
 (fire?B(icon('coal')+' Combustible',fuel):'')+(s.k==='furnace'?B('Aleaciones',()=>smithBook(()=>reopen())):'')+
 (['smithy','emberForge'].includes(s.k)?B('Herramientas',()=>openCraft(toolId('pickaxe',s.k==='emberForge'?7:4),'Útiles')):'')+
 (['workbench','anvil','emberForge'].includes(s.k)?B('Mejorar y reparar',()=>repair(-1)):'')+'</section>';
 const tray=Array.from({length:limit},(_,i)=>{
  const a=w.orders[i];
  return '<div data-work="'+i+'" draggable="'+!!a+'" class="workTicket">'+(a?icon(a.k)+' ×'+a.n:'')+'</div>'
 }).join('');
 const lines=w.orders.map((a,i)=>'<div class="workRow">'+icon(a.k)+names[a.k]+' ×'+a.n+' · '+'<span data-seconds="'+i+'"></span> · '+(i?'En espera':state)+' '+B('Cancelar',()=>{
  const index=w.orders.indexOf(a);if(index<0)return;
  const refund=refundOrder(w,index);
  if(a.base)(w.finished??=[]).push({item:a.base,original:a.base.k});
  if(a.item){
   const item={...a.item};delete item.worn;
   (w.finished??=[]).push({item,original:a.item.k,equipped:a.item.worn})
  }
  for(const [k,v] of Object.entries(refund))w.stock[k]=(w.stock[k]||0)+v;commit('Devolución disponible en el depósito.')
 })+'</div>').join('');
 const footer=(s.k==='furnace'&&upgrade?B('Mejorar a '+heatLevels[w.level+1][0],()=>{
  page('MEJORAR HORNO','<div class="spec">'+icon(['ironKiln','fireKiln'][w.level])+needs(upgrade)+'<p>Conserva tu reserva, materiales y pedidos.</p></div>'+B('Mejorar',()=>{
   if(pay(upgrade)){w.level++;worldObjects();commit('Horno mejorado')}
  },'green',!can(upgrade))+B('Volver',()=>reopen()),'smith')
 }):'')+B('Trasladar',()=>{
  closeModal();placing={k:s.k,moving:s};const d=siteSize[s.k];zsPlaceImage(preview,stationKey(s),d);placeTime()
 },'',!!s.fixed)+B('Desmontar',()=>take(s),'',!!(s.fixed||q||stockCount(w)||w.heat||s.k==='furnace'&&w.level))+
 (fire&&w.heat&&!q?B('Apagar',()=>{if(confirm('¿Descartar el calor restante?')){w.heat=0;commit()}}):'');
 page(workName(s),head+'<div class="workGrid"><section class="workOptions">'+choices.map(k=>B(icon(k)+' '+names[k],()=>workshop(s,k,1,detail),k===key?'green':'')).join('')+'</section>'+recipe+'</div>'+
 '<div class="workQueue">'+tray+'</div>'+B('Pedidos '+w.orders.length+'/'+limit,()=>workshop(s,key,n,!detail))+footer+
 '<div role="status">'+msg+'</div>'+(detail?lines:'')+'<small>Arrastra para cambiar el orden. Los pedidos avanzan aquí y mientras exploras.</small>','smith');
 let dragged=-1;
 for(const el of card.querySelectorAll('[data-work]')){
  el.ondragstart=e=>{dragged=+el.dataset.work;e.dataTransfer.setData('text/plain',String(dragged))};
  el.ondragover=e=>e.preventDefault();
  el.ondrop=e=>{e.preventDefault();if(dragged<0||!w.orders[dragged])return;
   const [a]=w.orders.splice(dragged,1);w.orders.splice(+el.dataset.work,0,a);commit()}
 }
 const refresh=()=>{
  const status=workState(s);
  for(const el of card.querySelectorAll('[data-seconds]')){
   const a=w.orders[+el.dataset.seconds];
   if(a)el.textContent=Math.ceil((a.left+(a.n-1)*orderTime(a))*relicTime(z)/speed)+' s'
  }
  ui('jobBar').style.width=(q?100*(1-q.left/orderTime(q)):0)+'%';
  if(fire)ui('yieldFuel').textContent=Math.floor(w.heat*speed/(rate*secs))*yieldN;
  ui('jobTime').textContent=status+(q?' · '+Math.ceil(q.left*relicTime(z)/speed)+' s · Cola '+Math.ceil(pendingTime(w)*relicTime(z))+' s':'')+(fire?' · Reserva '+Math.ceil(w.heat)+' s':'');
 };
 workPanel={s,refresh,reopen};refresh()
}
function runWork(dt){
 let redraw=false;
 const jobs=[...z.sites,z.camp];
 for(const floor of Object.values(z.caves||{}))for(const room of Object.values(floor.rooms||{}))for(const site of room.sites){
 if(site.remaining>0){
 site.remaining=Math.max(0,site.remaining-dt);
 if(!site.remaining){notify(names[site.k]+' · Restauración terminada');save(true)}
 }else if(site.work)jobs.push(site)
 }
 for(const s of jobs){
  if(!s.work?.orders.length)continue;
  const prev=workState(s),returns=[];
  const made=advanceWork(s,dt/relicTime(z),cost=>returns.push(...hammerReward(cost,s.work.stock)));
  for(const [k,n,label] of made)if(!label||label==='Mejora')track(k,n,'make');
  if(made.length||prev!==workState(s)){
   if(workPanel?.s===s)redraw=true;
   if(made.length){tone(740,.12);notify(names[s.k]+' · '+names[made[0][0]]+' listo para recoger'+(returns.length?' · Ahorro '+returns.map(([k,n])=>names[k]+' ×'+n).join(', '):''))}
   save(true)
  }
 }
 if(workPanel){
  if(!redraw)return workPanel.refresh();
  // Al terminar un pedido se reconstruye el panel, nunca el reloj del golpe.
  const current=workPanel.s,a=station241;
  workPanel.reopen();
  if(a?.key&&a.s===current&&workPanel?.s===current){
   station241=a;ui('close').before(a.canvas)
  }
 }
}
function workVisual(dt){
 workClock+=dt;const g=workFX.clear();workBeat+=dt;
 const beat=workBeat>=1;if(beat)workBeat=0;
 workPose=Math.max(0,workPose-dt);
 for(const s of [...localSites,z.camp]){
  if(!cave&&s.k==='reinforcedChest'){
   g.fillStyle(0x180f22).fillRect(s.x-10,s.y-62,20,7).fillStyle(chestDye(s)[1]).fillRect(s.x-9,s.y-61,18,5);
   if(s.slots.every(Boolean))g.fillStyle(0xff5646).fillRect(s.x-9,s.y-55,18,3)
  }
  if(!s.work)continue;
  const w=smithState(s),state=workState(s),{x,y}=s,h=zsWorld[s.k]?.[2]||siteSize[s.k].height;
  const live=state==='Trabajando',burn=hotWork(s.k)&&(live||w.heat>0);
  if(s.k==='emberForge'||w.level===2&&s.k==='furnace'){
   g.fillStyle(0xff8532,.35+.25*Math.sin(workClock*5)).fillCircle(x,y-h*.83,7)
  }
  if(burn){
   const u=x-(s.k==='smithy'?10:0),v=y-(s.k==='smithy'?25:8);
   for(let i=-2;i<=2;i++){
    const a=(live?11:4)+Math.round(Math.sin(workClock*15+i)*3)-Math.abs(i);
    g.fillStyle(0xff5217).fillRect(u+4*i,v-a,4,a).fillStyle(0xffc32e).fillRect(u+4*i,v-a+3,3,a-3)
   }
   if(live)for(let i=0;i<3;i++){
    const t=(workClock*.55+i/3)%1;
    g.fillStyle(0xaba4ab,.6*(1-t)).fillRect(x+Math.sin(t*8)*4,y-h-t*19,5,5)
   }
  }
  if(live){
   const a=w.orders[0];g.fillStyle(0x24162a).fillRect(x-22,y-h-24,44,6).fillStyle(0xffc244).fillRect(x-21,y-h-23,42*(1-a.left/orderTime(a)),4);
   const phase=(workClock*2)%1;
   if(s.k==='anvil')g.lineStyle(3,0x995427).lineBetween(x+11,y-33,x+2,y-36-phase*12).fillStyle(0xc6c3ce).fillRect(x-4,y-40-phase*12,14,6);
   if(s.k==='smithy')g.fillStyle(0xc48141).fillRect(x+20,y-24,16,3+phase*6);
   if(s.k==='tannery')g.fillStyle(0xe5af6b).fillRect(x-15+Math.round(Math.sin(workClock*4)*2),y-32,16,18);
   for(let i=0;i<4;i++)g.fillStyle(s.k==='jeweler'?0x90f6ff:0xffd558,1-phase).fillRect(x+(i-2)*6,y-h*.6-phase*(12+i*4),3,3);
   if(beat&&distanceTo(s)<100){
    if(['smithy','anvil'].includes(s.k)){tone(960,.09,'triangle');tone(1870,.06,'sine');if(distanceTo(s)<58&&mode===0&&!action&&!swing&&!roll&&!guarding&&!cast&&!meal&&!placing){workPose=.45;facing=direction(x-player.x,y-player.y)}}
    if(burn){tone(82+Math.random()*80,.19,'sawtooth',true);if(s.k==='smithy')tone(52,.45,'triangle',true)}
   }
  }
  const full=state==='Depósito lleno',empty=state==='Sin combustible';
  if(full||empty||stockCount(w)){
   const u=x+1,v=y-h-10;
   g.fillStyle(0x221927).fillRect(u-9,v-9,18,18).fillStyle(full?0xffbf21:empty?0xff6941:0x84ec63).fillRect(u-7,v-7,14,14);
   if(empty)g.fillStyle(0x341422).fillRect(u-1,v-5,3,6).fillRect(u-1,v+3,3,2);
   else if(full)g.fillStyle(0x663623).fillRect(u-5,v-4,10,8).fillStyle(0xffce52).fillRect(u-1,v-1,2,3);
   else g.lineStyle(2,0x153420).lineBetween(u-5,v,u-2,v+4).lineBetween(u-2,v+4,u+5,v-4)
  }
 }
}

function take(s){
 if(s.fixed)return;
 if(s.work&&(s.work.orders.length||stockCount(s.work)||s.work.heat||s.k==='furnace'&&s.work.level))return;
 if(s.slots?.some(Boolean)||z.queue.some(q=>product[q.k][3]===s.k)||s.k==='fire'&&run.cook)return;
 z.sites.splice(z.sites.indexOf(s),1);grant({[s.k]:1});worldObjects();closeModal()
}
function interact(s){
 if(s.k==='chest'||s.k==='reinforcedChest'){chest(s);siteMotion241(s);return}
 if(s.k==='fire'&&burning())return say('Sal de las llamas.');
 workshop(s.fixed?z.camp:s);siteMotion241(s)
}
function wear(o,loss=1){
 if(vaultAffliction(3))loss*=2;
 if(boon(3)&&infoTool(o?.k))loss*=.7;
 if(!o)return;
 const m=infoTool(o.k);
 if(m?.t===3&&Math.random()<.1)return;
 const before=o.life;wearTool(z,o,loss);
 if(o.life<=limits[o.k]*.15&&before>limits[o.k]*.15)notify(names[o.k]+' · Reparar pronto');
 if(!o.life){
  const spare=m&&bestTool(carried(),[m.f],0,o);
  if(spare){
   if(o.worn){dress(z,4,spare);equipped=spare.k}
   z.hot=z.hot.map(k=>k===o.k?spare.k:k)
  }
  if(o.worn&&partOf(o.k)===4)z.combat.weapon='fists';recount();notify(names[o.k]+' · Se rompió');tone(78,.5,'square');spark(0xff7955,'Rota')}
}
function chooseTool(r){
 const fs={vein:['pickaxe'],tree:['axe'],rock:['pickaxe'],bush:['sickle','knife']}[r.type];
 return fs?bestTool(carried(),fs,r.type==='vein'?requiredPick[r.ore]:0):undefined
}
function impactTool(m,r){
 if(!m)return;
 tone([125,180,325,425,505,630,855,1030][m.t],.095,m.t<2?'square':'triangle');
 if(!rich242())return;
 const chip=m.f==='shovel'?0xb18048:r.type==='tree'?0xe6a766:r.type==='bush'?0x80c944:0xc9b9a7;
 for(let j=0;j<4;j++){
  const bit=scene.add.rectangle(r.x,r.y-16,3,3,j%2?chip:parseInt((j?m.color:m.edge).slice(1),16)).setDepth(704);
  scene.tweens.add({targets:bit,x:r.x-21+j*14,y:r.y-28-(j*13%20),alpha:0,duration:255,onComplete:()=>bit.destroy()})
 }
}
function strike(r){
 if(['tree','rock','vein'].includes(r.type))impactNoise={x:r.x,y:r.y,until:clock+.8};
 if(r.barrier)return hitWall(r);
 if(r.type==='vein')return strikeVein(r);
 const o=r.using,k=o?.k,m=infoTool(k);r.using=null;
 if(o&&(!carried().includes(o)||!o.life)){hold=null;return}
 if(r.type==='dig'){
  wear(o);spend(1);impactTool(m,r);grant({seed:1+Math.floor(m.t/3)+(m.t===4&&Math.random()<.1?1:0)});say('Semillas encontradas');hold=null;return
 }
 impactTool(m,r);
 const blows=m&&['tree','rock'].includes(r.type)?Math.max(1,(r.type==='tree'?3:4)/m.power):(r.type==='tree'?5:r.type==='rock'?6:1);
 r.progress=(r.progress||0)+1/blows;
 wear(o);tone(r.type==='rock'?226:128,.12,'square');
 if(r.progress<.999){
  if(rich242()){r.container.setAngle(3);scene.time.delayedCall(95,()=>r.container.setAngle(0))}
  hitBar.clear().fillStyle(0x20171c).fillRect(r.x-31,r.y-78,62,10).fillStyle(0xffcf53).fillRect(r.x-29,r.y-76,58*(1-r.progress),6);
  ticks=1.5;draw3();save(true);return
 }
 r.progress=0;hitBar.clear();hold=null;collect(r,k);draw3()
}
function nearbyPets(){
 return [...wildlife.live.values()].filter(a=>!a.down&&distanceTo(a)<=112).sort((a,b)=>distanceTo(a)-distanceTo(b));
}
function petName(p){
 return (p.name||favorites[p.id][0]).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function portrait(p){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
 canvas.width=40;canvas.height=36;c.translate(20,32);
 const g={clear(){},fillStyle(color){c.fillStyle='#'+color.toString(16).padStart(6,'0');return g},
 fillRect(...args){c.fillRect(...args)},fillEllipse(x,y,w,h){c.beginPath();c.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);c.fill()}};
 paintAnimal(g,p.id,0,0,'idle',stage(p,clock),p.tame);
 return '<img class="animalArt" alt="" src="'+canvas.toDataURL()+'">';
}
let fieldDelay=0,callDelay=3,previousCall='',selectedBeast;
const calls=createCalls(()=>audioCtx,()=>z);
function logBonds(){
 syncBonds(z.field,z.bonds);
 const prize=fieldPrize(z.field);
 if(prize)award(prize,'Bestiario');
}
function fieldTick(dt){
 fieldDelay+=dt;callDelay-=dt;
 if(fieldDelay<.2)return;
 const {sounds,newIds}=observe(z.field,wildlife.live.values(),player,scene.cameras.main,fieldDelay);
 fieldDelay=0;
 if(newIds.length){
  selectedBeast??=newIds[0];
  notify('B · Bestiario · '+newIds.map(k=>favorites[k][0]).join(', '));
 }
 const prize=fieldPrize(z.field);
 if(prize){award(prize,'Bestiario');draw3();save(true)}
 if(callDelay<=0&&sounds.length){
  const pool=sounds.filter(a=>a.id!==previousCall);
  const choices=pool.length?pool:sounds;
  const a=choices[Math.floor(Math.random()*choices.length)];
  previousCall=a.id;callDelay=5+Math.random()*5;
  calls.play(a.id,.52*(1-distanceTo(a)/320),(a.x-player.x)/300);
 }
}
function threatBook(){
 const cards=Object.entries(foes).map(([id,[name,health,damage,,,wind,,loot]])=>{
  const seen=z.combat.seen[id]||z.field.entries[id];
  if(seen&&id==='warden')return '<section><h3>'+name+'</h3><p>'+lore[id]+'</p>'+ranks.map((r,i)=>'<p>'+r.name+' · '+nextHealth(shrine,i)+' de vida · '+r.loot+' fragmentos · '+shrine.wins[i]+' victorias</p>').join('')+'<b>Victorias totales · '+(z.combat.kills.warden||0)+'</b></section>';
  return '<section><h3>'+(seen?name:'???')+'</h3>'+(seen?
   (lore[id]?'<img class="animalArt" src="'+itemArt[id].toDataURL()+'">':portrait({id}))+
   '<p>Vida '+health+' · Daño '+damage+' · Aviso '+wind+' s</p><p>'+(lore[id]||faunaNotes[id][2])+'</p><p>Botín · '+farmCost(loot)+(id==='warden'?'<br>Revancha · '+farmCost(altarLoot({rematch:true},loot)):'')+'<br>Victorias · '+(z.combat.kills[id]||0)+'</p>':'Explora para identificar esta amenaza.')+'</section>';
 }).join('');
 page('BESTIARIO · AMENAZAS',B('Fauna',()=>bestiary())+'<div class="split">'+cards+'</div>','book');
}
function bestiary(id=selectedBeast){
 if(!ready||!hp||cast||frontMenu||placing||meal||action)return;
 const book=z.field,entries=book.entries;
 observe(book,wildlife.live.values(),player,scene.cameras.main,0);
 id=id||faunaIds.find(i=>entries[i])||'deer';selectedBeast=id;
 const e=entries[id],p={id},[name,key]=favorites[id],[habitat,rarity,detail]=faunaNotes[id];
 const found=faunaIds.filter(i=>entries[i]),studied=found.filter(i=>entries[i].study>=6),done=found.filter(i=>completeEntry(entries[i]));
 const bonds=Object.values(z.bonds||{}).filter(v=>v.tame);
 const tab=i=>B(portrait({id:i})+'<span>'+(entries[i]?favorites[i][0]:'???')+'</span>',()=>bestiary(i),'beastTab '+(i===id?'picked ':'')+(entries[i]?'':'unseen'));
 const count=found.reduce((n,i)=>n+entries[i].encounters,0);
 const left='<h3>Fauna silvestre</h3><div class="beastGrid">'+faunaIds.slice(0,-1).map(tab).join('')+'</div><h3>Criaturas de Ascua</h3>'+tab('ember')+
 '<div class="rewards">Descubrir 11 especies · 25 PC '+(book.discovery?'obtenidos':'')+'<br>Completar 11 fichas · 50 PC '+(book.mastery?'obtenidos':'')+'</div>';
 const progress=e?Math.floor(e.study/6*100):0;
 const right='<div class="specimen '+(e?'':'unseen')+'">'+portrait(p)+'</div><h2>'+(e?name:'Especie desconocida')+'</h2>'+
 (e?'<center>'+rarity+' · '+e.encounters+(e.encounters===1?' encuentro':' encuentros')+'</center>'+
 '<p><b>Hábitat</b> · '+habitat+'</p><b>Observación · '+progress+' %</b><progress max="6" value="'+e.study+'"></progress>'+
 '<p>'+(progress===100?detail:'Permanece a 165 px o menos durante 6 s de juego. El tiempo se acumula con el libro cerrado.')+'</p>'+
 '<p><b>Alimentación</b> · '+(e.fed?icon(key)+names[key]:'Ofrécele su alimento favorito con V.')+'</p>'+
 '<p><b>Vínculo</b> · '+(e.tamed?bonds.filter(v=>v.id===id).length+' en tu registro. '+(id==='ember'?'Al seguirte, ilumina el camino.': 'Puedes darle órdenes con V.'):'Gana su confianza en '+visits(id)+' encuentros.')+'</p>'+
 B('Escuchar',()=>calls.play(id,1,0,true),'green')+B('Animales · V',()=>petBook(bonds.find(v=>v.id===id)?.uid)):'<p>Explora el mundo y acércate a esta criatura para identificarla.</p>');
 page('BESTIARIO · B','<div class="atlasStats">'+found.length+'/11 descubiertas · '+studied.length+' estudiadas · '+done.length+' completas · '+count+' encuentros · '+bonds.length+' animales vinculados '+B('Amenazas',threatBook)+'</div><div class="fieldSpread"><article>'+left+'</article><article>'+right+'</article></div>','book');
 overlay.classList.add('fieldOpen');
}

function petBook(uid,message=''){
 if(!ready||!hp||cast||frontMenu||placing)return;
 const near=nearbyPets(),list=new Map(near.map(a=>[a.uid,bond(a,clock)]));
 for(const p of Object.values(z.bonds))list.set(p.uid,p);
 const p=list.get(uid)??list.values().next().value;
 const commands={follow:'Seguir',wait:'Esperar',home:'Volver'};
 const rows=[...list.values()].map(q=>B(portrait(q)+'<span>'+petName(q)+'<br><small>'+
  (q.tame?commands[q.order]:'Confianza '+q.trust+'/'+visits(q.id))+' · '+Math.round(distanceTo(q))+' px</small></span>',
  ()=>petBook(q.uid),'petRow'+(p===q?' chosen':''))).join('');
 let body='<p>Acércate a menos de 112 px de un animal y pulsa V. Cada especie tiene un alimento favorito.</p>';
 if(p){
  const close=near.some(a=>a.uid===p.uid),[kind,key]=favorites[p.id],need=visits(p.id);
  const wait=Math.ceil(p.next-clock),age=stage(p,clock);
  const refresh=msg=>{renderBag();save(true);petBook(p.uid,msg)};
  const meter=(label,value)=>'<div class="petMeter">'+label+'<progress max="100" value="'+value+'"></progress>'+Math.round(value)+'</div>';
  body='<div class="petHead">'+portrait(p)+'<div><strong>'+petName(p)+'</strong><br>'+kind+' · '+['Cría','Joven','Adulto'][age]+'</div></div>'+
   (message?'<p class="petMessage">'+message+'</p>':'')+
   meter('Confianza',100*p.trust/need)+meter('Saciedad',p.full)+meter('Salud',p.health)+meter('Felicidad',p.joy)+
   '<p>'+icon(key)+' '+names[key]+' · Disponibles '+bag[key]+'</p>';
  const reason=!close?'Acércate para alimentar.':!p.tame&&!p.away?'Aléjate más de 165 px y vuelve.':wait>0?'Espera '+wait+' s de juego.':!bag[key]?'Falta su alimento favorito.':'';
  body+=B('Alimentar',()=>{
   const current=wildlife.live.get(p.uid);p.x=current.x;p.y=current.y;
   if(!feed(p,clock,pay))return;
   z.bonds[p.uid]=p;logBonds();
   if(p.tame)wildlife.adopt(p);
   tone(650);refresh(p.tame?'Vínculo completo · '+commands[p.order]:'Encuentro '+p.trust+' de '+need);
  },'green',!!reason)+' '+reason;
  if(!p.tame)body+='<p>Una ración por encuentro. Vuelve después de 15 s de juego. El tiempo se detiene en este menú.</p>';
  if(p.id==='ember')body+='<p>Vínculo de Ascua · Al acompañarte de noche, ilumina el camino. No se reproduce.</p>';
  if(p.tame){
   body+='<hr>'+B('Cambiar nombre',()=>{
    const name=prompt('Nombre del animal (hasta 18 caracteres)',p.name);
    if(name===null)return;
    p.name=Array.from(name.trim()).slice(0,18).join('');refresh('Nombre guardado');
   });
   for(const [key,label] of Object.entries(commands))body+=B(label,()=>{
    p.order=key;wildlife.live.get(p.uid).think=0;refresh('Orden · '+label)
   },p.order===key?'green':'');
   body+='<p>Volver lleva al animal al lugar del vínculo. Posición actual · '+Math.round(p.x)+', '+Math.round(p.y)+'</p>';
   if(age<2)body+='<p>Próxima etapa en '+Math.ceil(p.born+(age?300:120)-clock)+' s de juego.</p>';
   else if(p.id!=='ember'){
    const partners=Object.values(z.bonds).filter(q=>compatible(p,q,clock));
    body+='<hr><b>Crianza</b><p>Dos adultos de la misma especie a 135 px o menos entre sí. Salud ≥ 70, felicidad y saciedad ≥ 60. Cuesta dos raciones.</p>';
    if(p.breedAt>clock)body+='Descanso · '+Math.ceil(p.breedAt-clock)+' s';
    else if(!partners.length)body+='Sin pareja compatible cerca.';
    for(const q of partners)body+=B('Criar con '+petName(q),()=>{
     const child=breed(p,q,clock,'young-'+((z.births||0)+1),pay);
     if(!child)return;
     z.births=(z.births||0)+1;z.bonds[child.uid]=child;wildlife.adopt(child);
     renderBag();save(true);petBook(child.uid,'Ha nacido una cría');
    },'green',!close||bag[key]<2);
   }
  }
 }
 page('ANIMALES · V','<div class="petBook"><section><h3>Cerca y registrados</h3>'+ (rows||'Sin encuentros todavía.')+'</section><section>'+body+'</section></div>');
}
let pasture=enclosures([]),farmTimer=0;
const farmCost=cost=>Object.entries(cost).map(([k,n])=>n+' × '+names[k]).join(' + ');
const farmPoint=p=>({x:p.x+scene.cameras.main.scrollX,y:p.y+scene.cameras.main.scrollY});
const nearestFarm=()=>localFarm.filter(p=>distanceTo(p)<54).sort((a,b)=>distanceTo(a)-distanceTo(b))[0];
function drawFarm(){
 for(const p of localFarm){
  const box=farmBox(p),v=p.axis==='v';
  if(!p.open)barriers.add(scene.add.zone(p.x,p.y,box.w,box.h));
  const img=scene.add.image(p.x,p.y+(p.axis?0:9),'v3'+(p.open?'openGate':p.k))
    .setDepth(depthFor(p.y+box.h/2)).setOrigin(.5,p.axis?.8:1).setDisplaySize(32,p.axis?26:36);
  if(v)img.setOrigin(.5,.5).setAngle(90).setDisplaySize(32,14);
  sprites.push(img);
 }
}
function farmCheck(parts){
 const cam=scene.cameras.main;
 for(const p of parts){
  const b=farmBox(p);
  if(b.x<Math.max(16,cam.scrollX)||b.y<Math.max(68,cam.scrollY)||b.x+b.w>cam.scrollX+900||b.y+b.h>cam.scrollY+560)return 'Fuera del terreno visible';
  if(cave||protectedDoor(b))return 'Acceso de cueva';
  if(reserved(shrine,b))return 'Santuario protegido';
  if(b.x<211&&b.y+b.h>449+b.x*.48&&b.y<562)return 'Orilla del río';
  if([{x:519,y:66,w:218,h:26},{x:626,y:112,w:54,h:32},{x:432,y:263,w:36,h:28}].some(r=>intersects(b,r,3)))return 'Zona reservada';
  if(intersects(b,{x:player.x-9,y:player.y-10,w:18,h:10},2))return 'Estás en medio';
  if(z.farm.some(q=>partKey(q)===partKey(p)&&!(p.k==='gate'&&['wall','fence'].includes(q.k))))return 'Casilla ocupada';
  if(z.sites.some(o=>intersects(b,footprint(o),2))||z.floor.concat(run.lost).some(o=>intersects(b,{x:o.x-10,y:o.y-12,w:20,h:12})))return 'Hay una estructura u objeto';
  if(resources.some(o=>intersects(b,o.type==='vein'?veinBox(o):{x:o.x-13,y:o.y-20,w:26,h:20},1)))return 'Hay recursos en el trazado';
  if([...wildlife.live.values()].some(a=>intersects(b,{x:a.x-5,y:a.y-5,w:10,h:10})))return 'Animal en el trazado';
 }
 return '';
}
function beginFarm(k){
 if(cave)return say('Disponible en la superficie');
 closeModal();drawer(false);placing={farm:true,k};preview.setVisible(false)
}
function planFarm(pointer){
 const pos=farmPoint(pointer),k=placing.k,parts=planLine(k,placing.start||pos,pos);
 const cost=price(k,parts.length),problem=farmCheck(parts)|| (Object.keys(cost).some(i=>bag[i]<cost[i])?'Faltan materiales':'');
 return {parts,cost,problem,k}
}
function previewFarm(){
 const {parts,cost,problem,k}=planFarm(scene.input.activePointer);
 const {scrollX:X,scrollY:Y}=scene.cameras.main;
 ghost.lineStyle(1,0xffedc4,.26);
 for(let x=X-X%32;x<X+900;x+=32)ghost.lineBetween(x,Y,x,Y+560);
 for(let y=Y-Y%32;y<Y+560;y+=32)ghost.lineBetween(X,y,X+900,y);
 for(const p of parts){
  const b=farmBox(p),color=problem?0xff483d:0x9dff70;
  ghost.fillStyle(color,.64).fillRect(b.x,b.y,b.w,b.h).lineStyle(2,color,1).strokeRect(b.x,b.y,b.w,b.h);
 }
 const hint=ui('buildHint');hint.hidden=false;hint.classList.toggle('invalid',!!problem);
 hint.textContent=builds[k][0]+' × '+parts.length+' · '+farmCost(cost)+' · '+(problem||'Suelta para revisar')+' · Esc';
}
function confirmFarm(pointer){
 if(!placing?.farm||!placing.start||inMenu())return;
 const {parts,cost,problem,k}=planFarm(pointer);
 placing.start=null;
 if(problem){notify(problem);return}
 const replacement=k==='gate'&&z.farm.some(q=>partKey(q)===partKey(parts[0]));
 const build=again=>{
  if(farmCheck(parts)||!pay(cost))return farmMenu('No se pudo construir. Revisa el espacio y los materiales.');
  if(replacement)z.farm=z.farm.filter(q=>partKey(q)!==partKey(parts[0]));
  z.farm.push(...parts);worldObjects();renderBag();save(true);tone(280);
  if(again)beginFarm(k);else closeModal();
  say('Ganadería · '+pasture.pens.length+' corrales cerrados · G')
 };
 page('CONFIRMAR OBRA','<section><h3>'+icon(k)+' '+builds[k][0]+' × '+parts.length+'</h3><p>'+farmCost(cost)+'</p>'+
 (replacement?'<p>Sustituye un tramo existente sin recuperar su material.</p>':'')+
 B('Construir',()=>build(false),'green')+B('Construir y seguir',()=>build(true))+B('Redibujar',()=>beginFarm(k))+B('Cancelar',closeModal)+'</section>')
}
function farmMenu(msg='',selectedPart){
 if(cave)return say('Disponible en la superficie');
 if(!ready||!hp||cast||frontMenu||meal||action)return;
 const nearby=localFarm.filter(p=>distanceTo(p)<76).sort((a,b)=>distanceTo(a)-distanceTo(b));
 const p=selectedPart||nearby[0];
 const reload=(m='')=>{renderBag();save(true);farmMenu(m,p)};
 let controls=nearby.map(q=>B(icon(q.k)+' '+builds[q.k][0]+' · '+Math.round(distanceTo(q)),()=>farmMenu('',q),q===p?'green':'')).join('');
 if(p){
  controls+='<hr><b>'+builds[p.k][0]+' · '+p.x+', '+p.y+'</b><br>';
  if(p.k==='gate')controls+=B(p.open?'Cerrar puerta':'Abrir puerta',()=>{
   if(p.open){
    const b=farmBox(p);
    if(intersects(b,{x:player.x-9,y:player.y-10,w:18,h:10},2)||[...wildlife.live.values()].some(a=>intersects(b,{x:a.x-6,y:a.y-6,w:12,h:12})))return farmMenu('Paso ocupado',p);
   }
   p.open=!p.open;worldObjects();reload()
  },'green');
  if(['trough','basin','silo'].includes(p.k)){
   const key=p.k==='basin'?'water':'fodder',capacity=p.k==='silo'?64:12;
   const amount=Math.min(bag[key],capacity-p.n);
   controls+='<p>'+icon(key)+names[key]+' · '+p.n+'/'+capacity+'</p>'+
    B('Depositar × '+amount,()=>{if(pay({[key]:amount})){p.n+=amount;reload()}},'green',!amount)+
    B('Retirar',()=>{const n=p.n;p.n=0;grant({[key]:n});reload()},'',!p.n)
  }
  controls+=B('Desmontar',()=>{
   if(!confirm('¿Desmontar esta pieza y recuperar los materiales?'))return;
   z.farm.splice(z.farm.indexOf(p),1);worldObjects();grant(builds[p.k][1]);farmMenu('Materiales recuperados')
  },'',!!p.n)
 }else controls='Acércate a una pieza para abrir la puerta, llenar depósitos o desmontar.';
 const bucket=itemReady('bucket');
 const supplies=B('Preparar 4 forrajes · 2 fibras',()=>{if(pay({fiber:2})){grant({fodder:4});farmMenu('Forraje preparado')}},'',bag.fiber<2)+
 B('Recoger 6 aguas en el río',()=>{wear(bucket);grant({water:6});farmMenu('Cubeta llena');panel242('bucket',zsDirection,bucket)},'',!riverNear()||!bucket)+
 B('Fabricar cubeta',()=>openCraft('bucket'))+B('Fabricar tijeras',()=>openCraft('shears'));
 const stockRows=Object.values(z.bonds).filter(a=>a.tame&&stock[a.id]).map(a=>{
  const pen=pasture.at(a),[house,key,toolKey]=stock[a.id],near=distanceTo(a)<=112;
  const tool=toolKey&&itemReady(toolKey);
  const status=!pen?'Fuera de corral cerrado':a.order!=='wait'?'Ordena esperar':stage(a,clock)!==2?'En crecimiento':
   !pen.items.some(i=>i.k===house)?'Falta '+builds[house][0]:!a.ration?'Necesita agua y forraje':a.full<25||a.health<50?'Requiere cuidados':'Produciendo · '+Math.ceil(60-(a.yieldTime||0))+' s';
  return '<p><b>'+petName(a)+'</b> · '+status+'<br>'+B(icon(key)+' Recoger '+names[key]+' × '+(a.goods||0),()=>{
   if(tool)wear(tool);const n=a.goods;a.goods=0;grant({[key]:n});reload();
   if(tool)panel242(key==='milk'?'milk':'shears',Number.isFinite(a.x)&&Number.isFinite(a.y)?octant(Math.atan2(a.y-player.y,a.x-player.x)):zsDirection,tool)
  },'',!near||!a.goods||!!toolKey&&!tool)+B('Abono × '+(a.manure||0),()=>{const n=a.manure;a.manure=0;grant({compost:n});reload()},'',!near||!a.manure)+'</p>';
 }).join('');
 const pens=pasture.pens.map(pen=>'<p>Corral '+pen.number+' · '+pen.cells.size+' casillas · '+pen.items.map(i=>builds[i.k][0]+(['trough','silo','basin'].includes(i.k)?' ('+i.n+')':'')).join(', ')+'</p>').join('');
 const options=Object.entries(builds).map(([k,[name,cost]])=>B(icon(k)+' '+name+' · '+farmCost(cost),()=>beginFarm(k),'recipeChoice')).join('');
 page('GANADERÍA · G','<div class="farmPage">'+(msg?'<strong>'+msg+'</strong>':'')+'<div class="split"><section><h3>Construcción</h3>'+options+
 '<p>Arrastra entre dos cruces de la cuadrícula. La puerta sustituye un tramo. Cierra el perímetro para proteger el ganado. Hasta 1024 casillas por corral.</p><h3>Reservas</h3>'+supplies+
 '<p>El silo abastece los comederos del mismo recinto.</p></section><section><h3>Gestión cercana</h3>'+controls+
 '<h3>Corrales cerrados · '+pasture.pens.length+'</h3>'+pens+
 '<h3>Producción</h3><p>Usa V para que te sigan al interior y ordena Esperar. Cada adulto usa una ración y un agua por minuto. Gallinas en gallinero, vacas y ovejas en establo. Recoge cerca con cubeta o tijeras.</p>'+stockRows+'</section></div></div>')
}

let fx,attackKind='fists';
let handTool,battleFX,energy=100,guardTime=0,guarding=false,roll=0,rollLock=0,attackLock=0,swing=0,grace=0;
let rollDir=[0,1],aim=0,shot=null;
const special=new Map(),strikeSound=impactPlayer(()=>audioCtx,()=>z);
const itemReady=k=>z.equipment.find(o=>o?.worn&&o.k===k&&o.life>0)||z.slots.find(o=>o?.k===k&&o.life>0);
const currentWeapon=()=>arsenal[worn(z,4)?.k]?worn(z,4).k:'fists';
const fighters=()=>[...wildlife.live.values(),...special.values()].filter(a=>hostile(a,z.bonds)&&!a.down);
const visibleFoes=()=>fighters().filter(a=>distanceTo(a)<365&&(!arenaInside(shrine,player)||a.id==='warden'));
function pathClear(a,b){
 if((a.id==='warden'||b.id==='warden')&&(!arenaInside(shrine,player)||shrine.stage!=='battle'))return false;
 if(segmentBlocked(solidIndex,a,b,3))return false;
 const n=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/6);
 for(let i=1;i<=n;i++){
  const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;
  if(reserved(shrine,{x,y,w:1,h:1})&&blocks.some(b=>Math.abs(b.x-x)<b.w/2&&Math.abs(b.y-y)<b.h/2))return false;
  if((x<210&&y>450+x*.51&&y<565)||pasture.at({x,y}))return false;

 }
 return true;
}
function zsDraft(){
 const opening=cave&&z.lit&&cave.features?.find(p=>p.barrier&&!p.i&&p.active&&roomDist(p)<100);
 return opening?(opening.x<player.x?-1:1):0
}
function showGear(k=''){
 const kit=visualKit(kitKeys()),held=action?.using||itemReady(k);
 const chipped=infoTool(k)&&held?.life<limits[k]*.35;
 const draft=zsDraft();
 kit[14]=!!z.lit;kit[15]=draft;kit[16]=!!chipped;return kit
}
function wardrobe(){
 const cards=outfits.map((name,i)=>{
  const usable=available(z,i),active=z.look===i;
  const hint=['Disponible desde el inicio','Fabrica una armadura con 2 pieles y 4 fibras.','Derrota al Guardián y usa el Corazón de la Llama.'][i];
  const button=usable?B(active?'En uso':'Vestir',()=>{z.look=i;save(true);wardrobe()},active?'green':'',active):
   i===1?B('Ver receta',()=>openCraft('armor')):B('Usar 1 corazón',()=>{
    if(!mayIgnite(z)||!confirm('¿Consumir un Corazón de la Llama para desbloquear este atuendo permanentemente en esta partida?'))return;
    if(igniteOutfit(z)){persist();wardrobe()}
   },'green',!mayIgnite(z));
  return '<section><canvas width="70" height="62"></canvas><b>'+name+'</b><small>'+(usable?'Desbloqueado':hint)+'</small>'+button+'</section>';
 }).join('');
 page('PERSONALIZACIÓN','<div class="closet">'+cards+'</div><p>La apariencia no cambia tus estadísticas ni la protección del equipo.</p>'+B('Volver al equipo',()=>character()));
 card.querySelectorAll('.closet canvas').forEach((canvas,i)=>{
  zsPortrait(canvas.getContext('2d'),scene,[],i,2,0);
 });
}
let portraitTimer,turnHero=0,bootTime=0;
const kitKeys=()=>parts.map((_,i)=>worn(z,i)?.k||'');
const visualKit=keys=>[...keys.map((k,i)=>z.hidden[i]?(i===6?'hidden':''):k),keys[5]==='mineLamp'&&worn(z,5)?.life<=450,!!cave,!!z.reduceFX||z.quality===0,!z.hidden[13]&&(z.slots.length>15||z.hidden[13]===false)];
function setRows(keys=kitKeys(),lit=z.lit,pack=z.slots.length===45,compass=!!z.compass){
 return synergyRows(keys,pack,compass,lit,!!cave,z.synergyHistory)
}
let setSignature='';
function checkSets(){
 if(!ready||!z?.equipment||frontMenu||!hp)return;
 const keys=kitKeys(),sig=keys.join('|')+[z.lit,!!cave,z.slots.length,!!z.compass].join('/');
 if(sig===setSignature)return;
 setSignature=sig;
 const fresh=discoverSets(z,setRows(keys));
 if(!fresh.length)return;
 save(true);
 const toast=document.createElement('div');
 toast.className='setToast';toast.setAttribute('role','status');
 toast.innerHTML='<b>Sinergia descubierta</b>'+fresh.map(r=>'<div>'+r.keys.map(icon).join('')+' '+r.name+'</div><small>'+r.effect+'</small>').join('');
 document.querySelector('.setToast')?.remove();document.body.append(toast);
 if(!z.reduceFX&&z.quality!==0)toast.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],240);
 tone(810,.2);setTimeout(()=>toast.remove(),3400)
}
function openSets(index){
 checkSets();
 const rows=setRows();
 if(!Number.isInteger(index))index=Math.max(0,rows.findIndex(r=>r.active));
 page('SINERGIAS · '+rows.filter(r=>r.found).length+'/6 descubiertas',synergyPanel(rows,index,icon,names),'forge');
 for(const b of card.querySelectorAll('[data-syn]'))b.onclick=()=>{
  const i=Number(b.dataset.syn);openSets(i);
  card.querySelector('[data-syn="'+i+'"]')?.focus({preventScroll:true})
 };
 for(const b of card.querySelectorAll('[data-missing]'))b.onclick=()=>{
  const k=b.dataset.missing,i=expeditionKeys.indexOf(k);
  if(i>=0)openPlans(i);else if(product[k])openCraft(k)
 };
 const back=card.querySelector('[data-back-kit]');if(back)back.onclick=()=>character()
}
function setPreview(trial,lit,pack,compass){
 const current=setRows(),after=setRows(trial,lit,pack,compass);
 return after.map((row,i)=>{
  if(row.complete===current[i].complete&&row.active===current[i].active)return '';
  return '<div class="setDelta">'+(row.complete?row.active?'Activa':'Completa':'Pierdes')+' · '+row.name+(row.complete?' · '+row.effect:'')+'</div>'
 }).join('')
}
function equipSlot(i,o){
 if(z.equipment[i]&&(!o||o.n>1)&&!z.slots.includes(null))return 'Mochila llena. Libera una casilla para guardar '+names[z.equipment[i].k]+'.';
 if(!dress(z,i,o))return 'Pieza incompatible o rota.';
 if(i===4&&o&&!arsenal[o.k])z.hot[selected]=o.k;
 persist();return '';
}
function packMenu(message='',animated=false){
 const current=sizes.indexOf(z.slots.length);
 page('MOCHILAS · '+z.slots.filter(Boolean).length+' / '+z.slots.length,
 '<div class="bags">'+packs.map(([name,c,h,l,cost],i)=>{
 const ready=i<=z.packLevel,next=i===z.packLevel+1;
 return '<section style="--trim:'+h+'" class="'+(current===i?'chosen':'')+'">'+icon('pack'+i)+'<b>'+name+'</b><small>'+sizes[i]+' espacios</small>'+(ready&&i!==current?setPreview(kitKeys(),z.lit,i===5):'')+'<div class="bagCells">'+('<i></i>'.repeat(sizes[i]))+'</div>'+
 B(current===i?'En uso':ready?'Usar':i===5?'Plano 09':next?'Mejorar':'Bloqueada',()=>{
  if(i===5&&!ready)return openPlans(8);
  if(next){
   if(!pay(cost))return packMenu('Faltan materiales.');
   z.packLevel=i;
  }
  if(!changePack(z,i))return packMenu('No caben todos los objetos. Libera '+(z.slots.filter(Boolean).length-sizes[i])+' casillas para usar esta mochila.');
  persist();packMenu('Mochila '+name+' · '+sizes[i]+' espacios',next)
 },current===i?'green':'',current===i||!ready&&!next&&i!==5)+'</section>'
 }).join('')+'</div><div class="packCost">'+(z.packLevel<4?'Próxima mejora · '+packs[z.packLevel+1][0]+needs(packs[z.packLevel+1][4]):z.packLevel===4?'Expedición · Plano 09 en la curtiduría':'Todas las mejoras disponibles')+'</div><strong role="status">'+message+'</strong><br>'+B('Mochila',()=>openInventory())+B('Personaje',()=>character()),'forge');
 if(animated)card.querySelector('.chosen').classList.add('upgrade')
}
function statsFor(keys){
 const a=gearStats(keys,!!cave),weapon=arsenal[keys[4]]||arsenal.fists;
 return [['Potencia útil',infoTool(keys[4])?.power||0,''],['Defensa',a.def,'%'],['Ataque',weapon[1],''],['Movimiento',Math.round(settings.walkSpeed*a.speed),' px/s'],['Vel. ataque',+(1/weapon[3]).toFixed(2),'/s'],['Crítico',a.crit,'%'],['Daño crítico',150,'%'],['Resist. fuego',a.fire,'%'],['Ahorro de desgaste',keys[9]?15:0,'%'],['Carga',z.slots.filter(Boolean).length,'/'+z.slots.length]]
}
function planButton(){
 const p=z.plans,n=p.counts.reduce((a,b)=>a+b,0);
 return B('Planos · '+p.learned.filter(Boolean).length+'/9'+(n?' ('+n+')':''),()=>openPlans())
}
function planStation(i){return jobSite(planDefs[i].station)}
function planReason(i){
 if(i===8&&packReason(z))return packReason(z);
 if(!z.plans.learned[i])return 'Estudia el plano';
 const site=planStation(i);
 if(!site)return 'Acércate a '+names[planDefs[i].station];
 if(queueFull(site))return 'Bandeja llena';
 if(i===7&&!z.slots.some(o=>o?.k==='charm'&&!o.favorite))return 'Guarda el amuleto básico sin favorito en la mochila';
 return can(planDefs[i].cost)?'':'Faltan materiales'
}
function reserveRecipe(w,k,n,cost,seconds){
 if(k==='expeditionPack'&&(n!==1||packReason(z)))return false;
 if(k==='runeCharm'){
  if(n!==1)return false;
  const i=z.slots.findIndex(o=>o?.k==='charm'&&!o.favorite);
  const {charm,...materials}=cost;
  if(i<0||!pay(materials))return false;
  const base=z.slots[i];z.slots[i]=null;recount();
  w.orders.push({k,n,left:seconds,base,cost:materials})
 }else{
  if(!pay(cost,n))return false;
  w.orders.push({k,n,left:seconds,cost:{...cost}})
 }
 return true
}
function enqueueExpedition(i){
 if(!Number.isInteger(i)||!expeditionKeys[i]||planReason(i))return openPlans(i);
 const site=planStation(i),w=smithState(site),d=planDefs[i];
 if(!reserveRecipe(w,expeditionKeys[i],1,d.cost,stationJobs[expeditionKeys[i]][4]))return openPlans(i);
 if(hotWork(site.k)&&w.automatic){autoFuel(w,bag);sync()}
 persist();
 workshop(site,expeditionKeys[i],1,false,hotWork(site.k)&&!w.heat?'Añade combustible para iniciar el pedido.':'Pedido añadido');siteMotion241(site)
}
const planContext={get made(){return expeditionKeys.filter(k=>z.stats[k]>0).length},
 get sonarKey(){return sonarKey()},
 icon,rarityLabel,reason:planReason,near:i=>!!planStation(i),
 seconds(i){
  const site=planStation(i),speed=site?heatLevels[smithState(site).level][1]:1;
  return +((site?stationJobs[expeditionKeys[i]][4]/speed:planDefs[i].time)*relicTime(z)).toFixed(1)
 },
 comparison(i){
  if(i===8)return packs[sizes.indexOf(z.slots.length)][0]+' · '+z.slots.length+' espacios';
  if(i===6)return z.compass?'Brújula equipada':'Cinturón libre';
  const o=worn(z,partOf(expeditionKeys[i]));
  return o?names[o.k]+' · '+(isLamp(o.k)?lampTime(o):extraGear[o.k]?.[3]||descriptions[o.k]||''):'Ranura vacía'
 }
};
function openPlans(i=-1,filter='all',message=''){
 const p=z.plans;
 if(i<0)i=Math.max(0,p.counts.findIndex((n,j)=>n&&!p.learned[j]));
 page('PLANOS · '+p.learned.filter(Boolean).length+'/9',
 planPanel(p,i,bag,filter,names,z.packLevel,planContext)+B('Mochila',()=>openInventory())+B('Libro de recetas',()=>openCraft()));
 const panel=ui('plan-ui');
 if(message){const line=panel.querySelector('.pl-total');line.role='status';line.textContent=message+' · '+line.textContent}
 panel.onclick=e=>{
  const b=e.target.closest('[data-plan]');
  if(!b||b.disabled)return;
  const [a,s]=b.dataset.plan.split(':'),j=Number(s);
  if(a==='filter')return openPlans(i,s);
  if(!Number.isInteger(j)||!planDefs[j])return;
  let msg='';
  if(a==='craft')return enqueueExpedition(j);
  if(a==='learn'&&learnPlan(p,j)){msg='Receta aprendida';tone(810,.2)}
  if(a==='recycle'&&recyclePlan(p,j)){z.pc+=10;msg='Duplicado · +10 PC';tone(660,.15)}
  if(a==='favorite'&&(p.counts[j]||p.learned[j]))p.favorites[j]=!p.favorites[j];
  if(a==='track'&&p.learned[j])p.tracked=p.tracked===j?-1:j;
  if(a!=='select')persist();
  openPlans(j,filter,msg);
  if(innerWidth<700)document.querySelector('.pl-sheet')?.scrollIntoView({block:'nearest'})
 }
}
function planToast(i,label){
 document.querySelector('.planToast')?.remove();
 const el=document.createElement('div');
 el.className='relic-found planToast';el.role='status';el.style.top='32%';
 el.innerHTML='<div style="width:48px">'+planIcon(i)+'</div><div><small>'+label+'</small><br>'+planDefs[i].name+'<br><small>Mochila → Planos</small></div>';
 document.body.append(el);setTimeout(()=>el.remove(),3100)
}
function planSource(type){return cave.d.id+':'+cave.floor+':'+type}
function pendingVaultPlan(){return !Object.hasOwn(z.plans.sources,'plan:'+planSource('cache'))}
function claimBlueprint(type){
 const tier={cache:0,forge:1,library:1,depot:2,sanctum:2}[type];
 if(tier===undefined)return;
 const i=findPlan(z.plans,tier,planSource(type));
 if(i<0)return;
 save(true);
 planToast(i,(z.plans.learned[i]?'Copia · ':'Nuevo · ')+['Pergamino','Plano técnico','Placa rúnica'][tier])
}
function trackedPlanText(){
 const def=planDefs[z.plans.tracked];
 if(!def)return '';
 const missing=Object.entries(def.cost).filter(([k,n])=>n>(bag[k]||0)).map(([k,n])=>(names[k]||k)+' ×'+(n-(bag[k]||0)));
 if(def.requiresPack>z.packLevel)missing.push('Mochila legendaria');
 return ' · '+def.name+' · '+(missing.length?'Falta '+missing.join(', '):'Materiales reunidos')
}

function openRelics(){
 document.querySelectorAll(".relic-found").forEach(el=>el.remove());
 const state=relicState(z);
 relicPanel({state,defs:relicDefs,icon,modal,back:()=>character(),
 equip(slot,i){
 const err=equipRelic(state,slot,i);
 if(err)return err;
 nextMap=0;lastHUD='';tone(i==null?340:720);persist();return ''
 },
 read(i){if(state.unread[i]){state.unread[i]=false;save(true)}},
 map(){
 if(!state.found.every(Boolean))return;
 state.mapRead=true;save(true);
 page('MAPA DE LA PRIMERA LLAMA','<section class="origin-scroll"><h3>La ruta de las siete runas</h3><canvas width="300" height="96" aria-label="Ruta desde la fogata hacia el este, hasta el Corazón de Ascua"></canvas><p>Desde la fogata, avanza al este por la línea de las minas. Busca la quinta entrada, cerca de (4725, 150).</p><b>Corazón de Ascua · El umbral de la Primera Llama</b><p>«Bajo la última veta, una brasa recuerda el camino hacia la superficie».</p>'+
 B(state.marked?'Quitar guía':'Guiarme en el minimapa',()=>{state.marked=!state.marked;nextMap=0;save(true);openRelics()},'green')+B('Volver a reliquias',openRelics)+'</section>');
 const c=card.querySelector('.origin-scroll canvas').getContext('2d');
 c.imageSmoothingEnabled=false;c.fillStyle='#eac080';c.fillRect(0,0,300,96);
 const nodes=[[18,66],[56,36],[92,57],[131,28],[165,56],[201,37],[239,60],[281,31]];
 c.lineWidth=3;c.strokeStyle='#8d422b';c.setLineDash([4,3]);c.beginPath();
 for(const [x,y] of nodes)c.lineTo(x,y);
 c.stroke();
 nodes.forEach(([x,y],i)=>c.drawImage(itemArt['relic'+i],x-15,y-15,30,30));
 }
 })
}
function findInChamber(type){
 const i=relicDefs.findIndex(a=>a.type===type),s=relicState(z);
 if(i<0||!discoverRelic(s,i))return;
 const complete=s.found.every(Boolean);
 s.places??={};s.places[i]={id:cave.id,floor:cave.floor,level:cave.d.level};
 save(true);tone(600+i*66,.23);
 const box=document.createElement('div');box.className='relic-found';box.role='status';
 box.innerHTML=icon('relic'+i)+'<div><small>RELIQUIA · '+s.found.filter(Boolean).length+'/7</small><br>'+relicDefs[i].name+'<br><small>'+(complete?'Mapa revelado · U → Reliquias':'U → Reliquias')+'</small></div>';
 document.body.append(box);setTimeout(()=>box.remove(),3100)
}

function character(slot=-1,index=-1,msg=''){
 if(!ready||!hp||frontMenu||cast||placing)return;
 const keys=kitKeys(),trial=keys.slice(),pick=z.slots[index],existing=z.equipment[slot];
 if(pick&&partOf(pick.k)===slot&&slot>=0)trial[slot]=pick.k;
 const item=pick||existing,preview=!!pick&&pick!==existing&&slot>=0;
 const stats=statsFor(keys),after=statsFor(trial);
 const cell=i=>'<button class="socket '+(slot===i?'chosen':'')+'" '+(z.equipment[i]?'data-rank="'+rarityRank(z.equipment[i].k)+'" ':'')+'data-part="'+i+'" title="'+parts[i]+'">'+(z.equipment[i]?rarityBadge(z.equipment[i].k):'')+icon(z.equipment[i]?.k||['helm','armor','pants','boots','sword','shield','cape','ring','charm','digGloves'][i])+'<small>'+parts[i]+'</small>'+(keys[i]?'':z.equipment[i]?'<em>Agotado</em>':'<em>Vacía</em>')+'</button>';
 let info='<h3>'+(preview?'Comparar':'Estadísticas')+'</h3>'+
 ['Vida','Resistencia'].map((name,i)=>'<div class="vital">'+name+' <b>'+Math.ceil(i?energy:hp)+'/100</b><i style="width:'+(i?energy:hp)+'%;background:'+(i?'#6bd445':'#ed453b')+'"></i></div>').join('')+
 stats.map(([name,v,unit],i)=>{const next=after[i][1],diff=next-v;return '<div class="statLine">'+name+'<b>'+v+unit+(preview?'<span style="color:'+(diff>0?'#a2ed6c':diff<0?'#ff8373':'#fff')+'"> → '+next+unit+'</span>':'')+'</b></div>'}).join('');
 if(item){
  info+='<div class="folioNote"><b>'+icon(item.k)+names[item.k]+'</b> '+rarityLabel(item.k)+'<br>'+(descriptions[item.k]||usage(item.k))+(isLamp(item.k)?'<br>Luz · '+lampTime(item):tool(item)?'<br>Durabilidad · '+Math.ceil(item.life)+' / '+tool(item):'')+'</div>';
  if(preview&&item.life)info+=setPreview(trial,slot===5?item.k==='mineLamp':z.lit);
  if(item.k==='runeCharm')info+='<div class="folioNote">Última Ascua · '+(z.emberReady>clock?'Recarga '+Math.ceil(z.emberReady-clock)+' s':item.life<limits.runeCharm*.15?'Durabilidad insuficiente':'Lista')+' · Sobrevive al fuego con 1 PV y 3 s de inmunidad. Consume 15 % de durabilidad. Recarga en 10 min.</div>';
  if(item.k==='digGloves')info+='<small>Ahorro total · '+(z.wearSaved||0).toFixed(2)+' usos</small>';
  if(slot>=0)info+=B(preview?'Equipar':'Desequipar',()=>character(slot,-1,equipSlot(slot,preview?item:null)),'green',preview&&!item.life);
  if(!preview&&lamps[item.k]?.recharge&&item.life<limits[item.k])info+=B('Recargar · 1 carbón vegetal + 1 resina',()=>{
   if(z.equipment[5]===item&&pay(lamps[item.k].recharge)){item.life=limits[item.k];z.lit=true;persist();character(5)}
  },'green',!can(lamps[item.k].recharge));
  if(!preview&&item.k==='mineLamp'&&item.life<limits[item.k])info+=partialButtons(item,()=>z.equipment[5]===item,()=>{z.lit=true;character(5)});
  if(tool(item)&&!isLamp(item.k))info+=B('Taller',()=>repair(carried().indexOf(item)));
 }else if(slot>=0){
  const k=['helm','armor','pants','boots','sword','shield','cape','ring','charm','digGloves'][slot];
  info+='<div class="folioNote">Elige una pieza de la mochila o fabrica '+names[k].toLowerCase()+'.</div>'+B('Ver receta',()=>slot===9?openPlans(2):openCraft(k))
 }
 const portrait='<div class="avatar"><div class="sparks"></div><canvas width="88" height="88"></canvas><div class="rotate"><button id="spinL" aria-label="Girar a la izquierda">◀</button><b>'+outfits[z.look]+'</b><button id="spinR" aria-label="Girar a la derecha">▶</button></div>'+'<div class="accessoryPair">'+cell(8)+cell(9)+'</div></div>';
 page('PERSONAJE · '+outfits[z.look],'<div class="gearLayout"><div class="doll"><div>'+[0,1,2,3].map(cell).join('')+'</div>'+portrait+'<div>'+[4,5,6,7].map(cell).join('')+'</div></div><section class="readout">'+info+'</section><div class="kitBag"><b>'+icon('pack'+sizes.indexOf(z.slots.length))+' Mochila · '+z.slots.filter(Boolean).length+'/'+z.slots.length+'</b>'+grid(z.slots,'kitBag',index)+'<small>El equipo no ocupa espacio. Haz doble clic para equipar.</small></div></div>'+
 '<div class="kitMsg" role="status">'+(msg||z.equipment.filter(o=>o?.worn&&o.life<=limits[o.k]*.15).map(o=>names[o.k]+(isLamp(o.k)?' · Poca luz':' · Reparar pronto')).join(' · '))+'</div>'+
 '<div class="hideKit">'+[[0,'Casco'],[1,'Armadura'],[6,'Capa'],[13,'Mochila']].map(([i,n])=>'<label><input data-hide="'+i+'" type="checkbox" '+((i===13?visualKit(kitKeys())[13]:!z.hidden[i])?'checked':'')+'> '+n+'</label>').join('')+'</div>'+
 '<div class="kitNav">'+B('Equipo',()=>character(),'green')+B('Sinergias',()=>openSets())+B('Reliquias · '+z.relics.found.filter(Boolean).length+'/7'+(z.relics.unread.some(Boolean)?' ✦':''),openRelics)+planButton()+B('Apariencia',wardrobe)+B('Mochila',()=>openInventory())+B('Mejoras',()=>packMenu())+B('Combate',combatMenu)+'</div>','forge');
 const canvas=card.querySelector('.avatar canvas'),ctx=canvas.getContext('2d');
 let frame=0;
 function render(){
  const kit=visualKit(trial);
  kit[14]=!!z.lit;
  return zsPortrait(ctx,scene,kit,z.look,[2,0,6,4][turnHero],frame++%8)
 }
 render();portraitTimer=setInterval(render,180);
 ui('spinL').onclick=()=>{turnHero=(turnHero+3)%4;render()};
 ui('spinR').onclick=()=>{turnHero=(turnHero+1)%4;render()};
 card.querySelectorAll('[data-hide]').forEach(el=>el.onchange=()=>{z.hidden[el.dataset.hide]=!el.checked;save(true);render()});
 function apply(i,j){
  const o=z.slots[j];
  if(!o||i<0||partOf(o.k)!==i)return character(slot,index,'Esta pieza no corresponde a la ranura.');
  character(i,-1,equipSlot(i,o.worn?null:o))
 }
 let wait;
 function clicks(b,one,two){
  b.onclick=e=>{if(e.detail>1)return;clearTimeout(wait);wait=setTimeout(()=>{if(b.isConnected)one()},235)};
  b.ondblclick=e=>{e.preventDefault();clearTimeout(wait);two()}
 }
 card.querySelectorAll('[data-part]').forEach(b=>{
  const i=+b.dataset.part;
  if(!z.equipment[i])b.classList.add('vacant');
  clicks(b,()=>character(i),()=>character(i,-1,equipSlot(i,null)));
  b.ondragover=e=>{e.preventDefault();b.classList.add('hover')};
  b.ondragleave=()=>b.classList.remove('hover');
  b.ondrop=e=>{e.preventDefault();const value=e.dataTransfer.getData('application/x-zirion');if(value!=='')apply(i,+value)}
 });
 ui('kitBag').querySelectorAll('button').forEach((b,j)=>{
  const o=z.slots[j];if(!o)return;
  const i=partOf(o.k);
  clicks(b,()=>character(i,j),()=>apply(i,j));
  b.ondragstart=e=>{clearTimeout(wait);e.dataTransfer.setData('application/x-zirion',String(j))};
 });
}
function combatMenu(){
 if(!ready||!hp||frontMenu||action||meal||cast||placing)return;
 const choose=k=>{const err=equipSlot(4,k==='fists'?null:itemReady(k));if(err)return character(4,-1,err);combatMenu()};
 const list=['sword','spear','bow','arrow','shield','armor'].map(k=>{
  const o=itemReady(k),a=arsenal[k];
  return '<div class="kit">'+icon(k)+'<div><b>'+names[k]+'</b><br><small>'+(a?a[1]+' daño · '+a[2]+' px':descriptions[k])+'</small></div>'+
   (a&&o?B(currentWeapon()===k?'En uso':'Equipar',()=>choose(k),'green'):'')+B('Fabricar',()=>openCraft(k))+'</div>';
 }).join('');
 page('COMBATE · H','<div class="split"><section>'+list+B('Usar puños',()=>choose('fists'))+'</section><section>'+B('Personaje · U',()=>character(),'green')+B('Personalizar · '+outfits[z.look],wardrobe,'green')+'<h3>'+arsenal[currentWeapon()][0]+' · '+Math.round(energy)+' de resistencia</h3><p>J · Ataca al hostil más cercano a tu alcance. El arco consume una flecha.</p><p>K · Mantén para bloquear con escudo. Pulsa justo antes del golpe para aturdir.</p><p>L + dirección · Esquiva la zona marcada. Sin dirección, esquivas hacia donde miras.</p><p>Equipa la armadura y el escudo en Personaje (U).</p><p>Flechas · '+bag.arrow+'<br>Escudo · '+(itemReady('shield')?.life||0)+' usos<br>Armadura · '+(itemReady('armor')?.life||0)+' usos</p><p>B · Consulta las amenazas. Santuario al este del pinar · Altar en X '+shrine.x+' / Y '+(shrine.y-115)+'. Pulsa E para invocar al Guardián. Tras abrir el cofre, vuelve a pulsar E para una revancha.</p></section></div>');
}
function resetBattle(){
 if(player)player.getAt(0).setAngle(0);ui('combatBar').hidden=true;
 guarding=false;roll=swing=guardTime=attackLock=rollLock=grace=0;shot=null;energy=100;
 wardenGround?.clear();fx?.reset();gesture241=stowing241=job242=gesture242=impact242=null;punch242=offset242=0;workPose=0;ui('bossHud').hidden=true;ui('wardenCue').hidden=true;player?.getAt(0).setPosition(0,0);battleFX?.clear();
}
function swingPose242(weapon,feedback){
 attackKind=weapon;swing=.22;gesture242=null;
 offset242=weapon==='fists'?12*(punch242++%2):0;
 const clip=zs242Moves[weapon],duration=clip.starts[12]||clip.duration;
 impact242={at:clip.contact/duration,feedback,paint:false}
}
function swingFeedback242(){
 const a=impact242;
 if(a?.feedback&&1-swing/.22>=a.at){
  const play=a.feedback;a.feedback=null;a.paint=true;play()
 }
 if(!swing)impact242=null
}
function combatKey(code){
 if(cave&&code!=='KeyH')return;
 if(!ready||!hp||frontMenu||cast||placing||inMenu()||meal||action||!ui('side').hidden)return;
 if(code==='KeyH')return combatMenu();
 if(code==='KeyK'&&!roll){
  if(worn(z,5)?.k!=='shield')return say('Equipa un escudo en U');
  const threat=visibleFoes().sort((a,b)=>distanceTo(a)-distanceTo(b))[0];
  if(threat)facing=direction(threat.x-player.x,threat.y-player.y);
  guardDir241=threat?octant(Math.atan2(threat.y-player.y,threat.x-player.x)):zsDirection;
  guarding=true;guardTime=0;return;
 }
 if(code==='KeyL'&&!rollLock){
  if(energy<25)return say('Recupera resistencia');
  const x=+(keys.D.isDown||keys.RIGHT.isDown)- +(keys.A.isDown||keys.LEFT.isDown);
  const y=+(keys.S.isDown||keys.DOWN.isDown)- +(keys.W.isDown||keys.UP.isDown);
  const l=Math.hypot(x,y);
  rollDir=l?[x/l,y/l]:zs241Vector(zsDirection);
  zsDirection=octant(Math.atan2(rollDir[1],rollDir[0]));
  gesture242=gesture241=stowing241=null;
  guarding=false;energy-=25;roll=.24;rollLock=.8;return;
 }
 if(code!=='KeyJ'||roll||attackLock||guarding)return;
 const weapon=currentWeapon(),[,baseDamage,range,delay,cost]=arsenal[weapon];
 const critical=!!worn(z,7)&&Math.random()<(worn(z,7).k==='silverRing'?.08:.05),damage=critical?Math.round(baseDamage*1.5):baseDamage;
 const target=visibleFoes().filter(a=>a.fight&&distanceTo(a)<=range&&pathClear(player,a)).sort((a,b)=>distanceTo(a)-distanceTo(b))[0];
 if(!target&&zsCamp){
  attackLock=delay;aim=zsDirection*Math.PI/4;
  shot=weapon==='bow'?{x:player.x,y:player.y,tx:player.x+range*Math.cos(aim),ty:player.y+range*Math.sin(aim)}:null;
  swingPose242(weapon,()=>strikeSound(weapon==='bow'?3:0));return
 }
 if(!target)return say('No hay un enemigo a tu alcance · H para equiparte');
 if(energy<cost)return say('Recupera resistencia');
 if(weapon==='bow'&&!pay({arrow:1}))return say('Necesitas flechas');
 equipped='auto';shot=null;attackLock=delay;energy-=cost;
 aim=Math.atan2(target.y-player.y,target.x-player.x);facing=direction(target.x-player.x,target.y-player.y);
 if(weapon!=='fists')wear(itemReady(weapon));if(critical)wear(worn(z,7));
 if(weapon==='bow')shot={x:player.x,y:player.y,tx:target.x,ty:target.y};
 const f=target.fight;z.combat.seen[target.id]=true;
 f.hp=Math.max(0,f.hp-damage);z.combat.life[target.uid]=f.hp;
 target.kick=aim;
 if(target.id==='warden'&&f.hp>0&&f.hp<=f.max/2&&f.hp+damage>f.max/2){fx.ignite(target);notify('Fase II · Furia de la Brasa')}
 const {x,y}=target;
 swingPose242(weapon,()=>{
  strikeSound(weapon==='bow'?3:0);
  if(!target.down)target.flash=.18;
  if(rich242())fx.burst(x,y-20,weapon==='bow'?0x74ffff:elementColor(target.id));
  const label=scene.add.text(x+14,y-(target.id==='warden'?94:64),(critical?'¡Crítico! −':'−')+damage,{fontFamily:'monospace',fontSize:'16px',color:weapon==='bow'?'#90ffff':'#ffe49b',stroke:'#221321',strokeThickness:4}).setDepth(780);
  scene.tweens.add({targets:label,y:label.y-21,alpha:0,duration:560,onComplete:()=>label.destroy()})
 });
 if(!f.hp){
  z.combat.fallen[target.uid]=target.id==='warden'?-1:clock+300;
  z.combat.kills[target.id]=(z.combat.kills[target.id]||0)+1;
  if(target.id==='warden'){wardenGround.clear();shatterWarden(scene,target);fx.burst(target.x,target.y-30,0xff7413,30)}else fx.defeat(target,special.has(target.id));target.down=true;target.graphic.setVisible(false);target.engaged=false;
  const loot=foes[target.id][7];
  cullFoe(target);
  if(target.id==='warden'){
   rankVictory(shrine);
   if(shrine.rematch)notify('Revancha ganada · Abre el cofre con E');
   else award(60,'Victoria · Abre el cofre del altar con E');
  }else{grant(loot);notify(foes[target.id][0]+' · '+farmCost(loot))}
 }else if(f.phase==='idle')f.phase='chase';
 draw3();save(true);
}
function cullFoe(a){
 if(a.fight)a.fight.phase='idle';
 a.graphic.setAngle(0);a.engaged=false;
}
function drawEquipment(g){
 const x=player.x,y=player.y-19,weapon=swing?attackKind:currentWeapon();
 const u=1-swing/.22;
 if(roll)return;
 if(cast||meal||action||placing||guarding)return;
 if(!swing)return;
 const bow=weapon==='bow';
 if(bow&&shot){
   const launch=zs242Moves.bow.starts[9]/zs242Moves.bow.duration;
  if(u<launch)return;
  const v=(u-launch)/(1-launch);
  const a=Math.atan2(shot.ty-shot.y,shot.tx-shot.x),X=shot.x+(shot.tx-shot.x)*v,Y=shot.y+(shot.ty-shot.y)*v-18;
  const dx=Math.cos(a),dy=Math.sin(a);
  g.lineStyle(2,0x7bf9ff,.75).lineBetween(X,Y,X-32*dx,Y-32*dy).lineStyle(3,0xffeda3).lineBetween(X,Y,X-14*dx,Y-14*dy);
  for(const sign of [-1,1])g.lineBetween(X,Y,X-6*dx+sign*4*dy,Y-6*dy-sign*4*dx);
 }
}
function battleTick(dt){
 fx.begin(dt,z.reduceFX?0:[0,1,2].includes(z.quality)?z.quality:1);
 const boss=ui('bossHud');let showBoss=false;

 const c=z.combat,g=battleFX;g.clear();wardenGround.clear();
 const hour=(settings.startMinute+clock)%1440/60;
 for(const lair of lairs){
  const id=lair.id;
  if(id==='warden'&&shrine.stage!=='battle'){special.get(id)?.graphic.destroy();special.delete(id);continue}
  const x=id==='warden'?shrine.x:lair.x,y=id==='warden'?shrine.y:lair.y;
  const active=id==='warden'||Math.hypot(x-player.x,y-player.y)<590&&(id!=='shade'||hour>=20||hour<5);
  if(!active){special.get(id)?.graphic.destroy();special.delete(id);continue}
  if(!special.has(id)){
   const size=id==='warden'?74:44;
   special.set(id,{id,uid:id,x,y,origin:{x,y},graphic:id==='warden'?scene.add.graphics():scene.add.image(x,y,'v3'+id).setOrigin(.5,1).setDisplaySize(size,size)});
  }
 }
 guardTime=guarding?guardTime+dt:0;
 if(guarding&&(worn(z,5)?.k!=='shield'||energy<10))guarding=false;
 rollLock=Math.max(0,rollLock-dt);attackLock=Math.max(0,attackLock-dt);
 roll=Math.max(0,roll-dt);swing=Math.max(0,swing-dt);grace=Math.max(0,grace-dt);
 if(!roll&&!attackLock&&!guarding)energy=Math.min(100,energy+dt*21);
 swingFeedback242();drawEquipment(g);
 if(!swing)shot=null;
 let danger=false;
 for(const a of [...wildlife.live.values(),...special.values()]){
  if(!hostile(a,z.bonds)){if(a.engaged)cullFoe(a);continue}
  const id=a.id,def=foes[id],fallen=c.fallen[a.uid],extra=special.has(id);
  a.down=fallen===-1||fallen>clock;
  a.graphic.setVisible(!a.down);
  if(a.down)continue;
  if(fallen){delete c.fallen[a.uid];delete c.life[a.uid];a.fight=null}
  const d=distanceTo(a);
  if(id!=='warden'&&arenaInside(shrine,player)){cullFoe(a);continue}
  if(id!=='warden'&&d>365){if(a.engaged)cullFoe(a);continue}
  if(!a.fight){
   const max=id==='warden'?shrine.maximum:def[1];
   a.fight={...encounter(id),max,hp:c.life[a.uid]??max};
  }
  const f=a.fight;
  const safe=run.shield>0||!!pasture.at(player)||!!pasture.at(a)||!pathClear(a,player);
  const guardian=id==='warden';
  const plan=guardian?advanceWarden(f,a,player,dt,shrine):advanceCombat(f,a,player,dt,safe);
  if(guardian){
   drawWarden(a,f,wardenGround,shrine,plan.action==='walk');
   if(plan.sound)strikeSound(5);
  }
  a.engaged=plan.action!=='idle';
  if(plan.action==='chase'){
   const x=a.x+Math.cos(plan.dir)*plan.step,y=a.y+Math.sin(plan.dir)*plan.step;
   if(pathClear(a,{x,y})){a.x=x;a.y=y;a.dir=plan.dir}
  }
  if(plan.action==='idle'&&extra&&Math.hypot(a.x-a.origin.x,a.y-a.origin.y)>1){
   const dir=Math.atan2(a.origin.y-a.y,a.origin.x-a.x),x=a.x+Math.cos(dir)*dt*30,y=a.y+Math.sin(dir)*dt*30;
   if(pathClear(a,{x,y})){a.x=x;a.y=y}
  }
  a.impact=plan.action==='hit'?.16:Math.max(0,(a.impact||0)-dt);
  const warn=f.phase==='warn',lunge=a.impact>0,rage=id==='warden'&&f.hp<=f.max/2;
  if(extra)fx.aura(a,rage,clock);
  if(extra||a.engaged){
   const bob=guardian?0:extra?Math.sin(clock*6)*3:plan.action==='chase'?Math.sin(clock*18)*2:0;
   if(!extra)a.graphic.setScale(Math.sign(player.x-a.x||1)*2,2);
   const rush=id==='boar'?23:id==='wolf'?16:9;
   const kick=(a.flash||0)*39;
   a.graphic.setPosition(a.x+Math.cos(a.kick||0)*kick+(lunge?Math.sign(player.x-a.x)*rush:0),a.y+Math.sin(a.kick||0)*kick+bob-(lunge&&id==='wolf'?9:0)).setDepth(depthFor(a.y))
    .setAngle(warn?Math.sin(clock*40)*6:0);
  }else a.graphic.setAngle(0);
  a.flash=Math.max(0,(a.flash||0)-dt);a.graphic.setAlpha(a.flash?.5:1);
  if(!a.engaged&&d>145)continue;
  danger=true;
  c.seen[id]=true;
  const top=a.y-(id==='warden'?84:52);
  if(id==='warden'){
   showBoss=true;
   boss.classList.toggle('rage',rage);
   boss.querySelector('b').style.color=ranks[shrine.rank].color;
   boss.querySelector('b').textContent='Guardián · '+(shrine.legacyBattle?'Clásico':ranks[shrine.rank].name)+' · '+(rage?'II':'I');
   ui('wardenCue').textContent=f.phase==='prepare'||f.phase==='release'?attackNames[f.kind]:f.phase==='rest'&&f.combo?'Agotado · ¡Ataca!':'';
   boss.querySelector('span').textContent=f.hp+' / '+f.max;
   boss.querySelector('i').style.width=(100*f.hp/f.max)+'%';
  }else{
   const width=Math.ceil(42*f.hp/def[1]);
   g.fillStyle(0x231321).fillRect(a.x-23,top,46,8).fillStyle(0xb52d3b).fillRect(a.x-21,top+2,width,4)
    .fillStyle(0xff9260).fillRect(a.x-21,top+2,width,1);
   for(let t=1;t<4;t++)g.fillStyle(0x261627).fillRect(a.x-21+Math.round(t*10.5),top+2,1,4);
  }
  if(warn)fx.warning(f,id,rage);
  if(lunge){
   const shade=id==='shade'?0x995de6:extra?0xff8821:0xfff1da;
   g.lineStyle(3,shade,.8);
   if(extra)g.strokeCircle(f.tx,f.ty,Math.max(2,f.radius*(1-a.impact/.16)));
   else if(id==='boar')g.lineBetween(a.x,a.y,f.tx,f.ty);
   else for(let j=-1;j<2;j++)g.lineBetween(f.tx-9+j*6,f.ty+1,f.tx+5+j*6,f.ty-20);
  }
  if(plan.action==='hit'||plan.damage){
   if(!guardian)strikeSound(extra?5:2);
   const fire=guardian&&plan.damageType==='fire';
   if((plan.connect||plan.damage)&&!grace&&!run.shield&&!(fire&&z.emberShield>clock)){
    const armor=worn(z,1),res=defend(plan.damage||def[2],guarding,guardTime,roll,armor,energy);
    if(res.damage){
     const stats=gearStats(kitKeys());
     res.damage=Math.max(1,Math.round((res.cost?res.damage/(armor?65:100):(plan.damage||def[2])/100)*(100-stats.def)*(fire?1-stats.fire/100:1)));
     if(fire)fireRune();
     for(const i of fire?[0,2,6]:[0,2])wear(worn(z,i))
    }
    energy-=res.cost;
    if(res.cost&&!res.damage)begin241(6,'B',guardDir241);
    else if(res.cost)fx.burst(player.x,player.y-19,0xd9efff);
    if(res.damage&&!res.cost&&!z.reduceFX&&z.quality!==0)fx.burst(player.x,player.y-20,0xff6947);
    if(res.cost){wear(itemReady('shield'));strikeSound(1);if(!res.damage){f.timer=2;if(guardian){f.phase='rest';f.combo=true;f.balls=[]}}}
    if(res.damage&&armor)wear(armor);
    if(res.result!=='Impacto')notify(res.result);
    grace=.45;changeHP(-res.damage,def[0],fire);if(!hp)return;
    if(res.cost&&res.damage){gesture241=null;startGesture242('shield',guardDir241,null,6)}
   }
  }
 }
 boss.hidden=!showBoss;ui('wardenCue').hidden=!showBoss||!ui('wardenCue').textContent;
 const bar=ui('combatBar');bar.hidden=!danger&&energy>=100&&!guarding;
 if(!bar.hidden)bar.textContent=arsenal[currentWeapon()][0]+' · Resistencia '+Math.floor(energy)+' · J / K / L';
}

function start3(s){
 workFX=s.add.graphics().setDepth(580);
 for(const k of ['ironKiln','fireKiln'])s.textures.addCanvas('v3'+k,itemArt[k]);
 scene=s;
 for(const k of [...Object.keys(names),...Object.keys(builds),'openGate'])if(itemArt[k])s.textures.addCanvas('v3'+k,itemArt[k]);
 for(const id of Object.keys(lore))s.textures.addCanvas('v3'+id,itemArt[id]);
 wardenGround=s.add.graphics().setDepth(3);fx=combatVisuals(s);battleFX=s.add.graphics().setDepth(691);
 barriers=s.physics.add.staticGroup();
 s.physics.add.collider(player,barriers);
 preview=s.add.image(0,0,'v3workbench').setOrigin(.5,1).setDepth(799).setAlpha(.83).setVisible(false);
 ghost=s.add.graphics().setDepth(800);hitBar=s.add.graphics().setDepth(701);
 halo=s.add.graphics().setDepth(590).setBlendMode(Phaser.BlendModes.ADD);
 worldObjects();
 s.input.mouse.disableContextMenu();
 s.input.on('pointerup',confirmFarm);
 s.input.on('pointerdown',p=>{
 if(!placing&&!inMenu()&&hp&&p.leftButtonDown()){
 const x=p.x+s.cameras.main.scrollX,y=p.y+s.cameras.main.scrollY;if(oreCue({x,y}))return;if(onWater(x,y))beginCast({x,y})
 }
 if(!placing||inMenu()||!hp)return;
 if(p.rightButtonDown())return cancelPlace();if(!p.leftButtonDown())return;
 if(placing.farm){placing.start=farmPoint(p);return}
 const {i,k}=placing,{x,y,ok}=locationAt(p);
 if(!ok){placeTime();return}
 if(placing.moving){
  Object.assign(placing.moving,{x,y});cancelPlace();worldObjects();persist();return
 }
 if(z.slots[i]?.k!==k)return cancelPlace();
 z.sites.push({k,x,y,...(k==='reinforcedChest'?{slots:Array(30).fill(null),name:'Cofre reforzado'}:k==='chest'?{slots:emptySlots(),name:'Cofre '+(z.sites.length+1)}:{})});
 if(!--z.slots[i].n)z.slots[i]=null;
 track(k==='reinforcedChest'?'+chest':'+'+k,1,'build');persist();worldObjects();tone();cancelPlace();say('E · Interactuar con '+names[k])
 });
 s.input.on('wheel',(_,o,dx,dy)=>{if(!placing&&!inMenu())selectHot((selected+(dy>0?1:7))%8)});
 window.addEventListener('keydown',e=>{
 if(cast||!hp||inMenu()||e.repeat||placing)return;
 if(e.code==='Key'+sonarKey()&&!e.ctrlKey&&!e.altKey&&!e.metaKey)return pulseScan();
 if(cave&&['KeyM','KeyN'].includes(e.code))return caveMark(e.code==='KeyN');
 if(/^[1-8]$/.test(e.key))selectHot(+e.key-1);
 if(['KeyH','KeyJ','KeyK','KeyL'].includes(e.code))combatKey(e.code);
 if(e.code==='KeyU')character();
 if(e.code==='KeyB')bestiary();
 if(e.code==='KeyG')farmMenu();
 if(e.code==='KeyV')petBook();
 if(e.code==='KeyT')techMap();
 if(e.code==='KeyR')repair(carried().indexOf(hotItem()));
 if(e.code==='KeyQ'&&!meal){const i=z.slots.indexOf(hotItem());if(i>=0)discard(i);else if(hotItem()?.worn)say('Desequipa la pieza en Personaje (U) antes de soltarla')}
 });
 window.addEventListener('keyup',e=>{if(e.code==='KeyK')guarding=false});
 window.addEventListener('blur',()=>{guarding=false});
 function enable(){if(!audioCtx&&window.AudioContext)audioCtx=new AudioContext();audioCtx?.resume()}
 window.addEventListener('pointerdown',enable,{once:true});window.addEventListener('keydown',enable,{once:true});
 for(const [k,f] of Object.entries({points:techMap,guide:()=>guide(),journal,controls}))ui(k).onclick=f;
 draw3()
}
let lastTick=-1;
function partialButtons(o,valid,refresh){
 const label=lampTime({k:o.k,life:partialFuel(o)});
 return B('Parcial · 1 carbón vegetal → '+label,()=>{
  if(valid()&&o.life<limits[o.k]&&pay({coal:1})){
   o.life=partialFuel(o);persist();refresh()
  }
 },'green',!can({coal:1}))
}
function lampHUD(){
 const obj=worn(z,5),el=ui('torch'),key=obj?.k;
 const active=z.lit&&isLamp(key);
 const text=active?(key==='emberLamp'?'Ascua':key==='mineLamp'?'Mina':key==='ironLamp'?'Farol':key==='resinTorch'?'Resina':'Luz')+' · '+lampTime(obj):'';
 if(el.textContent!==text)el.textContent=text;
 el.classList.toggle('lowLight',!!active&&obj.life<=limits[key]*.15)
}
function updateLamps(dt){
 const obj=worn(z,5);
 halo.clear();
 if(!isLamp(obj?.k))z.lit=false;
 if(z.lit){
 const event=burnLamp(obj,dt*relicLight(z)*lampFactor(obj.k==='mineLamp',worn(z,3)?.k==='explorerBoots'));
 if(event==='low'){notify(names[obj.k]+' al 15 % · '+lampTime(obj));tone(340)}
 if(event==='out'){
 z.lit=false;
 if(!lamps[obj.k].recharge)dockItem(z,5,null);
 const next=replacement(z.slots,obj.k);
 if(next){
 const err=equipSlot(5,next);if(err){persist();notify(err);return}
 const idx=z.hot.indexOf(obj.k);if(idx>=0)z.hot[idx]=next.k;notify('Relevo · '+names[next.k])
 }else{persist();notify(lamps[obj.k].recharge?'Farol vacío · Recarga en Personaje (U)':'Luz agotada · Equipa otra fuente')}
 }else{
 const n=cave?0:z.quality===0?2:5;
 for(let i=1;i<=n;i++)halo.fillStyle(obj.k==='emberLamp'?0xff5223:0xffaa40,.25/n).fillCircle(player.x,player.y-29,i*lamps[obj.k].r*.66/n)
 }
 }
 lampHUD()
}
function lampCell(){
 const {plan}=cave;
 return Math.floor((player.y-oyC-4)/32)*plan.w+Math.floor((player.x-oxC)/32)
}
function installLamp(o){
 if(!cave)return;
 const cell=lampCell(),{plan,data}=cave;
 if(data.flames.some(f=>f.cell===cell))return say('Ya hay una luz aquí');
 if(!plan.grid[Math.floor(cell/plan.w)]?.[cell%plan.w])return say('Acércate al suelo libre');
 const item=takeLamp(z.slots,o);if(!item)return say('Usa una luz de reserva sin equipar');
 data.flames.push({...item,cell,mount:lampMount(plan,cell)});persist();tone(560);
 say(names[item.k]+' instalada · N para recoger')
}
function toggleLamp(){
 const cell=lampCell(),{data}=cave;
 const i=data.flames.findIndex(f=>f.cell===cell);
 if(i>=0){
 const {cell:pos,mount,...item}=data.flames[i];
 if(insert(z.slots,item))return say('Libera espacio para recoger la luz');
 data.flames.splice(i,1);persist();tone(410);say('Recuperaste '+names[item.k]);return
 }
 const spare=z.slots.filter(o=>isLamp(o?.k)&&o.life&&!o.worn&&!o.favorite);
 if(!spare.length)return say('Necesitas una luz de reserva sin equipar');
 installLamp(spare.find(o=>o.k===z.hot[selected])||spare[0])
}
function wallLamp(g,x,y,o,t){
 const iron=o.k.endsWith('Lamp'),ember=o.k==='emberLamp',wall=o.mount.some(Boolean);
 const rect=(a,b,w,h,c)=>g.fillStyle(c).fillRect(x+a,y+b,w,h);
 rect(-4,-27,8,27,0x1b1121);rect(-2,-25,4,23,0xb26a37);
 if(wall){rect(-10,-11,20,6,0x462034);rect(-9,-10,18,2,0xd48946)}
 else for(const s of [-1,1])g.lineStyle(4,0x955336).lineBetween(x,y-13,x+s*9,y);
 if(iron){
 rect(-10,-39,20,22,0x201629);rect(-8,-37,16,18,ember?0xe8a143:0x95a2b5);rect(-6,-35,12,14,ember?0xf73718:0xf39120);rect(-3,-32,6,10,0xfffbbb)
 }else{
 const h=3+Math.round(Math.sin(t*2+x)*2);
 rect(-6,-33,12,10,0xef4d18);rect(-4,-33-h,8,10+h,o.k==='torch'?0xff9821:0xffcc2d);rect(-2,-32,4,8,0xffffac);
 if(z.quality!==0)rect(Math.round(Math.sin(t)*3),-40-Math.floor(t*4%9),2,3,0xffc131)
 }
}

function tick3(dt){
 if(ticks>0&&(ticks-=dt)<=0)hitBar.clear();
 placeTime();
 const q=z.queue[0],st=z.study;
 let msg='';
 if(q){
 const [n,c,t,station]=product[q.k];
 if(!station){
 const worker=stations.includes(q.k)?bestTool(carried(),['hammer']):null;
 q.left-=dt/relicTime(z)*(1+(infoTool(worker?.k)?.speed||0)/100);msg=names[q.k]+' × '+q.n+' · '+Math.round(100-40*q.left)+'%';
 if(q.left<=0){if(worker){if(infoTool(worker.k)?.f==='hammer'&&!action&&!cast)startGesture242(hammerKey242(worker),zsDirection,worker);wear(worker)}if(--q.n)q.left=2.5;else z.queue.shift();track(q.k,n,'make');if(q.k==='armor'&&!z.rangerNotice){z.rangerNotice=true;notify('Guardabosques disponible · H → Personalizar')}spend(.5);grant({[q.k]:n});tone(650);receive({[q.k]:n})}
 }else msg='Pedido pendiente · Acércate a '+names[station]
 }
 if(st){st.left-=dt;msg='Investigando · '+research[st.i][0];if(st.left<=0){z.tech.push(st.i);z.study=null;notify('Investigación lista · '+research[st.i][0]);tone(990);save(true)}}
 if(ui('pending').textContent!==msg)ui('pending').textContent=msg;
 updateLamps(dt);if(lastTick!==Math.floor(clock))checkSets();
 if(lastTick!==Math.floor(clock)){
 lastTick=Math.floor(clock);
  if(Math.floor(clock/1440)>z.days){z.days++;award(10,'Día completo')}
 z.stats.days=Math.max(z.stats.days||0,Math.floor(run.life/1440));goalsTick()
 }
}

const heading=document.getElementById('bag-heading');
heading.setAttribute('role','button');heading.tabIndex=0;
heading.onclick=document.getElementById('inventory').onclick=openInventory;
heading.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openInventory()}};
function openPause(){if(!hp)return;
 if(zsCamp){
  modal('CAMPAMENTO DE PRUEBA','<p>Muévete con WASD. Pulsa E junto al cofre de la izquierda para tomar herramientas y armas de prueba. Usa U para equiparte.</p><p>E para recolectar, J para atacar, K para defenderte, P para pescar junto al río y G para ganadería.</p><p>Al salir se descartan los cambios de esta prueba.</p><button class="green" id="resume">Continuar</button>');
  slotButton();ui('resume').onclick=closeModal;return
 }
 modal('<i aria-hidden="true" class="px px-pause"></i> MENÚ DE PAUSA','<div class="actions"><button class="green" id="resume"><i aria-hidden="true" class="px px-play"></i> Continuar</button><button id="pause-save"><i aria-hidden="true" class="px px-save"></i> Guardar partida</button><button id="pause-close"><i aria-hidden="true" class="px px-back"></i> Menú principal</button></div>');slotButton();document.getElementById('resume').onclick=closeModal;document.getElementById('pause-close').onclick=()=>{if(save(true)||!saves)titleScreen()};document.getElementById('pause-save').onclick=()=>{save();closeModal()}}
document.getElementById('close').onclick=closeModal;document.getElementById('craft-btn').onclick=openCraft;document.getElementById('save-btn').onclick=save;document.getElementById('pause-btn').onclick=openPause;
ui('reset-btn').onclick=()=>switchSlot(saves?.id,'reset');
document.getElementById('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function drawer(show){if(show)calls.stop();if(cast&&show)return;if(placing&&show)cancelPlace();
 ui('side').hidden=!show;
 ui('togglePack').setAttribute('aria-expanded',String(show));
 if(show){ui('radar').classList.remove('large');ui('side').scrollTop=0;ui('shut').focus({preventScroll:true})}
}
const angling=()=>z.fishing??={log:{},xp:0,attempts:0,bait:'auto'};
let cast=null,waterFX,reelStop=null,waterTime=0;
const riverNear=()=>player.x<=227&&player.y>380+.5*player.x&&player.y<602;
const onWater=(x,y)=>x>=0&&x<202&&y>459+.5*x&&y<559;
function gearForFishing(){
 const net=[worn(z,4),hotItem()].find(o=>o?.k==='net'&&o.life);
 return net||bestTool(carried(),['rod'])||itemReady('net')
}
function fishingPage(){
 if(!hp||cast||inMenu()&&overlay.classList.contains('angling'))return;
 const f=angling(),n=Object.keys(f.log).length,gear=gearForFishing(),near=riverNear();
 const list=species.map(([name,,,value],i)=>{
 const a=f.log[i];
 return '<div class="catchRow">'+icon(a?'fish'+i:'lock')+'<span>'+(a?name+' × '+a.count+'<br><small>'+a.cm+' cm · '+a.kg+' kg · +'+value+' al cocinar</small>':'Especie por descubrir')+'</span></div>'
 }).join('');
 const trap=f.trapAt!=null;
 page(icon('rod')+' PESCA · '+n+' / 8','<div class="split"><section><h3>Orilla del bosque</h3><p>Ve al río al suroeste del campamento. Pulsa P en la orilla o haz clic en el agua. Espera la picada y para la aguja en verde.</p>'+
 (gear?'<p>'+icon(gear.k)+label(gear)+'</p>':'<p>Fabrica una caña para empezar.</p>')+
 B('Lanzar',()=>{closeModal();setTimeout(()=>beginCast(),180)},'green',!near||!gear)+B('Fabricar',()=>openCraft('rod','Pesca'))+
 '<p>Carnada · '+(f.bait==='auto'?'La mejor disponible':'Sin carnada')+'</p>'+B(icon('bait')+bag.bait+' '+icon('lure')+bag.lure+' · Cambiar',()=>{f.bait=f.bait==='auto'?'off':'auto';save(true);fishingPage()})+
 '<p>'+icon('trap')+' '+(trap?clock>=f.trapAt?'Captura lista':'Faltan '+Math.ceil(f.trapAt-clock)+' s':'Una trampa por río')+'</p>'+
 B(trap?'Revisar trampa':'Instalar trampa',()=>{if(trap){if(clock<f.trapAt)return;f.trapAt=clock+120;landFish(Math.floor(Math.random()*3),1)}else{if(!pay({trap:1}))return;f.trapAt=clock+120}persist();fishingPage()},'',!near||(trap?clock<f.trapAt:!bag.trap))+
 (trap?B('Retirar',()=>{delete f.trapAt;grant({trap:1});fishingPage()},'',!near):'')+
 '<p>La carpa lunar aparece de noche. Lanza al cardumen o usa carnada para atraer peces raros.</p></section><section><h3>Álbum · '+f.xp+' XP</h3><small>Récords de tamaño y peso</small>'+list+'</section></div>','book')
}
function landFish(i,n){
 const f=angling(),k='fish'+i,[name,,,,,size,mass]=species[i];
 const a=f.log[i]??={count:0,cm:0,kg:0};
 const factor=.55+Math.random()*.65,cm=Math.round(size*factor),kg=+(mass*factor).toFixed(2);
 a.count+=n;a.cm=Math.max(a.cm,cm);a.kg=Math.max(a.kg,kg);f.xp+=5*(i+1)*n;
 const prev=z.floor.length;track(k,n);z.stats.fishing=(z.stats.fishing||0)+n;z.stats.species=Object.keys(f.log).length;
 grant({[k]:n});tone(860,.3);
 return name+' × '+n+' · '+cm+' cm · '+kg+' kg'+(prev<z.floor.length?' · Recógelo con E al liberar espacio':'')
}
function beginCast(target){
 if(cave)return say('Disponible en la superficie');
 if(!hp||cast||inMenu()||placing||meal||action||run.cook||!ui('side').hidden)return;
 const gear=gearForFishing();
 if(!riverNear()||!gear)return fishingPage();
 const f=angling(),bait=f.bait==='auto'?(bag.lure?'lure':bag.bait?'bait':null):null;
 const x=target?.x??Math.max(15,Math.min(139,player.x-33)),y=target?.y??Math.min(550,495+x*.42);
 const school=Math.hypot(x-(72+22*Math.sin(waterTime*.86)),y-535)<41;
 const bonus=(school?.4:0)+(bait==='lure'?1:bait?.5:0)+(infoTool(gear.k)?.t>=1?.3:0)+(/Lluvia|Tormenta/.test(ui('biome').textContent)?.4:0);
 const weights=[27,24,17,13,9,6,3,night>.45?1:0].map((w,i)=>w*(1+bonus*i*i/9));
 let roll=Math.random()*weights.reduce((a,b)=>a+b),id=weights.findIndex(w=>(roll-=w)<0);
 if(bait)pay({[bait]:1});
 facing=x>player.x?1:3;cast={x,y,gear:gear.k,id:Math.max(0,id),t:0,delay:1.6+Math.random()*1.6-Math.min(.65,f.xp/1000),net:gear.k==='net'};
 cast.dir=zsDirection=octant(Math.atan2(y-player.y,x-player.x));
 cast.kit=showGear(gear.k);cast.tier=infoTool(gear.k)?.t||0;
 cast.panelKit=cast.kit.slice();
 if(!cast.net)cast.kit[18]=true;
 f.attempts++;wear(gear);persist();tone(480,.18);player.body.setVelocity(0,0);
 gesture242=gesture241=stowing241=null;
 zs242Show(player.getAt(0),cast.net?'net':'rod',0,cast.dir,z.look,cast.kit,cast.tier,true);
 say(school?'Cardumen · Más posibilidades de peces raros':'Espera la picada · Esc para retirar')
}
function cancelCast242(){
 const a=cast;
 cast=null;waterFX.clear();
 startGesture242(a.net?'net':'rod',a.dir,{k:a.gear},a.net?9:13,true);
 gesture242.kit=a.panelKit;
 say('Lance retirado')
}
function reelPose242(a,resolved=false,win=false){
 panel242(a.net?'net':'rod',a.dir,{k:a.gear},(a.net?8:12)+Number(resolved),!win,null,!resolved,a.panelKit)
}
function tickFishing(dt){
 waterTime+=dt;const g=waterFX.clear(),t=waterTime;
 if(scene.cameras.main.scrollX<210&&scene.cameras.main.scrollY<560){
 for(let j=0;j<5;j++){
 const x=48+22*Math.sin(t*.86)+7*Math.sin(t+j)+j*12,y=527+8*Math.cos(t+j*2)+j*4;
 g.fillStyle(0x0f5682,.64).fillEllipse(x,y,16,6).fillTriangle(x-6,y,x-12,y-4,x-12,y+4)
 }
 if(angling().trapAt!=null)g.lineStyle(3,0xc78746).strokeRect(41,478,24,16).lineBetween(41,478,65,494).lineBetween(65,478,41,494)
 }
 if(!cast)return;
 const a=cast;a.t+=dt;
 const body=player.getAt(0),u=Math.min(1,a.t/.52),left=a.delay-a.t;
 const i=a.net?Math.min(8,zs242Index('net',a.t*1000)):
  left<=.26?(left<=.15?12:11):a.t<.61?zs242Index('rod',a.t*1000):8+(Math.floor((a.t-.61)/.17)%3);
 zs242Show(body,a.net?'net':'rod',i,a.dir,z.look,a.kit,a.tier,true);
 if(!a.net){
  const [tx,ty]=body.zs242.marks.end,px=player.x+tx-64,py=player.y+ty-80;
  const x=Math.round(px+(a.x-px)*u),y=Math.round(py+(a.y-py)*u-32*Math.sin(Math.PI*u)+Math.sin(t*5)*2+Math.max(0,.22-left)*40);
  const n=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)));
  g.fillStyle(0xfff1cc,1);
  for(let j=0;j<=n;j++){
   const v=j/n;g.fillRect(Math.round(px+(x-px)*v),Math.round(py+(y-py)*v+v*(1-v)*9),1,1)
  }
  if(u===1&&rich242())g.lineStyle(2,0xbdeaff,.8).strokeEllipse(x,y,12+30*(a.t%1),6+12*(a.t%1));
  g.fillStyle(0x191326,1).fillRect(x-3,y-6,7,9).fillStyle(0xfff4de).fillRect(x-2,y-5,5,7).fillStyle(0xe53f33).fillRect(x-2,y-5,5,4);
  if(left<.26&&rich242())for(let j=0;j<7;j++){
   const v=(.26-left)*4;
   g.fillStyle(0xc1ffff,.88).fillRect(Math.round(x+(j-3)*v*8),Math.round(y-14-22*Math.sin(Math.PI*v)*(j%2?.6:1)),3,3)
  }
 }
 if(a.t>=a.delay){cast=null;g.clear();tone(670,.16);startReel(a)}
}
function startReel(a){
 modal(icon('rod')+' CARRETE DE PESCA','<div id="reelPanel"><canvas id="reel" width="220" height="185"></canvas><p id="reelMsg" aria-live="polite">Detén la aguja en la zona verde.</p><button class="green" id="stopReel">PARAR</button><p>Botón o barra espaciadora</p></div>');
 overlay.classList.add('angling');reelPose242(a);
 const c=ui('reel').getContext('2d'),tau=Math.PI*2,cx=109,cy=93,black='#170f21',gold='#ffcf75',btn=ui('stopReel');
 const start=Math.random()*tau,width=tau*species[a.id][1]/100*(1+(infoTool(a.gear)?.t||0)*.045),period=species[a.id][2],dir=Math.random()<.5?1:-1;
 let angle=(start+width+1)%tau,last=performance.now();
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function disk(x,y,r,color){for(let j=-r;j<=r;j++){const d=Math.round(Math.sqrt(r*r-j*j));rect(x-d,y+j,d*2+1,1,color)}}
function ring(x,y,r,colors){for(const color of colors)disk(x,y,r--,color)}
function line(x,y,a,r,d,w,color){for(let i=r;i<=d;i++)rect(x+i*Math.cos(a)-w/2,y+i*Math.sin(a)-w/2,w,w,color)}
function gear(x,y,r,a){
 for(let j=0;j<12;j++){line(x,y,a+j*tau/12,r-4,r+2,7,black);line(x,y,a+j*tau/12,r-3,r+1,5,'#b8773f')}
 ring(x,y,r,[black,'#ffcf75','#b4723b','#724032','#31263a'])
 for(let j=0;j<6;j++)line(x,y,a+j*tau/6,3,r-3,3,'#ca8042')
 ring(x,y,6,[black,gold,'#94542c',black])
}
function inside(a){return ((a-start)%tau+tau)%tau<width}
function draw(){
 c.clearRect(0,0,220,185)
 for(let i=0;i<3;i++)line(107,97,-.78,-117,118,[19,15,9][i],[black,'#985032','#df914b'][i])
 for(let i=0;i<7;i++)line(107,97,-.78,-114+i*4,-112+i*4,12,'#4f2d2b')
 gear(49,48,17,-angle*1.7);gear(174,125,23,-angle);gear(184,89,12,angle*2)
 for(let i=0;i<79;i++)rect(10+i,77+Math.sin(i*.09+angle)*2,1,2,'#ffe7ac')
 ring(cx,cy+4,81,[black,black,'#482434','#6e382a'])
 ring(cx,cy,81,[black,black,gold,'#d07b39','#ac592c','#83402b','#4a2430','#ffb450','#65302a',black,black,'#63283a'])
 for(let y=-70;y<=70;y++)for(let x=-70;x<=70;x++){
 let d=x*x+y*y;if(d>4900||d<2500)continue;
 let a=Math.atan2(y,x),green=inside(a),edge=d>4356||d<2809;
 rect(cx+x,cy+y,1,1,green?(edge?'#bfff63':'#5bc133'):(edge?'#9c3741':'#d34b3e'))
 }
 for(let j=0;j<60;j++)line(cx,cy,j*tau/60,j%5?67:64,69,j%5?1:2,'#fff1b3')
 for(let a of [start,start+width])line(cx,cy,a,50,70,2,'#fff7cc')
 for(let j=0;j<8;j++){let a=j*tau/8;ring(cx+76*Math.cos(a),cy+76*Math.sin(a),3,[black,gold,'#82513f'])}
 ring(cx,cy,50,[black,black,'#f3ac55','#884427','#472531','#d6883a',black,'#193143'])
 for(let j=0;j<7;j++){let r=41-j*2;disk(cx,cy,r,j%2?'#35485a':'#76928e')}
 ring(cx,cy,29,[black,'#e49a49','#663631','#312539'])
 gear(cx,cy,19,angle)
 line(cx,cy,angle,-15,61,7,black);line(cx,cy,angle,-14,60,4,'#fff4c2')
 for(let i=0;i<14;i++)line(cx,cy,angle,51+i,51+i,Math.max(1,14-i),black)
 for(let i=0;i<10;i++)line(cx,cy,angle,52+i,52+i,10-i,'#fff9d6')
 ring(cx,cy,10,[black,black,gold,'#ed9e44','#bd692d','#8a4024']);rect(cx-4,cy-3,6,2,gold)
}

 function frame(now){if(reelStop!==stop)return;
 if(!document.hidden)angle=(angle+dir*Math.min(100,now-last)*tau/period+tau)%tau;
 last=now;draw();requestAnimationFrame(frame)}
 function stop(){
 if(reelStop!==stop)return;
 reelStop=null;
 const win=inside(angle),text=win?landFish(a.id,(a.net&&a.id<3||infoTool(a.gear)?.t===4&&Math.random()<.1)?2:1):'El pez ha escapado, suerte para la próxima.';
 if(!win)tone(130,.35);reelPose242(a,true,win);
 ui('reelMsg').innerHTML=win?icon('fish'+a.id)+' ¡Captura! '+text:text;
 btn.replaceWith(Object.assign(document.createElement('button'),{textContent:'Volver al río',className:'green',onclick:closeModal}));
 ui('reelPanel').lastChild.textContent='Consulta tus récords en Pesca'
 }
 btn.onpointerdown=e=>{if(e.button===0&&e.isPrimary)stop()};btn.onclick=e=>{if(!e.detail)stop()};
 reelStop=stop;draw();requestAnimationFrame(frame)
}

function setupInterface(){
 ui('fishBook').onclick=fishingPage;
 ui('combatBtn').onclick=combatMenu;
 ui('fieldBtn').onclick=()=>bestiary();
 ui('ranchBtn').onclick=()=>farmMenu();
 ui('petBook').onclick=()=>petBook();
 window.addEventListener('keydown',e=>{
 if(frontMenu)return;
 if(reelStop&&e.code==='Space'){e.preventDefault();if(!e.repeat)reelStop()}
 if(e.code==='KeyP'&&ready&&!inMenu()&&!e.repeat)beginCast()
 },true);

 const side=ui('side'),wrap=ui('game-wrap');
 wrap.append(side);
 side.prepend(ui('survival-bar'));
 side.insertBefore(ui('task'),side.querySelector('.actions'));
 side.querySelector('.actions').append(ui('reset-btn'));
 for(const id of ['points','guide','journal','controls','quick'])ui(id).addEventListener('click',()=>drawer(false));
 ui('togglePack').onclick=()=>{if(placing)cancelPlace();drawer(true)};
 ui('shut').onkeydown=e=>{if(e.key==='Enter'||e.key===' ')e.stopPropagation()};ui('shut').onclick=e=>{e.stopPropagation();drawer(false);ui('togglePack').focus()};
 ui('radar').onclick=()=>{ui('radar').classList.toggle('large');ui('radar').blur()};
 ui('inventory').onclick=e=>openInventory(Number(e.target.closest('.cell')?.dataset.idx||0));
 wrap.addEventListener('pointerdown',e=>{
 if(!side.contains(e.target)&&!ui('togglePack').contains(e.target))drawer(false);
 if(!ui('radar').contains(e.target))ui('radar').classList.remove('large')
 },true);
}
let frontMenu=false;
function titleScreen(){
 frontMenu=true;
 modal('Zirion: The First Flame','<nav id="dawn" aria-label="Zirion: The First Flame">'+
 ['Continuar','Nueva partida','Ajustes','Salir'].map((name,i)=>'<button id="'+['enterForest','newForest','preferences','depart'][i]+'" aria-label="'+name+'"><span>'+name+'</span></button>').join('')+'</nav>');
 overlay.classList.add('welcome');
 document.querySelector('main').inert=true;
 const start=()=>{if(storageError&&saves)return showSlots();started=true;frontMenu=false;document.querySelector('main').inert=false;player.scene.input.keyboard.resetKeys();closeModal()};
 ui('enterForest').onclick=start;
 ui('newForest').onclick=showSlots;
 slotButton();
 ui('preferences').onclick=()=>{controls();overlay.classList.add('brandDialog')};
 ui('depart').onclick=()=>{
  save(true);
  modal('Zirion: The First Flame','<div style="text-align:center"><img width="92" alt="" src="'+document.querySelector('link[rel=icon]').href+'"><p>La partida está en pausa. Puedes cerrar esta pestaña.</p><button id="backTitle">Volver al menú</button></div>');
  overlay.classList.add('brandDialog');ui('backTitle').onclick=titleScreen
 };
 for(const [x,y] of [[37.6,8.5],[89.8,24.9]]){
  for(let n=0;n<12;n++){
   const a=document.createElement('i');a.style.left=(x+Math.random()*2-1)+'%';a.style.top=(y+Math.random()*2)+'%';a.style.animationDelay=(-Math.random()*2)+'s';ui('dawn').append(a)
  }
 }
}
window.addEventListener('keydown',e=>{
 if(stopPilot){
  e.stopImmediatePropagation();
  if(e.key==='Escape'){e.preventDefault();closeModal()}
  return
 }
 if(!frontMenu)return;
 e.stopImmediatePropagation();
 if(e.key==='Escape'){e.preventDefault();if(!overlay.classList.contains('welcome'))titleScreen();return}
 if(!overlay.classList.contains('welcome'))return;
 const all=[...ui('dawn').querySelectorAll('button')],i=all.indexOf(document.activeElement);
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();all[i<0?0:(i+(e.key==='ArrowDown'?1:3))%4].focus()}
 if(e.key==='Enter'&&i<0&&document.activeElement!==ui('slotManager')&&document.activeElement!==ui('openPilot')){e.preventDefault();ui('enterForest').click()}
},true);
let nextMap=0;
function updateMap(time){
 if(time<nextMap)return;
 nextMap=time+80;
 const {scrollX:X,scrollY:Y}=scene.cameras.main;
 const view=ui('game-wrap').classList;
 view.toggle('lower',player.y-Y>460&&Math.abs(player.x-X-450)<285);
 view.toggle('corner',player.y-Y<165&&player.x-X>670);
 view.toggle('upper',player.y-Y<120&&player.x-X<320);
 if(!placing&&(ui('near').textContent.includes('¡E ahora!')||performance.now()>messageUntil||shrineHint()&&ui('message').textContent.startsWith('E · Interactuar'))){
  const hint=shrineHint()||(arenaInside(shrine,player)&&['quiet','reward','claimed'].includes(shrine.stage)?'Acércate al altar del norte · E':ui('near').textContent);
  if(hint&&hint!==ui('message').textContent)ui('message').textContent=hint
 }
 const ctx=ui('forestMap').getContext('2d'),textures=player.scene.textures;
 ctx.imageSmoothingEnabled=false;
 ctx.fillStyle='#648b49';ctx.fillRect(0,0,225,140);
 {
 const scale=4*relicSight(z),X=Math.max(0,scene.cameras.main.scrollX-112.5*(scale-4)),Y=Math.max(0,scene.cameras.main.scrollY-70*(scale-4));
 ctx.drawImage(textures.get('meadow').getSourceImage(),-X/scale,-Y/scale,900/scale,560/scale);
 for(const q of zones.values())ctx.drawImage(textures.get(q.key).getSourceImage(),(q.x-X)/scale,(q.y-Y)/scale,450/scale,280/scale);
 function stamp(img,x,y,w,h=w){if(img)ctx.drawImage(img,Math.round((x-X)/scale-w/2),Math.round((y-Y)/scale-h),w,h)}
 for(const r of resources)if(r.active){
 const tree=r.type==='tree'||r.type==='fruit';
 stamp(r.type==='tree'?itemArt.tree:tree?textures.get('oak').getSourceImage():r.type==='bush'?textures.get('bush').getSourceImage():itemArt[r.type==="vein"?ores[r.ore][0]:r.type],r.x,r.y,tree?18:11,tree?21:10)
 }
 for(const d of doors.values())stamp(textures.get('gateC'+caverns[d.level][1]).getSourceImage(),d.x,d.y+5,33,25);
 stamp(textures.get('campfire').getSourceImage(),653,141,15);
 for(const s of localSites)stamp(itemArt[s.k],s.x,s.y,16);
 for(const p of run.lost)stamp(itemArt.bag,p.x,p.y,15);
 if(shrine.found){
  const x=Math.max(9,Math.min(216,Math.round((shrine.x-X)/scale))),y=Math.max(14,Math.min(132,Math.round((shrine.y-145-Y)/scale)));
  ctx.fillStyle='#321b2b';ctx.fillRect(x-8,y-10,16,17);
  ctx.strokeStyle='#f7bf5b';ctx.strokeRect(x-8,y-10,16,17);
  stamp(itemArt[shrine.stage==='reward'?'chest':'flameHeart'],X+scale*x,Y+scale*(y+5),13);
 }
 // Keep a visible bearing to the starting camp when it leaves the map.
 if(X>653||Y>141){
 const vx=653-player.x,vy=141-player.y;
 const mx=(player.x-X)/scale,my=(player.y-Y)/scale;
 const k=Math.min(vx<0?(mx-6)/-vx:(219-mx)/(vx||1),vy<0?(my-6)/-vy:(134-my)/(vy||1));
 ctx.save();ctx.translate(mx+k*vx,my+k*vy);ctx.rotate(Math.atan2(vy,vx));
 ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(-4,-4);ctx.lineTo(-4,4);ctx.closePath();ctx.lineWidth=3;ctx.strokeStyle='#492225';ctx.stroke();ctx.fillStyle='#ffd24b';ctx.fill();ctx.restore()
 }
 if(z.relics.marked){
 const gate=doors.get('10,0')||{x:4725,y:150};
 const dx=(gate.x-X)/scale,dy=(gate.y-Y)/scale;
 const a=Math.max(7,Math.min(218,dx)),b=Math.max(7,Math.min(133,dy));
 ctx.drawImage(itemArt.relic7,a-7,b-7,14,14)
 }
 const x=Math.round((player.x-X)/scale),y=Math.round((player.y-Y)/scale);
 for(const [size,color] of [[13,'#181827'],[9,'#fff'],[5,'#0089ff']]){
 ctx.fillStyle=color;ctx.fillRect(x-(size>>1),y-(size>>1),size,size)
 }
}
}
setupInterface();load();init3();
if(zsCamp){
 // Mismos objetos, recetas, equipo, colisiones y colas del juego, sobre un mundo nuevo.
 const bench={k:'workbench',x:536,y:264};
 const chest={k:'chest',x:368,y:264,name:'Cofre del bosque',slots:emptySlots()};
 chest.slots[0]={k:'wood',n:12,life:0};
 // El equipo de ensayo solo existe en el cofre de la sesión temporal.
 const demo=['shovel','sickle','knife','hammer','heavyHammer','spick','sonarPick','rod2','net','bucket','shears','spear','bow','arrow'];
 demo.forEach((k,i)=>{chest.slots[i+1]={k,n:k==='arrow'?12:1,life:limits[k]||0}});
 z.sites.push(bench,chest);
 const left=stationJobs.hammer[4];
 smithState(bench).orders.push({k:'hammer',n:5,left});
 Object.assign(bag,{sword:1,axe:1,pickaxe:1,board:8,rope:3,stick:5,stone:8,shield:1,berries:3,apple:1});
 food=78;
 z.tech=[0,1,2,3,4];sync();dress(z,4,z.slots.find(o=>o?.k==='sword'));recount();
 ui('save-btn').hidden=ui('reset-btn').hidden=true;
 const exit=document.createElement('button');exit.id='exitCamp';
 exit.textContent='Prueba · Salir';exit.onclick=()=>zsCampLink(false);ui('game-wrap').append(exit)
}
renderBag();
if(!window.Phaser){say('No se pudo cargar Phaser. Revisa tu conexión a internet.');return}

// Filas por acción, columnas por orientación y fotograma.
let facing=0, mode=0, elapsed=0, action=null,repeating241=false;
function direction(x,y){
 if(!x&&!y)return facing;
 return Math.abs(x)>Math.abs(y)?(x>0?1:3):(y>0?0:2)
}
const config={type:Phaser.AUTO,parent:'game',width:settings.width,height:settings.height,backgroundColor:'#5a8c4c',pixelArt:true,physics:{default:'arcade',arcade:{debug:false}},scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:{preload,create,update}};
sheet.src=atlasSrc;
function preload(){this.load.image('atlas',atlasSrc)}
// Environmental effects share a clock so opening a menu freezes the whole scene.
function dressCamp(s,g){
 let seed=825;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function dot(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x/2)*2,Math.round(y/2)*2,w,h)}
 // Path from the river to the camp.
 const path=[[142,475],[202,430],[225,392],[328,360],[393,310],[450,280],[526,275],[574,221],[650,162]];
 for(let i=1;i<path.length;i++){
 const [a,b]=path[i-1],[x,y]=path[i];
 for(let j=0;j<500;j++){
 const u=rand(),w=(rand()+rand()-1)*29;
 dot(a+(x-a)*u+w,b+(y-b)*u+w*.65,4+2*Math.floor(rand()*3),4,['#b7873f70','#e6c56490','#dbad5066','#f5d87270'][j%4])
 }}
 for(let i=0;i<80;i++){
 const x=rand()*900,y=rand()*550;
 if(y>442+x*.42)continue;
 for(let j=0;j<5;j++){
 const u=x+rand()*18,v=y+rand()*9;
 dot(u,v,2,6,'#286838');dot(u+2,v-2,2,6,'#a6e43c');
 if(i%4===0){dot(u-2,v-4,6,4,i%8?'#fff7cf':'#ffa74e');dot(u,v-4,2,2,'#ffd041')}
 }}
 for(const [x,y] of [[12,443],[47,450],[93,464],[175,505],[194,524]]){
 for(let j=0;j<10;j++){
 const u=x+rand()*16,h=8+Math.floor(rand()*18);
 dot(u,y-h,3,h,'#174a3c');dot(u+2,y-h,2,h-2,'#8ac736');
 if(j%3===0){dot(u,y-h-7,4,9,'#743f24');dot(u,y-h-8,2,6,'#ebad46')}
 }}
}
const zones=new Map(),climates=['Despejado','Niebla','Lluvia','Tormenta'],regions=['Bosque','Pradera','Pinar','Sierra'];
let wildlife,impactNoise;
const weatherAt=t=>[0,1,0,2,3,2,0,1,2,0,3][Math.floor(t/125)%11];
let mineWalls,mineFx;
function addVein(s,place,a,b,kind,members,fixed){
 const plan=veinAt(a,b,kind,shrine),uid=fixed?'start:'+fixed[2]:'ore:'+a+','+b;
 const old=z.veins[uid],ore=fixed?fixed[2]:plan.ore,tier=fixed?fixed[3]:plan.tier;
 const width=deposits[tier][3];
 const spots=fixed?[fixed,[fixed[0]+70,fixed[1]+55],[fixed[0]-100,fixed[1]-75],...plan.spots]:plan.spots;
 if(z.oreSpots[uid])spots.unshift(z.oreSpots[uid]);
 for(const [x,y] of spots){
  const box={x:x-width/2,y:y-width*.8,w:width,h:width*.8+6};
  if(protectedDoor(box)||intersects(veinBox({x,y,tier}),{x:435,y:261,w:30,h:27})||reserved(shrine,box)||x<255&&y>420&&y<665||intersects(box,{x:500,y:38,w:260,h:118})||
    resources.some(o=>Math.abs(x-o.x)<width/2+26&&Math.abs(y-o.y)<(y>o.y?width*.7+9:42))||
    siteIndex(x-160,y-160,x+160,y+160).some(o=>intersects(box,footprint(o),15))||farmIndex(x-160,y-160,x+160,y+160).some(o=>intersects(box,farmBox(o),10)))continue;
  if(fixed)z.oreSpots[uid]=[x,y];
  place('vein'+ore,x,y,width/40,'vein');
  const r=resources.at(-1);
  Object.assign(r,{ore,tier,uid,damage:old?.damage||0,bonus:old?.bonus||0,progress:old?.progress||0,start:Infinity});
  r.left=Math.max(0,(z.recovery[uid]||0)-clock);r.active=!r.left;
  const q=veinBox(r);
  r.wall=s.add.zone(q.x+q.w/2,q.y+q.h/2,q.w,q.h);mineWalls.add(r.wall);
  if(tier>0){
   const img=r.container.getAt(1);
   img.setScale(width/50);
   for(const sign of tier===1?[1]:[-1,1]){
    r.container.add(s.add.image(sign*width*.29,0,'vein'+ore).setOrigin(.5,1).setScale(width/94))
   }
  }
  r.lines=s.add.graphics();r.container.add(r.lines);if(r.damage)drawCracks(r);grow(r);members?.push(r);return
 }
}
function drawCracks(r){
  const n=Math.round(deposits[r.tier][3]*.25);
  r.lines.clear().lineStyle(2+Math.floor(3*r.progress),0x1e1321).lineBetween(2,-2*n,-5,-n).lineBetween(-5,-n,3,-n).lineBetween(3,-n,-2,-3);
  if(r.progress>=.75)r.lines.lineStyle(3,0x160f22).lineBetween(-4,-n,-n,-n*1.6).lineBetween(2,-n,0,-2);
  if(r.progress>=.5)r.lines.lineBetween(-4,-n,n,-n-6);
}
function veinDistance(r){
 if(r.type!=='vein')return Math.hypot(player.x-r.x,player.y-r.y);
 const q=veinBox(r);
 return Math.hypot(Math.max(0,Math.abs(player.x-r.x)-q.w/2),Math.max(0,q.y-player.y,player.y-r.y))+21
}
function oreCue(pointer){
 if(inMenu()||!hp||cast||placing||meal||roll||swing)return false;
 if(cave&&nearC()?.barrier)return false;
 const r=resources.find(o=>o.type==='vein'&&o.active&&veinDistance(o)<60&&cueState(o,clock).visible);
 if(!r)return false;
 if(pointer&&Math.hypot(pointer.x-r.x,pointer.y-r.y+deposits[r.tier][3]*.35)>25)return false;
 const good=cueState(r,clock).ready;r.start=Infinity;
 if(action===r){r.queued=good?2:1;return true}
 if(!action)gather(r,good);
 return true
}
let pulse=null;
function sonarKey(){return ['Z','X','Y'].includes(z.scanKey)?z.scanKey:'Z'}
function pulseScan(){
 if(!ready||frontMenu||action||roll||swing||meal||!ui('side').hidden)return;
 const pick=worn(z,4);
 if(pick?.k!=='sonarPick')return say('Equipa el pico de sondeo en U');
 if(!startScan(z,clock,pick))return say(pick.life<scanCost(z)?'Repara el pico · Necesitas '+scanCost(z)+' usos':'Sondeo · '+Math.ceil(z.sonarUntil-clock)+' s');
 const {x,y}=player;
 const targets=scanOres(resources,x,y,r=>{
  if(!cave)return true;
  const cell=Math.floor((r.y-oyC)/32)*cave.plan.w+Math.floor((r.x-oxC)/32);
  return !cave.hidden.has(cell)&&veinInSight(cave.plan.grid,x-oxC,y-oyC,r.x-oxC,r.y-oyC)
 });
 pulse={x,y,targets,cave,start:clock};startGesture242('sonarPick',zsDirection,pick);
 if(scanCost(z)<2)z.wearSaved=(z.wearSaved||0)+.3;
 tone(targets.some(r=>r.ore>=4)?880:490,.28);persist();say(targets.length?'Vetas cercanas · '+targets.length:'Sin vetas a 9 casillas')
}
function drawSonar(g){
 const el=ui('sonarHud'),pick=worn(z,4),wait=Math.ceil((z.sonarUntil||0)-clock);
 el.hidden=pick?.k!=='sonarPick';
 if(!el.hidden){
  const progress=wait>0?Math.max(0,Math.round((1-wait/(z.scanSpan||15))*360)):360;
  const ring='<i style="display:inline-block;width:14px;height:14px;margin-right:4px;border-radius:50%;background:radial-gradient(#171529 42%,transparent 45%),conic-gradient(#8ffaff '+progress+'deg,#574455 0)"></i>';
  const text=ring+sonarKey()+' · '+(pick.life<scanCost(z)?'Reparar':wait>0?wait+' s':'Sondear · '+scanCost(z))+(pulse&&pulse.cave===cave?' · '+pulse.targets.filter(r=>r.active).length+' vetas':'');
  if(el.dataset.text!==text){el.dataset.text=text;el.innerHTML=icon('sonarPick')+text}
 }
 if(!pulse)return;
 const t=clock-pulse.start;
 if(t>=5||t<0||pulse.cave!==cave){pulse=null;return}
 const reduced=z.reduceFX||z.quality===0;
 if(!reduced)for(const delay of [.5,.68,.86]){
  const f=(t-delay)/.94;
  if(f>=0&&f<=1)g.lineStyle(3,0x57ebff,1-f).strokeCircle(pulse.x,pulse.y-6,f*288)
 }
 for(const r of pulse.targets)if(r.active){
  const w=deposits[r.tier][3];
  g.lineStyle(3,scanTint(r.ore),reduced?1:.78+.21*Math.sin(t*7)).strokeCircle(r.x,r.y-w*.36,w*.58)
 }
}
let shieldEnd=0;
function fireRune(){
 if(worn(z,8)?.k==='runeCharm')shieldEnd=clock+.52
}
function runeEffects(g){
 const x=player.x,y=player.y-22,reduced=z.reduceFX||z.quality===0;
 if(z.emberShield>clock||(shieldEnd>clock&&shieldEnd-clock<=.52)){
  const radius=reduced?27:z.emberShield>clock?31+3*Math.sin(clock*7):26+10*(1-(shieldEnd-clock)/.52);
  g.lineStyle(3,0xff9238,.9).strokeCircle(x,y,radius);
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3+(reduced?0:clock);
   g.fillStyle(0xffe188).fillRect(x+Math.cos(a)*radius-2,y+Math.sin(a)*radius-2,4,4)
  }
 }
 if(!cave||!z.compass)return;
 const guideMode=z.compassMode||0;
 const {angle,secret,distance}=compassGuide(cave.features,cave.points,player.x,player.y,guideMode,p=>cave.seen.has(Math.floor((p.y-oyC)/32)*cave.plan.w+Math.floor((p.x-oxC)/32)));
 const state=guideMode+'-'+(angle===null);
 if(cave.guideState!==state){
  cave.guideState=state;
  if(angle===null)notify(compassModes[guideMode]+' · Sin objetivos conocidos a 10 casillas')
 }
 if(angle===null&&!secret&&!(cave.runeFlash>clock))return;
 const u=x+(secret&&!reduced?Math.round(Math.sin(clock*30)*3):0),v=y-50;
 g.fillStyle(0x142234,.94).fillCircle(u,v,15).lineStyle(2,secret?0xffb344:0x68f5fa).strokeCircle(u,v,15);
 if(secret){
  const boosted=z.lit&&worn(z,5)?.k==='mineLamp';
  g.lineStyle(2,0xffbb50,boosted?1:.7).strokeCircle(u,v,19);
  if(boosted)g.lineStyle(2,0xffec96,reduced?1:.75+.25*Math.sin(clock*6)).strokeCircle(u,v,23)
 }
 if(cave.runeFlash>clock&&!reduced)g.lineStyle(2,0xffd467,(cave.runeFlash-clock)/.75).strokeCircle(u,v,19+(clock-cave.runeFlash+.75)*32);
 if(angle!==null){
  const color=[0x53f6ff,0xa7ff82,0xe9b3ff][guideMode];
  for(let j=0;j<3;j++)g.fillStyle(distance<=320-j*106?color:0x3b3649).fillRect(u-10+j*7,v+21,6,3)
 }
 if(angle!==null){
  const a=Math.cos(angle),b=Math.sin(angle);
  g.fillStyle([0x53f6ff,0xa7ff82,0xe9b3ff][guideMode]).fillTriangle(u+13*a,v+13*b,u-5*a+5*b,v-5*b-5*a,u-5*a-5*b,v-5*b+5*a)
 }
 g.fillStyle(0xffb344).fillCircle(u,v,3)
}
function mineVisuals(){
 const g=mineFx.clear();drawSonar(g);runeEffects(g);
 if(action?.type==='vein'&&elapsed>320&&elapsed<560){
  const angle=Math.atan2(action.y-player.y,action.x-player.x);
  const end=angle-1.4+Math.min(1,(elapsed-320)/180)*1.5;
  g.lineStyle(2,0xfff6d1,Math.min(1,(560-elapsed)/100)).beginPath()
   .arc(player.x,player.y-20,38,end-.72,end,false).strokePath()
 }
 for(const r of resources){
  if(r.type!=='vein'||!r.active)continue;
  const cam=scene.cameras.main;if(r.x<cam.scrollX-60||r.x>cam.scrollX+960||r.y<cam.scrollY||r.y>cam.scrollY+650)continue;
  const w=deposits[r.tier][3],x=r.x,y=Math.round(r.y-w*.35);
  if(cave&&z.lit&&worn(z,5)?.k==='mineLamp'&&Math.hypot(player.x-x,player.y-r.y)<198&&
     !cave.hidden.has(Math.floor((r.y-oyC)/32)*cave.plan.w+Math.floor((x-oxC)/32))&&
     veinInSight(cave.plan.grid,player.x-oxC,player.y-oyC,x-oxC,r.y-oyC)){
   const h=z.reduceFX||!z.quality?3:Math.round(4+2*Math.sin(clock*4+x));
   g.fillStyle(0xffe487).fillRect(x-h,y-1,h*2,2).fillRect(x-1,y-h,2,h*2)
  }
  if(z.quality!==0&&!z.reduceFX&&r.ore!==2&&(r.tier===3||r.ore>=4||Math.sin(clock*2+x)>.8)){
   const l=Math.round(2+2*Math.sin(clock*5+x));
   for(const sign of [-1,1]){
    const u=Math.round(x+sign*w*.31),v=y+sign*6;
    g.fillStyle(parseInt(ores[r.ore][5].slice(1),16)).fillRect(u-l,v,2*l+2,2).fillRect(u,v-l,2,2*l+2)
   }
  }
  const {visible,t,ready}=cueState(r,clock);
  if(veinDistance(r)>=60){r.start=Infinity;continue}
  if(!chooseTool(r)){
   g.fillStyle(0x201729).fillRect(x-7,y-4,14,12).fillRect(x-5,y-11,10,8).fillStyle(0xffca54).fillRect(x-5,y-2,10,8).fillRect(x-3,y-9,6,5).fillStyle(0x442532).fillRect(x-1,y,2,4);
   continue
  }
  if(r.damage||action===r){
   const top=Math.round(r.y-w*.82-11);
   g.fillStyle(0x201323).fillRect(x-25,top,50,8).fillStyle(0x9fe548).fillRect(x-23,top+2,Math.ceil(46*(1-r.progress)),4)
  }
  if(!visible)continue;
  g.lineStyle(5,0x562217).lineBetween(x+4,y-9,x-3,y).lineBetween(x-3,y,x+3,y).lineBetween(x+3,y,x-5,y+9);
  g.lineStyle(2,0xffec56).lineBetween(x+4,y-9,x-3,y).lineBetween(x-3,y,x+3,y).lineBetween(x+3,y,x-5,y+9);
  if(t>.12){
   const radius=Math.max(7,Math.round(25-22*t));
   g.lineStyle(4,0x48211c).strokeCircle(x,y,radius).lineStyle(2,0xffcc39).strokeCircle(x,y,radius)
  }
  if(ready)g.lineStyle(2,0xffdd78).strokeCircle(x,y,w*.52).fillStyle(0xffca23).fillRect(x-4,y-5,9,10).fillStyle(0xffffff).fillRect(x-1,y-13,3,27).fillRect(x-12,y-1,25,3)
 }
}
function strikeVein(r){
 const o=r.pick;r.pick=null;
 if(!carried().includes(o)||!o?.life||veinDistance(r)>68){hold=null;return}
 const good=r.perfect;r.perfect=false;
 const m=infoTool(o.k);impactTool(m,r);
 const result=oreStrike(r,good,Math.random,m.power*(boon(1)?1.25:1),m.t===6);
 if(result.amount)result.amount=relicYield(z,result.amount,true,boon(2));
 wear(o,good?.5:1);
 if(cave)tone([420,580,105,260,840,720,330,990][r.ore],.1,r.ore===2?'sawtooth':'triangle',true);
 const w=deposits[r.tier][3],x=r.x,y=r.y-w*.35;
 const color=parseInt(ores[r.ore][4].slice(1),16);
 if(rich242())for(let j=0;j<10;j++){
  const p=scene.add.rectangle(x,y,4,4,j%2?color:good?0xffdd58:0xc9b9a7).setDepth(705);
  scene.tweens.add({targets:p,x:x+Math.cos(j*2.4)*34,y:y-12+Math.sin(j*2.4)*26,alpha:0,duration:330,onComplete:()=>p.destroy()})
 }
 if(worn(z,9)?.k==='digGloves'&&!z.reduceFX&&z.quality){
  const fleck=scene.add.rectangle(player.x+10,player.y-17,5,5,0x77ffc9).setDepth(705);
  scene.tweens.add({targets:fleck,y:player.y-34,angle:90,alpha:0,duration:350,onComplete:()=>fleck.destroy()})
 }
 if(good){
  const label=scene.add.text(x,y-40,'¡Perfecto! ×2',{fontFamily:'monospace',fontSize:'16px',color:'#ffdf52',stroke:'#251329',strokeThickness:4}).setOrigin(.5).setDepth(706);
  scene.tweens.add({targets:label,y:y-68,alpha:0,duration:900,onComplete:()=>label.destroy()})
 }
 r.start=Infinity;
 if(result.amount){
  r.progress=r.damage=r.bonus=0;delete z.veins[r.uid];if(!r.uid.startsWith('start:'))delete z.oreSpots[r.uid];r.wall.body.enable=false;hold=null;
  collect(r,o.k,pickDrops(r.ore,m.t,result.amount))
 }else{
  Object.assign(r,result);z.veins[r.uid]=result;z.oreSpots[r.uid]=[r.x,r.y];
  drawCracks(r);
  if(o.life)r.start=clock+.31;
  save(true)
 }
 draw3()
}

let followWorld,baseCount=0,skyTick,windMix;

let cave=null,placeInCave,doors=new Map(),doorWalls,changeLock=0;
const oxC=-4000,oyC=100000;
const pointC=p=>({x:oxC+32*p.x+16,y:oyC+32*p.y+16});
const atDoor=()=>[...doors.values()].find(d=>Math.abs(player.x-d.x)<53&&player.y>d.y-6&&player.y<d.y+58);
const protectedDoor=b=>[...doors.values()].some(d=>intersects(b,{x:d.x-83,y:d.y-94,w:166,h:152}));
function surfaceDoors(s,a,b){
 const d=portalAt(a,b,q=>reserved(shrine,q)||z.sites.some(o=>intersects(q,footprint(o)))||z.farm.some(o=>intersects(q,farmBox(o)))||Object.entries(z.oreSpots).some(([k,[x,y]])=>!k.startsWith('deep:')&&intersects(q,{x:x-52,y:y-85,w:104,h:90})));
 if(!d)return;
 if(Math.abs(player.x-d.x)<76&&player.y<d.y+10&&player.y>d.y-60)player.body.reset(d.x,d.y+26);
 d.image=s.add.image(d.x,d.y,'gateC'+caverns[d.level][1]).setOrigin(.5,.82).setScale(2).setDepth(depthFor(d.y));
 d.wall=s.add.zone(d.x,d.y-28,134,56);doorWalls.add(d.wall);
 doors.set(a+','+b,d)
}
function caveBag(obj){
 const img=scene.add.image(obj.x,obj.y,'lostBag').setDisplaySize(32,28).setOrigin(.5,1).setDepth(556);
 cave.objects.push(img);cave.drops.set(obj,img)
}
function pickupAtGate(){
 const n=nearestPack();if(n>=0)return recover(n);
 const j=z.floor.findIndex(a=>a.caveId===cave?.id&&distanceTo(a)<52);
 if(!insert(z.slots,z.floor[j].o)){cave?.drops.get(z.floor[j])?.setVisible(false);z.floor.splice(j,1)}else say('Mochila llena');
 worldObjects();persist()
}
function boon(i){return z?.blessing?.until>clock&&z.blessing.id===i}
const chamberIcons=new Map();
function chamberSprite(type,n=0){
 const id='cavern-'+type+n;
 if(!scene.textures.exists(id))scene.textures.addCanvas(id,roomArt(type,n));
 if(!chamberIcons.has(type))chamberIcons.set(type,roomIcon(type));
 return id
}
function roomDist(p){
 return p.barrier?Math.hypot(Math.max(0,Math.abs(player.x-p.x)-38),player.y-p.y+14):distanceTo(p)
}
function drawGate(p){
 const stage=p.r.open?3:!p.r.damage?0:p.r.damage>=p.max*.55?2:1;
 p.img.setTexture(chamberSprite(p.art,stage)).setDepth(p.active?555:2);
 p.label=chamberNames[p.type]+' · '+(p.i===2&&!p.r.unsealed?'Revelar sello':'Pico de '+grades[[1,4,5][p.i]][0])
}
function setupChambers(state,keep){
 const {plan,d,data,floor}=state;
 data.rooms??={};state.features=[];state.hidden=new Set();
 function add(tile,type,offset=0){
 const art=type==='depot'?'store':type==='sanctum'?'shrine':type;
 const p={...pointC(tile),type,art,label:chamberNames[type],code:'room_'+type,r:data.rooms[type]??={sites:[]}};
 p.y+=offset;
 p.img=keep(scene.add.image(p.x,p.y,chamberSprite(art)).setOrigin(.5,1).setScale(2).setDepth(4));
 state.features.push(p);return p
 }
 for(const {type,index} of chamberPlan(d,floor)){
 const p=add(plan.rooms[index],type,index===0||index===4?-88:-32);
 const box=keep(scene.add.zone(p.x,p.y-36,112,24));mineWalls.add(box);
 if(Math.abs(player.x-p.x)<70&&Math.abs(player.y-p.y+36)<28)player.body.reset(p.x,p.y+8)
 }
 for(const [i,w] of state.paths.entries()){
 const p=add(w,'wall'+i,16);
 Object.assign(p,{w,i,barrier:true,max:[3,5,8][i],ore:[0,4,6][i],start:Infinity,active:!p.r.open});
 if(i)p.dest=add({x:w.tx,y:w.ty},i===1?'depot':'sanctum');
 if(p.active){
 p.block=keep(scene.add.zone(p.x,p.y-16,96,32));mineWalls.add(p.block);
 for(let j=-1;j<=1;j++)plan.grid[w.y][w.x+j]=0;
 if(i){
 p.dest.img.setVisible(false);p.dest.locked=true;
 p.cover=keep(scene.add.graphics().setDepth(550));p.cover.fillStyle(0x0b0916);
 for(const k of w.cells){
 state.hidden.add(k);
 if(Math.floor(k/plan.w)!==w.y)p.cover.fillRect(oxC+k%plan.w*32,oyC+Math.floor(k/plan.w)*32,32,32)
 }
 }
 }
 drawGate(p)
 }
}
function mineRoomSite(k){
 const p=cave?.features?.find(o=>!o.locked&&roomDist(o)<=65&&o.r.sites.some(s=>s.k===k&&s.remaining<=0));
 return p?.r.sites.find(s=>s.k===k&&s.remaining<=0)
}
function gateLit(p){return z.lit||cave.data.flames.some(f=>Math.hypot(f.cell%cave.plan.w-p.w.x,Math.floor(f.cell/cave.plan.w)-p.w.y)<5)}
function roomUse(p){
 const {r,i}=p;
 if(p.barrier){
 if(i!==2||r.unsealed){
 const tier=[1,4,5][i],o=bestTool(carried(),['pickaxe'],tier);
 if(!o){hold=null;return say('Necesitas un pico de '+grades[tier][0])}
 p.perfect=cueState(p,clock).ready;p.start=Infinity;p.pick=p.using=o;p.hit=false;
 facing=direction(p.x-player.x,p.y-player.y);handTool=o.k;mode=5;elapsed=0;repeating241=false;action=hold=p;job242=toolPose242(p);return
 }
 if(!gateLit(p))return say('Ilumina el sello con una antorcha o un farol')
 }
 roomPanel(p.barrier?'seal':p.type,r,{z,clock,hp,page,B,icon,names,bag,can,pay,close:closeModal,save:()=>{lastHUD='';persist()},notify,heal:n=>changeHP(n),seed:cave.d.seed+cave.floor,level:cave.d.level,
 openSite(s){s.fixed=true;workshop(s);siteMotion241(s,p)},
 loot(items){
 const rest=roomCollect(r,items,(k,n)=>{
 const left=insert(z.slots,{k,n,life:limits[k]||0});
 if(left<n)track(k,n-left);
 return left
 });
 persist();return rest
 },
 unseal(){r.unsealed=true;drawGate(p);persist();closeModal();tone(895);say('Sello liberado · Golpea con el pico')}
 })
}
function hitWall(p){
 const o=p.pick;
 if(!p.active||!o?.life||!carried().includes(o)||roomDist(p)>70){hold=null;return}
 const m=infoTool(o.k);
 p.r.damage=(p.r.damage||0)+wallBlow(p.i,m.t,p.perfect,boon(1));
 impactTool(m,p);wear(o,p.perfect?.5:1);spend(1);
 tone([124,187,252][p.i],.24,'sine');
 if(rich242())for(let i=0;i<10;i++){
 const bit=scene.add.rectangle(p.x,p.y-18,5,5,[0xa6a0bd,0xe4ae71,0xb877ef][p.i]).setDepth(603);
 scene.tweens.add({targets:bit,x:p.x+Math.cos(i*4)*44,y:p.y+Math.sin(i*4)*22,alpha:0,duration:390,onComplete:()=>bit.destroy()})
 }
 if(p.perfect)notify('¡Golpe perfecto! ×2');
 if(p.r.damage>=p.max){
 p.r.open=true;p.active=false;hold=null;p.block.body.enable=false;p.cover?.clear();
 if(p.i)for(const k of p.w.cells)cave.hidden.delete(k);
 for(let j=-1;j<=1;j++)cave.plan.grid[p.w.y][p.w.x+j]=1;
 if(p.dest){p.dest.locked=false;p.dest.img.setVisible(true);if(z.compass)cave.runeFlash=clock+.75}
 notify(['Atajo abierto','Galería olvidada','Santuario secreto'][p.i])
 }else p.start=clock+.18;
 drawGate(p);persist()
}
function roomEffects(g,light,X,Y,t){
 for(const p of cave.features){
 const x=p.x-oxC,y=p.y-oyC;
 if(p.locked||x<X-105||y<Y||x>X+1005||y>Y+680)continue;
 if(!p.barrier){
 light(x,y-16,86+Math.sin(t)*3,['shrine','crystal'].includes(p.art)?'#4cffff44':'#ff992e36');
 const site=p.r.sites.find(s=>s.remaining>0);
 if(site)g.fillStyle(0x170e22).fillRect(p.x-31,p.y-9,62,7).fillStyle(0x80ea95).fillRect(p.x-30,p.y-8,60*(1-site.remaining/site.duration),5);
 if(p.r.sites.some(s=>s.work&&stockCount(s.work)))g.fillStyle(0xffdf56).fillRect(p.x-4,p.y-28,8,10);
 continue
 }
 if(!p.active)continue;
 const near=roomDist(p)<100;
 if(!p.i&&near&&(!cave.draftAt||clock>=cave.draftAt)){
 cave.draftAt=clock+4;tone(305,.58,'sine',true);tone(314,.44,'sine',true)
 }
 if(!p.i&&z.quality!==0)for(let j=0;j<5;j++){
 const a=(t*.4+j*.2)%1;
 g.fillStyle(0xf5d8af,a).fillRect(p.x+Math.sin(j*5+t)*18,p.y+40-a*54,3,2)
 }
 if(p.i===1)for(const u of [-15,15])g.fillStyle(0xb08d65).fillRect(p.x+u,p.y,3,32);
 if(p.i===2){
 if(p.r.unsealed||near&&gateLit(p))light(x,y+2,68,'#21fff970');
 else g.fillStyle(0x281833,.96).fillRect(p.x-43,p.y-47,86,23)
 }
 if(!near||!p.r.damage)continue;
 g.fillStyle(0x1c1026).fillRect(p.x-29,p.y-73,58,9).fillStyle(0xffbc5e).fillRect(p.x-27,p.y-71,54*(1-p.r.damage/p.max),5);
 const q=cueState(p,clock);
 if(q.visible)g.lineStyle(3,q.ready?0xffea57:0xffffff).strokeCircle(p.x,p.y-24,Math.max(7,30-22*q.t))
 }
}

function nearC(){
 if(!cave)return;
 return cave.points.find(p=>(!cave.data[p.code]||p.vault&&(!z.relics.found[4]||pendingVaultPlan()))&&distanceTo(p)<=55)||
 cave.features?.filter(p=>p.type!=='treasure'&&!p.locked&&(!p.barrier||p.active)&&roomDist(p)<=59)
 .sort((a,b)=>roomDist(a)-roomDist(b))[0]
}
function caveTravel(d,floor=0,resume=null,back=false){
 if(run.cook&&hp)return say('Termina de cocinar antes de entrar');
 if(impacts.length&&hp)return say('Espera a recoger el botín');
 changeLock=performance.now()+450;
 player.body.setVelocity(0,0);hold=null;mode=0;elapsed=0;action=null;resetBattle();halo.clear();mineFx.clear();pulse=null;workFX.clear();
 if(cave){
  const old=cave;
  for(const r of resources){r.wall.destroy();r.container.destroy()}
  for(const o of old.objects)o.destroy();
  scene.textures.remove('deepMap');
  resources=old.surface;cave=null;
  scene.physics.world.setBounds(16,68,9000000,5600000);
  player.body.reset(old.d.x,old.d.y+26);
  old.weather?.setVisible(true);
  z.underground=null;
  if(!d){
   facing=0;run.shield=3;worldObjects();followWorld();skyTick(true);nextMap=0;updateMap(0);
   scene.cameras.main.fadeIn(280,12,8,21);say('De vuelta a la superficie');if(hp)save(true);tone(475);return
  }
 }
 const [title,kind,,pick]=caverns[d.level],plan=cavePlan(d.seed,d.level,floor),id=d.id+'-'+floor;
 const data=(z.caves??={})[id]??={seen:[],pins:[],flames:[]};
 const paths=addPassages(plan,d.level,floor,d.seed);
 migrateLamps(data,plan);
 const discarded=z.floor.filter(o=>o.caveId===id);
 const objects=[],keep=o=>(objects.push(o),o);
 const weather=scene.children.list.find(o=>o.texture?.key==='weather');
 weather?.setVisible(false);
 const points=[],state=cave={paths,d,floor,plan,id,data,objects,drops:new Map(),surface:resources,weather,points,seen:new Set(data.seen),last:-1};
 resources=[];for(const obj of discarded)caveBag(obj);
 const width=plan.w*32,height=plan.h*32;
 scene.physics.world.setBounds(oxC,oyC,width,height);
 const bg=cavernArt(kind,plan,d.seed+floor);scene.textures.addCanvas('deepMap',bg);
 keep(scene.add.image(oxC,oyC,'deepMap').setOrigin(0).setScale(2).setDepth(0));
 for(let y=0;y<plan.h;y++){
  for(let x=0;x<plan.w;){
   if(plan.grid[y][x]){x++;continue}
   let j=x;while(x<plan.w&&!plan.grid[y][x])x++;
   mineWalls.add(keep(scene.add.zone(oxC+(j+x)*16,oyC+y*32+16,(x-j)*32,32)))
  }
 }
 const dest=pointC(back?plan.down:plan.up);
 const open=(x,y)=>plan.grid[Math.floor((y-oyC)/32)]?.[Math.floor((x-oxC)/32)];
 if(resume&&[-10,10].every(i=>open(resume.x+i,resume.y)&&open(resume.x+i,resume.y-10)))player.body.reset(resume.x,resume.y);
 else player.body.reset(dest.x+44,dest.y+14);
 const sign=(tile,label,code)=>{
 const p={...pointC(tile),label,code};points.push(p);
 if(code==='cache'||code==='seal'){
 p.img=keep(scene.add.image(p.x,p.y,code==='seal'?'rock':'v3chest').setOrigin(.5,1).setDisplaySize(54,42).setDepth(555));
 if(code==='cache'){
 p.vault=data.vault??=vaultCreate(d,floor,!!data.cache);
 p.img.setScale(2);vaultRefresh(p)
 }else if(data[code])p.img.setVisible(false)
 }else{
 const g=keep(scene.add.graphics().setDepth(3));
 g.fillStyle(0x130f1e).fillRect(p.x-28,p.y-25,56,42);
 for(let i=0;i<5;i++)g.fillStyle(0x7c685f+i*0x100e0b).fillRect(p.x-24,p.y-21+i*7,48,4);
 const a=code==='down'?1:-1;
 g.fillStyle(0x281322).fillCircle(p.x,p.y-34,14).fillStyle(0xffd56b).fillTriangle(p.x,p.y-34+a*9,p.x-9,p.y-34-a*5,p.x+9,p.y-34-a*5)
 }
 };
 sign(plan.up,floor?'Subir al primer piso':'Salir a la superficie','up');
 if(plan.down)sign(plan.down,'Bajar al segundo piso','down');
 sign(plan.cache,'Abrir cofre','cache');
 if(floor)sign(plan.secret,'Romper roca agrietada','seal');
 for(const [i,v] of plan.veins.entries()){
 const {x,y}=pointC(v),uid='deep:'+id+':'+i,old=z.veins[uid];
 placeInCave('vein'+v.ore,x,y,deposits[v.tier][3]/40,'vein');
 const r=resources.at(-1);Object.assign(r,{uid,ore:v.ore,tier:v.tier,damage:old?.damage||0,bonus:old?.bonus||0,progress:old?.progress||0,start:Infinity});
 const b=veinBox(r);r.wall=scene.add.zone(b.x+b.w/2,b.y+b.h/2,b.w,b.h);mineWalls.add(r.wall);
 r.lines=scene.add.graphics();r.container.add(r.lines);if(r.damage)drawCracks(r);
 r.left=Math.max(0,(z.recovery[uid]||0)-clock);r.active=!r.left;grow(r)
 }
 setupChambers(state,keep);
 state.fx=keep(scene.add.graphics().setDepth(571));
 const mask=scene.textures.createCanvas('darkC',450,280);state.mask=mask;
 state.layer=keep(scene.add.image(0,0,'darkC').setOrigin(0).setScrollFactor(0).setScale(2).setDepth(585));
 state.layer.once('destroy',()=>scene.textures.remove('darkC'));
 z.underground={d:{x:d.x,y:d.y,id:d.id,seed:d.seed,level:d.level},floor,x:player.x,y:player.y};run.shield=3;
 ui('biome').textContent=title+' · Piso '+(floor+1);
 ui('radar').title='Cofres · naranja cerrado, celeste con botín, gris vacío. Salida dorada · Escaleras azules · M para marcar · N para colocar luz';
 ui('game-wrap').classList.remove('duel','lower','upper','corner');
 if(windMix){windMix(null);windMix.paused=true}
 caveFrame(true);tone(230);say(title+' · Pico de '+pick+' · M marcar · N antorcha');
 scene.cameras.main.fadeIn(280,12,8,21);if(!resume)save(true)
}
function vaultAffliction(i){return z?.curse?.until>clock&&z.curse.id===i}
function vaultRefresh(p){
 const v=p.vault,empty=cave.data.cache;
 p.label=vaultNames[v.kind]+(empty?(!z.relics.found[4]?' · Recuperar reliquia':pendingVaultPlan()?' · Recuperar plano':' · Vacío'):v.opened?' · Recoger':'');
 p.img.setTexture('vault'+v.kind+'_'+(empty?4:v.opened?3:0))
}
function vaultOpen(p){
 const state=cave,v=p.vault,key=vaultKeys[v.kind],title=vaultNames[v.kind];
 if(p.busy||state.data.cache)return;
 const rank=()=>Math.max(0,...v.items.filter(o=>o.n).map(o=>o.r));
 function inspect(){
 if(cave!==state||!hp||state.data.cache)return;
 treasureUI({kind:v.kind,title,items:v.items,bag,slots:()=>z.slots,capacity:()=>z.slots.filter(Boolean).length+'/'+z.slots.length+' espacios',
 icon,name:id=>names[id],close:closeModal,modal,rarities:vaultRanks,colors:vaultColors,
 take(index,count){
 if(state!==cave||state.data.cache)return 0;
 let best=-1,bestId;
 const total=vaultTransfer(v.items,index,count,(id,n)=>{
 const got=n-insert(z.slots,{k:id,n,life:limits[id]||0});
 if(got){track(id,got);const r=v.items.find(o=>o.id===id).r;if(r>best){best=r;bestId=id}}
 return got
 });
 if(total){
 state.data.cache=!v.items.some(o=>o.n);
 vaultRefresh(p);persist();tone(460+best*105,.13);
 if(best>=4)notify('¡Hallazgo '+vaultRanks[best].toLowerCase()+'! · '+names[bestId])
 }
 return total
 }})
 }
 if(v.opened)return inspect();
 function unlock(){
 if(cave!==state||p.busy||v.opened||!hp)return;
 if(key&&(!sum(z.slots,key)||!pay({[key]:1})))return;
 if(v.kind===5){z.curse={id:v.curse,until:clock+60};lastHUD=''}
 crownLoot(z,v,state.d.seed,state.floor);v.opened=true;claimBlueprint("cache");p.busy=true;hold=null;persist();
 player.body.setVelocity(0,0);
 const start=performance.now();
 tone([185,230,440,620,110,76][v.kind],.2,v.kind===5?'sawtooth':'triangle');
 function animate(now){
 if(cave!==state||!hp)return;
 const ms=now-start;
 if(ms<400){
 p.img.setTexture('vault'+v.kind+'_'+Math.min(3,Math.floor(ms/80)));
 requestAnimationFrame(animate);return
 }
 p.busy=false;vaultRefresh(p);tone(500+rank()*110,.22);
 if(!inMenu()&&distanceTo(p)<=70)inspect()
 }
 requestAnimationFrame(animate)
 }
 if(v.kind===5){
 if(z.curse?.until>clock)return say('Espera a que termine la maldición');
 return page(title,'<section><h3>¿Aceptar la maldición?</h3><p>'+vaultCurses[v.curse]+' durante 60 segundos de juego.</p><p>Contiene al menos un objeto épico o superior.</p>'+B('Rechazar',closeModal)+B('Aceptar y abrir',()=>{closeModal();unlock()})+'</section>')
 }
 if(key){
 const has=sum(z.slots,key)>0;
 return page(title,'<section><h3>'+icon(key)+' '+names[key]+'</h3><p>'+descriptions[key]+'</p><p>'+(has?'Se consumirá una llave.':'Te falta esta llave.')+'</p>'+B('Volver',closeModal)+B('Usar llave',()=>{closeModal();unlock()},'green',!has)+'</section>')
 }
 unlock()
}
function caveAct(p){
 if(performance.now()<changeLock)return;
 const {d,floor,data}=cave;
 if(p.r){if(!p.barrier)p.r.visited=true;claimBlueprint(p.type);findInChamber(p.type);return roomUse(p)}
 if(p.code==='cache'){cave.data.rooms.treasure.visited=true;findInChamber('treasure');if(data.cache||p.vault?.opened)claimBlueprint('cache')}
 if(p.code==='up')return caveTravel(floor?d:null,0,null,true);
 if(p.code==='down')return caveTravel(d,1);
 if(data[p.code]){if(p.vault)vaultRefresh(p);return}
 if(p.code==='cache')return vaultOpen(p);
 let opener;
 if(p.code==='seal'){
 const pick=bestTool(carried(),['pickaxe'],requiredPick[caverns[d.level][2][0]]);
 if(!pick)return say('Necesitas un pico de '+caverns[d.level][3]);
 opener=pick
 }
 const prize={[ores[caverns[d.level][2][0]][0]]:3};
 const temp=z.slots.map(o=>o?{...o}:null);
 if(Object.entries(prize).some(([k,n])=>insert(temp,{k,n,life:0})))return say('Libera espacio en la mochila');
 if(opener){wear(opener);tone(165)}
 data[p.code]=true;p.img.setVisible(false);grant(prize);say('Hallazgo · '+farmCost(prize));tone(860)
}
function caveMark(light){
 const {data,plan}=cave,x=Math.floor((player.x-oxC)/32),y=Math.floor((player.y-oyC)/32),k=y*plan.w+x;
 if(light)return toggleLamp();
 const list=data.pins;
 if(list.includes(k)){list.splice(list.indexOf(k),1);say('Marca retirada')}
 else{list.push(k);say('Ubicación marcada')}
 save(true)
}
function caveFrame(force=false){
 const {plan,seen,data,mask,fx:g,points,d}=cave;
 const x=player.x-oxC,y=player.y-oyC;
 const X=Math.max(0,Math.min(plan.w*32-900,Math.round(x-450))),Y=Math.max(0,Math.min(plan.h*32-560,Math.round(y-280)));
 scene.cameras.main.setScroll(oxC+X,oyC+Y);
 z.underground.x=player.x;z.underground.y=player.y;
 if(!force&&clock-cave.last<([.075,.045,.033][z.quality]||.045))return;
 cave.last=clock;
 const c=mask.context,t=clock*4;
 c.globalCompositeOperation='source-over';c.fillStyle='#11112c';c.clearRect(0,0,450,280);c.globalAlpha=.66+.08*cave.floor+.022*d.level;c.fillRect(0,0,450,280);c.globalAlpha=1;
 g.clear();
 const light=(u,v,r,color)=>{
 const wx=u,wy=v;
 u=(u-X)/2;v=(v-Y)/2;
 if(u<-r||v<-r||u>450+r||v>280+r)return;
 c.save();clipLamp(c,plan.grid,u,v,wx,wy,r,z.quality??1);
 const grad=c.createRadialGradient(u,v,0,u,v,r);grad.addColorStop(0,"#ffffff");grad.addColorStop(.38,"#ffffffd9");grad.addColorStop(1,'transparent');
 c.globalCompositeOperation='destination-out';c.fillStyle=grad;c.fillRect(u-r,v-r,r*2,r*2);
 if(color){const glow=c.createRadialGradient(u,v,0,u,v,r);glow.addColorStop(0,color);glow.addColorStop(1,'transparent');c.globalCompositeOperation='source-over';c.fillStyle=glow;c.fillRect(u-r,v-r,r*2,r*2)}
 c.restore()
 };
 roomEffects(g,light,X,Y,t);
 const lamp=z.lit&&lamps[worn(z,5)?.k];
 cave.ramp=Math.max(0,Math.min(1,(cave.ramp??0)+(lamp?.r?1:-1)*.19));
 const radius=lamp?.r||cave.lastRadius||118;
 if(lamp)cave.lastRadius=lamp.r;
 light(x,y-10,(boon(0)?1.4:1)*(vaultAffliction(2)?.65:1)*(57+cave.ramp*(radius-57+Math.sin(t*2)*3)),lamp?.glow);
 for(const p of plan.lights)light(p.x*32+16,p.y*32,49+Math.sin(t+p.y)*3,d.level>2?'#ff48215a':'#11d6f846');
 for(const r of resources)if(r.active&&r.ore===7)light(r.x-oxC,r.y-oyC-16,63+5*Math.sin(t),'#ff601050');
 for(const o of data.flames){
 const a=o.cell%plan.w*32+16+o.mount[0],b=Math.floor(o.cell/plan.w)*32+16+o.mount[1],l=lamps[o.k];
 if(a<X-l.r*2||a>X+900+l.r*2||b<Y-l.r*2||b>Y+560+l.r*2)continue;
 wallLamp(g,oxC+a,oyC+b,o,t);
 light(a,b,l.r*.88+Math.sin(a+t)*3,l.glow)
 }
 for(const p of points)if(!data[p.code]){
 if(p.vault&&p.vault.opened){
 if(p.x<oxC+X-40||p.x>oxC+X+940||p.y<oyC+Y||p.y>oyC+Y+640)continue;
 const rank=Math.max(...p.vault.items.filter(o=>o.n).map(o=>o.r)),color=vaultColors[rank];
 light(p.x-oxC,p.y-oyC-24,61+5*Math.sin(t),color+'78');
 if(z.quality!==0)for(let i=0;i<3+rank;i++){
 const h=(clock*26+i*17)%46;
 g.fillStyle(parseInt(color.slice(1),16),1-h/50).fillRect(p.x+Math.sin(i*14+t*.4)*19,p.y-23-h,3,4)
 }
 }else light(p.x-oxC,p.y-oyC-18,56,'#ffac2926');
 if(p.code==='seal')g.lineStyle(3,0xffcb6c).lineBetween(p.x-10,p.y-38,p.x,p.y-22).lineBetween(p.x,p.y-22,p.x-7,p.y-12)
 }
 // Gotas, murciélagos y partículas de polvo en el área visible.
 for(const [n,r] of plan.rooms.entries()){
 const a=oxC+r.x*32,b=oyC+r.y*32;
 if(a<oxC+X-130||a>oxC+X+1030||b<oyC+Y-140||b>oyC+Y+700)continue;
 const f=(clock+n*.6)%2;
 if(d.level<3){
 if(f<.65)g.fillStyle(0x9bcaff,.85).fillRect(a-48,b-96+Math.floor(f*130),3,6);
 else if(f<1)g.lineStyle(1,0x98baff,1-f).strokeEllipse(a-48,b-10,32*(f-.65),14*(f-.65));
 }else for(let i=0;i<5;i++)g.fillStyle(0xff8729,.7).fillRect(a+i*28-54+Math.sin(t+i)*6,b-((clock*25+i*37)%130),3,3);
 if(n%2&&z.quality!==0){
 const u=a+Math.sin(clock*1.6+n)*94,v=b-77+Math.sin(t)*15;
 g.fillStyle(0x120e20).fillRect(u-4,v,9,8);
 for(const side of [-1,1])g.fillTriangle(u,v+6,u+side*16,v+Math.sin(t*3)*10,u+side*8,v+8);
 }
 }
 if(mode===1||mode===2)g.fillStyle(0xd4b290,.37).fillRect(player.x+Math.sin(t*5)*7,player.y-2,4,3);
 if(!cave.echo||clock>cave.echo){cave.echo=clock+6+Math.random()*7;tone(d.level<3?760:98,.09,'sine',true)}
 mask.refresh();
 const m=ui('forestMap').getContext('2d'),i=Math.floor(x/32),j=Math.floor(y/32);
 m.fillStyle='#110f1d';m.fillRect(0,0,225,140);
 const mx=a=>Math.floor(a*4),my=b=>Math.floor(b*3.86);
 for(let v=j-10;v<=j+10;v++)for(let u=i-10;u<=i+10;u++){
 const k=v*plan.w+u;if(cave.hidden.has(k)||!plan.grid[v]?.[u]||seen.has(k)||Math.hypot(i-u,j-v)>relicSight(z)*(boon(0)?1.4:1)*(vaultAffliction(2)?.65:1)*(lamp?lamp.r/32+1:3.5))continue;
 seen.add(k);data.seen.push(k)
 }
 m.fillStyle='#82664f';for(const k of seen)m.fillRect(mx(k%plan.w),my(Math.floor(k/plan.w)),4,4);
 for(const p of points){
 const a=Math.floor((p.x-oxC)/32),b=Math.floor((p.y-oyC)/32);
 if(p.vault&&seen.has(b*plan.w+a)){
 const x=mx(a)-3,y=my(b)-2;
 m.fillStyle=data.cache?'#aaa4b2':p.vault.opened?'#7cefff':'#ffba44';
 m.fillRect(x,y,10,8);m.fillStyle='#1b1427';
 m.fillRect(x+1,y+2,8,data.cache?5:1);
 if(!data.cache)m.fillRect(x+4,y+2,2,3);
 if(p.vault.opened&&!data.cache){m.fillStyle='white';m.fillRect(x+4,y-4,2,3)}
 continue
 }
 if(data[p.code]||p.code!=='up'&&!seen.has(b*plan.w+a))continue;
 m.fillStyle=p.code==='up'?'#ffce45':p.code==='down'?'#45befa':'#fa843a';m.fillRect(mx(a)-2,my(b)-2,8,8)
 }
 for(const f of cave.features){
 const a=Math.floor((f.x-oxC)/32),b=Math.floor((f.y-oyC-1)/32);
 if(f.locked||f.r.open)continue;
 if(f.barrier?(!seen.has((b+1)*plan.w+a)&&!seen.has((b-1)*plan.w+a)):!seen.has(b*plan.w+a))continue;
 m.drawImage(chamberIcons.get(f.art),mx(a)-4+(f.type==='treasure'?10:0),my(b)-5)
 }
 m.fillStyle='#ff992a';for(const o of data.flames)m.fillRect(mx(o.cell%plan.w),my(Math.floor(o.cell/plan.w)),4,4);
 m.fillStyle='#ff70bc';for(const k of data.pins)m.fillRect(mx(k%plan.w)-1,my(Math.floor(k/plan.w))-1,6,6);
 m.fillStyle='#fff';m.fillRect(mx(i)-1,my(j)-1,6,6);
 const p=nearC();
 if(p&&(!data[p.code]||p.vault&&(!z.relics.found[4]||pendingVaultPlan())))ui('near').textContent='E · '+p.label;
 if(performance.now()>messageUntil)ui('message').textContent=ui('near').textContent.startsWith('Acércate')?'M · Marcar    N · Colocar antorcha    Dorado · Salida':ui('near').textContent
}

function biome(x,y){
 if(x<900&&y<560)return 0;
 return 1+(Math.floor(x/900)+2*Math.floor(y/560)+2)%3
}
function streamWorld(s,plants,place,wildlife){
 for(const k in itemArt)if(/^vault[0-5]_/.test(k))s.textures.addCanvas(k,itemArt[k]);
 baseCount=resources.length;placeInCave=place;doorWalls=s.physics.add.staticGroup();s.physics.add.collider(player,doorWalls);for(let j=0;j<3;j++)s.textures.addCanvas('gateC'+j,cavernArt(j));
 z.recovery??={};z.veins??={};z.oreSpots??={};
 mineFx=s.add.graphics().setDepth(702);
 mineWalls=s.physics.add.staticGroup();s.physics.add.collider(player,mineWalls);
 for(let i=0;i<ores.length;i++)s.textures.addCanvas('vein'+i,itemArt['vein'+i]);
 const cam=s.cameras.main;
 let last='',starterPlaced=false;
 return ()=>{
 const focus=['calling','battle'].includes(shrine.stage)&&arenaInside(shrine,player);
 ui('game-wrap').classList.toggle('duel',focus);
 const cx=focus?shrine.x-450:Math.max(0,Math.round(player.x-450)),cy=focus?shrine.y-350:Math.max(0,Math.round(player.y-280));
 cam.setScroll(cx,cy);worldObjects(false);
 const bounds=[Math.floor(cx/450),Math.floor(cy/280),Math.floor((cx+899)/450),Math.floor((cy+559)/280)];
 const hash=bounds.join(':');if(hash===last)return;last=hash;
 const visible=new Set();
 if(!starterPlaced){
  starterPlaced=true;
  for(const fixed of [[490,307,0,1],[287,336,1,0],[670,340,2,0]])addVein(s,place,0,0,0,null,fixed)
 }
 for(let a=bounds[0];a<=bounds[2];a++)for(let b=bounds[1];b<=bounds[3];b++){
 if(a<2&&b<2)continue;
 const id=a+','+b;visible.add(id);if(zones.has(id))continue;
 const x=a*450,y=b*280,kind=biome(x,y),key='land'+id;
 let seed=(Math.imul(a+1,73856093)^Math.imul(b+1,19349663))>>>0;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const land=s.textures.createCanvas(key,450,280),ctx=land.context;
 const colors=['#74c83b','#a9c957','#499764','#979f78'];
 ctx.fillStyle=colors[kind];ctx.fillRect(0,0,450,280);
 // Dither the boundary with the same deterministic noise on both visits.
 for(let u=0;u<450;u+=4)for(let v=0;v<280;v+=4){
 if(u>=100&&v>=90)continue;
 const edgeX=62+24*Math.sin((y+v)/43),edgeY=52+21*Math.cos((x+u)/55);
 const tx=x>0&&u<edgeX+rand()*38-19?x-1:x,ty=y>0&&v<edgeY+rand()*34-17?y-1:y;
 const neighbor=biome(tx,ty);
 if(neighbor!==kind){ctx.fillStyle=colors[neighbor];ctx.fillRect(u,v,4,4)}
 }
 for(let i=0;i<1500;i++){
 const u=Math.floor(rand()*225)*2,v=Math.floor(rand()*140)*2;
 ctx.fillStyle=i%3?'#16342930':'#fff19c43';ctx.fillRect(u,v,4+i%4*2,2);ctx.fillRect(u+2,v-2,2,2);
 if(!(i%31))ctx.drawImage(s.textures.get(kind===1&&i%2?'flowers':'grass').getSourceImage(),u,v,20,14)
 }
 land.refresh();const ground=s.add.image(x,y,key).setOrigin(0).setDepth(-3);
 const members=[];surfaceDoors(s,a,b);
 const choices=['', ['fruit','bush','bush','tree','rock'],['tree','tree','mushroom','tree','bush'],['rock','tree','rock','rock','bush']];
 for(let i=0;i<12;i++){
 const px=x+31+i%4*112+Math.floor(rand()*54),py=y+38+Math.floor(i/4)*92+Math.floor(rand()*53);
 const type=choices[kind][Math.floor(rand()*5)],scale=.46+rand()*.14;
 if(kind===1&&rand()<.24||px<210&&py>426+px*.42&&py<625)continue;
 if(protectedDoor({x:px-28,y:py-78,w:56,h:86}))continue;
 if(reserved(shrine,{x:px-35,y:py-85,w:70,h:95}))continue;
 place(type==='fruit'?'oak':type==='mushroom'?'loot-mushroom':type,px,py,type==='mushroom'?2.6:scale,type);
 const r=resources.at(-1);r.uid=id+':'+i;members.push(r);
 if(kind===2&&type==='tree')r.container.getAt(1).setTint(0x8ce4d5);
 r.left=Math.max(0,(z.recovery[r.uid]||0)-clock);r.active=!r.left;grow(r)
 }
 addVein(s,place,a,b,kind,members);
 zones.set(id,{ground,members,key,x,y});wildlife.enter(a,b,kind)
 }
 for(const [id,q] of zones){
 if(visible.has(id))continue;
 if(q.members.some(r=>r===action||r.shaking)){last='';continue}
 for(const r of q.members){
 const i=plants.findIndex(p=>p.obj===r.container);if(i>=0)plants.splice(i,1);
 r.wall?.destroy();resources.splice(resources.indexOf(r),1);r.container.destroy()
 }
 const gate=doors.get(id);if(gate){gate.image.destroy();gate.wall.destroy();doors.delete(id)}
 wildlife.leave(id);q.ground.destroy();s.textures.remove(q.key);zones.delete(id);last=''
 }
 for(const k in z.recovery)if(z.recovery[k]<=clock)delete z.recovery[k]
 }
}
function climate(s){
 const moon=document.createElement('canvas');moon.width=moon.height=20;
 const m=moon.getContext('2d');for(let y=0;y<20;y++)for(let x=0;x<20;x++){
 const d=Math.hypot(x-9,y-10),e=Math.hypot(x-13,y-6);
 if(d<9&&e>7){m.fillStyle=d>7.7||e<8?'#859aca':'#fff5be';m.fillRect(x,y,1,1)}
 }
 document.documentElement.style.setProperty('--px-moon','url('+moon.toDataURL()+')');
 const tex=s.textures.createCanvas('weather',450,280),c=tex.context;
 s.add.image(0,0,'weather').setOrigin(0).setScrollFactor(0).setScale(2).setDepth(580);
 const spots=Array.from({length:170},()=>[Math.random()*450,Math.random()*280,Math.random()*6.28]);
 let prev=-1;
 return (force=false)=>{
 if(!force&&clock-prev<.066)return;prev=clock;
 const hour=(clock+settings.startMinute)%1440/60,phase=(hour-6)*Math.PI/12;
 const day=Math.sin(phase),dusk=Math.max(0,1-Math.abs(day)*3);
 night=Phaser.Math.Clamp(.5-day*2.8,0,1);
 const weather=weatherAt(clock);
 const fade=Math.min(1,clock%125/10,(125-clock%125)/10);
 const wet=weather>=2?fade*(weather===3?1:.57):0;
 const thunder=weather===3?Math.max(0,1-(clock%18)/3)*fade:0;
 const cam=s.cameras.main,dx=cam.scrollX,dy=cam.scrollY;
 const label=regions[biome(player.x,player.y)]+' · '+climates[weather];
 if(ui('biome').textContent!==label)ui('biome').textContent=label;ui('radar').title='La flecha dorada señala la fogata inicial';
 if(audioCtx){windMix??=soundscape();windMix.paused=false;windMix(wet,thunder)}
 for(const r of resources){
 if(r.x<dx-70||r.x>dx+970||r.y<dy-10||r.y>dy+720)continue;
 const shadow=r.container.getAt(0);
 shadow.x=Math.round(Math.cos(phase)*15);shadow.scaleX=1+Math.abs(Math.cos(phase))*.5;
 shadow.alpha=.42-.24*night-.1*wet
 }
 c.clearRect(0,0,450,280);
 function veil(color,alpha){c.globalAlpha=alpha;c.fillStyle=color;c.fillRect(0,0,450,280);c.globalAlpha=1}
 function light(x,y,r,col){
 if(x< -r||x>450+r||y< -r||y>280+r)return;
 const grad=c.createRadialGradient(x,y,1,x,y,r);grad.addColorStop(0,col);grad.addColorStop(1,'transparent');c.fillStyle=grad;c.fillRect(x-r,y-r,r*2,r*2)}
 veil('#ff9736',.39*dusk);veil('#192438',wet*.37);veil('#0b123c',night*.73);
 const fires=[{x:653,y:141},...localSites.filter(o=>o.k==='fire')];
 c.globalCompositeOperation='destination-out';
 for(const p of Object.values(z.bonds))if(p.tame&&p.id==='ember'&&p.order==='follow'&&distanceTo(p)<200)
  light((p.x-dx)/2,(p.y-dy)/2-10,80,'#ffffffdf');
 light((player.x-dx)/2,(player.y-dy)/2-12,z.lit?(lamps[worn(z,5)?.k]?.r||118)*.86:47,'#ffffffdc');
 for(const f of fires)light((f.x-dx)/2,(f.y-dy)/2-10,61,'white');
 for(const f of localSites)if(hotWork(f.k)&&f.work?.heat>0)light((f.x-dx)/2,(f.y-dy)/2-10,40+22*f.work.level,'#fff2e1');
 c.globalCompositeOperation='lighter';
 for(const f of fires)light((f.x-dx)/2,(f.y-dy)/2-10,45+Math.sin(clock*9)*3,night>.4?'#ff9226bf':'#ff9d2638');
 if(weather===0)for(let i=0;i<6;i++){
 const x=i*96+Math.sin(clock*.28+i)*7;
 c.globalAlpha=(1-night)*.048;c.fillStyle='#fff292';c.beginPath();c.moveTo(x,0);c.lineTo(x+30,0);c.lineTo(x-105,210);c.lineTo(x-156,210);c.fill()
 }
 if(weather===1){
 c.globalAlpha=fade*.16;
 for(let i=0;i<16;i++)light((i*117+clock*6)%650-100,140+110*Math.cos(i*5),115,'#d9efff')
 }
 for(let i=0;i<spots.length;i++){
 const [x,y,p]=spots[i];
 if(wet>0){
 const u=(x+450-clock*45%450)%450,v=(y+clock*(155+p*13))%280;
 c.globalAlpha=.55*wet;c.fillStyle='#bcdff7';c.fillRect(u,v,1,4);c.fillRect(u-1,v+4,1,3)
 }else if(i<48){
 c.globalAlpha=Math.max(0,Math.sin(clock*1.6+p))*.8;
 const u=Math.round(x+Math.sin(clock*.63+p)*8),v=Math.round(y+Math.cos(clock+p)*5);
 if(night>.5)light(u,v,5,'#bbff4888');
 c.fillStyle=night>.5?'#eaff72':'#fff9ba';c.fillRect(u,v,2,1)
 }}
 c.globalAlpha=1;c.globalCompositeOperation='source-over';tex.refresh()
 }
}

const depthFor=y=>y<=560?y:560+18*(1-560/y);
let natureTick;
function environment(scene,plants,ground){
 const water=scene.add.graphics(),flame=scene.add.graphics().setDepth(141.5);
 const glow=scene.add.ellipse(652,115,100,68,0xff9820,.16).setDepth(141.1).setBlendMode(Phaser.BlendModes.ADD);
 const shore=[];
 for(let x=0;x<190;x+=3){
  const column=ground.getImageData(x,450,1,110).data;
  for(let i=0;i<110;i++){
   if(column[i*4+2]>175&&column[i*4]<120){shore.push([x,450+i]);break}
  }
 }
 let ms=0,prev=-1;
 const {sin,cos,round}=Math;
 return delta=>{
  ms+=delta;
  const frame=Math.floor(ms/75);
  if(frame===prev)return;
  prev=frame;
  const t=frame*.075;
  for(const p of plants){
   if(!p.obj.active||Math.abs(p.x-player.x)>960||Math.abs(p.y-player.y)>650)continue;
   const wave=sin(t*2.3-p.x*.014+p.y*.008),gust=.58+.42*sin(t*1.34-p.x*.01);
   const breeze=wave*gust+.19*sin(t*5+p.y);
   if(!p.leaves){p.obj.rotation=breeze*.19;continue}
   p.shadow.rotation=breeze*.06;
   p.shadow.scaleY=1+.07*breeze;
   const l=p.leaves.clear(),crown=p.obj.getAt(1);
   if(crown.texture.key==='zsTree'){
    const id=String(z.reduceFX||z.quality===0?0:zsFrame('tree',ms+p.x*5+p.y*3));
    if(crown.frame.name!==id)crown.setFrame(id);
    continue
   }
   for(let j=0;j<8;j++){
    const a=j*2.4,dx=cos(a)*p.w*.25,dy=sin(a)*p.h*.16;
    const x=round(dx+breeze*3),y=round(-p.h*.61+dy+sin(a+t*3)*1.5);
    l.fillStyle(j%2?0x173f32:0x235b36,.66).fillRect(x-2,y+2,6,3);
    l.fillStyle(j%2?0x7dcf24:0x4aa628,.92).fillRect(x,y,5,3).fillRect(x+round(2*breeze),y-2,3,2)
   }
  }
  water.clear();
  for(const [x,y] of shore){
   const crest=sin(3*t+x*.065),v=y+4+round(crest*3);
   water.fillStyle(0x64deff,.58).fillRect(x,v,4,2);
   if(crest>.25)water.fillStyle(0xeaffff,.88).fillRect(x,v,4,1);
   for(let k=1;k<6;k++){
    const u=v+k*14+round(3*sin(x*.1+k+t));
    if(sin(x*.17+2*t+k*9)>.45)water.fillStyle(0x87e6ff,.65).fillRect(x,u,4,2)
   }
  }
  flame.clear();
  const flicker=sin(t*15)+.6*cos(t*23);
  glow.alpha=.15+.04*flicker;
  // Overlapping rising tongues and a white-hot centre.
  for(let i=0;i<4;i++){
   const h=round([18,13,12,8][i]+flicker+2*sin(i*3+t*10));
   for(let j=0;j<h;j++){
    const w=Math.max(1,round((8-i*1.7)*(1-j/h)**.65));
    const x=round(652+sin(j*.34-t*9)*j*.19+cos(t*5)*j*.13);
    flame.fillStyle([0xd4480a,0xff8f08,0xffd636,0xfffee0][i]).fillRect(x-w,117-j*2,w*2,2)
   }
  }
  for(let j=0;j<16;j++){
   const smoke=j>9,u=(t*(smoke?.51:.94)+j*.38197)%1;
   const x=round(652+sin(j*4+u*5)*7+u*(10+sin(t*2)*5)),y=round(100-u*66);
   const size=smoke?round(4+u*7):2;
   flame.fillStyle(smoke?0xdad6bd:j%2?0xffed85:0xff9a19,(1-u)*(smoke?.48:1)).fillRect(x,y,size,size)
  }
 }
}

function create(){
 const plants=[];
 const s=this, atlas=s.textures.get('atlas').getSourceImage();
 // Isolate each sprite by removing the grass connected to the outer edge.
 function sprite(name,x,y,w,h){
  const t=s.textures.createCanvas(name,w,h),ctx=t.context;
  ctx.drawImage(atlas,x,y,w,h,0,0,w,h);
  const pixels=ctx.getImageData(0,0,w,h),d=pixels.data,queue=[];
  function visit(i){
   const k=i*4,r=d[k],g=d[k+1],b=d[k+2];
   if(d[k+3] && g>r*1.04 && g>b*1.12 && g>139 && r>48){d[k+3]=0;queue.push(i)}
  }
  for(let i=0;i<w*h;i++)if(i<w||i>=w*(h-1)||i%w===0||i%w===w-1)visit(i);
  while(queue.length){const i=queue.pop();visit(i-w);visit(i+w);if(i%w)visit(i-1);if(i%w<w-1)visit(i+1)}
  ctx.putImageData(pixels,0,0);
  if(name==='fence'){
   // Keep the rails behind the flame and trim grass below the posts.
   ctx.drawImage(atlas,1038,64,20,21,172,42,20,21);
   ctx.clearRect(0,66,w,2);ctx.clearRect(0,0,w,3);ctx.clearRect(164,0,65,9)
  }
  if(name==='campfire'){
   ctx.globalCompositeOperation='destination-in';
   ctx.beginPath();
   for(const [u,v] of [[1068,66],[1076,72],[1084,88],[1100,101],[1114,123],[1108,141],[1090,153],[1065,156],[1041,152],[1025,136],[1026,118],[1039,102],[1057,88]])ctx.lineTo(u-x,v-y);
   ctx.closePath();ctx.fill()
  }
  t.refresh()
 }
 bakeHero(s,z.look);installPilot(s);
 sprite('tree',839,104,176,199);
 sprite('oak',291,269,159,188);
 sprite('bush',605,115,101,91);
 for(const k of Object.keys(foods))s.textures.addCanvas('loot-'+k,itemArt[k]);
 const bare=s.textures.createCanvas('bare',101,91);bare.context.drawImage(s.textures.get('bush').getSourceImage(),0,0);
 const pix=bare.context.getImageData(0,0,101,91);
 for(let i=0;i<pix.data.length;i+=4){const p=pix.data;if(p[i]>p[i+1]*1.15){p[i+1]=Math.floor(p[i]*.66);p[i]=Math.floor(p[i]*.32);p[i+2]=34}}
 bare.context.putImageData(pix,0,0);bare.refresh();
 sprite('rock',384,118,103,78);
 sprite('flowers',466,373,89,68);
 sprite('grass',955,320,93,65);
 sprite('fence',887,22,297,68);
 sprite('campfire',1024,65,92,94);
 let seed=921;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const ground=s.textures.createCanvas('meadow',900,560),g=ground.context;
 g.fillStyle='#74c83b';g.fillRect(0,0,900,560);
 for(let i=0;i<5100;i++){
  const x=Math.floor(random()*450)*2,y=Math.floor(random()*280)*2;
  g.fillStyle=['#58b83c','#93d936','#65bf39','#44a641','#a7e636'][i%5];
  for(let j=0;j<4;j++)g.fillRect(x+2*Math.floor(random()*6),y+2*Math.floor(random()*4),2,2+2*(j%2))
 }
 g.save();g.beginPath();g.moveTo(0,451);g.lineTo(85,472);g.lineTo(183,524);g.lineTo(211,560);g.lineTo(0,560);g.clip();g.drawImage(atlas,0,440,300,171,0,440,211,120);g.restore();
 dressCamp(s,g);ground.refresh();s.add.image(0,0,'meadow').setOrigin(0);
 for(let i=0;i<53;i++){
  const x=random()*900,y=random()*440;
  const obj=s.add.image(x,y,i%7?'grass':'flowers').setScale(.29+random()*.19).setOrigin(.5,1);
  obj.y+=obj.displayHeight/2;
  plants.push({obj,x,y})
 }
 function place(key,x,y,scale,type){
  const c=s.add.container(x,y).setDepth(depthFor(y));
  c.add([s.add.ellipse(0,-3,s.textures.get(key).getSourceImage().width*scale*.84,13,0x104b32,.42),s.add.image(0,0,key).setOrigin(.5,1).setScale(scale)]);
  if(type==='tree')c.getAt(1).setTexture('zsTree','0').setScale(1).setOrigin(.5,1);
  if(type==='tree'||type==='bush'){
   const leaves=s.add.graphics(),img=c.getAt(1);
   c.add(leaves);
   plants.push({obj:c,x,y,leaves,shadow:c.getAt(0),w:img.displayWidth,h:img.displayHeight})
  }
  if(type){
   const r={x,y,type,container:c,active:true,left:0};
   if(type==='tree'){
    r.remains=s.add.graphics().setVisible(false);
    r.remains.fillStyle(0x281724).fillRect(-15,-16,30,16).fillStyle(0x904220).fillRect(-13,-14,26,12).fillStyle(0xe19743).fillEllipse(0,-14,27,9).fillStyle(0xb56427).fillEllipse(0,-14,14,5);
    c.add(r.remains)
   }
   if(type==='fruit')r.fruits=[[-20,-54],[14,-65],[3,-44],[-12,-75]].map(([dx,dy])=>{const img=s.add.image(dx,dy,'loot-apple');c.add(img);return img});
   resources.push(r)
  }
 }
 // Sort each object by its own base, not the combined atlas rectangle.
 place('fence',628,91,.72);
 place('campfire',652.96,141,.72);
 const groups={
 tree:[[55,208],[191,138],[349,177],[493,157],[815,156],[726,262],[229,291],[65,390],[357,437],[595,381],[854,424],[184,536],[503,542],[710,531]],
 bush:[[118,222],[263,155],[533,224],[847,273],[344,311],[486,399],[233,436],[775,367],[93,460]],
 rock:[[121,108],[403,211],[618,271],[140,334],[698,408],[414,497],[824,521],[737,132]]};
 for(const [type,points] of Object.entries(groups))points.forEach(([x,y],i)=>place(type==='tree'&&i%2?'oak':type,x,y,.48+random()*.19,type));
 for(const [x,y] of [[312,204],[596,221],[790,398],[149,474]])place('oak',x,y,.59,'fruit');
 for(const [x,y] of [[449,360],[550,295],[297,390],[775,187],[106,287],[636,485]])place('loot-mushroom',x,y,2.6,'mushroom');
 natureTick=environment(s,plants,g);
 player=s.add.container(settings.spawn.x,settings.spawn.y).setDepth(281);
 player.add(s.add.image(0,0,'zsHero','84').setOrigin(.5,zsHeroSpec.y/zsHeroSpec.size).setScale(zsHeroSpec.scale));
 s.physics.add.existing(player);player.body.setSize(zsHeroSpec.width,zsHeroSpec.depth,false).setOffset(-zsHeroSpec.width/2,-zsHeroSpec.depth);player.body.setCollideWorldBounds(true);
 indexStructures();
 wildlife=createFauna(s,entities,faunaState,depthFor,(x,y)=>{
  if(reserved(shrine,{x,y,w:1,h:1})&&(arenaInside(shrine,{x,y})||blocks.some(b=>Math.abs(x-b.x)<b.w/2&&Math.abs(y-b.y)<b.h/2)))return true;
  if(segmentBlocked(solidIndex,{x,y},{x,y},4))return true;
  if(x<210&&y>450+x*.51&&y<565)return true;
  if(resources.some(r=>r.active&&Math.abs(r.x-x)<(r.type==="tree"?31:18)&&y>r.y-(r.type==="tree"?64:12)&&y<r.y+12))return true;
  return siteIndex(x-50,y-50,x+50,y+50).some(site=>{
   const b=footprint(site);
   return x>b.x-10&&x<b.x+b.w+10&&y>b.y-6&&y<b.y+b.h+6;
  });
 },z.bonds??={},clock);
 s.physics.world.setBounds(16,68,9000000,5600000);
 followWorld=streamWorld(s,plants,place,wildlife);skyTick=climate(s);
 keys=s.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,E,I,C,ESC,SHIFT');
 s.input.keyboard.on('keydown-E',e=>{if(!e.repeat&&!oreCue())gather()});s.input.keyboard.on('keydown-I',openInventory);s.input.keyboard.on('keydown-C',openCraft);s.input.keyboard.on('keydown-ESC',()=>frontMenu?undefined:cast?cancelCast242():action&&!action.hit&&!inMenu()&&ui('side').hidden?cancelAction242():!ui('side').hidden?drawer(false):ui('radar').classList.contains('large')?ui('radar').classList.remove('large'):placing?cancelPlace():document.getElementById('modal').style.display==='flex'?closeModal():openPause());
 waterFX=s.add.graphics().setDepth(570);start3(s);setupSurvival();setupDebug(s,()=>({player,entities,sites:localSites,farm:localFarm,farmBox,footprint,zones,slot:saves?.id}));if(hp)clearSavedPosition();followWorld();skyTick(true);lastHUD="";paint();updateMap(0);if(hp){
 if(z.underground){const u=z.underground,d=[...doors.values()].find(o=>o.id===u.d?.id);if(d)caveTravel(d,u.floor===1?1:0,u);else z.underground=null}
 let fresh=zsCamp;try{if(!zsCamp){fresh=sessionStorage.getItem('zirionNew')==='1';sessionStorage.removeItem('zirionNew')}}catch{}
 if(!fresh||storageError)titleScreen();else started=true
 }else started=true;say(zsCamp?'WASD · Mover   L · Esquiva   F · Comer   E · Usar   Esc · Pausa':'E · Interactuar   I · Mochila   F · Comer');
}
function inMenu(){return document.getElementById('modal').style.display==='flex'}
function shrineHint(){
 if(!nearAltar(shrine,player))return '';
 return {quiet:'E · Despertar al Guardián',calling:'Las runas se encienden…',battle:'Guardián de la Brasa',reward:'E · Abrir cofre de la Primera Llama',claimed:'E · Reinvocar al Guardián'}[shrine.stage];
}
function rankMenu(i=shrine.rank){
 const r=ranks[i],max=nextHealth(shrine,i),again=shrine.stage==='claimed';
 const options=ranks.map((rank,n)=>B('<b style="color:'+rank.color+'">'+rank.name+'</b><small>'+nextHealth(shrine,n)+' de vida</small><small>Victorias · '+shrine.wins[n]+'</small>',()=>rankMenu(n),n===i?'rank picked':'rank')).join('');
 page('GUARDIÁN DE LA BRASA',
  '<div class="ranks">'+options+'</div><section class="rankInfo"><b>'+r.name+' · '+max+' de vida</b><p>Furia al llegar a '+max/2+' · '+(max===r.base*2?'Vida máxima alcanzada':'+'+r.step+' de vida por victoria hasta '+r.base*2)+'</p>'+
  icon('cinderShard')+' '+r.loot+' fragmentos de Ascua'+(again?'':' · 1 Corazón de la Llama · 60 PC')+'</section>'+
  '<p>Cada dificultad progresa por separado. Si sales o caes, el Guardián recupera su vida. Puedes intentarlo de nuevo gratis.</p>'+
  (shrine.legacyWins?'<p>Victorias anteriores sin dificultad · '+shrine.legacyWins+'</p>':'')+
  B(again?'Reinvocar al Guardián':'Despertar al Guardián',()=>{
   if(!nearAltar(shrine,player)||!summonRank(z,i))return;
   chant=0;closeModal();save(true);
  },'green')+B('Volver',closeModal));
}
function altar(){
 if(['claimed','quiet'].includes(shrine.stage))return rankMenu();
 if(changeStage(shrine,'reward','claimed')){
  ruins?.open(clock);const loot=altarLoot(shrine,foes.warden[7]);grant(loot);
  say('Cofre abierto · '+farmCost(loot));notify('E · Ya puedes reinvocar al Guardián');
 }else say(shrineHint());
}
function shrineTick(dt){
 const s=shrine,cam=scene.cameras.main;
 if((s.stage==='battle'||s.stage==='calling')&&(!hp||!arenaInside(s,player))){
  retreat(z);chant=0;save(true);
  if(hp)say('El Guardián recuperó su vida · Vuelve al altar');
 }
 if(!reserved(s,{x:cam.scrollX,y:cam.scrollY,w:900,h:560})){
  ruins?.destroy();ruins=null;return;
 }
 ruins??=shrineArt(scene,s);
 if(!s.found&&started){s.found=true;notify('Descubriste el Santuario de la Primera Llama');save(true)}
 if(s.stage==='calling'){
  chant+=dt;
  if(chant>=2.4){changeStage(s,'calling','battle');save(true)}
 }
 ruins.tick(clock,s.stage==='calling'?chant/2.4:1,s.stage==='battle'&&z.combat.life.warden<=s.maximum/2);
}
function gather(force=null,perfect=false){
 if(cast||action||meal||placing||inMenu()||!hp||swing||guarding||roll)return;
 const portal=cave?nearC():atDoor();
 if(!force&&(nearestPack()>=0||z.floor.some(a=>a.caveId===cave?.id&&distanceTo(a)<52)))return pickupAtGate();
 if(portal&&!force&&(!cave?.data[portal.code]||portal.vault&&(!z.relics.found[4]||pendingVaultPlan()))){if(cave)return caveAct(portal);if(performance.now()>=changeLock){const {x,y,seed,id,level}=portal;return caveTravel({x,y,seed,id,level})}return}
 if(nearAltar(shrine,player))return altar();
 const site=nearestSite();
 if(site){interact(site);return}
 if(fireDistance()<=66){interact({k:'fire',fixed:true});return}
 let target=null,dist=60;resources.forEach(r=>{if(!r.active)return;const d=veinDistance(r);if(d<dist){dist=d;target=r}});if(force?.active&&veinDistance(force)<60)target=force;if(!target&&!cave){
 const shovel=[worn(z,4),hotItem()].find(o=>o?.life&&infoTool(o.k)?.f==='shovel');
 if(shovel)target={type:'dig',x:player.x,y:player.y,active:true,shovel}
 }
 if(!target&&cave)return say('Acércate a una veta, cofre o escalera');
 if(!target){say('No hay recursos cerca. Acércate a un árbol, roca o arbusto.');return}
 facing=direction(target.x-player.x,target.y-player.y);
 const pick=target.shovel||chooseTool(target),k=pick?.k;target.using=pick;
 if(target.type==='vein'){
  if(!pick){
   hold=null;
   const label='Necesitas un pico de '+ores[target.ore][6];
   const tip=scene.add.text(target.x,target.y-65,label,{fontFamily:'monospace',fontSize:'13px',color:'#ffda74',stroke:'#20121b',strokeThickness:4}).setOrigin(.5).setDepth(710);
   scene.time.delayedCall(1600,()=>tip.destroy());return say(label)
  }
  target.pick=pick;target.perfect=perfect;target.queued=0;target.start=Infinity
 }
 handTool=k||'';
 mode=infoTool(k)?.f==='axe'?4:infoTool(k)?.f==='pickaxe'?5:3;
 repeating241=!!stowing241&&handTool===stowing241.item;
 action=target;hold=target;target.hit=false;job242=toolPose242(target);
 elapsed=0;
}
// Drops travel independently of the player. The scene clock stops in menus.

function collect(target,k,oreDrops=null){
 if(!target.active)return;
 target.active=false;target.left=oreDrops?900+target.tier*300:cycles[target.type];if(target.uid)z.recovery[target.uid]=clock+target.left;target.shaking=true;
 spend(mode===4?1:mode===5?1.5:target.type==='tree'?2:target.type==='rock'?3:.5);
 const {type,x,y,container}=target, scene=container.scene;
 const items=oreDrops|| (type==='tree'?{wood:k==="saxe"?5:k==="axe"?3:1,...(Math.random()<.5?{wax:1}:{})}:type==='rock'?{stone:k==="spick"?5:k==="pickaxe"?3:1}:type==='fruit'?{apple:1}:type==='mushroom'?{mushroom:1}:{berries:k==="sickle"?2:1,fiber:k==="sickle"?4:k==="knife"?2:1,...(Math.random()<.3?{seed:1}:{})});
 const meta=infoTool(k);
 if(meta&&!oreDrops){
  const {f,t}=meta;
  if(type==='tree'||type==='rock')items[type==='tree'?'wood':'stone']=t?5+Math.floor(t/2):3;
  if(type==='bush'){items.fiber=(f==='sickle'?4:2)+Math.floor(t/2);items.berries=f==='knife'?1+t:2}
  if(t===4&&Math.random()<.1)items[Object.keys(items)[0]]++
 }
 if(type==='bush'&&Math.random()<.35)items.worm=1;for(const [key,n] of Object.entries(items))track(key,n);tone(610);run.total+=Object.values(items).reduce((sum,n)=>sum+n,0);
 
 const colors=oreDrops?ores[target.ore].slice(3,6).map(c=>parseInt(c.slice(1),16)):type==='tree'?[0x854525,0xe39137,0xffcd76,0x8bc72c]:type==='rock'?[0x444057,0x817d94,0xe2dfce]:[0x226340,0x86d431,0xf62f43];
 const dust=scene.add.graphics().setDepth(602);
 const bits=Array.from({length:rich242()?([6,12,18][z.quality]||12):0},(_,i)=>{
  const angle=i*2.4;
  return {vx:Math.cos(angle)*(38+Math.random()*82),vy:65+Math.random()*98,
    color:colors[i%colors.length],w:3+i%5,h:2+i%3}
 });
 const list=Object.entries(items).flatMap(([key,n])=>Array(oreDrops?Math.min(5,n):n).fill(key));
 const drops=list.map((k,i)=>{
  const name='loot-'+k;
  if(!scene.textures.exists(name))scene.textures.addCanvas(name,itemArt[k]);
  const spot=(i-(list.length-1)/2);
  return {img:scene.add.image(x,y,name).setDisplaySize(25,25).setDepth(604).setVisible(false),
   shadow:scene.add.ellipse(x,y,20,6,0x182b1c,.42).setDepth(601).setVisible(false),
   dx:spot*27,dy:10+Math.abs(spot)*8,height:32+i*6}
 });
 impacts.push({target,items,dust,bits,drops,age:0});
 save()
}
function releaseEffect(e){
 e.dust.destroy();
 for(const p of e.drops){p.img.destroy();p.shadow.destroy()}
 if(e.target.shaking){e.target.shaking=false;grow(e.target)}
}
function animateHarvest(delta){
 for(let i=impacts.length-1;i>=0;i--){
  const e=impacts[i],{target:{x,y,type,container},dust,bits,drops,items}=e;
  const t=(e.age+=delta)/1000;
  if(t<.21){
   const kick=rich242()?Math.sin(t*64)*(1-t/.21):0;
   container.x=x+kick*(type==='rock'?3:6);
   container.rotation=kick*(type==='tree'?.09:.045);
   container.alpha=Math.min(1,(.21-t)/.08)
  }else if(e.target.shaking){e.target.shaking=false;grow(e.target)}
  dust.clear();
  if(t<.13&&rich242()){
   for(let j=0;j<8;j++){
    const a=j*Math.PI/4,r=6+t*118;
    dust.lineStyle(3,0xfff4a0,1-t/.13).lineBetween(x+Math.cos(a)*r,y-18+Math.sin(a)*r,x+Math.cos(a)*(r+7),y-18+Math.sin(a)*(r+7))
   }
  }
  for(const b of bits){
   const u=x+b.vx*t,v=y-18-b.vy*t+305*t*t;
   if(v>y+2)continue;
   const w=type==='tree'?b.w:4;
   dust.fillStyle(0x241926,.89).fillRect(u-1,v-1,w+2,b.h+2);
   dust.fillStyle(b.color).fillRect(u,v,w,b.h)
  }
  if(t<.12)continue;
  for(const p of drops){
   const a=Math.min(1,(t-.12)/.4),bounce=Math.max(0,Math.min(1,(t-.52)/.16));
   const h=(1-a)*18+4*p.height*a*(1-a)+32*bounce*(1-bounce);
   const px=x+p.dx*a,py=y+p.dy*a;
   const pull=Math.min(1,Math.max(0,(t-.76)/.28))**2;
   p.shadow.setVisible(true).setPosition(px,py).setAlpha(.42*(1-pull)).setScale(1-h/100);
   p.img.setVisible(true).setPosition(px+(player.x-px)*pull,py-12-h+(player.y-14-py)*pull-12*Math.sin(Math.PI*pull))
      .setRotation((1-a)*p.dx*.045).setDisplaySize(25-11*pull,25-11*pull)
  }
  if(t>=1.04){
   impacts.splice(i,1);
   for(const [k,n] of Object.entries(items))bag[k]+=n;
   say(Object.entries(items).map(([k,n])=>'+'+n+' '+names[k]).join(' · '));
   releaseEffect(e);renderBag();receive(items);
   if(z.slots.length===45){
    const free=z.slots.filter(o=>!o).length;
    notify((free<=4?'Mochila casi llena · ':'Expedición · ')+(free?free+' espacios libres':'Sin espacio'))
   }
   save()
  }
 }
}
function update(time,delta){
 if(player&&ready&&!document.hidden&&station241)siteTick241(Math.min(delta,100));
 if(player&&ready&&cave)caveFrame();
 if(player&&ready&&!cave){
  const bank=450+player.x*.51;
  if(player.x<210&&player.y>bank&&player.y<565){
   if(player.body.prev.y+10>=565)player.body.reset(player.x,565);
   else if(player.body.prev.x+9>=210)player.body.reset(210,player.y);
   else player.body.reset(player.x,bank)
  }
  // Keep the foot anchor on the front edge even after a long physics step.
  if(Math.abs(player.x-shrine.x)<114&&player.y>=shrine.y-150&&player.y<shrine.y-120){
   player.body.reset(player.x,shrine.y-120);
  }
  followWorld();updateMap(time);if(!document.hidden)zsAnimateSites(Math.min(delta,100))
 }
 if(!player)return;
 if(hp&&!document.hidden&&(!inMenu()||workPanel)&&ui('side').hidden){
  const dtWork=Math.min(delta,100)/1000;runWork(dtWork);workVisual(dtWork)
 }
 if(dying){
  if(windMix&&!windMix.paused){windMix(null);windMix.paused=true}
  if(document.hidden)return;
  dying+=Math.min(delta,100);
  drawFall241(dying);
  if(dying>1200){dying=0;dropMarkers();deathMenu()}
  return
 }
 if(placing?.farm&&!inMenu()&&hp){player.body.setVelocity(0,0);placeTime();return}
 if(!ui('side').hidden||inMenu()||document.hidden||!hp){player.body.setVelocity(0,0);if(windMix&&!windMix.paused){windMix(null);windMix.paused=true}return}
 if(!cave){
 farmTimer+=Math.min(delta,80)/1000;
 if(farmTimer>=1){ranchTick(pasture,Object.values(z.bonds).filter(a=>stage(a,clock)===2),1);farmTimer-=1}
 wildlife.environment({resources,player,time:clock,penAt:pasture.at,blockedPath:(a,b)=>segmentBlocked(solidIndex,a,b,4),hour:(clock+settings.startMinute)%1440/60,
  storm:weatherAt(clock)===3,running:mode===2,noise:impactNoise?.until>clock?impactNoise:null},Math.min(delta,80)/1000);
 shrineTick(Math.min(delta,80)/1000);battleTick(Math.min(delta,80)/1000);if(!hp)return;
 fieldTick(Math.min(delta,100)/1000);
 entities.tick(delta,player.scene.cameras.main,player);skyTick()}delta=Math.min(delta,100);tick3(delta/1000);
 mineVisuals();if(!cave)natureTick(delta);animateHarvest(delta);seasons(delta/1000);surroundings(delta/1000);if(!hp)return;
 tickFishing(delta/1000);if(cast||inMenu()){player.body.setVelocity(0,0);step(delta/1000,false,false);return}
 if(meal){player.body.setVelocity(0,0);chew(delta);step(delta/1000,false,false);return}
 elapsed+=delta*(action?.type==='vein'&&worn(z,9)?.k==='digGloves'?1.08:1)*(action?1+(infoTool(handTool)?.speed||0)/100:1);
 let vx=0,vy=0;
 if(action){
  // Un solo impacto por acción. La entrega se anima por separado.
  if(elapsed>=zsContact(mode)&&action.active&&!action.hit){action.hit=true;strike(action)}
  if(elapsed>=zsEnd(mode)){const finished=action;action=job242=null;
   if(handTool&&itemReady(handTool)&&worn(z,4)?.k!==handTool){
    stowing241={item:handTool,dir:zsDirection,age:0}
   }
   if(finished.queued&&finished.active)gather(finished,finished.queued===2);
   else if(hold&&keys.E.isDown)gather()}
 }
 if(!action){
  vx=Number(keys.D.isDown||keys.RIGHT.isDown)-Number(keys.A.isDown||keys.LEFT.isDown);
  vy=Number(keys.S.isDown||keys.DOWN.isDown)-Number(keys.W.isDown||keys.UP.isDown);
  const next=vx||vy?(keys.SHIFT.isDown&&food>20?2:1):0;
  if(mode!==next){mode=next;elapsed=0}
  if(!swing)facing=direction(vx,vy)
 }
 step(delta/1000,!!(vx||vy),mode===2);
 if(!hp)return;
 if((vx||vy)&&worn(z,3)&&(bootTime+=delta/1000)>=20){bootTime=0;wear(worn(z,3))}
 const rough=!!cave&&cave.features.some(f=>f.barrier&&f.r.open&&roomDist(f)<36);
 const speed=(rough&&worn(z,3)?.k!=='explorerBoots'?.95:1)*(vaultAffliction(1)?.75:1)*(worn(z,3)?.k==='boots'?1.1:1)*expeditionSpeed(z,!!cave,rough)*(hp<=20?.8:hp<=40?.9:1)*(mode===2?settings.runSpeed:settings.walkSpeed)/(Math.hypot(vx,vy)||1);
 if(roll)player.body.setVelocity(rollDir[0]*330,rollDir[1]*330);
 else player.body.setVelocity(vx*speed*(guarding?.5:1),vy*speed*(guarding?.5:1));
 
 player.setDepth(depthFor(player.y+1));
 const visibleTool=worn(z,4)?.k||'';
 const hammering=workPose>0&&!mode&&!action&&!swing&&!roll&&!guarding&&!placing;
 const bodyArt=player.getAt(0);
 const held=placing?'':visibleTool;
 const liveKit=showGear(action?handTool:held);
 if(roll)zsDirection=octant(Math.atan2(rollDir[1],rollDir[0]));
 else if(guarding)zsDirection=guardDir241;
 else if(swing)zsDirection=octant(aim);
 else if(vx||vy)zsDirection=octant(Math.atan2(vy,vx));
 else if(action&&(action.x!==player.x||action.y!==player.y))zsDirection=octant(Math.atan2(action.y-player.y,action.x-player.x));
 else if(hammering)zsDirection=[2,0,6,4][facing];
 const busy=roll||swing||action||guarding||placing||hammering||vx||vy;
 if(busy)stowing241=null;
 breath241=Math.min(1,Math.max(0,breath241+delta*(mode===2?1/1800:-1/3800)));
 if(swing)breath241=Math.max(.65,breath241);
 if(roll)return zs241Show(bodyArt,4,zs241Index(4,(.24-roll)*1000),zsDirection,'A',z.look,liveKit);
 if(reaction241(delta,busy))return;
 if(tickGesture242(delta,busy))return;
 if(guarding)return zs242Show(bodyArt,'shield',Math.min(5,zs242Index('shield',guardTime*1000)),guardDir241,z.look,liveKit);
 if(swing){
  const clip=zs242Moves[attackKind],duration=clip.starts[12]||clip.duration;
  // En la lanza, conserva la preparación en el primer paso a 60 Hz.
  // La corrección se desvanece en el contacto y no cambia la ventana de daño.
  const phase=(1-swing/.22)*duration;
  const lead=attackKind==='spear'?Math.max(0,1-phase/clip.contact)*duration/220:0;
  let i=zs242Index(attackKind,phase-lead);
  if(impact242?.paint){i=clip.hit;impact242.paint=false}
  return zs242Show(bodyArt,attackKind,Math.min(11,i)+offset242,zsDirection,z.look,liveKit)
 }
 if(action){
  const kick=action.type==='vein'?Math.max(0,1-Math.abs(elapsed-555)/95):0;
  const drawing=job242&&handTool&&visibleTool!==handTool&&!repeating241;
  if(drawing&&elapsed<135)return zs241Show(bodyArt,12,4+Math.floor(elapsed*6/135),zsDirection,'B',z.look,liveKit,handTool);
  const contact=zsContact(mode);
  const ms=drawing&&elapsed<contact?(elapsed-135)*contact/(contact-135):elapsed;
  if(job242){
   const a=job242;
   let i=zs242Index(a.key,ms);
   if(action.hit&&!a.shown){i=zs242Moves[a.key].hit;a.shown=true}
   return zs242Show(bodyArt,a.key,i,zsDirection,z.look,a.kit,a.tier)
  }
  bodyArt.setPosition(-[0,1,0,-1][facing]*kick*4,-[1,0,-1,0][facing]*kick*4);
  return zsShowBody(bodyArt,z.look,liveKit,false,zsDirection,zsJobName(mode),ms,handTool)
 }
 if(hammering){
  const tool=stationHammer242(),key=hammerKey242(tool);
  return zs242Show(bodyArt,key,zs242Index(key,zs242Moves[key].duration*(1-workPose/.45)),zsDirection,z.look,showGear(tool?.k),infoTool(tool?.k)?.t||0)
 }
 if(stowing241){
  const a=stowing241;
  if(a.age<180){
   const i=22+Math.floor(a.age/30);a.age+=delta;
   return zs241Show(bodyArt,12,i,a.dir,'B',z.look,liveKit,a.item)
  }
  stowing241=null
 }
 const [id,i]=zs241Gait(strides241,mode,delta,zs241Breath(breath241,energy));
 const river=player.x<216&&player.y>=450+player.x*.51-14&&player.y<=572;
 const terrain=id===2||id===3?zs241Ground(biome(player.x,player.y),weatherAt(clock),!!cave,river):'dust';
 zs241Show(bodyArt,id,i,zsDirection,id===12?'A':'B',z.look,liveKit,held,'',terrain)
}
})();
