# Zirion Studio · Guía de uso ZS.2.1

Abre la raíz de Zi en Codex local, con la rama JSupervivencia actualizada. Si ya tienes una copia usa git status, git switch JSupervivencia y git pull --ff-only origin JSupervivencia. Si hay cambios locales, consérvalos antes de cambiar de rama. Para la primera copia usa `git clone --branch JSupervivencia --single-branch https://github.com/Juan950-code/Zi.git`.

Revisa AGENTS.md y .codex antes de confiar en el proyecto. Abre un hilo nuevo en esa carpeta. Ejecuta `node tools/validar-studio.mjs` para comprobar los archivos. La prueba de carga real consiste en delegar y comprobar la actividad de los subagentes. En la CLI puedes consultar /subagents. Una conversación conectada solo a GitHub no garantiza la carga de perfiles locales.

## Mensajes para copiar

> Activa Zirion Studio. Lanza director, arquitecto y tester como subagentes en modo de lectura. Que cada uno indique su especialidad y una comprobación del bloque de mesas. Espera los tres informes y lista cualquier perfil que no se haya podido cargar. No edites ni publiques.

> Usa el subagente balance para comparar cobre y estaño por minuto a nivel Piedra. Explica el cálculo y no cambies recetas.

> Activa Zirion Studio y prepara una propuesta para el siguiente bloque. Usa world, artist e interface. Espera mi aprobación antes de editar.

> Activa Zirion Studio para implementar el bloque que acabo de aprobar. Distribuye archivos exclusivos, integra los cambios, pide revisión a performance y tester, y actualiza la documentación con archivista. Entrégame una prueba local sin publicar.

Para probar los catorce perfiles, el coordinador espera el informe de cada grupo antes de abrir el siguiente. Solicita primero director, arquitecto y tester. Continúa con gameplay, world y balance. Sigue con artist, interface y performance. Después pide pixel_artist, animator y technical_artist. Termina con visual_qa y archivista. Para un encargo concreto abre únicamente los perfiles necesarios.

> Activa Zirion Studio. Prueba en lectura pixel_artist, animator y technical_artist sobre el pico de sondeo. Pide a visual_qa que verifique el agarre, el icono y la identidad de los fotogramas. Informa qué pruebas faltan. No publiques cambios.

## División de trabajo artístico

Artist define escala, silueta y paleta. El coordinador asigna una sola persona por archivo y entrega las fuentes de pixel_artist a animator. Technical Artist integra las secuencias y Visual QA revisa la evidencia de manera independiente. Para cualquier propuesta visual sigue [Dirección de arte](ARTE_PIXEL.md).

## Perfiles

- [animator](../.codex/agents/animator.toml) — Anima sprites, gestos y equipo con tiempos, anclas y transiciones comprobables.
- [archivista](../.codex/agents/archivista.toml) — Mantiene decisiones, hoja de ruta, versiones y fallos.
- [arquitecto](../.codex/agents/arquitecto.toml) — Revisa módulos, guardado y empaquetado de Zirion.
- [artist](../.codex/agents/artist.toml) — Dirige la identidad visual, la paleta y la coherencia del equipo artístico.
- [balance](../.codex/agents/balance.toml) — Calcula costes, recompensas y progresión.
- [director](../.codex/agents/director.toml) — Planifica bloques, dependencias, revisiones y entregas.
- [gameplay](../.codex/agents/gameplay.toml) — Implementa fabricación, combate y supervivencia.
- [interface](../.codex/agents/interface.toml) — Diseña controles, inventario y paneles accesibles.
- [performance](../.codex/agents/performance.toml) — Mide rendimiento de iluminación, simulación y renderizado.
- [pixel_artist](../.codex/agents/pixel_artist.toml) — Dibuja sprites originales con paleta, silueta y puntos de agarre de Zirion.
- [technical_artist](../.codex/agents/technical_artist.toml) — Integra texturas, atlas, capas y luces con Phaser y el empaquetado autónomo.
- [tester](../.codex/agents/tester.toml) — Prueba regresiones, partidas y casos límite.
- [visual_qa](../.codex/agents/visual_qa.toml) — Verifica de forma independiente la fidelidad de los sprites y las capturas del juego.
- [world](../.codex/agents/world.toml) — Diseña cuevas, biomas, recursos y generación procedural.

Los perfiles se usan por tarea y heredan permisos. El límite configurado es de tres subagentes simultáneos, sujeto al entorno. Si un perfil falta, comprueba carpeta, rama, confianza, configuración de administración y compatibilidad de Codex. Abre otro hilo y repite la prueba. No hace falta iniciar catorce ventanas.

## Validación ZS.2.1
Desde la raíz del paquete usa Node 24, Python 3.11 o posterior y Codex CLI con app-server. Instala Chromium en un entorno Python con estos comandos.

```
python -m pip install playwright
python -m playwright install chromium
python tools/calidad.py
python tools/calidad.py --exigir-catalogo
```

El ZIP incluye phaser.js para las pruebas. En otra copia puedes indicar su ruta con --phaser. Los informes y capturas quedan en resultados-zs. La primera ejecución verifica el registro en un entorno temporal, las pruebas y el juego en Chromium. La segunda exige además que Codex vea los catorce perfiles en el proyecto. Ninguna cambia la confianza del proyecto. Comprueba las respuestas de los catorce especialistas en grupos de hasta tres desde un hilo nuevo y completa PREPUBLICACION.md.

## Evidencia y referencias

El comando de calidad comprueba 14 archivos, los nombres, el límite de tres, el catálogo aislado en Codex, las pruebas de Node, las de arte y el navegador. El catálogo del proyecto depende de la carpeta y sesión reales. Si la CLI no lo ve, el campo se marca sin confirmar. Un agente que leyó su TOML explícitamente puede aportar una revisión válida, aunque eso no prueba la selección automática del perfil. Ninguna herramienta cambia permisos ni confianza.

La prueba de navegador lee los recortes registrados en Phaser en una partida inicial de prueba, detecta imágenes vacías, compara dimensiones, coordenadas y huellas de los píxeles RGBA de ambas versiones y crea `texturas.json`. Las claves de `CLAVES` en `tools/arte.py` cubren el personaje inicial y los nueve objetos exclusivos. Amplía la lista para arte nuevo. Las poses con distintos equipos requieren escenarios separados. No se prueba la totalidad de los gráficos, la iluminación o el agarre con una huella de textura.

Una vez que el usuario elija una revisión, conserva su registro aparte del directorio de salida. Puede ser un subconjunto de claves para una aprobación parcial. Ejecuta desde la raíz:

```sh
python tools/calidad.py --salida resultados-zs --referencia-arte referencias/variante-elegida.json
```

El archivo de referencia debe existir. En caso de diferencia, consulta las claves indicadas en calidad.md, revisa ambas capturas y el origen del cambio. La herramienta nunca aprueba diseños ni crea por sí misma la referencia elegida. Los registros y las capturas son material de revisión y no se incluyen en el juego.

Para reproducir la comprobación técnica de esta entrega usa el registro de la versión jugable anterior, obtenido de la distribución autónoma de la revisión 39e8490 con Chromium 131. Es un punto de comparación histórico, sin aprobación de rediseños nuevos.

```sh
python tools/calidad.py --referencia-arte docs/referencias/39e8490.json
```

Si cambian el navegador, la plataforma o las versiones de las bibliotecas de dibujo, documenta la diferencia y repite en las mismas condiciones antes de atribuirla al arte. Para un entorno con Chromium ya instalado se puede definir ZS_BROWSER con la ruta del ejecutable.
