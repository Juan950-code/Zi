export const settings = Object.freeze({
  release: 'T.2.4.2d.2b.3b.3b.1', width: 900, height: 560,
  walkSpeed: 175, runSpeed: 260, autosaveSeconds: 3,
  startMinute: 500, spawn: {x:450, y:280},
  legacyKey: 'supervivencia2d_mvp1', schema: 1, slots: 3,
  backupSeconds: 60, hearing: {volume:45, ambient:35, effects:85},
  activeMargin: 64
});
export const species=[
 ['Sardina',40,2600,15,'#86cbea',22,0.2],['Tilapia',36,2375,20,'#68ba81',35,1.1],
 ['Trucha',32,2150,25,'#e88c8b',45,1.8],['Bagre',28,1950,30,'#9584ab',65,4.4],
 ['Salmón',24,1775,35,'#fa7657',82,6.3],['Anguila',20,1625,30,'#5cc9b7',95,2.7],
 ['Pez dorado',16,1500,45,'#ffaa1c',38,1.6],['Carpa lunar',10,1400,60,'#b3a8ff',105,14]
];
export const tackle={rod:'Caña de madera',rod2:'Caña reforzada',bait:'Carnada',worm:'Lombriz',lure:'Carnada avanzada',net:'Red de pesca',trap:'Trampa de pesca'};
// All coordinates are in world pixels. Each site is anchored at the front centre.
export const siteSize={
 reinforcedChest:{width:64,height:56,depth:26},
 chest:{width:52,height:46,depth:22},
 workbench:{width:64,height:50,depth:26},
 bench:{width:80,height:70,depth:30},
 fire:{width:52,height:52,depth:22}
};
export const foods={berries:[10,0],apple:[15,2],mushroom:[8,0],roast:[18,3]};
export const cycles={tree:600,rock:900,bush:180,fruit:300,mushroom:240};
