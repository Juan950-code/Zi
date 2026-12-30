"""Comprueba recortes RGBA de las texturas efectivas, sin cambiar las fuentes del juego."""
import json, re, tempfile
from pathlib import Path

# El observador solo vive en el navegador desechable de calidad.
OBSERVADOR = """(() => {
 let phaser;
 Object.defineProperty(window,'Phaser',{configurable:true,get(){return phaser},set(value){
   phaser=value;
   const proto=value.Textures.TextureManager.prototype, original=proto.addCanvas;
   proto.addCanvas=function(...args){
     window.__zsTextures=this;
     return original.apply(this,args)
   };
 }});
})()"""

MEDIR_ARTE = """async keys=>{
 const manager=window.__zsTextures;
 if(!manager)throw Error('No se detectaron las texturas de Phaser');
 const result={};
 for(const k of keys){
  if(!manager.exists(k))throw Error('Falta textura '+k);
  const t=manager.get(k), names=t.getFrameNames();
  for(const key of names.length?names:['__BASE']){
   const f=t.get(key), c=t.getSourceImage(key);
   const x=f.cutX, y=f.cutY, w=f.cutWidth, h=f.cutHeight, id=k+'#'+key;
   if(![x,y,w,h].every(Number.isInteger)||x<0||y<0||w<1||h<1||w>128||h>128||
      x+w>c.width||y+h>c.height)throw Error('Recorte inválido '+id+' '+w+'×'+h);
   const pixels=c.getContext('2d').getImageData(x,y,w,h).data;
   if(!pixels.some((v,i)=>i%4===3&&v))throw Error('Cuadro transparente '+id);
   const hash=await crypto.subtle.digest('SHA-256',pixels);
   result[id]={x,y,w,h,atlas:[c.width,c.height],rgba:Array.from(new Uint8Array(hash),
     n=>n.toString(16).padStart(2,'0')).join('')};
  }
 }
 return result
}"""

# Ampliar el registro con cada nuevo recurso. El identificador de cuadro distingue las poses.
CLAVES = ['motion','v3mineLamp','v3explorerBoots','v3digGloves','v3sonarPick',
          'v3heavyHammer','v3reinforcedChest','v3mineCompass','v3runeCharm','v3expeditionPack',
          'zsHero','zsSwordHero','zsTree','zsChest','zsBench','v3sword','v3chest','v3workbench']

def validar(tabla):
    if not isinstance(tabla,dict) or not tabla:
        raise ValueError('Registro visual vacío')
    for key,f in tabla.items():
        if not isinstance(f,dict) or not isinstance(f.get('atlas'),list) or len(f['atlas'])!=2:
            raise ValueError('Ficha incompleta de '+key)
        x,y,w,h=[f.get(k) for k in ('x','y','w','h')]
        a,b=f['atlas']
        if (not all(type(i) is int for i in (x,y,w,h,a,b)) or
            not (1<=w<=128 and 1<=h<=128 and 0<=x<=a-w and 0<=y<=b-h)):
            raise ValueError('Recorte inválido de '+key)
        if not re.fullmatch('[a-f0-9]{64}',str(f.get('rgba',''))):
            raise ValueError('Huella inválida de '+key)

def comparar(base,actual,parcial=False):
    validar(base)
    validar(actual)
    ids=set(base) if parcial else set(base)|set(actual)
    cambios=sorted(k for k in ids if base.get(k)!=actual.get(k))
    if cambios:
        raise ValueError(f'{len(cambios)} diferencias de arte · '+', '.join(cambios[:8]))

def control(muestras,out,referencia=None):
    base=muestras['modular']
    comparar(base,muestras['autonomo'])
    for key in CLAVES:
        if not any(i.startswith(key+'#') for i in base):
            raise ValueError('Recurso ausente · '+key)
    registro=out/'texturas.json'
    if registro.is_symlink():
        raise ValueError('El registro de destino no puede ser un enlace simbólico')
    cantidad=0
    if referencia:
        if Path(referencia).resolve().is_relative_to(out.resolve()):
            raise ValueError('Conserva la referencia fuera de la carpeta de resultados')
        elegidos=json.loads(Path(referencia).read_text(encoding='utf8'))
        comparar(elegidos,base,parcial=True)
        cantidad=len(elegidos)
    with tempfile.NamedTemporaryFile('w',dir=out,delete=False,encoding='utf8') as temp:
        json.dump(base,temp,sort_keys=True,indent=2)
    Path(temp.name).replace(registro)
    return dict(texturas=len(CLAVES),recortes=len(base),personaje=sum(k.startswith(('motion#','zsHero#','zsSwordHero#')) for k in base),
                referencia=f'{cantidad}/{len(base)} recortes coincidentes' if referencia else 'sin referencia externa')
