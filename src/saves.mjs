import {parts,partOf} from "./kit.mjs";
import { works } from './smith.mjs';
import { builds } from './ranch.mjs';
import { settings } from './config.mjs';

const prefix = 'zirion.slot.';
const validId = n => Number.isInteger(n) && n >= 1 && n <= settings.slots;
const record = v => v && typeof v === 'object' && !Array.isArray(v);
function validate(data) {
  if (!record(data)) throw Error('Datos de partida no válidos');
  if (!data.bag) {
    if (!Object.keys(data).some(k => ['wood','stone','berries','fiber','axe','pickaxe','workbench'].includes(k)) ||
        !Object.values(data).every(v => Number.isSafeInteger(v) && v>=0)) throw Error('Inventario no reconocido');
    return;
  }
  if (!record(data.bag) || !['x','y','hp','food','clock'].every(k=>Number.isFinite(data[k])) ||
      data.hp<0 || data.hp>100 || data.food<0 || data.food>100 ||
      !Object.values(data.bag).every(n=>Number.isSafeInteger(n)&&n>=0)) throw Error('Estado incompleto');
  const z=data.run?.v3;
  const located=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y);
  if(z?.equipment!=null&&(!Array.isArray(z.equipment)||z.equipment.length!==parts.length||
    z.equipment.some((o,i)=>o!==null&&(!record(o)||!o.worn||o.n!==1||!Number.isFinite(o.life)||o.life<0||partOf(o.k)!==i))))
    throw Error('Equipamiento dañado');
  if(z?.farm!=null&&(!Array.isArray(z.farm)||z.farm.some(p=>!located(p)||!Object.hasOwn(builds,p.k))))throw Error('Corral dañado');
  if(z && (!Array.isArray(z.slots)||![15,20,25,30,40,45].includes(z.slots.length)||!['sites','floor','hot','queue','tech'].every(k=>Array.isArray(z[k]))||
     !record(z.stats)||!record(z.seen)||z.sites.some(s=>!located(s)||(s.k==='reinforcedChest'&&(!Array.isArray(s.slots)||s.slots.length!==30))||!['bench','workbench','chest','reinforcedChest','fire',...Object.keys(works)].includes(s?.k)))) throw Error('Mundo no reconocido');
}
function decode(raw) {
  if(raw===null)return null;
  const value=JSON.parse(raw);
  if(value?.schema!==settings.schema)throw Error('Versión incompatible');
  validate(value.data);
  return value;
}

// One atomic write per slot, including its previous checkpoint.
export function createSaves(storage,now=Date.now) {
  const active=Number(storage.getItem(prefix+'active'));
  const id=validId(active)?active:1;
  const key=n=>{
    if(!validId(n))throw Error('Ranura no válida');
    return prefix+n;
  };
  const raw=n=>storage.getItem(key(n));
  let expected=raw(id);
  function read(n=id){
    const text=raw(n);
    if(text!==null)return decode(text);
    if(n!==1)return null;
    const legacy=storage.getItem(settings.legacyKey);
    if(legacy===null)return null;
    const data=JSON.parse(legacy);
    validate(data);
    return {schema:settings.schema,at:0,data};
  }
  function checkpoint(v){
    if(!v)return null;
    const {schema,at,data}=v;
    return {schema,at,data};
  }
  function commit(n,value) {
    if(n===id && raw(n)!==expected)throw Error('Otra pestaña modificó esta partida. Recarga para continuar.');
    const text=JSON.stringify(value);
    storage.setItem(key(n),text);
    if(n===id)expected=text;
  }
  function save(data) {
    validate(data);
    const previous=read(),at=now();
    const migrating=data.run?.v3?.expeditionRevision===1 && previous?.data?.run?.v3 && !previous.data.run.v3.expeditionRevision;
    const rotate=previous && (migrating||!previous.backup||at-previous.rotated>=settings.backupSeconds*1000);
    const backup=rotate?checkpoint(previous):previous?.backup;
    commit(id,{schema:settings.schema,at,data,backup,rotated:rotate?at:previous?.rotated??at});
  }
  function withBackup(text){
    const v=JSON.parse(text);
    if(v?.schema!==settings.schema||v.backup?.schema!==settings.schema)throw Error('Copia no disponible');
    validate(v.backup.data);
    return v;
  }
  function recoverable(n){
    try{withBackup(raw(n));return true}catch{return false}
  }
  function restore(n=id) {
    const text=raw(n),v=withBackup(text);
    let previous;
    try{validate(v.data);previous=checkpoint(v)}
    catch{
      if(n===id&&text!==expected)throw Error('Otra pestaña modificó esta partida.');
      storage.setItem(key(n)+'.damaged.'+now(),text);
      previous=checkpoint(v.backup);
    }
    commit(n,{...checkpoint(v.backup),backup:previous,rotated:now()});
  }
  function select(n){key(n);storage.setItem(prefix+'active',String(n))}
  function reset(n){
    const previous=read(n);
    const at=now();
    commit(n,{schema:settings.schema,at,data:{wood:0},backup:checkpoint(previous),rotated:at});
  }
  return {id,read,save,restore,recoverable,select,reset};
}
