"""Inspección de solo lectura del catálogo de Codex. No inicia turnos."""
import json, os, subprocess, tempfile, shutil, tomllib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

def catalogo(cwd,home):
    messages=[
      dict(id=1,method='initialize',params=dict(clientInfo=dict(name='zirion_studio',version='2.4.2'))),
      dict(method='initialized',params={}),
      dict(id=2,method='config/read',params=dict(cwd=str(cwd),includeLayers=True))]
    env=dict(os.environ)
    if home is not None:
        home.mkdir(exist_ok=True);env['CODEX_HOME']=str(home)
    with subprocess.Popen(["codex","app-server"],cwd=cwd,env=env,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True) as p:
        import threading
        timer=threading.Timer(15,p.kill);timer.start()
        try:
            for m in messages:
                p.stdin.write(json.dumps(m)+"\n");p.stdin.flush()
                if "id" not in m:continue
                for line in p.stdout:
                    data=json.loads(line)
                    if data.get("id")==m["id"]:break
                else:raise RuntimeError("Codex no respondió")
            return data["result"]["config"].get("agents") or {}
        finally:
            timer.cancel();p.terminate()

def comprobar():
    src=ROOT/'.codex'
    roles={p.stem:tomllib.loads(p.read_text(encoding='utf8')) for p in (src/'agents').glob('*.toml')}
    def check(values):
        return sorted(k for k,v in roles.items() if values.get(k,{}).get('description')==v['description']
                      and Path(values[k].get('config_file','')).name==k+'.toml')
    result={'perfiles':len(roles),'aislado':[],'proyecto':[],'ejecucion_nativa':'Requiere sesión de equipo'}
    if not shutil.which('codex'):return result
    result['version']=subprocess.check_output(['codex','--version'],text=True).strip()
    with tempfile.TemporaryDirectory() as tmp:
        home=Path(tmp)/'studio'
        shutil.copytree(src/'agents',home/'agents')
        shutil.copyfile(src/'config.toml',home/'config.toml')
        values=catalogo(Path(tmp),home)
        result['aislado']=check(values)
        result['limite']=values.get('max_concurrent_threads_per_session')
        try:
            local=catalogo(ROOT,None)
            result['proyecto']=check(local)
            result['limite_proyecto']=local.get('max_concurrent_threads_per_session')
        except (RuntimeError,KeyError,OSError,ValueError) as exc:
            result['estado_local']='No se pudo confirmar el catálogo local ('+type(exc).__name__+')'
    return result
if __name__=='__main__':print(json.dumps(comprobar(),ensure_ascii=False))
