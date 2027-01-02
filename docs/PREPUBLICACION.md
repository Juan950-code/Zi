# Control de entrega

## ZS.2.4.2 · Oficios, pesca y combate

Usar la [guía de acciones](ACCIONES_242.md). Conservar las dos referencias originales y el control de los tres iconos renovados. Verificar el resultado real de la ruleta y un cambio de pedido durante el golpe en el panel. Revisar la primera pose de la lanza, el contacto y la posición del personaje al usar Esc. Excluir del repositorio las grabaciones, copias de Phaser, paquetes y registros del entorno de pruebas.

## ZS.2.4.1 · Movimiento del explorador

Antes de publicar una actualización de movimiento consulta [la guía de verificación](MOVIMIENTO_241.md). Conserva el paquete de propuestas y el registro de texturas previo fuera de la carpeta de resultados. Prueba el campamento a 30 y 60 FPS simulados, verifica el archivo autónomo sin conexión y revisa la tala en sus cuadros de elevación. La comprobación de perfiles aislados describe la configuración. La activación de un equipo completo requiere su propia ronda.
- [ ] Confirmar versión, rama JSupervivencia, revisión de partida y ausencia de conflictos.
- [ ] Revisar calidad.md y calidad.json generados para esta revisión. Resolver los fallos antes de publicar.
- [ ] Revisar capturas, controles y partidas. Comparar FPS y p95 con la misma máquina y configuración. Registrar riesgos pendientes.
- [ ] Para Studio confirmar catálogo local y respuesta individual de cada perfil solicitado.
- [ ] Revisar el diff. Excluir partidas, credenciales, evidencias temporales y copia local de phaser.js.
- [ ] Obtener aprobación explícita de versión y rama. Volver a consultar la punta remota y actualizar solo por avance directo.
- [ ] Verificar el commit remoto y probar la publicación si corresponde. Ante regresiones proponer una reversión sin reescribir historial.

## Cambios visuales a partir de ZS.2.1

- [ ] Registrar el ID y la revisión del recurso elegido, su captura en juego y la decisión del usuario.
- [ ] Ejecutar el control con la referencia externa y revisar la cobertura indicada en el informe. No sustituir una referencia anterior.
- [ ] Comprobar de forma independiente el tamaño máximo de cada fotograma, agarres, sombras, colisión, contraste y fluidez en las versiones modular y autónoma.
- [ ] Registrar por separado los perfiles reconocidos en el catálogo, los ejecutados por instrucciones explícitas y los invocados directamente por Codex.
