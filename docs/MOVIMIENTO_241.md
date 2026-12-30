# ZS.2.4.1 · Movimiento del explorador

Integración aprobada el 30 de diciembre de 2026. Se trabajó sobre Juan950-code/Zi, JSupervivencia, `0932c01283be47e10f3dd2496c28f468a220d864`. La guía de uso está en [README](../README.md). El bloque cambia la presentación y conserva la progresión del juego y el esquema de guardado.

## Selección de movimiento

| Punto | Variante | Cuadros | Resultado en partida |
|---|---|---:|---|
| 1 | B | 8 | Respiración con movimiento del pecho, pelo y bufanda. |
| 2 | B | 10 | Paso decidido y rebote de la mochila cuando está visible. |
| 3 | B | 12 | Carrera inclinada, capa según el equipo y partículas según el suelo. |
| 4 | A | 12 | Rodada de hombro en la dirección elegida. Sin teclas de movimiento conserva el último rumbo. |
| 5 | B | 8 | Al levantar el escudo se ve la gema. La última pose se sostiene durante la defensa. |
| 6 | B | 8 | Destello y chispas doradas al bloquear a tiempo. |
| 7 | A y B | 8 | Retroceso breve o fuerte en función de la vida perdida. |
| 8 | B | 16 | Caída con brasas antes del resumen de la partida. |
| 9 | A | 16 | La Primera Llama reconstruye la silueta al reaparecer. El movimiento permite salir de la pose de inmediato. |
| 10 | B y A | 12 | El personaje lleva la ración elegida a la boca. La manzana usa el bocado A. |
| 11 | A y B | 12 | La tapa del cofre acompaña el alcance del brazo. En la mesa, el martillo genera chispas al contacto. El gesto aparece también en el panel. |
| 12 | A y B | 32 por variante | Cambios de ritmo y transiciones al sacar, usar y guardar una herramienta. Cada acción utiliza el tramo y el tiempo que le corresponde. |

## Recomendaciones incorporadas

| Punto | Criterio | Cómo identificarlo |
|---|---|---|
| 13 | Reacción fuerte | Umbral visual inicial de 15 PV efectivos tras la protección. Los golpes de 14 y 15 PV activan gestos distintos. |
| 14 | Alimento contextual | Manzana, bayas, hongo, hongo asado, leche, flan, tortilla y ocho pescados a la parrilla. Se valida la ración al terminar. |
| 15 | Equipo | Atuendo y accesorios siguen el cuerpo. En U se puede mostrar u ocultar la mochila. Por defecto aparece al ampliar los 15 espacios iniciales. |
| 16 | Estela turquesa | Variante 4B disponible en la sección Solo en el taller. Reservada para una habilidad futura. |
| 17 | Fatiga | La respiración se acelera al correr, atacar o gastar resistencia y se calma gradualmente. |
| 18 | Superficie | Hojas en el bosque, salpicaduras en la ribera o con lluvia, nieve en el bioma frío con precipitación y polvo al correr en seco o en la cueva. |
| 19 | Transiciones | El cambio entre caminar y correr conserva la fase del paso. Los golpes consecutivos reutilizan la herramienta. Interrumpir el regreso al reposo evita bloquear el control. |
| 20 | Sello de renacimiento | Variante 9B reservada en el Taller para una reaparición especial. |
| 21 | Efectos reducidos | El ajuste de la partida reduce partículas y parpadeos. El botón del Taller permite comparar los dos niveles localmente. |
| 22 | Regresiones | Escala, apoyo, colisión, agarre, fotogramas y guardado se comprueban en las dos versiones. |

## Evidencia de esta entrega

- Dirección revisó el alcance y los riesgos. Animación preparó los dibujos en art241, acro, ritual, guard y motion. Interfaz amplió pilotView y pilotUI. Pruebas aportó el recorrido de Phaser en movimiento241. Coordinación completó la integración, revisó los cambios de interfaz y ejecutó las pruebas en ambas versiones. Revisión visual independiente comprobó las poses, el control del Taller y la corrección de la tala.
- El catálogo aislado reconoce los 14 perfiles. La verificación automática de la configuración local del proyecto quedó sin confirmar. Esta ronda utilizó los especialistas del bloque, sin ensayar la activación nativa de los 14.
- La referencia externa de ZS.2.4.1 contiene 192 hojas y 2.464 recortes de muestra. Coinciden los valores RGBA en las cuatro combinaciones de versión y contexto. Se comparan también las 96 poses centrales de tala con la referencia 12B. Los 924 recortes de ZS.2.3.1 se conservan.
- Se comprobaron 174 pruebas de Node, 6 de arte y 5.756 actualizaciones con reloj controlado a 30 y 60 FPS. Se usó un campamento temporal y partidas de prueba nuevas y anteriores. Se simularon amenazas, daño y alimentos. Las cantidades, la durabilidad, las transiciones y la protección al reaparecer se validan además de la imagen.
- En Chromium con renderizado por software, la caminata promedió 39,05 FPS en modular y 51,43 en el HTML. En reposo se midieron 56,15 y 54,50 FPS respectivamente. En la anterior medición archivada de ZS.2.3.1 la caminata promedió 21,23 y 29,06 FPS. Son ejecuciones independientes con carga variable. Falta medir en dispositivos físicos de destino.
- El vídeo muestra el lienzo del juego ampliado con píxeles enteros y rótulos externos. Se prepararon casos en el campamento, con cortes entre posiciones y cámara lenta marcada. Los menús y la interfaz HTML que cubren el lienzo se ven al abrir el juego.

## Cómo repetir la verificación

Usa Node 22 o posterior, Python 3.11 o posterior, Playwright, Chromium y la distribución local de Phaser 3.80.1. En los comandos, indica en ZS_BROWSER la ruta al navegador, en BASE la referencia texturas.json de ZS.2.3.1 y en ARTE el ZIP de propuestas aprobado. Las referencias se leen fuera de la salida.

```sh
node tools/validar-studio.mjs
node --test
node build.mjs phaser.js Zirion-ZS.2.4.1.html
python tools/calidad.py --phaser phaser.js --referencia-arte "$BASE" --salida resultados-zs
python tools/referencia241.py --phaser phaser.js --html Zirion-ZS.2.4.1.html --browser "$ZS_BROWSER" --arte "$ARTE" --salida resultados-zs/referencia241.json
for fps in 30 60
do
  python tools/movimiento241.py --browser "$ZS_BROWSER" --phaser phaser.js --fps "$fps"
  python tools/movimiento241.py --browser "$ZS_BROWSER" --html Zirion-ZS.2.4.1.html --fps "$fps"
done
```
