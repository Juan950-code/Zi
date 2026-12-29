# Zirion Studio ZS.2.1 · Revisión de entrega

Versión de prueba local sobre Juan950-code/Zi, JSupervivencia, revisión 39e849093b923a7c66590462e17159c59018e713. Las fuentes y los recursos del juego no cambiaron. El HTML generado coincide byte a byte con la distribución T.2.4.2d.2b.3b.3b.1.

## Ejecución del equipo

- Director, Arquitecto y Tester revisaron dependencias, el catálogo y la lectura de texturas reales. Se asignaron tareas en grupos de hasta tres.
- Pixel Artist distinguió el icono de 32 × 32 del pico de su representación en la mano. El cofre reforzado usa 32 × 28 y un apoyo central inferior.
- Animator comprobó cuatro poses de reposo de 360 ms y seis de ataque por dirección en 220 ms. La próxima fase debe cuidar la pose de contacto a 30 y 60 FPS.
- Technical Artist verificó las celdas de 88 × 88 dentro de una hoja de 2816 × 792. Conservar el pivote de pies al cambiar el lienzo y verificar la colisión en pantalla.
- Visual QA contrastó los 227 recortes y recomendó informar la cobertura de referencias parciales y proteger la referencia contra enlaces. Ambas mejoras se incluyeron.

Las rondas se ejecutaron asignando explícitamente las instrucciones de cada perfil. El catálogo aislado de Codex reconoció 14/14. El entorno local restringe la configuración de esta carpeta. Quedan sin confirmar la carga automática del proyecto y la selección nativa de los perfiles. No se cambiaron permisos ni configuración personal.

## Alcance de las pruebas

Pasaron las 158 pruebas de Node y seis pruebas del control visual. La versión modular y la autónoma coincidieron con la referencia histórica en 218 fotogramas del personaje inicial y nueve objetos. El informe no certifica todas las combinaciones de armas, posturas, escalas, iluminación ni hitboxes. No se aprobó arte nuevo.

En el navegador de prueba con renderizado por software se registraron promedios de 27,86 a 45,71 FPS en la última ejecución. La anterior obtuvo entre 40,95 y 57,8. El objetivo de 60 FPS sigue pendiente de medición en el equipo de destino. No se alteró el motor.

## Reproducir

Desde la raíz del paquete, con Node 24, Python 3.11 o superior, Codex CLI, Playwright y Chromium, ejecuta los comandos siguientes. La guía ZIRION_STUDIO.md detalla la preparación.

```sh
node tools/validar-studio.mjs
python tools/calidad.py --referencia-arte docs/referencias/39e8490.json
```

Al revisar una futura propuesta exige las vistas indicadas en ARTE_PIXEL.md y registra la variante aceptada antes de integrarla. La ficha y la captura deben proceder del propio juego.
