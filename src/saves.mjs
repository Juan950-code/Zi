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
  if(z && (!Array.isArray(z.slots)||z.slots.length!==15||!['sites','floor','hot','queue','tech'].every(k=>Array.isArray(z[k]))||
     !record(z.stats)||!record(z.seen)||z.sites.some(s=>!['bench','workbench','chest','fire'].includes(s?.k)))) throw Error('Mundo no reconocido');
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
    const rotate=previous && (!previous.backup||at-previous.rotated>=settings.backupSeconds*1000);
    const backup=rotate?checkpoint(previous):previous?.backup;
    commit(id,{schema:settings.schema,at,data,backup,rotated:rotate?at:previous?.rotated??at});
  }
  function restore(n) {
    const v=read(n);
    if(!v?.backup||v.backup.schema!==settings.schema)throw Error('Copia no disponible');
    validate(v.backup.data);
    commit(n,{...checkpoint(v.backup),backup:checkpoint(v),rotated:now()});
  }
  function select(n){key(n);storage.setItem(prefix+'active',String(n))}
  function reset(n){
    const previous=read(n);
    const at=now();
    commit(n,{schema:settings.schema,at,data:{wood:0},backup:checkpoint(previous),rotated:at});
  }
  return {id,read,save,restore,select,reset};
}
