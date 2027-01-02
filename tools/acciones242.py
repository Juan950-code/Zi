"""Regresión de las 19 acciones de ZS.2.4.2 en el campamento temporal de Phaser.

Ejemplos: python tools/acciones242.py --phaser phaser.js
          python tools/acciones242.py --html Zirion-ZS.2.4.2.html --browser /ruta/chromium
Se ejecutan 30 y 60 Hz salvo que se indique --fps. Son pasos de simulación, no FPS medidos.
"""
import argparse
import json
import os
from pathlib import Path
import shutil
from unittest.mock import patch

from playwright.sync_api import sync_playwright
import movimiento241 as base


# Selección aprobada en el Taller, independiente de la tabla de la partida.
APPROVED = {
    'axe': 'B', 'pickaxe': 'A', 'shovel': 'B', 'hammer': 'A', 'sickle': 'B', 'knife': 'A',
    'rod': 'B', 'net': 'B', 'bucket': 'B', 'milk': 'A', 'shears': 'B', 'sonarPick': 'B',
    'heavyHammer': 'B', 'perfect': 'B', 'sword': 'B', 'spear': 'A', 'bow': 'B',
    'fists': 'A', 'shield': 'B',
}

# Solo se inyecta al servir el juego en memoria. Los casos usan el control de tiempo,
# la partida de prueba y el lobo de movimiento241. No se sustituyen reglas del juego.
OBSERVER = """
window.qa242 = {
 begin(fps,approved){
   qa241.begin(fps);
   this.approved=approved;
   this.hist={};
   z.packLevel=5;
   if(!changePack(z,5))throw Error('No se pudo preparar la mochila de prueba');
 },
 take(k){
   const chest=z.sites.find(s=>s.k==='chest').slots;
   const i=chest.findIndex(o=>o?.k===k);
   if(i<0||insert(z.slots,chest[i]))throw Error('Falta equipo del cofre de prueba '+k);
   chest[i]=null;recount()
 },
 equip(k){
   if(k&&!itemReady(k))this.take(k);
   if(!dress(z,4,k?itemReady(k):null)||(worn(z,4)?.k??null)!==k)
     throw Error('No se pudo equipar '+k);
   persist()
 },
 shield(){
   if(!dress(z,5,itemReady('shield'))||worn(z,5)?.k!=='shield')throw Error('Falta el escudo');
   persist()
 },
 get ore(){return resources.find(r=>r.uid==='start:0')},
 get cue(){return {...cueState(this.ore,clock),wait:1000*(this.ore.start+1.35-clock)}},
 get scanned(){return pulse?.targets.includes(this.ore)&&z.sonarUntil>clock},
 get cast(){return cast&&{id:cast.id,delay:cast.delay,gear:cast.gear}},
 get bench(){return z.sites.find(s=>s.k==='workbench').work},
 readyJob(){
   this.bench.orders=[{k:'hammer',n:1,left:.4}];
   return this.bench.stock.hammer||0
 },
 get panel(){
   const c=document.querySelector('#modal canvas.use241');
   return !!c&&c.offsetWidth>0&&c.offsetHeight>0&&
     c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>0)
 },
 target(){
   qa241.wolf();
   const f=special.get('wolf-qa241').fight;
   f.timer=f.wind=foes.wolf[5]
 },
 stock(id){
   const uid=id+'-qa242',a=bond({uid,id,x:player.x+28,y:player.y},clock);
   z.bonds[uid]={...a,tame:true,away:false,order:'wait',trust:visits(id),goods:2};
   wildlife.adopt(z.bonds[uid])
 },
 goods(id){return z.bonds[id+'-qa242'].goods},
 free(){bag.wood-=64;sync()},
 fill(){
   while(z.slots.includes(null))z.slots[z.slots.indexOf(null)]={k:'wood',n:64,life:0};
   recount()
 },
 count(k){
   if(bag[k]!==sum(z.slots,k))throw Error('Desajuste de la mochila para '+k);
   return [bag[k],sum(z.floor.map(o=>o.o),k)]
 },
 fish(){
   const a=angling();
   return [a.attempts,a.xp,species.reduce((n,_,i)=>n+this.count('fish'+i)[0],0),
           Object.values(a.log).reduce((n,f)=>n+f.count,0)]
 },
 read(tool){
   const img=player.getAt(0),f=img.zs242,g=img.zs241;
   const geom=[img.scaleX,img.scaleY,img.displayOriginX,img.displayOriginY,
     player.body.width,player.body.height,img.rotation,img.frame.cutWidth,img.frame.cutHeight];
   const expected=f?'1,1,64,80,18,10,0,128,128':'1,1,48,58,18,10,0,96,96';
   if(geom.join(',')!==expected)throw Error('Anclaje, escala o colisión en '+img.texture.key+' '+geom);
   if(f){
     const {key,i,dir,tier,v}=f,n=({rod:18,net:16,fists:24})[key]||12;
     const num=String(Object.keys(this.approved).indexOf(key)+1).padStart(2,'0');
     if(g||this.approved[key]!==v||!Number.isInteger(i)||i<0||i>=n||
        !Number.isInteger(dir)||dir<0||dir>7||!Number.isInteger(tier)||tier<0||tier>7||
        !img.texture.key.startsWith('zs242Body'+num+v+'_'+dir+'_')||img.frame.name!==String(i))
       throw Error('Pose o recorte inválido '+img.texture.key+' '+JSON.stringify(f));
     (this.hist[key]??=new Set()).add(i)
   }else if(img.texture.key.startsWith('zs242'))throw Error('Textura de acción residual');
   return {key:f?.key||(g?g.id+g.v:img.texture.key),i:f?.i??g?.i,dir:f?.dir,tier:f?.tier,
     miss:f?.miss,life:tool?itemReady(tool)?.life??0:undefined,action:action?.type,hit:action?.hit,
     hp,energy,guarding,menu:inMenu(),bench:workPanel?.s?.k,shot:!!shot,foe:special.get('wolf-qa241')?.fight.hp}
 },
 tick(ms,tool){
   const seq=[],dt=qa241.delta;
   for(let j=0;j<Math.ceil(ms/dt-1e-6);j++){
     qa241.clock+=dt;
     scene.game.step(qa241.clock,dt);
     qa241.total++;
     seq.push({...this.read(tool),ms:(j+1)*dt})
   }
   return seq
 },
 result(){
   const {actualizaciones}=qa241.result();
   return {actualizaciones,poses:Object.fromEntries(Object.entries(this.hist).map(([k,a])=>[k,a.size]))}
 }
};
"""


def check(ok, reason):
    if not ok:
        raise AssertionError('Acciones ZS.2.4.2 · '+reason)


def load(page, html, phaser):
    original = base.instrument

    def instrument(source):
        # Leer el color en tiempo real permite pulsar PARAR en rojo y en verde
        # sin modificar el ángulo, el azar, el reloj ni el cálculo del resultado.
        marker = 'function inside(a){'
        check(source.count(marker) == 1, 'no se reconoce el carrete de pesca')
        return original(source).replace(marker, 'qa242.green=()=>inside(angle);\n'+marker)

    with patch.object(base, 'OBSERVER', base.OBSERVER+OBSERVER), patch.object(base, 'instrument', instrument):
        base.load(page, html, phaser)


def run(page, fps):
    ev, kb = page.evaluate, page.keyboard
    ev('([fps,a])=>qa242.begin(fps,a)', [fps, APPROVED])
    interval = 1000/fps
    impacts = {}

    def tick(ms, tool=None):
        return ev('([ms,k])=>qa242.tick(ms,k)', [ms,tool])

    def reset(x=450, y=280):
        ev('([x,y])=>qa241.reset(x,y)', [x,y])
        tick(80)

    def equip(tool):
        ev('k=>qa242.equip(k)', tool)
        tick(70)

    def life(tool):
        return ev('k=>qa242.read(k).life', tool)

    def count(k):
        return ev('k=>qa242.count(k)', k)

    def poses(seq, key, minimum=7, tier=None):
        frames = [f for f in seq if f['key']==key]
        indices = [f['i'] for f in frames]
        seen = list(dict.fromkeys(f['key'] for f in seq))
        check(len(set(indices))>=minimum, f'{key}, poses {indices} en {seen}')
        # La caña oscila entre 8, 9 y 10 antes de que pique un pez.
        check(all(i<=j or (key=='rod' and i==10 and j==8) for i,j in zip(indices,indices[1:])),
              f'{key}, reinicio inesperado {indices}')
        check(len({f.get('dir') for f in frames})==1, f'{key}, cambio de rumbo')
        if tier is not None:
            check(all(f['tier']==tier for f in frames), f'{key}, material incorrecto')
        return frames

    def close():
        kb.press('Escape')
        page.wait_for_selector('#modal', state='hidden')
        end = tick(350)[-1]
        check(not end['menu'] and end['key']=='1B', f'no se recuperó el reposo tras cerrar {end}')

    def strike(key, tool, tier, impact, end, speed=1, wear=1):
        before = life(tool)
        kb.press('e')
        seq = tick(1150,tool)
        frames = poses(seq,key,tier=tier)
        hits = [f for f in seq if f.get('hit')]
        check(hits and not seq[-1].get('action'), f'{key}, sin contacto o sin fin')
        first = hits[0]
        check(first['key']==key and first['i']==7, f'{key}, pose de impacto {first}')
        finish = next(f for f in seq if f['ms']>first['ms'] and not f.get('action'))
        for frame, expected in [(first,impact/speed),(finish,end/speed)]:
            check(-.01<=frame['ms']-expected<=interval+.01, f'{key}, reloj {frame["ms"]} frente a {expected}')
        check(all(f['life']==before-(wear if f['ms']>=first['ms'] else 0) for f in seq),
              f'{key}, desgaste fuera del contacto o duplicado')
        check(frames[0]['i']<=1 and frames[-1]['i']==11, f'{key}, faltan preparación o recuperación')
        impacts[key if key==tool else key+'-'+tool] = [round(first['ms'],2),round(finish['ms'],2)]
        return seq

    # Al cancelar antes del impacto tampoco debe aparecer un golpe diferido.
    reset(202,300)
    old = life('axe')
    kb.press('e')
    poses(tick(310),'axe',2)
    kb.press('Escape')
    cancel = tick(960,'axe')
    check(all(not f.get('hit') and not f.get('action') and f['life']==old for f in cancel)
          and cancel[-1]['key']=='1B' and not cancel[-1]['menu'], 'Esc antes del hachazo')

    # Árbol y roca del campamento. La extracción y la guarda rodean cada golpe.
    for x,y,key,hit,end in [(202,300,'axe',525,840),(110,340,'pickaxe',500,800)]:
        reset(x,y)
        seq = strike(key,key,0,hit,end)
        check(any(f['key']=='12B' and f['i']<10 for f in seq) and
              any(f['key']=='12B' and f['i']>=22 for f in seq), f'{key}, transiciones')

    reset(190,47)
    equip('shovel')
    seeds = count('seed')[0]
    strike('shovel','shovel',1,520,780,1.05)
    check(count('seed')==[seeds+1,0], 'pala, entrega de semillas')

    for x,y,key,fiber,berries in [(460,410,'sickle',4,2),(200,436,'knife',2,2)]:
        reset(x,y)
        equip(key)
        old = [count(k)[0] for k in ('fiber','berries')]
        strike(key,key,1,520,780,1.05)
        tick(550)
        check([count(k)[0]-n for k,n in zip(('fiber','berries'),old)]==[fiber,berries],
              f'{key}, cosecha incorrecta')

    # La ventana amarilla se abre con un golpe real en la veta inicial de cobre.
    reset(*ev('[qa242.ore.x-26,qa242.ore.y+12]'))
    equip('spick')
    strike('pickaxe','spick',1,500,800,1.05)
    check(ev('qa242.ore.damage===1'), 'primer golpe de cobre')
    tick(ev('qa242.cue.wait'))
    check(ev('qa242.cue.ready'), 'ventana de golpe perfecto')
    strike('perfect','spick',1,500,800,1.05,.5)
    check(ev('qa242.ore.damage===3'), 'daño doble del golpe perfecto')

    equip('sonarPick')
    old = life('sonarPick')
    kb.press('z')
    scan = tick(980)
    poses(scan,'sonarPick')
    kb.press('z')
    retry = tick(400)
    check(ev('qa242.scanned') and life('sonarPick')==old-2 and
          all(f['key']!='sonarPick' for f in retry), 'sondeo, coste o recarga')

    # Terminar el pedido a mitad del golpe vuelve a dibujar la mesa.
    # El gesto debe mantener el lienzo y el reloj sin gastar el martillo.
    reset(476,278)
    for tool in ('hammer','heavyHammer'):
        equip(tool)
        old = life(tool)
        stock = ev('qa242.readyJob()')
        kb.press('e')
        sample = tick(1100,tool)
        frames = poses(sample,tool,tier=1 if tool=='hammer' else 5)
        check(ev('qa242.bench.stock.hammer')==stock+1 and ev('qa242.panel'),
              f'{tool}, pedido o lienzo tras actualizar la mesa')
        check(frames[-1]['i']==11 and sample[-1].get('bench')=='workbench' and
              all(f['life']==old and f['menu'] for f in sample), f'{tool}, interacción con la mesa')
        close()

    # El entrenamiento sin enemigo no consume munición, resistencia ni usos.
    reset()
    weapons = [('sword',26,13), ('spear',34,19), ('bow',22,14), ('fists',9,9)]
    # La ventana del ataque de la partida dura 220 ms. A 30 Hz caben 6
    # actualizaciones completas por golpe y a 60 Hz caben 13.
    def attacks(seq,key,punches=1):
        frames = poses(seq,key,(6 if fps==30 else 12)*punches)
        for j in range(punches):
            indices = [f['i']-12*j for f in frames if f['i']//12==j]
            check(len(indices)==(6 if fps==30 else 13) and indices[0]<=2 and
                  7 in indices and indices[-1]>=10, f'{key}, golpe {j+1} incompleto {indices}')
        return frames

    for key,_,_ in weapons:
        tool = None if key=='fists' else key
        equip(tool)
        before = ev('k=>qa242.read(k)',tool)
        arrows = count('arrow')
        kb.press('j')
        sample = tick(560 if not tool else 930,tool)
        if not tool:
            kb.press('j')
            sample += tick(630)
        attacks(sample,key,2 if not tool else 1)
        check(sample[-1]['key']=='1B', f'{key}, secuencia de práctica incompleta')
        check(all(f['energy']==before['energy'] and f.get('life')==before.get('life') for f in sample)
              and count('arrow')==arrows, f'{key}, coste de práctica')

    # Con objetivo, dos pulsaciones inmediatas deben dar un solo ataque.
    ev("qa242.take('arrow')")
    check(count('arrow')==[12,0],'flechas de entrenamiento en el cofre')
    for key,damage,cost in weapons:
        tool = None if key=='fists' else key
        equip(tool)
        ev('qa242.target()')
        before = ev('k=>qa242.read(k)',tool)
        arrows = count('arrow')[0]
        kb.press('j')
        kb.press('j')
        attack = tick(430,tool)
        check(all(f['foe']==52-damage and f['energy']==before['energy']-cost for f in attack),
              f'{key}, daño doble o coste incorrecto')
        check((not tool or all(f['life']==before['life']-1 for f in attack))
              and count('arrow')==[arrows-(1 if key=='bow' else 0),0], f'{key}, desgaste o munición')
        check(any(f['shot'] for f in attack)==(key=='bow'), f'{key}, proyectil')
        ev('qa241.clearWolf()')
        frames = attacks(attack+tick(670),key)
        check(all(f['dir']==0 for f in frames), f'{key}, no se orientó al enemigo')

    # Guardia sostenida, choque normal y bloqueo perfecto de otro golpe.
    ev('qa242.shield()')
    kb.down('k')
    hold = tick(560,'shield')
    frames = poses(hold,'shield',5)
    check(all(f['i']<=5 for f in frames) and all(f['i']==5 for f in hold[-4:]),
          'escudo, falta mantener la guardia')
    ev('qa241.wolf()')
    block = tick(480,'shield')
    ev('qa241.clearWolf()')
    kb.up('k')
    impact = [f['i'] for f in block if f['key']=='shield' and f['i']>=6]
    check(sorted(set(impact))==list(range(6,12)) and impact==sorted(impact)
          and not any(f['key'] in ('7A','7B','6B') for f in block), f'choque de escudo {impact}')
    check(block[-1]['life']==hold[-1]['life']-1 and block[-1]['hp']==hold[-1]['hp']-4,
          'coste de la defensa normal')
    tick(300)
    ev('qa241.wolf()')
    kb.down('k')
    parry = tick(350,'shield')
    kb.up('k')
    ev('qa241.clearWolf()')
    poses(parry,'6B',4)
    check(parry[-1]['life']==block[-1]['life']-1 and parry[-1]['hp']==block[-1]['hp'],
          'coste del bloqueo perfecto')
    check(tick(600)[-1]['key']=='1B','soltar la guardia')

    reset(100,470)
    for key,tool,wait,last in [('rod','rod2',12,17),('net','net',8,15)]:
        equip(tool)
        tier = 1 if key=='rod' else 0
        for test in ('retirar','cerrar','fallar','acertar'):
            before = ev('qa242.fish()')
            old = life(tool)
            kb.press('p')
            start = tick(300,tool)
            cast = ev('qa242.cast')
            check(cast and cast['gear']==tool, f'{tool}, falta el lance')
            expected = before.copy()
            expected[0] += 1
            if test!='retirar':
                # Al empezar el minijuego, la animación tiene que esperar a PARAR.
                waiting = start+tick(1000*cast['delay']+100)
                # La pose 7 de la caña empieza justo al caer el flotador.
                # Debe aparecer antes de entrar en las poses de espera.
                frames = poses(waiting,key,wait+1,tier=tier)
                check(ev('qa242.panel'),f'{tool}, no se ve el lance en el carrete')
                check(all(f['i']<=wait for f in frames) and all(f['menu'] and f['i']==wait
                      for f in waiting[-4:]), f'{tool}, captura anticipada')
            if test in ('retirar','cerrar'):
                kb.press('Escape')
                page.wait_for_selector('#modal',state='hidden')
                cancelled = tick(750)
                finish = poses(cancelled,key,5,tier=tier)
                check(finish[0]['i']==wait+1 and finish[-1]['i']==last and all(f['miss'] for f in finish)
                      and not ev('qa242.cast') and cancelled[-1]['key']=='1B'
                      and not cancelled[-1]['menu'], f'{tool}, error al {test}')
            else:
                win = test=='acertar'
                page.wait_for_function("""win=>{
                    if(qa242.green()!==win)return false;
                    document.querySelector('#stopReel').click();
                    return true
                }""",arg=win)
                kb.press('Space')
                finish = poses(tick(920),key,5,tier=tier)
                check(finish[0]['i']==wait+1 and finish[-1]['i']==last
                      and all(f['miss']==(not win) for f in finish), f'{tool}, final del lance')
                check(('¡Captura!' in page.locator('#reelMsg').inner_text())==win,
                      f'{tool}, resultado en el carrete')
                if win:
                    species_id = cast['id']
                    qty = 2 if key=='net' and species_id<3 else 1
                    expected[1] += 5*(species_id+1)*qty
                    expected[2] += qty
                    expected[3] += qty
                close()
            check(life(tool)==old-1 and ev('qa242.fish()')==expected,
                  f'{tool}, intento, uso, registro, peces o experiencia al {test}')

    # La misma tecla G da acceso a las tres acciones. Con la mochila llena,
    # la lana va al suelo y se recoge una vez al liberar un hueco.
    for key,tool,item,animal,label in [
        ('bucket','bucket','water',None,'Recoger 6 aguas'),
        ('milk','bucket','milk','cow','Recoger Leche'),
        ('shears','shears','wool','sheep','Recoger Lana'),
    ]:
        equip(tool)
        old = life(tool)
        if animal:
            ev('id=>qa242.stock(id)',animal)
        if item=='wool':
            ev('qa242.fill()')
        check(count(item)==[0,0], f'{item}, inventario inicial')
        kb.press('g')
        button = page.locator('#modal button').filter(has_text=label)
        button.click()
        seq = tick(1250,tool)
        frames = poses(seq,key)
        check(ev('qa242.panel'),f'{key}, no se ve el gesto en Ganadería')
        check(frames[-1]['i']==11 and all(f['menu'] and f['life']==old-1 for f in seq),
              f'{key}, animación en ganadería o desgaste')
        if animal:
            check(ev('id=>qa242.goods(id)',animal)==0 and button.is_disabled(),
                  f'{key}, recogida duplicada')
        close()
        expected = ([0,2] if item=='wool' else [2,0]) if animal else [6,0]
        check(count(item)==expected, f'{item}, entrega de producto')
    kb.press('e')
    tick(160)
    check(count('wool')==[0,2], 'desaparece la lana al intentar recoger sin espacio')
    ev('qa242.free()')
    kb.press('e')
    tick(220)
    check(count('wool')==[2,0], 'no se recuperó la lana tras liberar una casilla')

    result = ev('qa242.result()')
    check(set(result['poses'])==set(APPROVED), 'cobertura incompleta de las 19 acciones')
    return {**result,'fps_simulados':fps,'impacto_y_fin_ms':impacts}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument('--html',type=Path)
    source.add_argument('--phaser',type=Path)
    parser.add_argument('--browser',type=Path,default=os.getenv('ZS_BROWSER') or shutil.which('chromium'))
    parser.add_argument('--fps',type=int,choices=[30,60])
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=str(args.browser.resolve()) if args.browser else None,
            args=['--disable-dev-shm-usage','--disable-gpu','--disable-background-networking',
                  '--disable-component-update','--disable-sync','--no-first-run','--host-resolver-rules=MAP * ~NOTFOUND'])
        try:
            for fps in ([args.fps] if args.fps else [30,60]):
                page = browser.new_page(offline=True,service_workers='block',viewport={'width':1280,'height':800})
                errors = []
                page.on('pageerror',lambda error:errors.append(str(error)))
                try:
                    load(page,args.html,args.phaser)
                    result = run(page,fps)
                    check(not errors,'errores de JavaScript en partida')
                    result['version'] = 'autónoma' if args.html else 'modular'
                    print(json.dumps(result,ensure_ascii=False),flush=True)
                finally:
                    if errors:
                        print(errors[:5])
                    page.close()
        finally:
            browser.close()


if __name__=='__main__':
    main()
