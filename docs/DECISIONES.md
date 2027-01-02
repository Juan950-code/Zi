# Decisiones vigentes

## ZS.2.4.2 · Oficios, pesca y combate

El 1 de enero de 2027 se aprobó implementar las 19 variantes de la [selección de acciones](ACCIONES_242.md) y los puntos 20 a 34. Los dibujos del visor y de las acciones comparten generadores. Se conservan los pasos y la guardia perfecta de ZS.2.4.1. El campamento temporal incluye un cofre de ensayo y permite practicar J sin enemigo. Se aprobó integrar ZS.2.4.2 en la rama `JSupervivencia` de `Juan950-code/Zi`.

## ZS.2.4.1 · Movimiento del explorador

Selección aprobada el 30 de diciembre de 2026. B para respiración, caminata y carrera, A para la rodada, B para la guardia y el bloqueo perfecto. A y B según el daño, B para la caída, A para Primera Llama y alimento según la ración. Los dos gestos de interacción y ambas transiciones se conservan. La estela y el sello permanecen en el Taller. El campamento de prueba es temporal. El usuario autorizó la integración de ZS.2.4.1 en JSupervivencia después de recibir la versión de prueba.

## ZS.2.3.1 · Escala del explorador y recolección

Se usa el mismo explorador a escala 1× para todas las acciones en vida. La hoja de trabajo tiene doce fotogramas de 96 × 96 por orientación y herramienta. El cuerpo en reposo mide unos 48 píxeles. La colisión sigue en el contenedor. Ni los árboles ni las construcciones ni los animales se han redimensionado. El hacha y el pico de prueba se entregan únicamente en el campamento. El 29 de diciembre de 2026 se aprobó integrar el piloto y la corrección ZS.2.3.1 sobre e15776f en JSupervivencia. La versión de juego y el esquema de guardado se mantienen.

## ZS.2.2 y ZS.2.3

Piloto local de JSupervivencia sobre e15776f. Se eligieron el explorador, espada, fresno, cofre común y mesa de trabajo. Los recortes de referencia de 39e8490 se mantienen intactos. Se conserva el arte del cofre reforzado. Las secuencias de trabajo aprobadas se describen en ZS.2.3.1. La guía de prueba está en PILOTO.md.

## Zirion Studio · ZS.2.1

Alcance aprobado para el estudio sobre JSupervivencia, base 39e8490. Catorce perfiles disponibles en la configuración con un máximo de tres simultáneos. El arte nuevo usa un máximo de 128 × 128 por sprite y por fotograma. Ver [Dirección de arte](ARTE_PIXEL.md) para las referencias, evidencia y aprobación. Sin cambios en fuentes del juego, partidas o equilibrio.

## T.2.4.2d.2b.3b.3b.1

La dirección revisó dependencias, arte definió las cinco insignias, interfaz creó la constelación y coordinación integró los efectos y el guardado. Cada partida almacena identificadores descubiertos. Los efectos se calculan a partir de equipo funcional y contexto. La previsualización es de solo lectura.

## T.2.4.2d.2b.3b.3a

Coordinación integró economía, pedidos y guardado. Tres especialistas revisaron minería, almacenamiento y runas. Al correr se gasta hambre, así que las botas reducen ese gasto en minas. Mejorar un cofre requiere un reforzado fabricado, conserva la ubicación y los objetos y devuelve el cofre normal. Las posiciones fijas protegen frente a ordenación y arrastre. El favorito protege frente al depósito automático.

## T.2.4.2d.2b.3b.2c

La brújula ocupa un anclaje independiente. La mejora de la mochila exige la legendaria y se aplica al recoger el pedido incluso con el inventario lleno. Se bloquean encargos duplicados entre superficie y cuevas. El amuleto original queda reservado hasta completar la mejora o cancelar el pedido.

- El usuario aprueba alcance y publicación. Destino de Zirion Studio en Juan950-code/Zi, rama JSupervivencia. Los cambios de Studio tienen versión propia.
- Conservar el estilo pixel art y la legibilidad en cuevas. Mantener iluminación dinámica, antorchas, faroles, recursos y progresión existentes salvo cambio aprobado.
- Toda estación de fabricación o reparación debe mostrar duración y avance, continuar al alejarse durante la simulación y guardar el resultado hasta recogerlo. Aplicar también a estaciones futuras. Desde T.2.4.2d.2a.1 cada estación conserva sus pedidos y su depósito. Al cerrar el juego el tiempo restante se conserva. La fabricación manual y el martillo portátil siguen siendo independientes.
- Preservar partidas anteriores y evitar pérdidas o duplicación de objetos. Documentar cualquier migración y probar con una copia.
- ZS.1.1 · Antes de publicar una actualización, el integrador ejecuta `python tools/calidad.py`, revisa el informe y registra las pruebas pendientes. Distingue la validación de los archivos de perfil, la ejecución con instrucciones explícitas y la activación nativa. El informe no sustituye la autorización del usuario.
- Registrar cada nueva decisión con bloque, alcance, estado y evidencia de prueba.

## T.2.4.2d.2b.1
El estado del cofre pertenece a la cueva y al piso. Mantener la marca cache de cofres vacíos anteriores. Guardar aceptación, consumo de llave y saldo tras cada operación. Las rarezas distinguen la recompensa en el cofre y ajustan cantidad o probabilidad. Los materiales se apilan en la mochila según su tipo habitual.

## T.2.4.2d.2b.2
El plano base conserva sus 56 columnas y los índices de marcas y luces. Cada piso guarda progreso de muros, salas, depósitos y estaciones en su propio registro. Los pasajes B y C ocultan el destino hasta abrirse. La interacción de los muebles se concentra en el frente de cada escenario.

## T.2.4.2d.2b.3a
La colección, las lecturas y las tres ranuras se guardan por partida fuera de la mochila. Las salas permiten recuperar piezas sin reabrir el botín. El mapa es una recompensa y no consume ranura. Para mantener la progresión, su marcador señala la quinta entrada al este. La guía se puede desactivar.

## T.2.4.2d.2b.3b.1
Los planos se archivan fuera de las casillas por partida en run.v3.plans. Una entrega por mina, piso y origen. Los cofres exigen apertura previa. Las partidas antiguas recuperan pergaminos en cofres vacíos. El diario podrá consultar learned, counts y sources. Los índices del catálogo son persistentes.

## T.2.4.2d.2b.3b.2a
Guantes en ranura 9 sin desplazar índices anteriores. Las recetas de pergaminos se registran exclusivamente en stationJobs y se filtran según el aprendizaje por partida. La forja consume combustible adicional.

## T.2.4.2d.2b.3b.2a.1
Los objetos equipados se guardan en run.v3.equipment por índice de parte. La mochila y bag solo contabilizan la carga. No se permite quitar piezas sin espacio. Las reparaciones usan ambas listas y restituyen la ranura si sigue libre.

## T.2.4.2d.2b.3b.2b
La partida guarda scanKey, sonarUntil y repairBank. Las estaciones reservan el coste íntegro y solo conceden la devolución al completar la reparación. Ningún cambio al tamaño de cofres previos. Los objetos técnicos requieren sus planos y no se transforman en herramientas corrientes.
