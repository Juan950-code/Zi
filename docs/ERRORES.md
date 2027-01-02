# Auditoría inicial ZS.1 · 783c07b

## ZS.2.4.2 · Oficios, pesca y combate

Al completar un pedido, la reconstrucción del panel detenía el martillo. Ahora se conserva el mismo lienzo y reloj al refrescar la estación. En pesca, el cambio de fase omitía la pose de entrada de la boya. También se perdía el nivel de la caña al salir del carrete. Se ajustó la transición y se mantiene la herramienta hasta la retirada. El sedal se limpia al abrir la ruleta para evitar una segunda boya.

La primera pose de lanza terminaba antes de un paso de 60 Hz. La preparación se prolonga una fracción de fotograma y esa diferencia desaparece en el contacto. La prueba de acciones exige todos los dibujos de combate a 60 Hz. Se verifican además los dos martillos con un pedido que finaliza a los 0,4 s y los finales de pesca con cancelación, fallo y captura. En el control del piloto se corrigió una transcripción de alturas de recolección a mano tras cotejar las doce huellas de la versión anterior.

## ZS.2.4.1 · Movimiento del explorador

Se corrigió el retroceso no deseado al pulsar L sin dirección. La esquiva sigue la orientación del explorador incluso en diagonal. Durante el bocado se impide soltar la ración con Q y se valida la pila antes de consumirla. El hacha podía cruzar el ojo al pasar de la preparación al golpe. La tala comparte ahora los cuadros 10 a 21 de 12B con la muestra y se valida su agarre en las ocho direcciones. Al romperse la herramienta se omite el gesto de guardarla.

## ZS.2.3.1 · Escala del explorador y recolección

Al pulsar E, la imagen dejaba de usar el explorador del piloto y volvía al atlas anterior. Con la ampliación heredada de 2×, en el campamento se observaron 94 píxeles antes de recoger, 68 en el contacto y 96 al terminar. El explorador queda ahora a 1×. Las doce poses de cada trabajo se calculan sobre el cuerpo del piloto. El giro norte desplaza ligeramente el agarre para que la cabeza no oculte el hacha.

Para repetir el caso, usa E en el campamento junto al árbol (229, 291), la roca (140, 334) y el arbusto (486, 399). Comprueba que el cuerpo y los pies mantienen su escala antes, durante y después del contacto. Los tres casos figuran en tools/piloto.py. En la primera prueba de unidad el recuento del cabello omitía dos píxeles al limitar arbitrariamente la fila. El control corregido cuenta las franjas de un píxel de alto de todo el flequillo y comprueba las botas por separado.

## ZS.2.3

Al salir del título después de usar una partida, los eventos de ocultación repetían el guardado al abrir la demostración. La navegación al campamento ahora inhibe esa escritura y la prueba compara cada valor de almacenamiento antes y después de volver. La escena temporal no crea un administrador de partidas.

La cámara comprueba las dimensiones del dibujo durante la colocación, además de comprobar la huella para los choques. La antorcha conserva la dirección de la corriente al reflejar el personaje. La estela se genera desde el mismo puño que el arma. El visor dispone de una textura de prueba separada para evitar cambios en el equipo activo. Las regresiones están en tests/pilot.test.mjs y tools/piloto.py.

## Zirion Studio · ZS.2.1

El control anterior exigía exactamente diez perfiles y rechazaba identificadores con guion bajo. El validador ahora exige los catorce perfiles registrados. El control visual rechaza un cuadro de 129 px, recortes fuera de la hoja, píxeles modificados y la sobrescritura de referencias. Revisar el icono del pico y su versión en la mano por separado al iniciar el piloto. El reposo actual usa 4 poses. Los ataques usan 6 poses por dirección en 220 ms. Revisar el contacto sin alterar el momento del daño durante un cambio gráfico.

## T.2.4.2d.2b.3b.3b.1

Probar en superficie y en mina con luz encendida y apagada. Cambiar de mochila, romper una pieza y recargar. Deben permanecer los descubrimientos sin duplicar bonificaciones ni activar conjuntos al comparar.

## T.2.4.2d.2b.3b.3a

Probar la cancelación de pedidos de 3b.2c en superficie y en mina. El coste queda reservado por pedido. Verificar el rescate ante fuego letal y la inmunidad al recargar. Comprobar el sondeo con 1,7 de durabilidad. Al arrastrar entre contenedores no deben formarse pilas fuera de capacidad.

Revisión focalizada en estaciones e iluminación. Pasaron 6 pruebas de tests/smith.test.mjs y 5 de tests/lighting.test.mjs en copias aisladas. La auditoría inicial dejó pendientes la suite completa y la prueba visual. Estas pruebas corresponden a la rama base.

## ZS-01 · Mesas · corregido en T.2.4.2d.2a.1

En src/game.mjs líneas 664–673 y 1814–1821, z.queue es global, canUse condiciona el avance y grant entrega automáticamente. En src/smith.mjs líneas 35–53, advanceWork permite pedidos y depósito por estación. Revisar también el desmontaje por tipo en game.mjs líneas 1029 y 1039, posible interferencia entre dos mesas iguales.

El paquete coincide con el código entregado. Se verificaron avance paralelo, migración de cola activa, recarga, protección de la estación ocupada, recogida parcial y cancelación por pruebas de navegador y de unidad. En la prueba autónoma con dos navegadores activos una lectura a tiempo fijo precedió a la entrega. Se repitió esperando el resultado guardado. Los casos no marcados incluyen pasos manuales pendientes.

- [ ] Colocar dos mesas iguales. Encargar productos diferentes y comprobar consumo único, duración visible y avance simultáneo lejos de ambas.
- [ ] Intentar desmontar una mesa libre y otra ocupada. Proteger pedidos y depósitos de la instancia correcta.
- [x] Guardar a mitad del proceso, recargar y terminar lejos. Volver y recoger una sola vez.
- [x] Llenar mochila, intentar recoger y comprobar que el depósito conserva el resultado. Liberar espacio y reintentar.
- [x] Cancelar un lote parcialmente terminado y verificar que solo se devuelve lo no procesado. Probar reparación y fabricación.
- [x] Cargar una copia de partida anterior con cola activa. Verificar que no hay pérdida ni doble entrega y repetir pruebas de forja.

## ZS-02 · Cobertura visual de la iluminación

En ZS.1.1 pasaron las cuatro pruebas de `node --test tests/lighting-visual.test.mjs`. Comprueban que `clipLamp` limita la luz ante una pared con 24, 48 y 84 rayos y que `lampArt` genera cuatro iconos distintos de 32 × 32 píxeles con sus clases CSS.

El contexto simulado comprueba las operaciones de dibujo. Para verificar el resultado en navegador, consultar el informe de `python tools/calidad.py`. Si falla, registrar resolución, pasos y captura.

## T.2.4.2d.2b.3b.2a
Al registrar las recetas, compensar el multiplicador interno de las estaciones para respetar el tiempo indicado. Regresión cubierta por tests/expedition.test.mjs.

## T.2.4.2d.2b.3b.2b
Verificar ambas modalidades del martillo con 4/5 de madera acumulada. Al restaurar un pico de madera con dos unidades en el yunque, debe quedar una en el depósito y 1/5 de progreso. La cancelación solo devuelve los materiales originales.
