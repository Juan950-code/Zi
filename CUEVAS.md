# Zirion · T.2.4.2d.2b.3b.2b.1

## T.2.4.2d.2b.3b.3b.1

En Personaje (U), abre Sinergias. La brújula equipada y el farol encendido refuerzan la señal de secretos. Para Expedición profunda usa la mochila de 45 espacios, la brújula y las botas de explorador dentro de una mina.

## T.2.4.2d.2b.3b.3a

Pulsa la brújula del cinturón para alternar entre exploración, retorno y descenso conocido en un radio de diez casillas. Z ejecuta un sondeo con el pico equipado. Última Ascua evita un impacto mortal de fuego con 12 de durabilidad, concede 3 s de inmunidad al fuego y se recarga en 600 s de partida.

## T.2.4.2d.2b.3b.2c

Equipa la brújula desde el inventario. La flecha indica el punto sin visitar más cercano en un radio de diez casillas. El aro dorado avisa de un secreto a 144 píxeles o menos sin indicar su dirección.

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

## T.2.4.2d.2b.2 · Salas y pasadizos

Entra por el arco cerca de (1125, 150). En la primera sala sigue el pasillo principal al este. La biblioteca queda en la sala central inferior y el campamento en la central superior. Pulsa E junto al mobiliario. La cámara del tesoro conserva el cofre existente. Al bajar al segundo piso encontrarás un almacén. Busca la herrería y la biblioteca en los dos pisos de la mina abandonada, y el santuario y los cristales en las galerías profundas.

- Con un pico de piedra o superior, busca al sur de la biblioteca la corriente de aire. Golpea con E. El círculo dorado marca el golpe perfecto.
- Entre las dos salas inferiores de la izquierda, sigue las vías y usa un pico de hierro. Lleva una piedra para activar la placa del depósito.
- Entre las dos salas inferiores de la derecha, ilumina la obsidiana con una antorcha o un farol. La biblioteca explica el orden de los símbolos. Resuelve el sello y usa un pico de acero o superior.
- Los tres pasajes son opcionales. El minimapa los descubre al explorar. Un atajo puede coexistir con otra ruta natural.
- La restauración consume materiales al encargarla. Cierra el panel de sala para que avance el tiempo. Al terminar, vuelve con E y elige Usar. Los pedidos continúan al alejarte durante la simulación y esperan en la estación.
- La hoguera permite cocinar y hacer carbón. La mesa, el horno, el yunque y la forja conservan sus recetas. Las estaciones restauradas son fijas.
- El descanso recupera 15 de vida cada dos minutos de juego. Las bendiciones comparten una espera de cinco minutos. La vitalidad sana de inmediato.

## Reliquias · Los últimos guardianes de la llama

Pulsa E en el frente de cada sala o junto al cofre de la cámara del tesoro. El hallazgo se registra al examinar el lugar, incluso cuando el botín ya se recogió. Cada pieza es única por partida. Pulsa U y elige Reliquias. Consulta la pista de las siluetas, selecciona Halladas para leer los capítulos y pulsa Equipar. Con tres ranuras ocupadas, selecciona una cuarta pieza y elige cuál sustituir.

| Sala | Pieza | Efecto al equipar |
|---|---|---|
| Campamento | Brújula rota | 15 % más de alcance en el minimapa |
| Almacén | Pesa sellada | 10 % más por pila, redondeado hacia abajo |
| Herrería | Martillo ceremonial | 10 % menos tiempo de producción |
| Biblioteca | Códice | 10 % más de conocimiento |
| Cámara del tesoro | Corona hundida | 20 % de probabilidad de subir un grado por objeto al abrir por primera vez |
| Santuario | Llama cautiva | 15 % menos consumo de la luz equipada |
| Cámara de cristales | Prisma | 10 % más minerales al terminar vetas |

La primera gruta está al este de la fogata, cerca de (1125, 150). Visita el campamento y la biblioteca del primer piso y el almacén del segundo. Continúa al este hacia la mina abandonada y las galerías profundas. Los dos pisos de las galerías garantizan un santuario y una cámara de cristales respectivamente.

Al reunir siete piezas, abre la octava casilla para consultar el Mapa de la Primera Llama. Activa la guía en superficie. La ruta señala la entrada del Corazón de Ascua, cerca de (4725, 150). El exterior volcánico queda para otra etapa.

## Planos exclusivos
Abre cofres o vuelve a uno ya saqueado para recoger pergaminos. Examina la herrería y la biblioteca para planos técnicos. Tras romper las barreras, examina el depósito oculto y el santuario secreto para las placas rúnicas. Pulsa E junto al objeto y abre I → Planos. Estudia cada hallazgo una vez. Puedes marcar favoritos y seguir los materiales de una receta. La fabricación corresponde al bloque 3b.2.

## Equipo de expedición
En I → Planos estudia los pergaminos 01 a 03. Encola junto a la forja con combustible o la curtiduría, y vuelve a recoger. En U equipa farol, botas y guantes. La luz equipada se recarga en U con carbón vegetal y resina. El indicador de escudo protege herramientas. En Controles puedes reducir los efectos del equipo.

## Planos técnicos
Estudia los planos 04 y 05 junto al yunque y fabrica el 06 en carpintería. Equipa el pico de sondeo en U y pulsa Z (en Controles puedes elegir X o Y). Cada pulso consume 2 usos y marca las vetas a 8 casillas durante 4 s. Se recarga en 15 s. El martillo debe estar equipado al iniciar una reparación de otra pieza. Al terminar se devuelve 1 de cada 5 unidades por material, al depósito de la estación o directamente en reparaciones manuales. El cofre de 30 casillas se coloca desde I y se abre con E. Clic derecho protege una pila. Los movimientos manuales siguen disponibles.
