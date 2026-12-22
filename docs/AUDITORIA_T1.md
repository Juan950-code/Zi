# Zirion: The First Flame — Auditoría técnica T.1

**Rama revisada:** `JSupervivencia`  
**Commit auditado:** `4019a1ee616f027b70d30190d90aac60c1dc81b6`  
**Fecha de auditoría:** 2026-12-21

## 1. Estado comprobado del repositorio

El repositorio contiene actualmente:
- `index.html`: aplicación completa en un único archivo HTML de aproximadamente 940 KB.
- `README.md`: documentación inicial del MVP 1 que ya no representa el alcance real del código.

La rama `JSupervivencia` apunta al commit indicado arriba. El repositorio usa `main` como rama predeterminada.

## 2. Sistemas localizados en el código

La inspección estática del archivo principal encontró código relacionado con:
- Escena Phaser, movimiento, animaciones y personaje.
- Recolección, recursos, regeneración y efectos de recolección.
- Mochila de 15 espacios, cinturón rápido e interfaz.
- Fabricación, recetas, herramientas, durabilidad y reparación.
- Construcción/colocación de estaciones y estructuras.
- Cofres y transferencia/gestión de objetos.
- Supervivencia: vida, alimentación, inanición, daño y muerte/reaparición.
- Fogata, cocción y efectos de iluminación.
- Mundo extendido, seguimiento de cámara, sectores, biomas y clima.
- Ciclo horario, iluminación, partículas y sonido ambiental.
- Pesca, cañas, especies, capturas y elementos relacionados con redes/trampas.
- Menú principal, pausa y persistencia local.

**Límite de esta auditoría:** encontrar código o nombres de funciones no demuestra por sí solo que cada mecánica esté libre de errores ni que todos los casos funcionen en navegador. Se necesita prueba de juego para confirmar su estado funcional.

## 3. Riesgos técnicos detectados

1. **Monolito:** la lógica, interfaz, estilos y recursos están concentrados en `index.html`. Esto aumenta el riesgo de regresiones y dificulta mantener el proyecto.
2. **Guardado sin versión explícita:** el guardado usa una única clave de LocalStorage (`SAVE_KEY`) y serializa el estado de partida, pero no se encontró un campo de versión de esquema.
3. **Sin respaldo portable localizado:** no se encontró una función clara de exportación/importación de partidas ni un flujo de copias de seguridad.
4. **Documentación desactualizada:** el README todavía describe únicamente el MVP 1 y controles antiguos; debe actualizarse después de validar controles y sistemas actuales.
5. **Pruebas automatizadas no localizadas:** no se encontró una suite de pruebas separada ni una estructura modular de pruebas.

## 4. Plan de ejecución T.1

Se recomienda realizar T.1 en pasos pequeños y verificables, sin reescribir de golpe el juego:

### T.1.1 — Inventario y protección
- Mantener una referencia del commit auditado.
- Crear una copia de seguridad manual de una partida antes de cualquier migración.
- Documentar los controles y sistemas actuales mediante pruebas de navegador.

### T.1.2 — Guardado versionado y compatible
- Introducir un contenedor de guardado con `schemaVersion`.
- Mantener un lector compatible con el formato actual.
- Migrar datos antiguos sin sobrescribirlos hasta validar la conversión.
- Manejar datos corruptos o incompletos con mensajes claros.

### T.1.3 — Respaldo y ranuras
- Exportar una partida a un archivo JSON.
- Importar JSON validado con confirmación antes de reemplazar una ranura.
- Incorporar varias ranuras de guardado.
- Probar exportación, importación y recuperación.

### T.1.4 — Modularización gradual
- Extraer primero estilos, configuración y datos estáticos.
- Separar después inventario/fabricación, supervivencia, mundo y pesca.
- Mantener una versión jugable después de cada extracción.
- No eliminar ni renombrar funciones hasta verificar todas sus referencias.

### T.1.5 — Pruebas de regresión
- Movimiento y colisiones.
- Recolección y regeneración.
- Mochila y cinturón.
- Fabricación, durabilidad y reparación.
- Construcción y cofres.
- Hambre, salud, muerte y reaparición.
- Fogata y cocción.
- Pesca.
- Guardado y recuperación tras recargar.

## 5. Criterio para pasar a C.2

No iniciar fauna y ganadería hasta que:
- exista un respaldo exportable probado;
- el guardado tenga versión y compatibilidad con partidas existentes;
- las funciones principales pasen pruebas de regresión;
- exista una base común documentada para entidades del mundo.

## 6. Próxima intervención recomendada

El primer cambio de código debe ser T.1.2: añadir versionado al guardado conservando la lectura del formato actual. Antes de escribirlo, conviene revisar el ciclo completo de inicialización, carga, guardado y recuperación de posición para no alterar partidas existentes.
