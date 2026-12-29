# Mapa técnico

## Zirion Studio · ZS.2.1

tools/arte.py observa el registro de texturas de Phaser desde Playwright en un contexto de prueba. Lee los recortes de la textura motion y los nueve objetos exclusivos. La comparación usa dimensiones, coordenadas, tamaño de atlas y huella SHA-256 de los bytes RGBA. No se inyecta el observador en el HTML distribuido. El índice de referencia docs/referencias/39e8490.json registra la versión autónoma anterior. Para nuevas variantes, añadir un caso reproducible y mantener separada la referencia por escena.

La entrada modular index.html carga Phaser y src/game.mjs. style.css controla la presentación. Revisa src/config.mjs para datos y src/saves.mjs junto al controlador principal para persistencia.

- Mundo y exploración en caves, mining, spatial y lighting dentro de src. Consulta ../CUEVAS.md para controles y rutas.
- Las estaciones usan smith.mjs. registerJobs incorpora recetas con estación. advanceWork procesa orders y guarda artículos en stock y piezas individuales en finished. z.queue queda para trabajos manuales. Ver ../ESTACIONES.md.
- Combate, fauna y granja se distribuyen entre combat, behavior, wildlife y ranch. Los módulos de arte y animations suministran los gráficos.
- build.mjs concatena módulos en orden y elimina importaciones y exportaciones simples. Al añadir un módulo revisa orden, colisiones de nombres, recursos y licencia.

## Prueba de entrega

Sirve la raíz por HTTP local y abre index.html. Para el HTML autónomo usa `node build.mjs RUTA_PHASER_JS prueba-zirion.html` con la distribución de Phaser correspondiente a index.html. El repositorio base no incluye phaser.js. Mantén el HTML generado fuera del commit salvo entrega solicitada. Abre también el HTML sin red y comprueba inicio, movimiento, menú, guardado, sonido tras interacción y consola. Usa perfiles de navegador de prueba y copias de partidas.
