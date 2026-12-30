# Zirion Studio · Piloto de arte ZS.2.3.1

Esta página documenta el piloto anterior. La guía actual de [movimiento del explorador](MOVIMIENTO_241.md) describe también la nueva caída y reaparición.

Versión aprobada el 29 de diciembre de 2026. Base jugable T.2.4.2d.2b.3b.3b.1 sobre JSupervivencia, e15776f. La integración incluye el ajuste de escala y las tres animaciones de trabajo del parche.

## Prueba en el juego

1. Abre la aplicación desde su servidor web o usa el HTML autónomo en un navegador de escritorio. Desde la pantalla de título abre **Taller de arte**. El taller de pausa también funciona dentro de una partida.
2. En **Personaje**, prueba **Empuñar espada**, selecciona **Atacar** y gira con las flechas. El fotograma 6 muestra la extensión máxima. La barra y los botones de paso detienen el ciclo para facilitar la inspección.
3. Compara los recursos con **Ver clásico**, usa las guías y alterna las condiciones de luz. **Exportar PNG** guarda el recorte transparente sin suelo, luz de prueba, controles ni guías. El recorte clásico de árbol es anterior al límite de 128 px.
4. Desde el taller del título elige **Probar en el bosque**. Muévete con WASD o las flechas. Corre con Mayús y prueba la espada con J. Pulsa E a la izquierda junto al cofre para transferir madera y a la derecha junto a la mesa para revisar el pedido. El trabajo continúa al alejarte. La pausa normal detiene la simulación.
5. Usa **Prueba · Salir** para volver al título. Esta escena no ocupa ranuras ni concede objetos permanentes. **Continuar** sí entra en la partida normal.

## Ficha de arte original

| Recurso | Textura de Phaser | Lienzo | Ancla | Escala en mundo | Secuencia |
|---|---|---|---|---|---|
| Explorador | zsHero y zsSwordHero | 96 × 96 | 48, 58 | 1× | 8 direcciones, 42 cuadros cada una por variante |
| Trabajo | zsWork0 a zsWork7 | 96 × 96 | 48, 58 | 1× | 12 cuadros por acción y orientación |
| Espada | v3sword | 64 × 64 | Centro del icono | Según interfaz | El arma en la mano comparte el dibujo de la hoja y la guarda |
| Fresno | zsTree | 112 × 128 | 56, 128 | 1× | 8 cuadros de brisa de 180 ms |
| Cofre común | zsChest | 56 × 48 | 28, 48 | 1× | 6 cuadros a 65 ms, se invierten al cerrar |
| Mesa de trabajo | zsBench | 76 × 64 | 38, 64 | 1× | 8 cuadros a 100 ms con el martillo activo |

Los archivos fuente son src/pilotHero.mjs y src/pilotWorld.mjs. La base de los pies y la zona física del jugador permanecen en el contenedor. El cuerpo de colisión mide 18 × 10. Las huellas del cofre y de la mesa siguen midiendo 52 × 22 y 64 × 26. La colocación verifica que el dibujo completo quepa en la cámara.

| Acción | Cuadros por dirección | Duración | Inicio en cada grupo |
|---|---:|---:|---:|
| Reposo | 8 | 1440 ms | 0 |
| Marcha | 10 | 720 ms | 8 |
| Carrera | 12 | 552 ms | 18 |
| Ataque | 12 | 220 ms | 30 |

Las hojas independientes de trabajo comienzan en 0 y terminan en 11. En el Taller, usa **Recoger a mano**, **Talar con hacha** y **Picar roca**. El primer cuadro muestra el agarre, el quinto la preparación, el octavo el contacto y el último la recuperación. En el campamento la selección de herramienta es automática al pulsar E. El visor usa hacha y pico de madera. Las herramientas mejoradas de cada partida conservan sus colores y bonificaciones.

| Trabajo | Contacto base | Duración base |
|---|---:|---:|
| Recoger | 520 ms | 780 ms |
| Talar | 525 ms | 840 ms |
| Picar | 500 ms | 800 ms |

Para el atlas de reposo, movimiento y ataque se conserva la siguiente numeración. El índice de dirección avanza desde el este en sentido horario. El fotograma es dirección × 42 más inicio de acción más índice local. En un atuendo personalizado se usa una hoja por dirección. Las manos se calculan en coordenadas enteras dentro de la función arm. La espada pasa por el centro del puño y la mano se pinta encima. En los ataques de espaldas la hoja pasa detrás del torso entre las poses 3 y 8. El pico de extensión visual se mantiene entre los 80 y los 116 ms. El daño sigue resolviéndose una sola vez al confirmar el golpe. El visor repite con una pausa de 600 ms entre ataques. Los efectos reducidos eliminan la estela y detienen la brisa y el martillo. La luz nocturna del visor simula el velo del mundo y no reproduce el clima o las fuentes de luz de cada partida.

## Cómo verificar

Desde la raíz ejecuta las órdenes siguientes con Node 22 o posterior, Python, Playwright y Chromium. El verificador de perfiles utiliza Codex. Para compilar y probar, proporciona una copia local de Phaser 3.80.1 correspondiente a index.html. Los ejemplos suponen que se llama phaser.js y está en la raíz. Ese archivo queda fuera del repositorio. Usa ZS_BROWSER para indicar un ejecutable de Chromium alternativo.

```sh
node tools/validar-studio.mjs
node --test
node build.mjs phaser.js Zirion-ZS.2.3.1.html
python tools/calidad.py --salida resultados-zs --referencia-arte docs/referencias/39e8490.json
```

Las capturas usan Chromium con vista de 1280 × 800 y lienzo Phaser de 900 × 560. La semilla del prado es 921. El campamento arranca en el día 1 a las 08:20, con la cámara de inicio, el explorador en (450, 280), cofre en (368, 264) y mesa en (536, 264). El visor compara la pose 77 de zsSwordHero mirando al sureste y los cuatro objetos en su primer cuadro. Las capturas del mundo en movimiento pueden diferir en fauna, partículas y fase del ciclo. La comparación automática de píxeles se hace sobre las texturas y el visor detenido.

El cuerpo del piloto se conserva en las acciones en vida. La animación de muerte usa el arte anterior. La prueba de rendimiento por software describe el entorno de verificación y no garantiza los FPS de otro equipo.
