"""Regresiones de ZS.2.2 y ZS.2.3 en la aplicación real, con datos desechables."""
from hashlib import sha256

def require(value,reason):
    if not value: raise ValueError('Piloto · '+reason)

def comprobar_taller(page,out,mode):
    from base64 import b64decode
    before=page.evaluate("Object.fromEntries(Object.entries(localStorage))")
    page.click('#openPilot')
    page.wait_for_selector('#artStage')
    page.evaluate("""()=>{artScrub.value=0;artScrub.dispatchEvent(new Event('input'));artEquip.click();artLeft.click();
        artAction.value='attack';artAction.dispatchEvent(new Event('change'));artScrub.value=5;
        artScrub.dispatchEvent(new Event('input'))}""")
    page.wait_for_timeout(350)
    page.keyboard.press('F3')
    page.screenshot(path=out/('taller-'+mode+'.png'))
    page.keyboard.press('F3')
    require(page.locator('#artFrame').inner_text()=='6 / 12','paso manual del ataque')
    stage={}
    for key,texture,pose in [('hero',page.evaluate('artStage.dataset.texture'),5),('chest','zsChest',0),('tree','zsTree',0),
                             ('workbench','zsBench',0),('sword','v3sword','__BASE')]:
        if key!='hero': page.click('[data-art="'+key+'"]')
        for light in ('dia','noche'):
            rgba=page.evaluate("artStage.toDataURL()")
            stage[key+'-'+light]=sha256(b64decode(rgba.split(',')[1])).hexdigest()
            page.click('#artLight')
        with page.expect_download() as download: page.click('#artExport')
        # Compara el PNG realmente descargado contra el recorte, sin asumir la codificación PNG.
        result=page.evaluate("""async ([key,id,bytes])=>{
          const img=await createImageBitmap(new Blob([new Uint8Array(bytes)],{type:'image/png'}));
          const t=window.__zsTextures.get(key), f=t.get(String(id)), {cutX:x,cutY:y,cutWidth:w,cutHeight:h}=f;
          if(img.width!==w||img.height!==h)return false;
          const c=document.createElement('canvas'); c.width=w;c.height=h;
          const g=c.getContext('2d');g.drawImage(img,0,0);
          const a=g.getImageData(0,0,w,h).data,b=t.getSourceImage(String(id)).getContext('2d').getImageData(x,y,w,h).data;
          return a.every((v,i)=>v===b[i])
        }""",[texture,pose,list(download.value.path().read_bytes())])
        require(result,'el PNG difiere del recorte de '+key)
        page.click('#artReference')
        require('Clásico' in page.locator('#artName').inner_text(), 'vista anterior de '+key)
        page.click('#artReference')
    page.keyboard.press('Escape')
    page.wait_for_selector('#enterForest')
    require(before==page.evaluate("Object.fromEntries(Object.entries(localStorage))"),'el visor modificó una partida')
    return stage

def comprobar_campamento(page,out,mode):
    page.keyboard.press('Escape')
    page.click('#pause-close')
    page.wait_for_selector('#enterForest')
    before=page.evaluate('Object.fromEntries(Object.entries(localStorage))')
    page.click('#openPilot')
    page.click('#testCamp')
    page.wait_for_selector('#exitCamp')
    page.wait_for_function("window.__zsTextures?.game.scene.scenes[0].children.list.some(v=>v.list?.[0]?.zs241?.id===1&&v.list[0].zs241.item==='sword')")
    page.keyboard.press('F3')
    page.wait_for_timeout(400)
    page.screenshot(path=out/('campamento-'+mode+'.png'))
    page.evaluate("""()=>{
       const list=__zsTextures.game.scene.scenes[0].children.list;
       const hero=list.find(o=>o.list?.[0]?.zs241?.item==='sword');
       const img=key=>list.find(o=>o.texture?.key===key);
       window.camp={hero,bench:img('zsBench'),chest:img('zsChest'),frames:new Set(),attacked:false};
       hero.scene.events.on('postupdate',()=>{
         camp.frames.add(camp.bench.frame.name);
         if(hero.list[0].zs242?.key==='sword')camp.attacked=true;
       })
    }""")
    require(page.evaluate("""()=>{const {hero,bench,chest}=camp;
      return hero.body.width===18&&hero.body.height===10&&hero.list[0].displayOriginY===58
       &&chest.displayWidth===56&&chest.displayHeight===48&&bench.displayWidth===76&&bench.displayHeight===64}"""),'dimensiones físicas o visuales')
    page.keyboard.press('j')
    page.wait_for_function('camp.attacked && camp.frames.size>=2',timeout=4000)
    page.wait_for_timeout(350)
    for key,cond,label in [('a','camp.hero.x<410','Cofre del bosque'),('d','camp.hero.x>480','Mesa de trabajo')]:
        page.keyboard.down(key)
        try: page.wait_for_function(cond,timeout=3000)
        finally: page.keyboard.up(key)
        page.keyboard.press('e')
        page.wait_for_function("text=>document.getElementById('modal-title').innerText.includes(text)",arg=label,timeout=3000)
        if key=='a': page.wait_for_function("camp.chest.frame.name==='5'",timeout=2500)
        page.keyboard.press('Escape')
        page.wait_for_selector('#modal',state='hidden')
        page.wait_for_function("camp.chest.frame.name==='0'",timeout=2500)
    page.keyboard.press('Escape')
    page.click('#openPilot')
    page.click('#artEquip')
    page.keyboard.press('Escape')
    page.wait_for_selector('#modal',state='hidden')
    page.wait_for_function("camp.hero.list[0].zs241?.id===1",timeout=4000)
    require(page.evaluate("camp.hero.list[0].zs241?.id===1 && camp.hero.list[0].zs241.item==='sword'"),'el visor alteró el equipo')
    comprobar_recoleccion(page,out,mode)
    page.click('#exitCamp')
    page.wait_for_selector('#enterForest')
    require(before==page.evaluate('Object.fromEntries(Object.entries(localStorage))'),'la prueba alteró las ranuras persistentes')
    return 'Espada, tala, minería, recolección, movimiento, cofre, estación, pausa, retorno y aislamiento correctos'

def comprobar_recoleccion(page,out,mode):
    """En la copia desechable solo reposicionamos al explorador. La interacción se hace con E."""
    import json
    from arte import MEDIR_ARTE
    results={}
    for x,y,task,direction in [(202,300,'chop',0),(110,344,'mine',0),(513,409,'gather',4)]:
        page.evaluate("""([x,y])=>{
          const {hero}=camp;
          hero.body.reset(x,y);camp.poses=[];camp.pos=[x,y];
          if(!camp.checkHarvest){
            camp.checkHarvest=true;
            hero.scene.events.on('postupdate',()=>{
              const img=hero.list[0];
              if(!img.texture.key.startsWith('zsWork')&&!['axe','pickaxe'].includes(img.zs242?.key))return;
              camp.poses.push([img.texture.key,Number(img.frame.name),img.scaleX,img.scaleY,
                img.displayOriginX,img.displayOriginY,hero.body.width,hero.body.height,hero.x,hero.y])
            })
          }
        }""",[x,y])
        page.wait_for_timeout(160)
        page.keyboard.press('e')
        page.wait_for_function("camp.poses.length && camp.hero.list[0].zs241?.id===1 && camp.hero.list[0].zs241.item==='sword'",timeout=8500)
        poses=page.evaluate("camp.poses")
        name=poses[0][0]
        pivot=[48,58] if task=='gather' else [64,80]
        prefix={'gather':'zsWork','chop':'zs242Body01B_','mine':'zs242Body02A_'}[task]+str(direction)
        require(name==prefix if task=='gather' else name.startswith(prefix+'_'),'hoja equivocada '+name)
        require(all(a[0]==name and a[2:]==[1,1,*pivot,18,10,x,y] for a in poses),'escala, orientación o ancla de '+task)
        require(min(a[1] for a in poses)<7<=max(a[1] for a in poses),'contacto de '+task)
        frames=page.evaluate(MEDIR_ARTE,[name])
        require(len(frames)==12,'doce poses de '+task)
        heights=page.evaluate("""key=>{
          const t=__zsTextures.get(key);
          return Array.from({length:12},(_,i)=>{
            const f=t.get(String(i)),g=t.getSourceImage(String(i)).getContext('2d');
            const px=g.getImageData(f.cutX,f.cutY,f.cutWidth,f.cutHeight).data;
            let lo=f.cutHeight,hi=0;
            for(let j=3;j<px.length;j+=4)if(px[j]===255){
              const y=Math.floor(j/(4*f.cutWidth));lo=Math.min(lo,y);hi=Math.max(hi,y)
            }
            return hi-lo+1
          })
        }""",name)
        # La silueta incluye el extremo del hacha o pico al levantarlo.
        reference={'chop':[48,48,49,56,58,55,47,46,46,47,48,48],
                   'mine':[48,48,49,50,51,49,47,46,46,47,48,48],
                   'gather':[48,48,48,49,49,48,48,47,47,47,48,48]}
        require(heights==reference[task],'altura con herramienta de '+task+str(heights))
        page.keyboard.press('Escape')
        page.click('#openPilot')
        page.evaluate("""([key,dir])=>{
           artScrub.value=0;artScrub.dispatchEvent(new Event('input'));
           artAction.value=key;artAction.dispatchEvent(new Event('change'));
           for(let i=0;i<2;i++)(dir===0?artLeft:artRight).click()
        }""",[task,direction])
        texture=page.evaluate('artStage.dataset.texture') if task!='gather' else 'zsWorkPreview'
        preview=page.evaluate(MEDIR_ARTE,[texture])
        hashes=[frames[name+'#'+str(i)]['rgba'] for i in range(12)]
        require(hashes==[preview[texture+'#'+str(i)]['rgba'] for i in range(12)],'visor y mundo difieren en '+task)
        page.click('#artReference')
        page.click('#artReference')
        page.keyboard.press('Escape')
        page.wait_for_selector('#modal',state='hidden')
        results[task]={'direccion':direction,'alturas':heights,'hashes':hashes,'escala':1,'ancla':pivot,'colision':[18,10]}
    (out/('recoleccion-'+mode+'.json')).write_text(json.dumps(results,indent=2),encoding='utf8')
