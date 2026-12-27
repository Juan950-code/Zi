# Zirion · T.2.4.2d.2b.1

Desde la fogata cruza hacia el este, cerca de la misma altura. La primera entrada suele estar en (1125, 150). Si hay construcciones, se busca otro espacio. No hay entrada en el sector inicial ni dentro del santuario.

- **E** frente al arco para entrar. Al lado de la escalera dorada subes o sales. La azul conduce al piso inferior.
- **M** marca la casilla en rosa o quita la marca. El minimapa muestra los caminos explorados del piso.
- **N** instala o recoge una luz fija en la casilla actual. Usa una fuente de reserva sin equipar ni marcar como favorita. Para llevar luz móvil, equipa la antorcha.
- **E** junto a un cofre, roca agrietada o veta para interactuar. Usa el pico correspondiente. Cada piso guarda los objetos soltados y el botín recogido.
- Si mueres bajo tierra la mochila recuperable queda junto a la entrada en la superficie.

El exterior volcánico, la temperatura y la lava peligrosa corresponden a la etapa d.3.

## Desarrollo

Desde la raíz del proyecto, ejecuta `node --test tests/*.test.mjs`. Con `node build.mjs ruta/a/phaser.js prueba-zirion.html` se genera el HTML que incluye Phaser y los recursos. Usa la versión de Phaser indicada en `index.html`. Abre el HTML o sirve la raíz mediante un servidor HTTP. Usa el mismo origen y perfil del navegador para mantener las partidas de la versión web. Un HTML descargado puede tener almacenamiento separado.

## Iluminación

Investiga Iluminación y abre C → Luz. Las dos antorchas se fabrican en la mesa de trabajo, el farol de hierro en la herrería y el de Ascua en la forja de Ascua. Las luces equipadas duran 10, 20 y 35 minutos respectivamente. El farol de Ascua es permanente. Recarga el de hierro desde la mochila con un carbón vegetal y una resina. La luz instalada conserva su carga mientras permanece fija. Las instalaciones antiguas se convierten en antorchas básicas con carga completa porque el guardado anterior solo registraba su posición.

Al colocar una luz con N se prioriza la reserva de la clase seleccionada en el cinturón y luego la primera disponible. Para elegir una en particular, usa Instalar aquí desde la mochila. En una casilla contigua a una pared se usa un soporte de pared. En suelo libre se usa un trípode. Al agotarse una luz en mano se prioriza otra del mismo tipo y después la de mayor alcance disponible. Se necesita una casilla libre para separar pilas.

## Cofres de la mina

En una partida nueva, entra por el arco al este de la fogata, cerca de (1125, 150). Sigue el túnel norte de la sala inicial hacia la sala superior izquierda. Pulsa E junto al cofre abandonado. Selecciona un objeto para inspeccionarlo y elige una cantidad. Pulsa Esc para cerrar. Regresa después de guardar. El icono naranja indica cerrado, el celeste con punto indica botín pendiente y el gris hueco indica vacío.

| Cueva | Piso 1 | Piso 2 |
|---|---|---|
| Gruta superficial | Abandonado | De minero |
| Mina abandonada | De minero | Reforzado |
| Galerías profundas | Reforzado | Antiguo |
| Cavernas volcánicas | Maldito | Antiguo |
| Corazón de Ascua | De Ascua | Maldito |

Los cofres reforzados usan una llave de hierro. En la forja combina un lingote de hierro y un remache. Para la llave de Ascua combina un lingote de acero y una obsidiana en la forja de Ascua. Añade combustible y recoge las llaves en la estación. Los cofres de minero y los malditos contienen una llave antigua. Cada llave abre un cofre una sola vez. El plano de minería del cofre antiguo se estudia en la mochila por 25 PC.

Los malditos ofrecen una decisión. Rechazar permite volver después. Aceptar activa una de cuatro penalizaciones durante 60 segundos de juego. Mientras dure, espera para abrir otro maldito. Los cofres ya saqueados antes de la actualización permanecen vacíos.
