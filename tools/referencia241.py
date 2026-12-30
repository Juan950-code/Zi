"""Compara las hojas de Phaser con el ZIP aprobado, sin modificar la referencia."""
import argparse
import json
from pathlib import Path
from zipfile import ZipFile
import movimiento241 as mov

CHECK = """
async ({sheets,preview})=>{
 const {scene,frame,seq,costume}=window.ref241;
 const digest=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),
    n=>n.toString(16).padStart(2,'0')).join('');
 const read=([key,index])=>{
   const tx=scene().textures.get(key),f=tx.get(index);
   if(f.cutWidth!==96||f.cutHeight!==96)throw Error('Dimensiones inesperadas '+key);
   return tx.getSourceImage(index).getContext('2d').getImageData(f.cutX,f.cutY,96,96).data
 };
 let total=0,grip=0;
 const diff=[];
 for(const {id,variante:v,escena:s,poses,duracion} of sheets){
   const kit=[];kit[13]=s.bag;kit[12]=s.lite;
   if(seq(id).count!==poses.length||seq(id).duration!==duracion)throw Error('Reloj '+id);
   await Promise.all(poses.map(async ({i,ms,rgba})=>{
     const pixels=read(frame(scene(),id,i,s.dir,v,s.look,kit,'','','dust',preview));
     if(ms*poses.length!==duracion||await digest(pixels)!==rgba)diff.push([id,v,s.dir,i]);
     total++;
     if(id===12&&v==='B'&&i>=10&&i<=21){
       const work=read(costume(scene(),s.look,kit,false,s.dir,'chop',i-10,preview,'axe'));
       if(await digest(work)!==rgba)throw Error('El hacha se separó del arco aprobado '+s.dir+'/'+i);
       grip++
     }
   }))
 }
 const n=(preview?scene().zs241Preview:scene().zs241Live).size;
 if(n>(preview?4:24))throw Error('Caché fuera de límite');
 return {poses:total,agarres:grip,atlas:n,diferencias:diff.length,ejemplos:diff.slice(0,6)}
}
"""

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    for name in ['arte','html','phaser','browser','salida']:
        ap.add_argument('--'+name,type=Path,required=True)
    args=ap.parse_args()
    with ZipFile(args.arte) as archive:
        poses=json.loads(archive.read('Zirion-ZS.2.4.1/fichas.json'))['fichas']
    mov.check(len(poses)==192 and sum(len(x['poses']) for x in poses)==2464,'Referencia incompleta')
    observer=mov.OBSERVER
    result={}
    with mov.sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=str(args.browser.resolve()),
            args=['--disable-dev-shm-usage','--disable-gpu','--disable-background-networking',
                  '--disable-component-update','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND'])
        for kind in ['modular','autonomo']:
            page=browser.new_page(offline=True,service_workers='block')
            errors=[]
            page.on('pageerror',lambda exc:errors.append(str(exc)))
            standalone=kind=='autonomo'
            mov.OBSERVER=observer+"""
window.ref241={scene:()=>scene,seq:zs241Clip};
"""+('Object.assign(window.ref241,{frame:zs241Frame,costume:zsCostume});' if standalone else '')
            mov.load(page,args.html if standalone else None,args.phaser.resolve())
            page.evaluate('qa241.begin(60)')
            if not standalone:
                page.evaluate("""async ()=>{ref241.frame=(await import('/src/runtime241.mjs')).zs241Frame;
                              ref241.costume=(await import('/src/pilot.mjs')).zsCostume}""")
            for label in ['juego','taller']:
                row=page.evaluate(CHECK,{'preview':label=='taller','sheets':poses})
                result[kind+'-'+label]=row
                print(kind,label,row,flush=True)
                mov.check(row['diferencias']==0 and row['agarres']==96 and not errors,'Revisar '+kind+' '+label)
            page.close()
        browser.close()
    args.salida.write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')


if __name__=='__main__':
    main()
