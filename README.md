# Zirion · The First Flame

Juego de supervivencia y exploración en pixel art. **ZS.2.4.2** incorpora 19 animaciones de oficios, pesca, ganadería y combate sobre la versión jugable **T.2.4.2d.2b.3b.3b.1** de la rama JSupervivencia. La revisión de partida es `dd67c2e`. El formato de las partidas se conserva.

## Prueba sin afectar tu progreso

1. Abre el HTML autónomo en el navegador de escritorio. En la pantalla inicial elige **Taller de arte**.
2. En **Personaje**, elige una acción. Usa la barra de tiempo, las ocho direcciones, el selector de atuendo, los efectos y la mochila para examinar el movimiento. **Exportar PNG** guarda el fotograma transparente a su tamaño nativo.
3. Elige **Probar en el bosque**. Aparecerás entre un cofre y una mesa, con espada, hacha, pico, escudo y comida. Este campamento es temporal. El botón **Prueba · Salir** vuelve al título.
4. Usa **WASD** o las flechas para moverte, **Mayús** para correr y **L** para rodar. Prueba **E** al lado de un árbol, una roca, el cofre y la mesa. Mantén **E** al talar para encadenar golpes.
5. Pulsa **F** para comer. En **U** equipa el escudo y ajusta la visibilidad de la mochila. Mantén **K** para defenderte o pulsa justo antes del impacto para bloquear. **J** ataca y **Esc** pausa.

**Continuar** abre una partida normal. Cada origen del navegador gestiona su propio almacenamiento. El HTML descargado puede tener ranuras distintas a las de Pages.

El cofre de la izquierda incluye herramientas y armas de práctica. Retíralas con **E** y equípalas con **U**. Ensaya **J** sin objetivo, **Z** con el pico de sondeo, **P** en el río y **G** para ganadería. Con **Esc** puedes cancelar una recolección antes del impacto.

## Desarrollo

Desde la raíz del proyecto, ejecuta `python -m http.server 8000` y abre la página local en el puerto 8000. La versión modular carga Phaser 3.80.1 desde jsDelivr. Para construir la versión sin conexión ejecuta `node build.mjs phaser.js Zirion-ZS.2.4.2.html` con la distribución de Phaser 3.80.1 de index.html.

La [guía de acciones](docs/ACCIONES_242.md) recoge la selección aprobada, los criterios de aceptación y los comandos de prueba. La [guía del equipo](docs/ZIRION_STUDIO.md) describe los perfiles de Zirion Studio.
