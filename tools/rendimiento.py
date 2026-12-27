"""Muestra de la escena activa en primer plano. Usa una partida de prueba con ?debug."""
import re

_SAMPLE = """ms => new Promise((resolve, reject) => {
  const heap = () => performance.memory?.usedJSHeapSize ?? null;
  const before = heap(), frames = [];
  const timeout = setTimeout(() => reject(Error('La animación no avanzó')), ms + 8000);
  let first, last;
  function frame(ts) {
    if (document.hidden) return reject(Error('Se ocultó la pestaña durante la medición'));
    if (last !== undefined && ts > last) frames.push(ts-last);
    first ??= ts;
    last = ts;
    const duration = ts-first;
    if (duration < ms) return requestAnimationFrame(frame);
    clearTimeout(timeout);
    if (frames.length < 3) return reject(Error('Muestra insuficiente de fotogramas'));
    frames.sort((a,b) => a-b);
    resolve({
      fps: +(1000*frames.length/duration).toFixed(2),
      p95_ms: +frames[Math.ceil(frames.length*.95)-1].toFixed(2),
      cuadros: frames.length, duracion_ms: Math.round(duration),
      heap_js_inicial_bytes: before, heap_js_final_bytes: heap()
    });
  }
  requestAnimationFrame(frame);
})"""


def medir(page):
    """Compara cadencia de requestAnimationFrame y FPS de Phaser, sin modificar el juego."""
    panel = page.locator('#diagnostics')
    panel.wait_for(state='visible', timeout=8000)
    def leer():
        m = re.search(r'(\d+) FPS\s*·\s*(-?\d+),\s*(-?\d+).*Sectores (\d+).*Entidades (\d+)',
                      panel.inner_text())
        if not m:
            raise RuntimeError('Diagnóstico de Phaser no reconocido')
        fps, x, y, sectores, entidades = map(int, m.groups())
        return dict(fps_phaser=fps, posicion=[x, y], sectores=sectores, entidades=entidades)

    page.wait_for_timeout(750)
    resultado = {'viewport': page.viewport_size, 'fuente': 'requestAnimationFrame y F3 de Phaser'}
    for nombre, tecla, ms in [('reposo', None, 1800), ('caminata', 's', 1050)]:
        inicio = leer()
        if tecla:
            page.keyboard.down(tecla)
        try:
            muestra = page.evaluate(_SAMPLE, ms)
        finally:
            if tecla:
                page.keyboard.up(tecla)
        fin = leer()
        resultado[nombre] = dict(muestra, inicio=inicio, fin=fin)
        if tecla and fin['posicion'][1] <= inicio['posicion'][1]:
            raise RuntimeError('No hubo avance hacia el sur. Verifica el foco y la ruta libre.')
    return resultado
