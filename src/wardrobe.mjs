export const outfits=['Explorador','Guardabosques','Portador de la llama'];
export function available(z,i){
 return i===0||i===1&&!!z.seen.makearmor||i===2&&z.flameOutfit===true;
}
export function mayIgnite(z){
 return !z.flameOutfit&&(z.combat.fallen.warden===-1||z.combat.kills.warden>0)&&z.slots.some(o=>o?.k==='flameHeart'&&o.n>0);
}
export function igniteOutfit(z){
 if(!mayIgnite(z))return false;
 const i=z.slots.findIndex(o=>o?.k==='flameHeart'&&o.n>0);
 if(--z.slots[i].n===0)z.slots[i]=null;
 z.flameOutfit=true;z.look=2;return true;
}
