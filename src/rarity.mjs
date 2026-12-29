// Insignias originales estáticas de 9 × 9. Barra, hoja, cristal, runa y corona.
// El atributo data-rank fija la tinta sin alterar el sprite ni guardar datos nuevos.
const rarityLevels=[
 ['Común','M1 3H8V6H1Z'],
 ['Especial','M5 0H9V4H8V6H7V7H4V6H5V5H6V4H7V2H6V3H5V4H4V5H3V6H2V7H1V4H2V3H3V2H5V1H5ZM1 7H2V8H1V9H0V8H1Z'],
 ['Raro','M3 0H6V1H7V2H8V7H7V8H6V9H3V8H2V7H1V2H2V1H3ZM3 2V6H4V7H5V6H6V2Z'],
 ['Épico','M4 0H5V3H6V4H7V3H8V1H9V5H8V6H6V5H5V9H4V5H3V6H1V5H0V1H1V3H2V4H3V3H4Z'],
 ['Legendario','M0 1H1V2H2V3H3V2H4V0H5V2H6V3H7V2H8V1H9V5H8V6H1V5H0ZM1 7H8V9H1Z']
];
const rarityTable=new Map();
for(const [rank,keys] of [
 [1,'mineLamp explorerBoots digGloves iron ironBar bronzeBar plate rivets ironKey ironLamp pack1 pack2 leather ring'],
 [2,'sonarPick heavyHammer reinforcedChest silver silverBar goldOre goldBar steelBar silverRing charm minePlan ancientKey pack3 jeweler'],
 [3,'mineCompass runeCharm obsidian emberForge emberKey cinderShard relic0 relic1 relic2 relic3 relic4 relic5 relic6'],
 [4,'expeditionPack pack4 pack5 emberGem emberCore emberLamp flameHeart']
])for(const key of keys.split(' '))rarityTable.set(key,rank);
for(const family of ['axe','pickaxe','shovel','hammer','sickle','knife','rod']){
 [0,0,1,1,2,2,3,4].forEach((rank,t)=>rarityTable.set(family+'Lv'+t,rank))
}
export const rarityRank=k=>rarityTable.get(k)??0;
export const rarityName=k=>rarityLevels[rarityRank(k)][0];
const rarityIcons=rarityLevels.map(([name,path],i)=>
 '<svg class="rareMark" data-rank="'+i+'" role="img" aria-label="'+name+'" width="11" height="11" viewBox="-1 -1 11 11" shape-rendering="crispEdges" focusable="false"><rect x="-1" y="-1" width="11" height="11" fill="#170f20"/><path d="'+path+'" fill="currentColor" fill-rule="evenodd"/></svg>');
export const rarityBadge=k=>k?rarityIcons[rarityRank(k)]:'';
export const rarityLabel=k=>k?'<span class="rareLabel" data-rank="'+rarityRank(k)+'">'+rarityBadge(k)+rarityName(k)+'</span>':'';
