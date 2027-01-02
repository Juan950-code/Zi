"""Prueba de movimiento ZS.2.4.1 en el campamento de Phaser, sin partida persistente.

Ejecutar con Python y Playwright. Indicar --html para la edición autónoma o
--phaser para la modular. La instrumentación solo se añade en memoria.
"""
import argparse
import json
import os
from pathlib import Path
import shutil
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = 'https://localhost/index.html?campamento=zs23'

# Deja a Phaser procesar el teclado, las físicas y las actualizaciones del juego.
# El reloj manual permite medir también las ventanas de menos de 250 ms.
OBSERVER = """
window.qa241 = {
 get loaded(){return zsCamp && ready && started && !!scene?.game?.isRunning},
 begin(fps){
   scene.game.loop.sleep();
   this.clock = scene.game.loop.time || performance.now();
   this.delta = 1000/fps;
   this.hist = {};
   this.total = 0;
   this.original = JSON.stringify(localStorage);
 },
 tick(ms){
   const seq=[],dt=this.delta;
   for(let j=0;j<Math.ceil(ms/dt-1e-6);j++){
     this.clock+=dt;
     scene.game.step(this.clock,dt);
     const img=player.getAt(0), f=img.zs242?{...img.zs242,id:img.zs242.key}:img.zs241;
     this.total++;
     const anchor=[img.scaleX,img.scaleY,img.displayOriginX,img.displayOriginY,
                   player.body.width,player.body.height,img.rotation,img.frame.cutWidth,img.frame.cutHeight];
     if(anchor.join(',')!==(img.zs242?'1,1,64,80,18,10,0,128,128':'1,1,48,58,18,10,0,96,96'))
       throw Error('Cambio de escala, pivote, colisión o rotación en '+img.texture.key+' '+anchor);
     if(f){
       if(!Number.isInteger(f.i)||!Number.isInteger(f.dir)||f.dir<0||f.dir>7)
         throw Error('Pose inválida '+JSON.stringify(f));
       const code=f.id+f.v;
       (this.hist[code]??=new Set()).add(f.i);
       seq.push({code,i:f.i,dir:f.dir,food:f.food,item:f.item,ms:(j+1)*dt});
     }
   }
   return {seq,hp,food,energy,x:player.x,y:player.y,roll,guarding,menu:inMenu(),
    shield:run.shield,meal:meal?.k,shieldLife:worn(z,5)?.life,
    axeLife:itemReady('axe')?.life,tool:handTool,action:action?.type,
    box:zsOpen?.k,bench:workPanel?.s?.k};
 },
 reset(x,y){player.body.reset(x,y)},
 shield(){
   if(worn(z,5)?.k!=='shield')dockItem(z,5,{k:'shield',n:1,life:limits.shield})
 },
 wolf(){
   const id='wolf',uid='wolf-qa241',x=player.x+30,y=player.y;
   special.set(uid,{id,uid,x,y,origin:{x,y},graphic:scene.add.image(x,y,'zsTree','0'),
    fight:{...encounter(id),tx:player.x,ty:player.y,radius:29,phase:'warn',timer:0}});
 },
 clearWolf(){
   special.get('wolf-qa241').graphic.destroy();
   special.delete('wolf-qa241');
 },
 hurt(n){changeHP(-n,'Prueba de movimiento')},
 foods(){return Object.keys(foods)},
 portion(k,n=1){
   food=25;preferred=k;bag[k]=n;sync();
   if(sum(z.slots,k)!==n)throw Error('No se pudo preparar la ración '+k);
   return foods[k][0]
 },
 count(k){return [bag[k],sum(z.slots,k)]},
 result(){
   if(this.original!==JSON.stringify(localStorage))throw Error('El campamento escribió en las partidas');
   return {actualizaciones:this.total,poses:Object.fromEntries(
    Object.entries(this.hist).map(([k,v])=>[k,v.size]))}
 }
};
"""


def check(condition, note):
    if not condition:
        raise AssertionError('Movimiento ZS.2.4.1 · '+note)


def instrument(source):
    marker = 'function update(time,delta){'
    check(source.count(marker) == 1, 'no se reconoce la función update del juego')
    return source.replace(marker, OBSERVER+'\n'+marker)


def load(page, html, phaser):
    standalone = instrument(html.read_text(encoding='utf-8')) if html else None

    def local(route):
        url = urlsplit(route.request.url)
        if standalone:
            if route.request.url == URL:
                return route.fulfill(body=standalone, content_type='text/html;charset=utf-8')
        elif url.hostname == 'cdn.jsdelivr.net' and url.path.endswith('.js'):
            return route.fulfill(path=phaser, content_type='application/javascript')
        elif url.hostname == 'localhost':
            asset = (ROOT/url.path.lstrip('/')).resolve()
            if asset.is_relative_to(ROOT) and asset.is_file():
                if asset.suffix == '.mjs':
                    js = asset.read_text(encoding='utf-8')
                    if url.path == '/src/game.mjs':
                        js = instrument(js)
                    return route.fulfill(body=js, content_type='application/javascript;charset=utf-8')
                return route.fulfill(path=asset)
        route.abort()

    page.route('**/*', local)
    page.goto(URL)
    page.wait_for_function("window.qa241?.loaded")


def run(page, fps):
    page.evaluate('fps=>qa241.begin(fps)',fps)
    kb = page.keyboard

    def tick(ms):
        return page.evaluate('ms=>qa241.tick(ms)',ms)

    def poses(sample, code):
        return [s for s in sample['seq'] if s['code']==code]

    def expect(sample, code, minimum=2):
        frames=poses(sample,code)
        actual={s['code'] for s in sample['seq']}
        check(len({f['i'] for f in frames})>=minimum, f'faltan poses de {code}, vistas {actual}')
        return frames

    def reset(x=450,y=280):
        page.evaluate('([x,y])=>qa241.reset(x,y)',[x,y])

    def close():
        kb.press('Escape')
        page.wait_for_selector('#modal',state='hidden')
        tick(350)

    expect(tick(1500),'1B',7)
    kb.down('d')
    walk=tick(680)
    expect(walk,'12A')
    expect(walk,'2B')
    kb.down('Shift')
    sprint=tick(620)
    expect(sprint,'3B')
    kb.up('Shift')
    kb.up('d')
    tick(500)
    # Sin flechas la esquiva debe mantener la orientación anterior.
    reset()
    kb.press('l')
    roll=tick(290)
    check(all(f['dir']==0 for f in expect(roll,'4A',5)) and roll['x']>450,
          'esquiva sin flechas invertida tras desplazarse al este')
    tick(640)
    reset()
    page.evaluate('qa241.shield()')
    kb.down('k')
    guard=tick(510)
    expect(guard,'shieldB',5)
    kb.up('k')
    tick(250)
    # Se introduce un lobo a punto de golpear, sin sustituir la IA ni defend().
    page.evaluate('qa241.wolf()')
    kb.down('k')
    parry=tick(340)
    kb.up('k')
    page.evaluate('qa241.clearWolf()')
    expect(parry,'6B',4)
    check(parry['hp']==guard['hp'] and guard['shieldLife']-parry['shieldLife']==1,
          'vida o desgaste incorrectos tras bloqueo perfecto')
    tick(600)
    for amount,code in [(14,'7A'),(15,'7B')]:
        page.evaluate('n=>qa241.hurt(n)',amount)
        expect(tick(380),code,4)

    # El mismo gesto no debe consumir dos raciones aunque se vuelva a pulsar F.
    kinds=page.evaluate('qa241.foods()')
    for k in kinds:
        gain=page.evaluate('k=>qa241.portion(k)',k)
        kb.press('f')
        kb.press('f')
        sample=tick(1080)
        frames=expect(sample,'10A' if k=='apple' else '10B',8)
        check(all(f['food']==k for f in frames),'alimento en mano incorrecto '+k)
        check(not sample.get('meal') and abs(sample['food']-(25+gain))<.2 and
              page.evaluate('k=>qa241.count(k)',k)==[0,0], 'consumo incorrecto de '+k)

    # Otra acción puede retirar la pila antes de que termine el bocado.
    page.evaluate("qa241.portion('berries')")
    kb.press('8')
    kb.press('f')
    tick(125)
    kb.press('q')
    dropped=page.evaluate("qa241.count('berries')[0]===0")
    sample=tick(1100)
    check(page.evaluate("qa241.count('berries')")==[0,0] and
          abs(sample['food']-(25 if dropped else 35))<.2, 'descarte durante el bocado')

    for x,code,field,key in [(410,'11A','box','chest'),(476,'hammerA','bench','workbench')]:
        reset(x,278)
        tick(60)
        kb.press('e')
        sample=tick(1100)
        expect(sample,code,6)
        check(sample['menu'] and sample.get(field)==key,'panel de '+key)
        close()

    reset(202,300)
    before=tick(150)
    kb.press('e')
    swing=tick(1400)
    tool=expect(swing,'12B')
    check(before['axeLife']-swing['axeLife']==1,'el hacha debe desgastarse una vez')
    check(not swing.get('action') and any(s['i']<10 for s in tool) and any(s['i']>=22 for s in tool),
          'falta sacar o guardar el hacha')

    # Interrumpir una comida al morir evita la recompensa y el cobro duplicado.
    page.evaluate("qa241.portion('apple')")
    kb.press('f')
    tick(120)
    page.evaluate('qa241.hurt(110)')
    fall=tick(1400)
    expect(fall,'8B',12)
    check(fall['hp']==0 and not fall.get('meal') and fall['menu'] and
          page.evaluate("qa241.count('apple')")==[1,1],'muerte durante la comida')
    page.click('#again')
    page.wait_for_selector('#modal',state='hidden')
    rise=tick(1480)
    expect(rise,'9A',12)
    check(rise['hp']==100 and rise['shield']>0 and 59<rise['food']<=60,'estado al reaparecer')
    result=page.evaluate('qa241.result()')
    return {**result,'alimentos':len(kinds),'fps_simulados':fps}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    source=parser.add_mutually_exclusive_group(required=True)
    source.add_argument('--html',type=Path)
    source.add_argument('--phaser',type=Path)
    parser.add_argument('--browser',type=Path,default=os.getenv('ZS_BROWSER') or shutil.which('chromium'))
    parser.add_argument('--fps',type=int,choices=[30,60],default=60)
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=str(args.browser.resolve()) if args.browser else None,
            args=['--disable-dev-shm-usage','--disable-gpu','--disable-background-networking',
                  '--disable-component-update','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND'])
        page=browser.new_page(offline=True,service_workers='block',viewport={'width':1280,'height':800})
        page.set_default_timeout(30000)
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        try:
            load(page,args.html,args.phaser)
            result=run(page,args.fps)
            check(not errors,'errores en consola')
            print(json.dumps(result,ensure_ascii=False))
        finally:
            if errors:
                print(errors[:5])
            browser.close()


if __name__=='__main__':
    main()
