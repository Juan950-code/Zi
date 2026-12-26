# Zirion · T.2.4.2d.1

Desde la fogata cruza hacia el este, cerca de la misma altura. La primera entrada suele estar en (1125, 150). Si hay construcciones, se busca otro espacio. No hay entrada en el sector inicial ni dentro del santuario.

- **E** frente al arco para entrar. Al lado de la escalera dorada subes o sales. La azul conduce al piso inferior.
- **M** marca la casilla en rosa o quita la marca. El minimapa muestra los caminos explorados del piso.
- **N** instala una luz fija usando una antorcha de reserva sin equipar ni marcar como favorita. Para llevar luz móvil, equipa la antorcha.
- **E** junto a un cofre, roca agrietada o veta para interactuar. Usa el pico correspondiente. Cada piso guarda los objetos soltados y el botín recogido.
- Si mueres bajo tierra la mochila recuperable queda junto a la entrada en la superficie.

El exterior volcánico, la temperatura y la lava peligrosa corresponden a la etapa d.3.

## Desarrollo

Desde la raíz del proyecto, ejecuta `node --test tests/*.test.mjs`. Con `node build.mjs` se genera el HTML que incluye Phaser y los recursos. Abre el HTML o sirve la raíz mediante un servidor HTTP. Usa el mismo origen y perfil del navegador para mantener las partidas de la versión web. Un HTML descargado puede tener almacenamiento separado.
