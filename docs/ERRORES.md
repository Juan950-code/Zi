# Auditoría inicial ZS.1 · 783c07b

Revisión focalizada en estaciones e iluminación. Pasaron 6 pruebas de tests/smith.test.mjs y 5 de tests/lighting.test.mjs en copias aisladas. La suite completa y la prueba visual quedan pendientes. Estas pruebas corresponden a la rama base.

## ZS-01 · Mesas · corregido en T.2.4.2d.2a.1

En src/game.mjs líneas 664–673 y 1814–1821, z.queue es global, canUse condiciona el avance y grant entrega automáticamente. En src/smith.mjs líneas 35–53, advanceWork permite pedidos y depósito por estación. Revisar también el desmontaje por tipo en game.mjs líneas 1029 y 1039, posible interferencia entre dos mesas iguales.

El paquete coincide con el código entregado. Se verificaron avance paralelo, migración de cola activa, recarga, protección de la estación ocupada, recogida parcial y cancelación por pruebas de navegador y de unidad. En la prueba autónoma con dos navegadores activos una lectura a tiempo fijo precedió a la entrega. Se repitió esperando el resultado guardado. Los casos no marcados incluyen pasos manuales pendientes.

- [ ] Colocar dos mesas iguales. Encargar productos diferentes y comprobar consumo único, duración visible y avance simultáneo lejos de ambas.
- [ ] Intentar desmontar una mesa libre y otra ocupada. Proteger pedidos y depósitos de la instancia correcta.
- [x] Guardar a mitad del proceso, recargar y terminar lejos. Volver y recoger una sola vez.
- [x] Llenar mochila, intentar recoger y comprobar que el depósito conserva el resultado. Liberar espacio y reintentar.
- [x] Cancelar un lote parcialmente terminado y verificar que solo se devuelve lo no procesado. Probar reparación y fabricación.
- [x] Cargar una copia de partida anterior con cola activa. Verificar que no hay pérdida ni doble entrega y repetir pruebas de forja.

## ZS-02 · Cobertura visual · pendiente

Faltan pruebas específicas de clipLamp y lampArt en src/lighting.mjs. Simular el contexto de dibujo, comprobar los rayos de cada calidad y revisar los iconos en navegador. Registrar resolución, pasos y captura si falla.
