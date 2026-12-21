# Supervivencia 2D — MVP 1

Primer prototipo jugable de supervivencia con vista superior y estética pixel-art.

## Cómo jugar
- **WASD** o **flechas**: mover el personaje.
- **E**: recolectar el recurso cercano.
- **I**: abrir el inventario.
- **C**: abrir fabricación.
- **Esc**: cerrar ventanas.

## Recursos y fabricación
- Árboles: madera.
- Rocas: piedra.
- Arbustos: fibra y bayas.
- Hacha: 5 de madera + 2 de piedra.
- Pico: 3 de madera + 5 de piedra.
- Mesa de trabajo: 10 de madera + 4 de piedra + 3 de fibra.

Las herramientas mejoran la cantidad de material obtenida al recolectar. El progreso se guarda automáticamente en el almacenamiento local del navegador.

## Ejecutar
Abre `index.html` en un navegador con conexión a internet. Phaser 3 se carga desde jsDelivr mediante CDN. También se puede publicar con GitHub Pages.

## Alcance de este MVP
Incluye movimiento, mapa de bosque, recursos recolectables, inventario, fabricación básica y guardado local. Todavía no incluye combate, enemigos, hambre, vida, minería por niveles ni nuevas zonas.
