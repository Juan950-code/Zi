# Referencia de talleres · T.2.4.2d.2a.1

## ZS.2.4.2 · Oficios, pesca y combate

La ventana de ataque sigue durando 220 ms. Una pulsación aceptada mantiene el daño y coste de su arma. Se alternan las dos secuencias de puños. Los ensayos de J sin objetivo se permiten solo en el campamento desechable. La tala, el pico y los oficios conservan sus tiempos base de contacto de 525, 500 y 520 ms, con los modificadores de herramienta y equipamiento vigentes. El sondeo, los pedidos y la pesca usan sus reglas previas. Retirar un lance conserva su coste. Cancelar una tarea de recolección antes del contacto no consume la herramienta.

## ZS.2.4.1 · Movimiento del explorador

Los 15 PV de daño efectivo marcan solo el cambio de gesto. La reacción visual dura 240 ms. El ciclo del visor de alimentación ocupa 900 ms y en juego se adapta a los 850 ms del bocado. La rodada conserva 240 ms, la caída y el renacimiento duran 1.200 ms cada uno, y se conservan los 5 s de protección al reaparecer. La herramienta se prepara dentro del tiempo de trabajo. Una secuencia de golpes encadenados evita volver a sacarla. No se cambian precios, recetas, recompensas ni tiempos de producción.

## ZS.2.3.1 · Escala del explorador y recolección

El golpe de recogida se resuelve a los 520 ms de un ciclo de 780 ms. Para el hacha son 525 de 840 ms y para el pico 500 de 800 ms. Las bonificaciones aceleran conjuntamente el reloj del golpe y el de la pose. La resolución de impacto conserva su protección contra golpes repetidos. No cambian daño, aguante, distancia de interacción, experiencia, botín, recetas, velocidad ni guardado.

## ZS.2.2 y ZS.2.3

Se conservan las velocidades de marcha y carrera de 175 y 260, el ataque de 220 ms, las recetas y los tiempos de estación. El golpe visual no dispara daño adicional. Solo en el campamento de prueba, J también ensaya una estocada sin objetivo, sin gasto ni recompensa. Los materiales y productos temporales se descartan al salir.

## T.2.4.2d.2b.3b.3b.1

Minero experto conserva 13 s y 1,7 de desgaste, Maestro artesano mantiene +20 % y Protección de Ascua 37 % en total. Explorador nocturno multiplica el combustible por 0,90. Expedición profunda multiplica el hambre en mina por 0,90 y junto a las botas al correr por 0,765. Buscador ancestral añade un segundo aro a 144 px sin ampliar el radio.

## T.2.4.2d.2b.3b.3a

Farol de 50 min con aviso al 15 % y recarga parcial de 20 min por un carbón vegetal. Botas de +5 % en superficie y +15 % en minas, sin penalización de escombros. Guantes con +8 % de velocidad de extracción y ahorro del 15 %. Sondeo de 9 casillas durante 5 s, coste 2 y espera de 15 s o 1,7 y 13 s con guantes. Martillo con velocidad ×1,15 o ×1,20 con guantes. Devuelve una unidad de cada cinco por material. La mochila admite 70 minerales por pila antes de reliquias. El pico usa dos lingotes de cobre en lugar de un cristal. El cofre usa seis remaches y la mochila un núcleo.

## T.2.4.2d.2b.3b.2c

Brújula en joyería, 45 s. Amuleto en forja de Ascua, 60 s con combustible. Mochila en curtiduría, 75 s. Tiempos antes de bonificaciones. El amuleto protege un 30 % contra fuego y un 37 % con capa.

Las recetas trasladadas desde la cola manual conservan sus ingredientes. La mesa tarda 2,5 s por operación (24 por minuto sin pausas), la cocción de hongos 3 s y las reparaciones 3 o 4 s. Las mejoras tardan 6 s. El depósito admite 128 unidades de producción. La falta de espacio pausa el pedido. Pruebas en tests/queues.test.mjs.

Fuente de verdad en src/smith.mjs. metalJobs define nombre, estación, reserva, rendimiento, segundos y paleta. Con horno de Piedra y suministro suficiente, dos unidades de copper producen un copperBar cada seis segundos, diez por minuto sin pausas.

| Nivel | Velocidad | Capacidad indicada en heatLevels | Factor de consumo |
| --- | ---: | ---: | ---: |
| Piedra | 1 | 3 | 1 |
| Hierro | 1,5 | 5 | 0,8 |
| Ascua | 2 | 8 | 0,65 |

Valores de combustible de fuels en la base actual. stick 5, wood 15, board 20, coal 45 y minCoal 90. Para cada cambio anota coste, producción por minuto, pausas, combustible, nivel y prueba. No extrapoles estas reglas a mesas sin revisar la receta.

## Cofres
Pesos por tirada de común a ancestral en porcentaje por orden de rareza — 50 / 27 / 14 / 6 / 2,5 / 0,5. Conservar la mejor de 1 + índice de piso + parte entera de índice de tipo / 2 tiradas. Primer objeto con rareza mínima I, II, III, III, IV, IV respectivamente. Añadir una unidad desde raro y dos desde legendario salvo herramientas, llaves y planos. Los materiales de cada nivel se limitan a su tabla. El cofre maldito contiene una llave adicional para recuperar acceso si las primeras minas ya se saquearon.

## T.2.4.2d.2b.2
Probabilidades iniciales de campamento, almacén, herrería, biblioteca, santuario y geoda de 75, 65, 40, 30, 15 y 25 %. Los últimos cuatro varían con la profundidad. Se garantiza una sala introductoria en cada uno de los seis primeros pisos de la progresión y se admiten hasta cinco más la cámara del tesoro por piso. Los muros resisten 3, 5 y 8 impactos básicos. La bonificación de fortuna acumula fracciones entre extracciones.

## Reliquias
La corona aplica una mejora determinista del 20 % por entrada de botín al abrir, limitada a ancestral. El prisma y el códice guardan fracciones entre premios. La fortuna del santuario se suma al prisma. El martillo acelera la simulación de los pedidos sin cambiar su coste de combustible por objeto. La pesa permite 70 unidades en pilas de 64. Al retirarla se conservan excedentes y las pilas vuelven a aceptar unidades cuando bajan del máximo.

## T.2.4.2d.2b.3b.1
Tres fuentes distintas por grupo garantizan tres recetas diferentes. Las copias de recetas aprendidas se canjean por 10 PC fijos. El plano de minería conserva su uso anterior. Los tiempos son valores base de consulta.

## T.2.4.2d.2b.3b.2a
El farol de mina dura 3000 s, radio 198, aviso a 300 s. Las botas añaden 12 % en minas. En escombros de muros abiertos se aplica ×0,95 y las botas usan ×1,17. Los guantes multiplican el desgaste útil por 0,85, sin redondear a enteros.

## T.2.4.2d.2b.3b.2b
Dos herramientas de acero de 480 usos y cofre 5 × 6. Tiempos base de 40, 35 y 45 segundos. Sondeo 256 px, 2 usos, 4 s y recarga de 15 s. Ahorro acumulado del 20 % por material para no perder fracciones en recetas de coste 1.
