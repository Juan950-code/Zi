# Pedidos de estación · T.2.4.2d.2a.1

## T.2.4.2d.2b.3b.3a

El tiempo de reparación se fija al encargar el trabajo con el martillo equipado. El reembolso se calcula al terminar según el saldo acumulado de cada material. Cancelar conserva la pieza original y devuelve los materiales reservados.

Acércate a la estación, pulsa E, elige una receta y pulsa Encolar. También puedes iniciar la receta desde C cerca de una estación compatible. La barra indica el avance de la unidad en fabricación. El tiempo de cola suma el trabajo restante sin contar interrupciones por falta de combustible o espacio.

Cada estación conserva su propia cola y depósito durante la exploración y al guardar. Las estaciones funcionan en paralelo durante el juego activo y en el panel de producción. Con la partida cerrada o en pausa no se descuenta tiempo. Recoger todo transfiere lo que cabe en la mochila. Cancelar devuelve los materiales pendientes y el objeto original al depósito.

Las reparaciones de estación reservan el objeto hasta su recogida. Para reparar en campo con martillo se mantiene la acción manual. Una mejora conserva los favoritos y actualiza el cinturón al recogerla.

## Nuevas estaciones

Registra las recetas con estación en product antes de registerJobs, o en metalJobs para metalurgia. Usa smithState, advanceWork y workshop para todas las estaciones. Para operaciones que transforman una pieza individual usa service y reserveService. Evita introducir temporizadores de proximidad. Comprueba la cancelación, el guardado y la reanudación con el depósito lleno.

Ejecuta `node --test tests/*.test.mjs` y genera el juego con `node build.mjs`.
