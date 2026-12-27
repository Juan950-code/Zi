"""Control local de Zirion Studio. No crea commits ni publica."""
import sys, json, re, subprocess, platform, datetime, hashlib, argparse, os
from pathlib import Path
from perfiles import ROOT, comprobar

def run(*cmd):
    p=subprocess.run(cmd,cwd=ROOT,text=True,capture_output=True,timeout=180)
    if p.returncode:raise RuntimeError((p.stdout+p.stderr)[-1100:])
    return p.stdout.strip()

def suite():
    text=run('node','--test','--test-reporter=tap')
    counts={k:int(re.search(r'^# '+k+r' (\d+)',text,re.M)[1]) for k in ('tests','pass','fail','skipped','cancelled')}
    if counts['tests']!=counts['pass'] or not counts['pass']:raise ValueError(counts)
    return counts

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--phaser',type=Path,default=ROOT/'phaser.js')
    parser.add_argument('--salida',type=Path,default=ROOT/'resultados-zs')
    parser.add_argument('--exigir-catalogo',action='store_true')
    args=parser.parse_args()
    out=args.salida.resolve();out.mkdir(parents=True,exist_ok=True)
    os.chdir(ROOT)
    info={'studio':'ZS.1.1','juego':re.search(r"release: '([^']+)'",(ROOT/'src/config.mjs').read_text(encoding='utf8'))[1],
          'utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'sistema':platform.platform(),'node':run('node','-v')}
    try: info['revision']=run('git','rev-parse','HEAD')
    except Exception:info['revision']='Copia de trabajo sin Git'
    failures={}
    def step(key,fn):
        try:
            info[key]=fn();print(key,'OK',flush=True)
        except Exception as e:
            failures[key]=str(e)[:1200];print(key,'FALLO',str(e)[:200],flush=True)
    def browser():
        from navegador import probar
        path=args.phaser.resolve()
        info['phaser_sha256']=hashlib.sha256(path.read_bytes()).hexdigest()
        return probar(out,path)
    step('estructura',lambda:run('node','tools/validar-studio.mjs'))
    step('pruebas',suite)
    step('codex',comprobar)
    cat=info.get('codex',{})
    if len(cat.get('aislado',[]))!=10 or cat.get('limite')!=3:
        failures['registro']='No se confirmaron los diez perfiles y el límite de tres en Codex'
    local=len(cat.get('proyecto',[]))==10
    if args.exigir_catalogo and not local: failures['catalogo']='El proyecto no expone diez perfiles'
    step('navegador',browser)
    info['fallos']=failures
    info['estado']='BLOQUEADO' if failures else 'CONTROLES AUTOMÁTICOS SUPERADOS'
    (out/'calidad.json').write_text(json.dumps(info,ensure_ascii=False,indent=2),encoding='utf8')
    lines=['# Zirion Studio · '+info['studio'],info['estado'],'Juego '+info['juego'],info['utc'],info['revision'],
           'Catálogo aislado · '+str(len(cat.get('aislado',[])))+'/10',
           'Catálogo del proyecto · '+('detectado' if local else 'sin confirmar'),
           'La ejecución nativa requiere una ronda de equipo. Este informe no autoriza la publicación.',
           'Pruebas superadas · '+str(info.get('pruebas',{}).get('pass','pendientes'))]
    nav=info.get('navegador',{})
    if nav:
        lines+=['## Chromium '+nav['chromium']+' · 1280 × 800 · renderizado por software',
                '| Versión | Escena | FPS medios | p95 en ms |','|---|---|---:|---:|']
        for mode in ['modular','autonomo']:
            for scenario in ['reposo','caminata']:
                m=nav[mode][scenario]
                lines+=[f"| {mode} | {scenario} | {m['fps']} | {m['p95_ms']} |"]
        lines+=['','La medición usa requestAnimationFrame. El JSON incluye las muestras de Phaser y memoria JS.',
                'Cuatro iconos y tres máscaras verificados. Menú, desplazamiento, guardado, recarga y acceso a la gruta comprobados.']
    lines+=['','## Revisión antes de publicar','- [ ] Revisar las capturas y los fallos registrados.',
            '- [ ] Comparar rendimiento en el mismo equipo y registrar riesgos.',
            '- [ ] Confirmar permisos, rama, revisión, archivos y autorización específica.']
    lines += ['- '+k+' · '+v for k,v in failures.items()]
    (out/'calidad.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
    return int(bool(failures))
if __name__=='__main__':sys.exit(main())
