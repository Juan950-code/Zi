# Auditoría inicial ZS.1 · 783c07b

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
