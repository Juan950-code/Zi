# Zirion Studio · Dirección de arte ZS.2.1

Todos los recursos nuevos de Zirion serán pixel art original. El máximo es **128 × 128 píxeles por sprite y por fotograma**. Las hojas de sprites, atlas, capturas, mapas y paneles compuestos pueden superar ese tamaño. Mantén los originales anteriores hasta que se apruebe su sustitución.

| Recurso | Lienzo de referencia |
|---|---|
| Materiales, ingredientes e iconos de habilidades | 32 × 32 |
| Armas, herramientas, equipo, armaduras y animales | 64 × 64 |
| Personaje y enemigos | 96 × 96 |
| Árboles grandes, estaciones, jefes y minijefes | 128 × 128 |
| Partículas y efectos especiales | Hasta 128 × 128 |

Cada tamaño es una guía dentro del máximo. Elige la menor cuadrícula que mantenga la lectura a escala de juego. Se permiten lienzos rectangulares. No agrandes un dibujo para llenar espacio transparente. Sin emojis. Píxeles definidos, escalado entero para láminas, vecino más cercano y sin suavizado. Usa la paleta del bioma, iluminación coherente, contraste legible y anclas enteras. Mantén los contornos separados del suelo, incluso en cuevas.

## Movimiento y equipo

Apunta a 60 FPS de renderizado (16,67 ms por imagen). La animación avanza por tiempo en milisegundos. Un dibujo puede permanecer varios refrescos. Comprueba los mismos tiempos de contacto y de fin de acción a 30 y 60 FPS. Registra promedio y p95 en el mismo dispositivo, semilla y configuración. El objetivo de 60 FPS no es garantía de rendimiento.

| Acción | Poses sugeridas por ciclo y dirección |
|---|---|
| Reposo y respiración | 6–8 |
| Caminar | 8–12 |
| Correr | 10–12 |
| Atacar | 10–16 |
| Minería y tala | 10–14 |
| Pescar | 12–18 |
| Muerte | 12–16 |
| Fuego y agua | 8–16 |
| Habilidades especiales | 12–24 |

- Para los nuevos ciclos del personaje, prepara ocho direcciones. Anota poses de anticipación, contacto, recuperación y transición. Revisa que el pie apoyado no resbale y que el agarre no flote al girar.
- Separa cuerpo, arma, mochila, capa, manos, sombra y efectos. Comprueba oclusión por delante y por detrás. Registra el punto de agarre de cada mano por cuadro, pivote de pies, arco del arma, orden de capas y duración. Las sombras e iluminación responden a la escena. Revisa también la opción de efectos reducidos.
- Prueba las hitboxes en los cuatro bordes y esquinas. La zona sólida corresponde al apoyo y no a la transparencia ni a la copa de un árbol. Verifica el alcance de interacción y el indicador de colocación antes de confirmar. Cambiar la resolución gráfica no debe alterar las dimensiones físicas, la velocidad ni el número de impactos.

## Aprobación con arte real

1. Artist acuerda con dirección una ficha por variante. Pixel Artist entrega la fuente original reproducible, paleta, escala y anclas. Animator aporta secuencia y tiempos.
2. Technical Artist registra la textura exacta en una copia de prueba. Presenta el recorte a escala nativa y ampliado con vecino más cercano. Para animación adjunta una demostración reproducible del ciclo real. Las ilustraciones de inspiración se identifican aparte.
3. Captura en Phaser la misma pose de la propuesta sobre un fondo claro y uno oscuro. Fija semilla, posición, cámara, resolución, escala, luz, equipo, reloj y fotograma. Incluye versión modular y autónoma. Para la interfaz comprueba además escritorio, móvil y teclado.
4. Visual QA verifica recorte, apariencia en contexto, bordes, movimiento y colisión. Registra diferencias y pruebas sin realizar. El usuario elige la variante viendo esos recursos. Conserva la fuente, los fotogramas y las capturas elegidos.
5. El integrador reutiliza exactamente el mismo recurso. Compara los píxeles con la referencia conservada y repite las capturas tras empaquetar. Una diferencia requiere corregir la integración o presentar una nueva revisión antes de sustituir lo aprobado. No regeneres la referencia para que pase una prueba. Una coincidencia entre dos compilaciones no demuestra aprobación artística.

## Ficha que acompaña cada propuesta

| Campo | Qué anotar |
|---|---|
| Identidad | ID, variante, revisión, procedencia y archivo o generador versionado |
| Textura | Clave de Phaser, ID de cuadro, x, y, ancho, alto, escala y huella RGBA |
| Movimiento | Acción, dirección, orden, duración de cada pose en ms, bucle y contacto |
| Integración | Pivote, agarres, sombra, capas, hitbox y punto de interacción |
| Escena | Semilla, resolución, escala, cámara, posición, reloj, equipo, luz y calidad |
| Evidencia | Recorte, ampliación, demostración, capturas modular y autónoma e informe de diferencias |
| Decisión | Pendiente, aprobada o en revisión, con fecha, variante elegida y referencia conservada |

La revisión de arte usa los controles de [Zirion Studio](ZIRION_STUDIO.md). La instalación de perfiles no redibuja los recursos existentes. El motor de previsualización corresponde a ZS.2.2 y la prueba piloto a ZS.2.3.
