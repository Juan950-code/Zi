# Mapa técnico

## ZS.2.4.2 · Oficios, pesca y combate

La tabla de elecciones de choices242 y los intervalos de runtime242 gobiernan las 19 animaciones. El código de partida resuelve herramienta, dirección y resultado. El Taller y la escena usan los mismos pintores. El reloj de simulación mantiene la autoridad sobre costes, daño, producción y botín. El pie del lienzo de acción se fija en (64, 80), con escala 1× y colisión 18 × 10. Los estados visuales son efímeros. Los atlas del visor y la partida tienen límites de cuatro y dieciocho hojas, respectivamente. [Controles y pruebas](ACCIONES_242.md).

## ZS.2.4.1 · Movimiento del explorador

art241 selecciona el dibujo de motion, acro, guard o ritual. runtime241 administra los relojes y mantiene dos cachés de Phaser independientes, con hasta 24 hojas para el mundo y 4 para el visor. Las hojas se generan al primer uso según orientación, variante, atuendo, equipo, herramienta, ración y superficie. El pivote y la colisión pertenecen al explorador. La lógica de daño, alimentación y golpes se conserva en game. pilot comparte el tramo central de 12B para la tala y la minería. El nuevo estado temporal reside en la escena. La preferencia de mochila se guarda en el campo existente hidden.

## ZS.2.3.1 · Escala del explorador y recolección

zsHeroSpec fija la escala 1×, el apoyo en (48, 58) y la huella de 18 × 10. spriteEngine conserva los índices del atlas original y calcula el inicio de las doce poses de trabajo a partir de los tiempos de animations. zsCostume reutiliza por dirección una hoja de 42 poses para equipo y otra de 12 para trabajo. La previsualización mantiene sus dos hojas separadas. Se reutiliza drawHeldItem para los materiales y el desgaste. La mano cubre el mango tras dibujar la herramienta. El giro frontal se refleja para la izquierda. La hoja clásica de caída se actualiza solo al morir.

La prueba en navegador bloquea solicitudes externas y sirve el motor de Phaser desde la copia local. El registro de los tres ciclos de recolección se escribe por separado, de modo que el cotejo con las 924 referencias del piloto se conserva sin modificarlas.

## ZS.2.2 y ZS.2.3

El módulo spriteEngine organiza secuencias por tiempo, valida recortes y registra atlas de Phaser. pilotHero y pilotWorld dibujan el arte fuente. pilot selecciona texturas y conserva una variante de equipo por dirección y una para las vistas. pilotUI y pilotView leen la misma textura mediante cutX, cutY, cutWidth y cutHeight. game conecta el ciclo de la escena y las interacciones. La lógica de daño y de pedidos sigue en sus sistemas originales.

El parámetro campamento=zs23 carga una instancia temporal sin acceso a los guardados. Solo el taller del título permite iniciarla. El visor de pausa no cambia la instancia. El HTML autónomo utiliza tipografías de reserva locales para evitar la descarga de fuentes. En el proyecto modular se conserva la hoja de estilos web original.

## Zirion Studio · ZS.2.1

tools/arte.py observa el registro de texturas de Phaser desde Playwright en un contexto de prueba. Lee los recortes de la textura motion y los nueve objetos exclusivos. La comparación usa dimensiones, coordenadas, tamaño de atlas y huella SHA-256 de los bytes RGBA. No se inyecta el observador en el HTML distribuido. El índice de referencia docs/referencias/39e8490.json registra la versión autónoma anterior. Para nuevas variantes, añadir un caso reproducible y mantener separada la referencia por escena.

La entrada modular index.html carga Phaser y src/game.mjs. style.css controla la presentación. Revisa src/config.mjs para datos y src/saves.mjs junto al controlador principal para persistencia.

- Mundo y exploración en caves, mining, spatial y lighting dentro de src. Consulta ../CUEVAS.md para controles y rutas.
- Las estaciones usan smith.mjs. registerJobs incorpora recetas con estación. advanceWork procesa orders y guarda artículos en stock y piezas individuales en finished. z.queue queda para trabajos manuales. Ver ../ESTACIONES.md.
- Combate, fauna y granja se distribuyen entre combat, behavior, wildlife y ranch. Los módulos de arte y animations suministran los gráficos.
- build.mjs concatena módulos en orden y elimina importaciones y exportaciones simples. Al añadir un módulo revisa orden, colisiones de nombres, recursos y licencia.

## Prueba de entrega

Sirve la raíz por HTTP local y abre index.html. Para el HTML autónomo usa `node build.mjs RUTA_PHASER_JS prueba-zirion.html` con la distribución de Phaser correspondiente a index.html. El repositorio base no incluye phaser.js. Mantén el HTML generado fuera del commit salvo entrega solicitada. Abre también el HTML sin red y comprueba inicio, movimiento, menú, guardado, sonido tras interacción y consola. Usa perfiles de navegador de prueba y copias de partidas.
