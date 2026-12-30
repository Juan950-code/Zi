"""Pruebas locales con contextos desechables y recursos sin red."""
import os, tempfile, subprocess, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
from rendimiento import medir
from piloto import comprobar_taller, comprobar_campamento, require
from arte import OBSERVADOR, MEDIR_ARTE, CLAVES, control

ROOT=Path(__file__).resolve().parents[1]
VISUAL="""async () => {
 const {lampArt,clipLamp}=await import('/src/lighting.mjs');
 const art={}, counts={}, imgs=new Set(), ratios=[];
 lampArt(art);
 for(const [k,c] of Object.entries(art)){
   const pixels=c.getContext('2d').getImageData(0,0,32,32).data;
   const n=pixels.filter((v,i)=>i%4===3&&v===255).length;
   if(c.width!==32||c.height!==32||n<120||n>800)throw Error(k+' icono invisible o incompleto');
   imgs.add(c.toDataURL());counts[k]=n;
 }
 if(imgs.size!==4)throw Error('Iconos duplicados');
 const cv=document.createElement('canvas');cv.width=cv.height=128;
 const g=cv.getContext('2d');
 for(const q of [0,1,2]){
   g.clearRect(0,0,128,128);g.save();
   clipLamp(g,Array.from({length:11},()=>Array(11).fill(1)),64,64,160,160,50,q);
   g.fillRect(0,0,128,128);g.restore();
   const a=g.getImageData(0,0,128,128).data.filter((v,i)=>i%4===3).reduce((a,b)=>a+b,0)/(255*Math.PI*2500);
   if(!(a>.97&&a<1.01))throw Error('Máscara incorrecta '+a);
   ratios.push(+a.toFixed(4));
 }
 return {iconos:counts,areas:ratios};
}"""

def probar(out,phaser,referencia=None):
    muestras={}
    stages={}
    report={}
    with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
        standalone=Path(tmp)/'juego.html'
        subprocess.run(['node','build.mjs',str(phaser),str(standalone)],cwd=ROOT,check=True)
        executable=os.getenv('ZS_BROWSER') or shutil.which('chromium')
        browser=pw.chromium.launch(executable_path=executable,args=['--disable-dev-shm-usage','--disable-gpu',
            '--disable-background-networking','--disable-component-update','--disable-sync',
            '--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND'])
        report['chromium']=browser.version
        for mode in ['modular','autonomo']:
            page=browser.new_page(offline=True,service_workers='block',viewport={'width':1280,'height':800})
            page.add_init_script(OBSERVADOR)
            page.set_default_timeout(35000)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)[:160]))
            def local(route):
                from urllib.parse import urlparse
                u=urlparse(route.request.url)
                if u.hostname=='cdn.jsdelivr.net' and mode=='modular':
                    return route.fulfill(path=str(phaser),content_type='application/javascript')
                if u.hostname=='localhost' and mode=='modular':
                    p=(ROOT/u.path.lstrip('/')).resolve()
                    if p.is_relative_to(ROOT) and p.is_file():
                        return route.fulfill(path=str(p),**({'content_type':'application/javascript'} if p.suffix=='.mjs' else {}))
                if u.scheme=='file' and mode=='autonomo' and route.request.is_navigation_request():
                    return route.continue_()
                route.abort()
            page.route('**/*',local)
            if mode=='autonomo':
                page.add_init_script("""if(!sessionStorage.seed){sessionStorage.seed='1';localStorage.setItem('supervivencia2d_mvp1',JSON.stringify({wood:7}))}""")
            page.goto(('http://localhost/index.html' if mode=='modular' else standalone.as_uri())+'?debug')
            stages[mode]=comprobar_taller(page,out,mode)
            page.click('#enterForest')
            page.wait_for_timeout(800)
            muestras[mode]=page.evaluate(MEDIR_ARTE,CLAVES)
            if mode=='modular':
                report['visual']=page.evaluate(VISUAL)
            report[mode]=medir(page)
            page.keyboard.press('u')
            page.locator('#modal-content').wait_for(state='visible')
            page.keyboard.press('Escape')
            page.locator('#modal-content').wait_for(state='hidden')
            page.keyboard.press('Escape')
            page.click('#pause-save')
            page.locator('#modal').wait_for(state='hidden')
            page.wait_for_function("localStorage.getItem('zirion.slot.1') !== null")
            saved=page.evaluate("JSON.parse(localStorage['zirion.slot.1']).data")
            if mode=='autonomo' and saved['bag']['wood']!=7:raise ValueError('Inventario antiguo incorrecto')
            page.keyboard.press('F3')
            page.wait_for_timeout(250)
            page.locator('#game canvas').first.screenshot(path=out/(mode+'.png'))
            page.reload();page.click('#enterForest');page.wait_for_timeout(700)
            if page.evaluate("JSON.parse(localStorage['zirion.slot.1']).data.bag.wood")!=saved['bag']['wood']:raise ValueError('Guardado distinto')
            import re
            coords=re.search(r'FPS\s*·\s*(-?\d+),\s*(-?\d+)',page.locator('#diagnostics').inner_text())
            if not coords or any(abs(int(coords[i+1])-saved[k])>3 for i,k in enumerate(['x','y'])):
                raise ValueError('Posición distinta al recargar')
            if mode=='modular':
                page.evaluate('''()=>{const key='zirion.slot.1',s=JSON.parse(localStorage[key]);
                  Object.assign(s.data,{x:1125,y:179});localStorage[key]=JSON.stringify(s);
                  window.addEventListener('pagehide',e=>e.stopImmediatePropagation(),true)}''')
                page.reload();page.click('#enterForest');page.wait_for_timeout(800)
                page.keyboard.press('e')
                page.wait_for_function("document.querySelector('#biome').textContent.includes('Gruta superficial')")
                page.wait_for_timeout(900)
                page.keyboard.press('F3')
                page.locator('#game canvas').first.screenshot(path=out/'gruta.png')
                page.keyboard.press('e')
                page.wait_for_function("!document.querySelector('#biome').textContent.includes('Gruta superficial')")
                report['gruta']='Entrada y salida verificadas'
            report[mode]['campamento']=comprobar_campamento(page,out,mode)
            if errors:raise RuntimeError(errors[:2])
            report[mode]['recarga']=True
            page.context.close()
        browser.close()
    require(stages['modular']==stages['autonomo'],'los diez lienzos de día y noche difieren entre versiones')
    report['escenas']=stages['modular']
    report['arte']=control(muestras,out,referencia)
    return report
