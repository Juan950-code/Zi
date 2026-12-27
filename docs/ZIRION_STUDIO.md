# Zirion Studio · Guía de uso

Abre la raíz de Zi en Codex local, con la rama JSupervivencia actualizada. Si ya tienes una copia usa git status, git switch JSupervivencia y git pull --ff-only origin JSupervivencia. Si hay cambios locales, consérvalos antes de cambiar de rama. Para la primera copia usa `git clone --branch JSupervivencia --single-branch https://github.com/Juan950-code/Zi.git`.

Revisa AGENTS.md y .codex antes de confiar en el proyecto. Abre un hilo nuevo en esa carpeta. Ejecuta `node tools/validar-studio.mjs` para comprobar los archivos. La prueba de carga real consiste en delegar y comprobar la actividad de los subagentes. En la CLI puedes consultar /subagents. Una conversación conectada solo a GitHub no garantiza la carga de perfiles locales.

## Mensajes para copiar

> Activa Zirion Studio. Lanza director, arquitecto y tester como subagentes en modo de lectura. Que cada uno indique su especialidad y una comprobación del bloque de mesas. Espera los tres informes y lista cualquier perfil que no se haya podido cargar. No edites ni publiques.

> Usa el subagente balance para comparar cobre y estaño por minuto a nivel Piedra. Explica el cálculo y no cambies recetas.

> Activa Zirion Studio y prepara una propuesta para el siguiente bloque. Usa world, artist e interface. Espera mi aprobación antes de editar.

> Activa Zirion Studio para implementar el bloque que acabo de aprobar. Distribuye archivos exclusivos, integra los cambios, pide revisión a performance y tester, y actualiza la documentación con archivista. Entrégame una prueba local sin publicar.

Para probar los diez pide una ronda de lectura por grupo y espera entre grupos. Usa director, arquitecto y tester primero, gameplay, world y balance después, artist, interface y performance en tercer lugar y archivista al final. Solicita al hilo principal que detenga un agente por nombre si necesitas cambiar de dirección.

## Perfiles

- [director](../.codex/agents/director.toml) — Planifica bloques, dependencias, revisiones y entregas.
- [arquitecto](../.codex/agents/arquitecto.toml) — Revisa módulos, guardado y empaquetado de Zirion.
- [gameplay](../.codex/agents/gameplay.toml) — Implementa fabricación, combate y supervivencia.
- [world](../.codex/agents/world.toml) — Diseña cuevas, biomas, recursos y generación procedural.
- [artist](../.codex/agents/artist.toml) — Prepara pixel art, sprites y animaciones originales.
- [interface](../.codex/agents/interface.toml) — Diseña controles, inventario y paneles accesibles.
- [balance](../.codex/agents/balance.toml) — Calcula costes, recompensas y progresión.
- [performance](../.codex/agents/performance.toml) — Mide rendimiento de iluminación, simulación y renderizado.
- [tester](../.codex/agents/tester.toml) — Prueba regresiones, partidas y casos límite.
- [archivista](../.codex/agents/archivista.toml) — Mantiene decisiones, hoja de ruta, versiones y fallos.

Los perfiles se usan por tarea y heredan permisos. El límite configurado es de tres subagentes simultáneos, sujeto al entorno. Si un perfil falta, comprueba carpeta, rama, confianza, configuración de administración y compatibilidad de Codex. Abre otro hilo y repite la prueba. No hace falta iniciar diez ventanas.

## Validación ZS.1.1
Desde la raíz del paquete usa Node 24, Python 3.11 o posterior y Codex CLI con app-server. Instala Chromium en un entorno Python con estos comandos.

```
python -m pip install playwright
python -m playwright install chromium
python tools/calidad.py
python tools/calidad.py --exigir-catalogo
```

El ZIP incluye phaser.js para las pruebas. En otra copia puedes indicar su ruta con --phaser. Los informes y capturas quedan en resultados-zs. La primera ejecución verifica el registro en un entorno temporal, las pruebas y el juego en Chromium. La segunda exige además que Codex vea los diez perfiles en el proyecto. Ninguna cambia la confianza del proyecto. Comprueba las respuestas de los diez especialistas en grupos de hasta tres desde un hilo nuevo y completa PREPUBLICACION.md.
