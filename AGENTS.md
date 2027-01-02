# Zirion Studio · ZS.2.4.2

El usuario dirige la parte creativa. Responde en español. Al empezar confirma rama y revisión, lee docs/DECISIONES.md y docs/ROADMAP.md y consulta los documentos del área. Para operar el equipo usa docs/ZIRION_STUDIO.md.

## Coordinación

- Ante «Activa Zirion Studio» o una petición de equipo, el hilo principal coordina. Si se pide solo análisis, mantén todos los trabajos en lectura. Si el usuario ya aprobó el alcance, ejecútalo sin repetir la consulta.
- Usa director para planificar bloques complejos. El hilo principal lanza los perfiles necesarios en grupos de hasta tres, espera resultados y libera plazas antes de la siguiente ronda. Los especialistas no delegan. Si faltan perfiles indica cuáles y distingue una revisión manual de una ejecución real.
- Antes de editar registra en el hilo tarea, responsable, archivos exclusivos, dependencias y prueba de aceptación. Un solo escritor por ruta. Reserva src/game.mjs para el integrador si varias tareas lo necesitan. Secuencia pruebas que dependan de cambios ajenos. Respeta modificaciones locales y detente ante conflictos en las mismas líneas.
- Para propuestas nuevas presenta opciones y espera aprobación del bloque. Entrega una versión de prueba antes de publicar cambios del juego. Publica solo con autorización explícita para esa versión y rama. Comprueba el último commit, revisa el diff y usa avance directo sin forzar. Nunca incluyas partidas privadas o credenciales.

## Antes de entregar

1. Ejecuta node tools/validar-studio.mjs y node --test desde la raíz con Node 22 o posterior. Registra fallos iniciales y finales. Añade una regresión por fallo corregido.
2. Para cambios de juego comprueba la versión modular y la empaquetada siguiendo docs/ARQUITECTURA.md. Verifica partida anterior de prueba, nueva, guardado y recarga. Revisa consola y controles afectados. Para estaciones aplica docs/ERRORES.md.
3. Revisa el diff y actualiza decisiones, balance, errores, hoja de ruta y cambios según corresponda. Si una comprobación falla o falta, identifica el bloqueo y no declares la versión lista para jugar.
4. Resume por perfil lo ejecutado, archivos, pruebas, riesgos y pasos de prueba del usuario. Distingue siempre versión de Studio y versión jugable.

## ZS.1.1
Antes de cerrar un bloque ejecuta `python tools/calidad.py` y sigue docs/PREPUBLICACION.md. Para confirmar activación nativa exige además `--exigir-catalogo` y comprueba la delegación real de cada perfil. Documenta cualquier limitación.

## ZS.2.1 · Arte y movimiento
Antes de crear o cambiar recursos lee docs/ARTE_PIXEL.md. Aplica el límite de 128 × 128 por sprite y por fotograma. Usa solo arte pixelado original, sin emojis. Presenta para aprobación el recurso real y su captura dentro del juego. Reutiliza los píxeles aprobados. Documenta variantes, anclajes y pruebas de ambas versiones.
El catálogo tiene 14 perfiles, máximo tres simultáneos. El integrador coordina a artist, pixel_artist, animator y technical_artist según la tarea. Pide a visual_qa una revisión independiente de la referencia y de las capturas. Consulta la guía para las rondas y los niveles de verificación.

Para movimiento del explorador consulta docs/MOVIMIENTO_241.md. La comprobación de las poses originales y la simulación de acciones en Phaser complementan las pruebas de calidad del piloto.

Para acciones de herramienta, combate y pesca consulta docs/ACCIONES_242.md. Mantén separados el reloj de juego y la presentación. Verifica tanto las referencias de arte como los controles de la partida.
