"""Coteja las 19 elecciones de ZS.2.4.2 con el ZIP de arte R1 en Chromium.

Se comparan los atlas del personaje y del Taller. Las tomas de contraste colocan
la pose de la partida en el mismo campamento que la propuesta. La última toma
usa la tecla E sin intervenir en la animación. --salida indica el informe JSON.
"""
import argparse
from base64 import b64decode, b64encode
from hashlib import sha256
import json
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile

import movimiento241 as base


def check(condition, reason):
    if not condition:
        raise AssertionError('Referencia ZS.2.4.2 · '+reason)


def reference(path):
    # Las dos huellas de la propuesta se conservan fuera del código de dibujo.
    with ZipFile(path) as archive:
        atlas = archive.read('Atlas/poses.json')
        camp = archive.read('Campamento/check.json')
        full = {kind:{} for kind in ('modular','autonomo')}
        for kind, images in full.items():
            for code in ('01B','07B','15B'):
                for light in ('dia','noche'):
                    name = code+'-'+light
                    png = archive.read(f'Campamento/{kind}-{name}-full.png')
                    images[name] = 'data:image/png;base64,'+b64encode(png).decode('ascii')
    check(sha256(atlas).hexdigest()=='f73a8e35bfe0131e6ead72a6332039076779ea5ca453f49f0cb20b1d66b8fa57',
          'el manifiesto de poses no corresponde a R1')
    check(sha256(camp).hexdigest()=='b6bdd167df658ccfa7017d607e2f83c866228ff8b396a939aeedac89a40df847',
          'el manifiesto del campamento no corresponde a R1')
    data = json.loads(atlas)
    actions = data['acciones']
    for action in actions:
        # La selección aprobada coincide con la columna rec de la propuesta R1.
        m = action['m']
        sheets = [s for s in action['result'] if s['v']==m['rec']]
        check(sorted(s['dir'] for s in sheets)==list(range(8)), 'faltan rumbos de '+m['key'])
        action['result'] = sheets
    check(len(actions)==19 and sum(len(s['frames']) for a in actions for s in a['result'])==2000,
          'referencia incompleta')
    return actions, json.loads(camp), full


# Los dos modos acceden a los objetos reales de la escena, sin sustituir texturas.
OBSERVER = """
window.ref242={
 get scene(){return scene},get player(){return player},
 step(){scene.game.step(qa241.clock+=qa241.delta,qa241.delta)},
 async hash(data){
   const digest=await crypto.subtle.digest('SHA-256',data);
   return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
 },
 pixels(texture,frame){
   return texture.getSourceImage(frame.name).getContext('2d')
     .getImageData(frame.cutX,frame.cutY,frame.cutWidth,frame.cutHeight).data
 },
 anchor(img){
   const a=[img.scaleX,img.scaleY,img.displayOriginX,img.displayOriginY,
     player.body.width,player.body.height,img.rotation,img.frame.cutWidth,img.frame.cutHeight,
     img.x,img.y,player.scaleX,player.scaleY,player.rotation];
   if(a.join(',')!=='1,1,64,80,18,10,0,128,128,0,0,1,1,0')
     throw Error('Escala, pivote o colisión '+img.texture.key+' '+a)
 }
};
"""

ATLAS = """
async ({actions,preview})=>{
 const {scene,player,api,anchor,pixels,hash}=ref242,img=player.getAt(0);
 const details={},diff=[];
 let count=0,hands=0;
 for(const {m,result} of actions){
   const current=api.zs242Moves[m.key],code=m.num+m.rec;
   for(const k of ['id','rec','t','n','hit','ms','duration']){
     if(JSON.stringify(m[k])!==JSON.stringify(current[k]))throw Error('Ficha '+code+' '+k)
   }
   const row=details[code]={accion:m.key,poses:0,manos:0};
   for(const {dir,frames} of result){
     const digests=[];
     for(const f of frames){
       const {i}=f,label=code+'/'+dir+'/'+i;
       let texture,frame,marks;
       if(preview){
         const [key,index,points]=api.zs242Frame(scene,m.key,i,dir,0,[],m.t,true);
         texture=scene.textures.get(key);frame=texture.get(index);marks=points
       }else{
         api.zs242Show(img,m.key,i,dir,0,[],m.t);
         anchor(img);
         texture=img.texture;frame=img.frame;marks=img.zs242.marks
       }
       const prefix='zs242'+(preview?'View':'Body')+code+'_'+dir+'_';
       if(!texture.key.startsWith(prefix)||frame.name!==String(i)||frame.cutX!==f.x||
          frame.cutY!==f.y||frame.cutWidth!==128||frame.cutHeight!==128)
         throw Error('Recorte '+label);
       const data=pixels(texture,frame);
       for(const k of ['main','off','end']){
         if(JSON.stringify(marks[k])!==JSON.stringify(f[k]))throw Error('Ancla '+k+' '+label);
         if(k==='end'||!marks[k])continue;
         const [x,y]=marks[k],p=(y*128+x)*4;
         if(data.slice(p,p+4).join(',')!=='255,197,138,255')throw Error('Mano oculta '+k+' '+label);
         row.manos++;hands++
       }
       for(let n=0;n<128;n++){
         if(data[n*4+3]||data[(127*128+n)*4+3]||data[n*512+3]||data[n*512+511])
           throw Error('Borde ocupado '+label)
       }
       digests.push(hash(data).then(rgba=>{if(rgba!==f.rgba)diff.push(label)}));
       count++;row.poses++
     }
     await Promise.all(digests)
   }
 }
 const n=(preview?scene.zs242Preview:scene.zs242Live).size;
 if(n>(preview?4:18))throw Error('Caché fuera de límite');
 return {poses:count,manos:hands,hojas_en_cache:n,diferencias:diff.length,
   ejemplos:diff.slice(0,8),detalle:details}
}
"""

# Igual que Campamento/check.json de R1, cuatro pasos iniciales y dos por
# variante. En los pasos de la variante descartada solo avanza el reloj.
CAMP = """
async ({actions,reference,full})=>{
 const {scene,player,api,anchor,pixels,hash,step}=ref242,img=player.getAt(0);
 const canvas=scene.game.canvas,ctx=canvas.getContext('2d');
 if(canvas.width!==900||canvas.height!==560||scene.cameras.main.zoom!==1)
   throw Error('Resolución o zoom inesperados');
 const shade=scene.add.rectangle(450,280,1800,1120,0x10163c,.64).setDepth(719);
 const cut=document.createElement('canvas');cut.width=192;cut.height=112;
 const g=cut.getContext('2d'),shots={};
 // Los seis planos completos de R1 solo están en el ZIP como PNG.
 // Compara sus píxeles RGBA independientemente de la compresión del navegador.
 const original=document.createElement('canvas');original.width=900;original.height=560;
 const refContext=original.getContext('2d');
 for(const m of actions)for(const v of ['A','B'])for(const dark of [false,true]){
   if(v!==m.rec){step();continue}
   const code=m.num+v,name=code+(dark?'-noche':'-dia'),ref=reference[name];
   shade.setVisible(dark);
   scene.events.once('postupdate',()=>{
     player.setPosition(450,280).setVisible(true).setDepth(720);
     api.zs242Show(img,m.key,ref.i,0,0,[],m.t);
     img.setVisible(true).setAlpha(1)
   });
   step();anchor(img);
   const x=player.x-scene.cameras.main.scrollX,y=player.y-scene.cameras.main.scrollY;
   const a=pixels(img.texture,img.frame),b=ctx.getImageData(x-64,y-80,128,128).data;
   if(x!==ref.x||y!==ref.y||await hash(a)!==ref.rgba)throw Error('Pose del campamento '+name);
   let opaque=0;
   for(let p=3;p<a.length;p+=4)if(a[p]===255){
     opaque++;
     for(let j=p-3;j<=p;j++)if(a[j]!==b[j])throw Error('Píxel opaco alterado '+name+' '+p)
   }
   if(opaque!==ref.opaque)throw Error('Silueta '+name);
   g.drawImage(canvas,x-78,y-79,192,112,0,0,192,112);
   const digest=await hash(g.getImageData(0,0,192,112).data);
   const shot=shots[name]={pose:ref.i,opacos:opaque,rgba:digest,igual_R1:digest===ref.sceneHash,
     recorte:cut.toDataURL()};
   if(full[name]){
     const image=new Image();image.src=full[name];await image.decode();
     if(image.width!==900||image.height!==560)throw Error('Tamaño del plano original '+name);
     refContext.drawImage(image,0,0);
     shot.completa=canvas.toDataURL();
     shot.escena=await hash(ctx.getImageData(0,0,900,560).data);
     shot.escena_igual_R1=shot.escena===await hash(refContext.getImageData(0,0,900,560).data)
   }
 }
 shade.destroy();
 return shots
}
"""

TALA = """
async ()=>{
 const {scene,player,anchor,hash,step}=ref242;
 for(let j=1;j<=70;j++){
   step();
   const img=player.getAt(0),f=img.zs242;
   if(f?.key!=='axe'||f.i!==7)continue;
   anchor(img);
   if(f.dir!==0||f.v!=='B'||f.tier!==0)throw Error('Orientación o material del hacha en la partida');
   const canvas=scene.game.canvas;
   return {paso:j,x:player.x,y:player.y,pose:f.i,material:f.tier,completa:canvas.toDataURL(),
     escena:await hash(canvas.getContext('2d').getImageData(0,0,900,560).data)}
 }
 throw Error('No se alcanzó el contacto al pulsar E')
}
"""


def load(page, html, phaser):
    # El reloj de la escena queda bajo control desde la primera actualización.
    marker = 'function update(time,delta){'
    original = base.instrument
    api = 'ref242.api={zs242Moves,zs242Show,zs242Frame};' if html else ''

    def instrument(source):
        return original(source).replace(marker, marker+'if(!ref242.run){scene.game.loop.sleep();return}')

    page.add_init_script("""let seed242=242;
      Math.random=()=>((seed242=Math.imul(1664525,seed242)+1013904223>>>0)/4294967296);""")
    with patch.object(base, 'OBSERVER', base.OBSERVER+OBSERVER+api), patch.object(base, 'instrument', instrument):
        base.load(page, html, phaser)
    if not html:
        page.evaluate("async ()=>{ref242.api=await import('/src/runtime242.mjs')}")
    page.evaluate("""()=>{qa241.begin(60);qa241.clock=0;ref242.run=true;
                           for(let i=0;i<4;i++)ref242.step()}""")


def run(page, actions, camp, full, out):
    out.mkdir(parents=True, exist_ok=True)
    shots = page.evaluate(CAMP, {'actions':[a['m'] for a in actions], 'reference':camp, 'full':full})
    # A partir de aquí no hay ganchos postupdate ni luz de prueba.
    page.evaluate('()=>{qa241.reset(202,300);for(let i=0;i<9;i++)ref242.step()}')
    page.keyboard.press('e')
    shots['tala'] = page.evaluate(TALA)
    for key, shot in shots.items():
        for label in ('recorte','completa'):
            url = shot.pop(label, None)
            if url:
                (out/f'{key}-{label}.png').write_bytes(b64decode(url.split(',',1)[1]))
    result = {'campamento': shots}
    for mode in ('juego','taller'):
        row = page.evaluate(ATLAS, {'actions':actions, 'preview':mode=='taller'})
        print(out.name, mode, row['poses'], 'poses,', row['manos'], 'manos,',
              row['diferencias'], 'diferencias', row['ejemplos'], flush=True)
        check(row['poses']==2000 and row['manos']==3182 and not row['diferencias'], mode+' '+out.name)
        result[mode] = row
    page.evaluate('qa241.result()')
    return result


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    for name in ('arte','phaser','html','browser','salida'):
        ap.add_argument('--'+name, type=Path, required=True)
    args = ap.parse_args()
    check(args.salida.suffix=='.json', '--salida debe indicar un archivo .json')
    actions, camp, full = reference(args.arte)
    result = {}
    with base.sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=str(args.browser.resolve()),
            args=['--disable-dev-shm-usage','--disable-gpu','--disable-background-networking',
                  '--disable-component-update','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND'])
        for kind in ('modular','autonomo'):
            page = browser.new_page(offline=True, service_workers='block', viewport={'width':1280,'height':840})
            errors = []
            page.on('pageerror', lambda exc: errors.append(str(exc)))
            load(page, args.html if kind=='autonomo' else None, args.phaser.resolve())
            result[kind] = run(page, actions, camp[kind], full[kind], args.salida.parent/kind)
            check(not errors, str(errors[:3]))
            page.close()
        browser.close()
    args.salida.write_text(json.dumps(result, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    check(result['modular']==result['autonomo'], 'las capturas o los registros difieren entre versiones')
    shots = result['modular']['campamento']
    diff = [k for k,s in shots.items() if s.get('igual_R1') is False]
    check(len(shots)==39 and not diff, 'diferencias en los fondos del campamento R1 '+str(diff))
    diff = [k for k in full['modular'] if not shots[k].get('escena_igual_R1')]
    check(not diff, 'diferencias en los planos completos R1 '+str(diff))
    print('38 recortes del campamento R1, 6 vistas completas y una tala con E por versión')


if __name__=='__main__':
    main()
