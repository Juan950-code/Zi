import { readFileSync, writeFileSync } from 'node:fs';
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8');
const phaser='/*! '+read('PHASER-LICENSE.md')+' */\n'+readFileSync(process.argv[2]||'phaser.js','utf8');
const modules=['lighting','caves','implements','config','art','expeditionArt','technicalArt','animations','audio','entities','faunaArt','behavior','bonds','wildlife','ranch','ranchArt','debug','fieldGuide','combat','battleArt','calls','saves','spatial','combatVisuals','wardrobe','sanctuary','shrineArt','warden','wardenArt','kit','mining','smith','smithArt','treasures','treasureArt','treasureUI','roomPlan','roomArt','roomLogic','passages','relics','relicEffects','relicArt','relicUI','plans','planArt','planUI','technical','storageUI','runes','runeArt','synergies','synergyUI','rarity','spriteEngine','pilotHero','pilotWorld','choices242','metal','tasks','work242','combat242','runtime242','icons242','pilotUI','pilot','motion','guard','acro','ritual','art241','runtime241','pilotView','game'];
const code=modules.map(name=>read('src/'+name+'.mjs').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n;\n');
const html=read('index.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css').replace(/^@import url\('https:\/\/fonts\.googleapis\.com[^\n]+/m,'')+'</style>')
 .replace(/<script src="https:.*?<\/script>/,()=>'<script>'+phaser.replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace('<script type="module" src="src/game.mjs"></script>',()=>'<script>\n(()=>{\n"use strict";\n'+code+'\n})();</script>')
 .replace(/assets\/(?:dawn.webp|atlas.webp|icon.png)/g,path=>'data:image/'+path.split('.')[1]+';base64,'+readFileSync(new URL(path,import.meta.url)).toString('base64'))
 .replace('assets/calls.mp3',()=> 'data:audio/mpeg;base64,'+readFileSync(new URL('assets/calls.mp3',import.meta.url)).toString('base64'))
 .replace('assets/strike.mp3',()=> 'data:audio/mpeg;base64,'+readFileSync(new URL('assets/strike.mp3',import.meta.url)).toString('base64'))
writeFileSync(process.argv[3]||'Zirion-ZS.2.4.2.html',html);
