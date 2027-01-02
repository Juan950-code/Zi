# ZS.2.4.2 · Oficios, pesca y combate

Integración aprobada el 1 de enero de 2027 sobre `Juan950-code/Zi`, rama `JSupervivencia`, revisión `dd67c2e70c19327164bac14617a5363db1625cb5`. La versión jugable sigue siendo **T.2.4.2d.2b.3b.3b.1**. Se conservan el formato de las partidas y las acciones de movimiento de ZS.2.4.1.

## Cómo probar las acciones

En **Taller de arte → Personaje**, abre la lista de acciones. Las cuatro secciones identificadas como ZS.2.4.2 permiten ver los 19 movimientos sin reunir materiales. Selecciona la variante de material, la dirección, el equipo o el desgaste cuando corresponda. Puedes pausar el ciclo, examinar una pose con las guías y exportar el recorte PNG.

Desde el título, pulsa **Probar en el bosque** en el Taller para entrar en un mundo temporal con guardado deshabilitado. La mesa queda a la derecha. El cofre de la izquierda contiene madera y 14 tipos de equipo y suministros de ensayo. Abre el cofre con **E**, retira los objetos necesarios y equípalos con **U**. Devuelve los que te sobren para dejar espacio. En esta sesión la tecla **J** permite practicar sin enemigo. Salir descarta los cambios. En una partida normal se mantiene el requisito de tener un enemigo al alcance.

| N.º | Acción elegida | Poses por dirección | Prueba en partida |
|---|---|---:|---|
| 01 B | Hacha a dos manos | 12 | E junto al árbol. Mantén E para encadenar golpes. |
| 02 A | Pico preciso | 12 | E junto a una roca o una veta compatible. |
| 03 B | Pala en palanca | 12 | Equipa la pala y pulsa E sobre suelo libre, lejos de otros recursos. |
| 04 A | Martillo de ajuste | 12 | E junto a la mesa, pedidos y reparaciones. |
| 05 B | Barrido de hoz | 12 | E junto a un arbusto con una hoz. |
| 06 A | Cuchillo de corte corto | 12 | E en otro arbusto con cuchillo. Guarda la hoz si el juego la selecciona por nivel. |
| 07 B | Caña con flexión | 18 | P o clic en el agua del suroeste. Usa PARAR o espacio al entrar en el sector verde. |
| 08 B | Red reforzada | 16 | Equipa la red y pulsa P en la orilla. |
| 09 B | Inclinación de cubeta | 12 | G junto al río y recoger agua. |
| 10 A | Ordeño sereno | 12 | G junto a una vaca que tenga leche disponible, con cubeta. |
| 11 B | Tijeras de taller | 12 | G junto a una oveja que tenga lana disponible, con tijeras. |
| 12 B | Pico de sondeo | 12 | Equipa el pico y pulsa Z o la tecla personalizada. El doble pulso corresponde al sondeo. |
| 13 B | Martillo reforzado | 12 | Equípalo y vuelve a abrir la mesa para comparar la onda del golpe. |
| 14 B | Estrella y corona | 12 | Mina cobre con el pico de piedra y repite E durante el destello de precisión. |
| 15 B | Espada con arco de luz | 12 | J con espada. |
| 16 A | Lanza directa | 12 | J con lanza. |
| 17 B | Arco luminoso | 12 | J con arco. Un disparo con objetivo consume una flecha. |
| 18 A | Puños alternos | 24 | Dos ataques con J sin arma. Cada pulsación válida reproduce un directo. |
| 19 B | Escudo con destello | 12 | Mantén K para cubrirte. El choque requiere un impacto. El bloqueo perfecto conserva el gesto 6B. |

En ganadería hacen falta animales domesticados con producción disponible. La sesión de demostración no regala animales ni recursos a una partida real. Para revisar el movimiento de ordeño o esquila de inmediato usa el Taller.

## Criterios adicionales

| Punto | Integración y comprobación |
|---|---|
| 20 | Los puños usan coordenadas por pose. Las guías identifican la mano principal, la secundaria visible y el extremo de la herramienta. |
| 21 | El orden de cuerpo, brazos, equipo y efectos depende de la orientación. Las capas se componen antes de presentar cada recorte. |
| 22 | El explorador se mantiene a escala 1×, con pies en (64, 80) sobre el lienzo de acción de 128 × 128 y colisión de 18 × 10. Caminar usa el pivote equivalente de 96 × 96. |
| 23 | Las 19 acciones tienen ocho rumbos. La pesca toma el ángulo del punto del río. |
| 24 | Hay partículas de tierra, vegetación, madera, minerales y agua. Los restos del impacto se quedan en el lugar del golpe. |
| 25 | Siete familias por ocho materiales, de madera a Ascua. El pico de sondeo y el martillo reforzado tienen diseños propios. |
| 26 | El recurso reacciona al impacto. La línea de pesca termina en el punto de agua elegido. La malla y el anzuelo solo sacan un pez si hay captura. |
| 27 | La extracción y la guarda enlazan con el movimiento anterior. Mantener E evita repetir el desenfunde. |
| 28 | El contacto de trabajo corresponde al índice 7. Los efectos usan el reloj de presentación y la lógica aplica cada coste o recompensa una sola vez. El daño de combate se resuelve al aceptar el ataque. |
| 29 | Esc antes del golpe cancela la recolección sin premio ni desgaste. Retirar una caña conserva el coste del lanzamiento. El equipo conserva el material al cerrar la ruleta. |
| 30 | Por debajo del 35 % de durabilidad las herramientas de material muestran desgaste. El Taller permite simularlo. |
| 31 | Con efectos reducidos o calidad mínima disminuyen las partículas, ondas y sacudidas. La señal de precisión sigue siendo visible. |
| 32 | Las hojas de acciones se generan al usarlas. La caché del mundo retiene hasta 18 y la del Taller hasta 4, con descarte de las menos recientes. |
| 33 | La apariencia refleja atuendo, visibilidad de la mochila y equipo. Hay 67 iconos de 48 × 48 para inventario e interfaz. |
| 34 | Se prueban las acciones a 30 y 60 Hz simulados en las dos distribuciones. En 220 ms caben seis actualizaciones completas de combate a 30 Hz y trece a 60 Hz. El impacto se conserva en ambas frecuencias. |

## Registro de arte y pruebas

La selección aprobada R1 procede de `Zirion-Arte-ZS.2.4.2.zip`. El archivo original se mantiene fuera del código del juego. `src/choices242.mjs` identifica las variantes. `src/runtime242.mjs` especifica los milisegundos, el contacto y los límites de cada hoja. `src/metal.mjs`, `src/tasks.mjs`, `src/work242.mjs` y `src/combat242.mjs` dibujan los píxeles utilizados por Phaser. La clave de cada textura distingue la vista, el número, la variante, la dirección y una secuencia local. Los iconos se registran en `src/icons242.mjs`.

La comparación de referencia verifica 2.000 poses y 3.182 posiciones visibles de mano en cada una de las cuatro combinaciones de visor o mundo y distribución modular o autónoma. Verifica también 38 recortes y seis vistas completas por distribución con la iluminación de referencia, más una tala al pulsar E. Las escenas de contraste usan una semilla y un reloj fijos. En una partida real cambian el entorno, el equipo, el material y el destino de la línea según el contexto.

La comprobación histórica mantiene 921 de los 924 recortes del piloto. Se renovaron los tres iconos de espada, pico de sondeo y martillo reforzado. Las pruebas de las 2.464 poses de movimiento anteriores se conservan por separado. El rendimiento con navegador de software y el tiempo simulado son mediciones distintas. La prueba de pantalla estrecha utiliza emulación táctil en Chromium.

## Repetir la verificación

Usa Node 22 o posterior, Python 3.11 o posterior, Playwright y Chromium. Los ZIP de referencia R1 son los archivos originales aprobados. En el paquete de prueba se incluye el motor Phaser 3.80.1. En una copia del repositorio proporciona ese motor y las referencias por separado.

```sh
node tools/validar-studio.mjs
node --test
node build.mjs phaser.js Zirion-ZS.2.4.2.html
python tools/calidad.py --phaser phaser.js --salida resultados-zs --referencia-arte Evidencias-ZS.2.4.2/referencia-piloto.json
python tools/acciones242.py --phaser phaser.js
python tools/acciones242.py --html Zirion-ZS.2.4.2.html
python tools/referencia242.py --phaser phaser.js --html Zirion-ZS.2.4.2.html --arte Zirion-Arte-ZS.2.4.2.zip --browser "$(command -v chromium)" --salida resultados-zs/visual/referencia242.json
```

Para repetir la verificación de movimiento anterior consulta [Movimiento del explorador](MOVIMIENTO_241.md). Para la activación de perfiles consulta [Zirion Studio](ZIRION_STUDIO.md). El catálogo aislado de 14 perfiles y los especialistas convocados explícitamente se registran por separado de la carga automática del proyecto local.
