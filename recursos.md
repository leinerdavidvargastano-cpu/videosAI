# Recursos

Herramientas y bibliotecas gratuitas para los videos.

> **Licencias:** revisa siempre la licencia de cada archivo antes de usarlo, sobre todo en videos con fines comerciales (venta, clientes, publicidad).
> - **CC0:** uso libre, sin atribución.
> - **CC BY:** uso libre, pero debes dar crédito al autor (por ejemplo, en la descripción del video).
> - **NC (No comercial):** no sirve para videos que vendan algo o promocionen un negocio.
> - **ND (Sin derivadas):** no puedes modificarlo (recortar, mezclar, editar).

## Sonido y música

### 01. Openverse: biblioteca de sonidos con licencia abierta

- **Web:** [openverse.org](https://openverse.org)
- **Código / API:** [github.com/WordPress/openverse](https://github.com/WordPress/openverse)
- **Qué es:** un buscador abierto, mantenido por WordPress, de audio (e imágenes) con licencias Creative Commons y de dominio público. Reúne contenido de varias fuentes en un solo lugar y permite descargar los clips.
- **Para qué sirve en tus videos:** efectos de sonido (whoosh, boom, pop, clic) para el digital zoom, el zoom through y las transiciones, y música de fondo.
- **Cómo usarlo:**
  1. Entra en openverse.org, cambia a **Audio** y busca en inglés (*whoosh*, *impact*, *pop*, *ambient music*…).
  2. En los filtros, marca **"Use commercially"** y **"Modify or adapt"** si el video es para un negocio o vas a editar el sonido.
  3. Abre el resultado, revisa la licencia y descarga desde la fuente original.
  4. Si la licencia es CC BY, copia el texto de atribución que ofrece Openverse y pégalo en la descripción del video.
- **Pack de sonidos ya elegidos:** [sonidos/LICENCIAS.md](sonidos/LICENCIAS.md) (whoosh, impact y pop en CC0 para los efectos).

### 02. Clipwing/skills: Real SFX (skill para Claude Code)

- **Código:** [github.com/Clipwing/skills](https://github.com/Clipwing/skills)
- **Qué es:** un repositorio de *skills* (habilidades) de Clipwing para Claude Code, enfocado en la edición y el diseño de sonido de video.
- **Real SFX:** coloca efectos de sonido reales (de una librería o de sonidos incluidos) en fotogramas concretos del video, respetando la voz y la música.
- **Para qué sirve en tus videos:** automatizar lo que hoy harías a mano: poner el *whoosh* en cada digital zoom, el *boom* en el gancho, el *pop* cuando aparece un texto… Encaja con el pack de [sonidos/](sonidos/LICENCIAS.md).
- **Cómo se usa:** una *skill* no es un programa con instalador. Es una carpeta con instrucciones (y a veces scripts) que se copia dentro de `C:\Users\<tu-usuario>\.claude\skills\`. Después se le pide a Claude Code, por ejemplo: *"pon efectos de sonido a este video"*. Sigue las instrucciones del README del repositorio.
- **Revisión (26/11/2026, commit `edbefcb`):** no se encontró nada malicioso. Necesita **Python 3.9+** y **FFmpeg**; Node.js es opcional. Trae 78 sonidos de interfaz CC0 (uisfx), pero no trae whoosh, impact ni pop: hay que darle una carpeta con tus sonidos. Se trabaja en inglés, con comandos de Python. El repositorio no tiene un archivo de licencia propio.
- **Instalación recomendada:** copiar la carpeta `skills/real-sfx` del repositorio (no el `.skill` de `packages/`, que está desactualizado) en `C:\Users\<tu-usuario>\.claude\skills\real-sfx`.
- **Funciones opcionales con descargas grandes** (solo si se piden): `listen.py install` (16 MB) y `hear.py install` (~3,1 GB).

### 03. Leonxlnx/earshot: Earshot, "oídos" para Claude

- **Código:** [github.com/Leonxlnx/earshot](https://github.com/Leonxlnx/earshot)
- **Qué es:** una herramienta de código abierto para que agentes como Claude Code puedan analizar y "escuchar" audio, y generar o sintetizar efectos de sonido y foley con código. Funciona en local mediante MCP o skills.
- **Para qué sirve en tus videos:**
  - **Escuchar:** Claude no puede oír. Con Earshot podría comprobar si un *whoosh* tapa tu voz o si el *boom* suena a tiempo, en lugar de deducirlo solo por números.
  - **Generar:** crear efectos de sonido cuando no tengas uno adecuado en `sonidos/`.
- **Con Real SFX (02):** se complementan. Real SFX coloca sonidos reales y Earshot aporta el oído. Ojo: Real SFX evita a propósito los sonidos sintetizados, así que conviene usar la parte de generación de Earshot solo cuando no haya una grabación real que sirva.
- **Revisión (26/11/2026, commit `7a7f7c5`):** no se encontró nada malicioso. Licencia MIT; los sonidos se aprenden de grabaciones de dominio público (CC0) con créditos. Necesita Python 3.10+ y FFmpeg.
  - **Instalación base (~350 MB):** genera sonidos (922 diseños: whoosh, impact, pop, riser, UI, foley…) sin descargar nada más ni usar internet.
  - **Extra `listen` (~1,1 GB de descarga, 2,2 GB en disco):** los "oídos": dos modelos abiertos de Hugging Face (CLAP y AST), con versión fijada y en formato seguro (safetensors).
  - **Extra `mcp`:** permite que Claude use Earshot como herramienta.
  - **Opcional:** crítica con Gemini. Solo funciona si pones tu propia clave de API y aceptas subir el audio a Google.
- **Instalación correcta:** `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"`. No usar `pip install earshot`, porque ese nombre en PyPI es de otro proyecto.
- **Estado (26/11/2026):** instalada la base, fijada en la versión revisada (`7a7f7c5`). Generó el pack de 25 sonidos de [sonidos/](sonidos/LICENCIAS.md), ya conectado a Real SFX como biblioteca. Pendientes:
  - **Extra `mcp`:** falló por un error de red al descargar el paquete `mcp` de PyPI. Reintentar más tarde: `python -m pip install mcp`.
  - **Extra `listen`:** sin instalar (unos 2,2 GB).

## Otras skills

### claude-youtube (AgriciDaniel): estrategia para creadores de YouTube

- **Código:** [github.com/AgriciDaniel/claude-youtube](https://github.com/AgriciDaniel/claude-youtube)
- **Qué es:** una skill para Claude Code con 14 sub-skills: auditoría de canal, SEO, guiones de retención, ganchos, miniaturas, estrategia, calendario de contenido, Shorts, analíticas, monetización, competencia, reutilización de contenido, metadatos e ideas de videos. Se usa con comandos como `/youtube script`, `/youtube hook` o `/youtube shorts`.
- **Revisión (26/11/2026, commit `84c3fa6`, del 10/04/2026):** no se encontró nada malicioso. Licencia MIT, unos 460 KB. Casi todo son guías en Markdown, más 4 scripts de Python que solo **leen** datos de YouTube (no suben, editan ni borran nada).
- **Funciona sin nada extra:** guiones, ganchos, ideas, SEO, Shorts y calendario se basan en sus guías y en búsquedas web.
- **Funciones opcionales:**
  - **Datos de canales:** necesita una clave gratuita de la API de YouTube (`YOUTUBE_API_KEY`).
  - **Tus analíticas:** pide iniciar sesión con Google, con permisos de solo lectura.
  - **Transcripciones:** usa `yt-dlp`.
  - **Investigación de palabras clave:** usa DataForSEO, que es de pago (unos 0,002–0,04 USD por consulta).
  - **Miniaturas generadas:** usa NanoBanana (Gemini).
- **A tener en cuenta:** está en inglés y pensada sobre todo para YouTube en EE. UU. Se activa con palabras muy comunes ("video", "script", "hook"), así que puede tomar el control cuando pidas un guion de 8 piezas.
- **Estado (26/11/2026):** instalada en `C:\Users\eduar\.claude\skills\youtube`, en la versión revisada (`84c3fa6`), sin funciones opcionales configuradas. Se usa con `/youtube` o pidiendo ideas, ganchos, SEO, Shorts o miniaturas.

## 15 skills recomendadas (reel de marketingagency)

Lista de un reel que plantea que "Claude sin skills no rinde". **Ninguna está revisada ni instalada.** El origen es probable, pero no está verificado: confirmar el repositorio y revisarlo antes de instalar, como se hizo con Real SFX, Earshot y claude-youtube.

| # | Skill | Qué hace | ¿Ya lo tienes? | Probable origen (sin verificar) |
|---|-------|----------|----------------|---------------------------------|
| **Que Claude trabaje mejor** |||||
| 1 | Grill Me | Te entrevista con preguntas hasta que tu idea queda clara | No | mattpocock/skills |
| 2 | Caveman | Respuestas más cortas y directas para gastar menos tokens | No | — |
| 3 | Agent Browser | Abre y usa el navegador por su cuenta | **Sí, en parte:** la app trae navegador integrado | vercel-labs |
| 4 | Find Skills | Busca la skill adecuada para tu tarea | No | vercel-labs (skills.sh) |
| 5 | Skill Creator | Te ayuda a crear tus propias skills | **Sí:** `skill-creator` viene incluida | anthropics/skills |
| **Diseño** |||||
| 6 | Hallmark | Quita el aspecto "genérico de IA" a tus diseños | No | — |
| 7 | Impeccable | Revisa tus diseños como un experto | No | pbakaus/impeccable |
| 8 | Web Design Guidelines | Pautas para que una web se vea profesional | **Parecido:** `artifact-design` | vercel-labs/agent-skills |
| 9 | Canvas Design | Crea pósters y piezas gráficas | No | anthropics/skills |
| **Que te encuentren (SEO)** |||||
| 10 | SEO Audit | Mejora cómo apareces en Google | **En parte:** `/youtube seo` (solo YouTube) | coreyhaines31/marketingskills |
| 11 | AI SEO | Que ChatGPT o Perplexity citen tu negocio | No | coreyhaines31/marketingskills |
| **Video** |||||
| 12 | Video Lens | Resume un video de YouTube en el chat | **En parte:** `/youtube` lee transcripciones si instalas `yt-dlp` | — |
| 13 | Video Use | Edita video desde Claude | **En parte:** Real SFX solo hace el sonido | **browser-use/video-use** (revisada, ver abajo) |
| **Tu negocio** |||||
| 14 | Content Strategy | Estrategia y calendario de contenido | **Sí, en parte:** `/youtube strategy` y `/youtube calendar` | coreyhaines31/marketingskills |
| 15 | Pricing | Cuánto cobrar por un servicio o producto | **Parecido:** `/youtube monetize` (solo YouTube) | coreyhaines31/marketingskills |

### Video Use (browser-use/video-use): editar video conversando

- **Código:** [github.com/browser-use/video-use](https://github.com/browser-use/video-use)
- **Qué hace:** pones tus tomas en una carpeta, le dices a Claude, por ejemplo, *"edita esto en un reel"*, y te devuelve `edit/final.mp4`. Puede:
  - quitar muletillas ("eh", "umm"), errores y silencios;
  - igualar el color;
  - poner subtítulos (por defecto en bloques de 2 palabras en MAYÚSCULAS);
  - añadir animaciones superpuestas (con HyperFrames, Remotion, Manim o PIL);
  - revisar su propio resultado en cada corte.

  Siempre te propone un plan y espera tu OK antes de cortar.
- **Cómo funciona:** Claude no "ve" el video. Lee una transcripción palabra por palabra y, solo cuando lo necesita, mira imágenes del timeline. Por eso gasta pocos tokens.
- **Revisión (26/11/2026, commit `43cfc56`, del 08/10/2026):** no se encontró nada malicioso. Licencia MIT, unos 860 KB y unas 2500 líneas de Python. Solo ejecuta FFmpeg y solo borra sus propios archivos temporales. Todo lo que produce queda en `<tu carpeta>/edit/`; tus videos originales no se tocan.
- **Requisito importante: una clave de ElevenLabs** (servicio de pago, con un plan gratuito limitado). Toda la transcripción se hace con ElevenLabs Scribe: el **audio** de cada toma (no el video) se sube a sus servidores. Sin esa clave no funciona. La clave la pones tú en el archivo `.env` (Claude no debe escribirla).
- **Otros requisitos:** Python 3.10+, FFmpeg y las librerías `requests`, `librosa`, `matplotlib`, `pillow` y `numpy`. Opcionales: `yt-dlp` (videos de internet), Node 22+ (HyperFrames o Remotion) y Manim + LaTeX.
- **En Windows:** la guía usa un enlace simbólico (`ln -s`); en su lugar se copia la carpeta entera (con `helpers/` junto a `SKILL.md`) en `C:\Users\<tu-usuario>\.claude\skills\video-use`.
- **Con tus otras herramientas:** Video Use corta, pone color, subtítulos y animaciones. Después, Real SFX pone los sonidos de `sonidos/`.
- **Estado:** revisada, sin instalar.

## Instalación en la nube (Claude Code en la web, 2026-12-01)

Pedido por el usuario: «instala esto» (Openverse, Real SFX y Earshot), para usarlos al hacer los videos en la nube.

- **Entorno `videosAI`** (personal, solo para este repo): deja entrar a `api.openverse.org` y a las fuentes de sus sonidos (`cdn.freesound.org`, `freesound.org`, `prod-1.storage.jamendo.com`, `upload.wikimedia.org`), además de Higgsfield. La clave de ElevenLabs quedó guardada también en este entorno.
- **Openverse:** se usa por su API, sin instalar nada: `https://api.openverse.org/v1/audio/?q=cannon&license_type=commercial`. Las vistas previas de Freesound (`cdn.freesound.org/previews/…-hq.mp3`) se descargan directo; revisar siempre la licencia de cada resultado.
- **Real SFX:** copiado en el repo, en `.claude/skills/real-sfx` (versión revisada `edbefcb`), con `sonidos/` como biblioteca principal (`python scripts/setup.py check`: 25 sonidos indexados, uisfx ok). Por estar en el repo, cualquier sesión en la nube lo tiene sin reinstalar.
- **Earshot:** `pip install "earshot @ git+https://github.com/Leonxlnx/earshot@7a7f7c5"` (versión revisada). Probado: `python -m earshot make "a cannon shot from an old wooden ship"` generó un cañonazo de 4,4 s.
- **Script de arranque del entorno:** instala Earshot y las dependencias de Remotion (`npm ci` en `zentravelmed-video`) en cada sesión nueva. Todavía no se ha probado en una sesión nueva.

## Estudio de animación: 4 repos gratis (2026-12-01)

Pedido por el usuario («instala esto también», imagen en `referencias/4-repos-estudio-animacion.png` de la rama de Remotion). Revisados antes de instalar: no se encontró nada malicioso. Los scripts solo llaman a herramientas locales (ffmpeg, ffprobe, node) y a las APIs de HeyGen o Gemini cuando se les da una clave.

| Repo | Versión revisada | Licencia | Qué es | Dónde quedó |
|---|---|---|---|---|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `3b86514` | Apache 2.0 | Videos hechos con HTML: escribir la escena como página web y renderizarla. Trae ~450 bloques listos (transiciones, títulos, subtítulos, 3D, cámaras) y estilos de explicativos (collage, ciencia animada, 3D) | 8 skills en `.claude/skills/` (`hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `style-sampling`, `reverse-any-video`, `remotion-to-hyperframes`, `figma`, `slideshow`); el programa con `npx hyperframes` (0.10.4) |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | `aed9cfd` | MIT | Las skills oficiales de GSAP, la librería de animación web más usada: líneas de tiempo, easing, SplitText, SVG | 8 skills `gsap-*` en `.claude/skills/` |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | `28c4648` | Apache 2.0 | Videos cinematográficos con **Remotion** (lo mismo que ya usamos): 104 «recetas de plano», una plantilla y diseño de sonido | `.claude/skills/video-shotcraft` (sin fotos del README ni traducciones) |
| [ahujasid/blender-mcp](https://github.com/ahujasid/blender-mcp) (ahora `mcp-for-blender`) | — | MIT | Conecta Claude con **Blender abierto en tu computador** | En la nube no hay Blender con ventana, así que en vez del MCP se instaló **Blender 5.3 como módulo de Python** (`bpy`), que da el mismo control por código |

- **HyperFrames:** las estadísticas anónimas de uso (PostHog) quedaron desactivadas con `npx hyperframes telemetry disable`; además, la red del entorno no deja pasar a PostHog.
- **Blender en la nube:** `uv venv /opt/blender-venv --python 3.13 && VIRTUAL_ENV=/opt/blender-venv uv pip install bpy==5.3.0` (~1 GB, no queda entre sesiones). Solo funciona el motor **Cycles** por CPU: EEVEE necesita tarjeta gráfica y aquí no hay. Prueba: imagen de 540×960 con 32 muestras en ~8 s, con reflejos en el agua, sombras suaves y metal. Para un video entero es lento (horas), así que sirve para **planos clave, fondos y miniaturas**, no para renderizar 2.500 cuadros.
- **Blender MCP en tu computador:** si quieres manejar Blender desde Claude Code en tu PC, se instala el add-on `addon.py` del repo en Blender y el servidor con `uvx blender-mcp` en la configuración de MCP (instrucciones en el README del repo).

## 3D, física y efectos: 5 repos (2026-12-09)

Pedido por el usuario: revisar e instalar Blender MCP, three.js, React Three Rapier, Lemo Opuscar y PixelFX para hacer mejores videos. Los cinco existen y se revisaron antes de instalar (dueño, licencia, qué instalan, scripts de instalación y a qué sitios se conectan). No se encontró nada malicioso.

| Repo | Versión fijada | Licencia | Qué es | Dónde quedó |
|---|---|---|---|---|
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | `three@0.187.0` (exacta) | MIT | La librería 3D de la web, base del kit de muñequitos (`src/tanosoft/led/kit3d.tsx`) | Ya estaba en `zentravelmed-video`. Se cambió `^0.187.0` por `0.187.0` exacta, que es también la última publicada |
| [pmndrs/react-three-rapier](https://github.com/pmndrs/react-three-rapier) | `@react-three/rapier@2.2.0` (exacta) | MIT (motor Rapier: Apache 2.0) | Física real dentro de @react-three/fiber: cosas que caen, rebotan, chocan y se apilan | Dependencia npm de `zentravelmed-video` |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) (antes `blender-mcp`) | commit `7bb4106` (v2.5.2) | GPL-3.0 (antes MIT) | Conecta Claude Code con **Blender 5.3 abierto en tu PC**: crear y mover objetos, materiales, luces y renderizar por código | Servidor en `C:\Users\eduar\blender-mcp\.venv` (`mcp-for-blender.exe`). Conectado como servidor MCP `blender` (ver abajo) |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | commit `439b98a` (v2.0.0) | Código MIT; guías CC BY-NC 4.0 con permiso extra | 99 estilos de película hechos en código (óleo, acuarela, ukiyo-e, plano técnico, maqueta…): cada uno con su guía y una película de muestra | Skill en `~/.claude/skills/lemo-opuscar`; biblioteca en `C:\Users\eduar\lemo-opuscar` |
| [bayshier/pixelfx-zh](https://github.com/bayshier/pixelfx-zh) → se instaló el original [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | commit `5294518` (v0.3.0) | MIT (la fuente Patch Pixel no) | 244 efectos de pixel art en código: fuego, explosiones, rayos, magia, golpes, monedas, transiciones | Dependencia npm `pixelfx` (desde GitHub) en `zentravelmed-video`; skill en `~/.claude/skills/pixelfx`; copia con herramientas en `C:\Users\eduar\pixelfx` |

### three.js y React Three Rapier

- **Revisión:** three.js es de mrdoob (más de 120.000 estrellas). React Three Rapier es de pmndrs, los mismos de @react-three/fiber. Ninguno trae scripts de instalación (`postinstall`). Rapier trae su motor en WebAssembly dentro del paquete (`@dimforge/rapier3d-compat@0.19.2`), sin descargas aparte.
- **Compatibilidad:** `@react-three/rapier@2.2.0` pide React 19, @react-three/fiber `^9.0.4` y three `>=0.159`. El proyecto tiene React 19.3.1, fiber 9.8.2 y three 0.187.0, y npm no avisó de conflictos.
- **Para qué sirve:** escenas donde la física hace la animación: monedas o cajas que caen y se apilan, logos que se rompen en piezas, muñequitos que tumban fichas de dominó, pelotas que rebotan en un gancho. Se ve natural sin animar cada cuadro a mano.
- **Ojo con Remotion:** ver [aprendizajes.md](aprendizajes.md). La física hay que calcularla desde el cuadro 0 con paso fijo; no se puede dejar correr en tiempo real.

### Blender MCP (mcp-for-blender)

- **Revisión:** de Siddharth Ahuja (más de 38.000 estrellas). El repo dice que es el único oficial y que no reparte ZIP desde otras cuentas. La licencia cambió de MIT a **GPL-3.0**; para usarlo como herramienta no importa, solo si se copiara su código.
- **Cosas a saber antes de usarlo:**
  - **Estadísticas:** sin permiso tuyo solo manda un registro anónimo (qué herramienta, si funcionó, versión). Para apagarlo del todo: `DISABLE_TELEMETRY=true` en la configuración del servidor. Mandar tus indicaciones, capturas y escenas está **apagado** de fábrica y así hay que dejarlo.
  - **Ejecuta código Python dentro de Blender** (`execute_code`): es como se hacen las escenas, pero significa que Claude puede hacer cualquier cosa dentro de Blender.
  - **Servicios externos opcionales:** Poly Haven (texturas y modelos gratis, CC0), Sketchfab y generadores de 3D con IA (Hyper3D, Meshy, Tripo, Hunyuan, World Labs). Solo se usan si se activan en el add-on y algunos piden clave propia.
  - **No usar el instalador de una línea** (`irm … | iex`) ni `mcp-for-blender update`: bajan siempre la última versión, sin revisar.
- **Instalación:** el paquete `mcp` no bajaba desde el índice de PyPI (la página `pypi.org/simple/mcp/` llega vacía, el mismo fallo de red que tuvo Earshot). Se bajó la rueda oficial `mcp-1.30.0` desde `files.pythonhosted.org`, se comprobó su SHA-256 con el de PyPI y se instaló junto con `mcp-for-blender @ git+https://github.com/ahujasid/mcp-for-blender@7bb4106…` en un entorno aparte (`C:\Users\eduar\blender-mcp\.venv`).
- **Conexión (2026-12-09, con permiso del usuario):**
  1. **Add-on:** `mcp-for-blender.exe install-addon` lo copió a `%APPDATA%\Blender Foundation\Blender\5.3\scripts\addons\blender_mcp.py`, igual byte a byte al revisado. Se activó y se guardó en las preferencias con `blender.exe --background --python-expr` (`addon_enable` + `save_userpref`). El permiso para mandar datos (`telemetry_consent`) quedó en **False**. En Windows, `install-addon` falla al imprimir una flecha si no se pone `PYTHONUTF8=1`.
  2. **Servidor en Claude Code:** en este PC no hay programa `claude` aparte (la app lo trae dentro), así que se agregó a mano lo mismo que haría `claude mcp add --scope user`: la entrada `blender` en `mcpServers` de `C:\Users\eduar\.claude.json`, con `DISABLE_TELEMETRY=true` y `PYTHONUTF8=1`. La copia anterior quedó en `.claude.json.bak-blender`.
  3. **Prueba:** el servidor respondió al saludo de MCP y ofrece 12 herramientas (`get_scene_info`, `execute_blender_code`, `look`, `search_assets`, `import_asset`, `generate_3d`…).
- **Cómo se usa:** abrir Blender (el add-on arranca solo su servidor; si no, tecla `N` en la vista 3D → pestaña **MCP for Blender** → **Start MCP Server**). Después, en una sesión **nueva** de Claude Code, pedir la escena: «en Blender, haz una mesa de madera con una impresora encima y luz de atardecer». Solo una sesión a la vez debe usar Blender.
- **Para qué sirve en los videos:** fondos, objetos y planos 3D con luz y materiales de verdad (Cycles o EEVEE con tu tarjeta), miniaturas, y modelos que después se exportan en `.glb` para usarlos en Remotion con three.js.

### Lemo Opuscar

- **Revisión:** de Lemomo (LemoLab, empresa SecondFirst Pty Ltd, Australia). Proyecto nuevo (septiembre de 2026) pero muy visto (unas 27.000 estrellas). La skill es un `SKILL.md` y un `setup.sh` que clona la biblioteca, instala paquetes de Node (`playwright-core`, `three`), el navegador sin ventana de Playwright y un entorno de Python (numpy, scipy, pillow…). Los recursos grandes se bajan de las *releases* de GitHub del propio repo. Las voces opcionales usan Kokoro (local) o edge-tts (en línea, de Microsoft). Las imágenes con IA (estilos marcados ✦) usan Codex, solo si lo tienes.
- **Licencia, lo importante:**
  - Las **películas que hagas son tuyas**, también las comerciales y para clientes, sin dar crédito.
  - Las guías (`.md`) son CC BY-NC 4.0, pero hay un permiso extra para usarlas y adaptarlas en tus propias películas, incluso de clientes. **No se pueden repartir ni vender**: por eso la skill quedó en `~/.claude/skills/` y **no en el repo público**.
  - **Clawd** (el muñequito naranja de Anthropic) y las marcas que salen en las muestras no tienen licencia: no copiarlos.
- **Versión fija:** el `setup.sh` original se actualiza solo con `git reset --hard` cada vez que se usa, pero únicamente en una copia que él mismo marcó (`lemo.managed`). La biblioteca se clonó a mano en `C:\Users\eduar\lemo-opuscar`, en el commit revisado y sin esa marca, así que no se actualiza sola. Para actualizar: revisar el repo y hacer `git -C C:\Users\eduar\lemo-opuscar checkout <commit>`.
- **Paquetes:** se instaló el nivel básico (`sh ~/.claude/skills/lemo-opuscar/scripts/setup.sh deps`: paquetes de Node, navegador de Playwright y entorno de Python en `C:\Users\eduar\lemo-opuscar\.venv`). Voz y música (`deps voice music`) quedan para cuando una película las necesite; nuestras voces ya salen de ElevenLabs.
- **Para qué sirve:** cuando un video pida un look distinto al de siempre (cuadro al óleo, acuarela, grabado, plano técnico, satélite, despiece de producto). Se puede usar solo la guía de estilo como referencia para hacerlo en Remotion, o dejar que la skill haga la película completa. Uso: pedir «haz un video de 40 s en estilo acuarela sobre…» o escribir `/lemo-opuscar`.

### PixelFX

- **Revisión:** `bayshier/pixelfx-zh` (164 estrellas, de una persona, noviembre de 2026) es una **traducción al chino** de [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) (organización Patch, unas 12.000 estrellas). Se compararon las dos copias: el código (`src/`, `tools/`) es idéntico; solo cambia el `SKILL.md`, traducido. Por eso **se instaló el original**: mismo código, mantenido por sus autores y con la skill en inglés. El código no usa dependencias ni internet; solo `esbuild` para la galería.
- **Licencia:** MIT. La fuente Patch Pixel de la galería es de Patch y **no** se puede usar.
- **Instalación:** no está en npm (el nombre `pixelfx` no existe allí), así que va desde GitHub fijada: `npm install github:patch-gg/pixelfx#5294518…`. La skill está en `~/.claude/skills/pixelfx` y la copia con herramientas en `C:\Users\eduar\pixelfx`. Prueba: `node tools/render.mjs fire/torch` hizo su hoja de contactos.
- **Para qué sirve:** efectos de videojuego retro para los videos de programación de TanoSoft (una explosión cuando falla el código, monedas cuando se vende, rayos y golpes en los cortes) y para la serie de curiosidades sobre videojuegos. Con paleta propia se pinta con los colores de cada marca.

## Open Generative AI (2026-12-10)
- Repo: https://github.com/Anil-matcha/Open-Generative-AI (MIT), commit b00e826, versión 2.1.0. Instalado en `C:\Users\eduar\open-generative-ai` (fuera de este repo, con `npm run setup`).
- Instalación (2026-12-10): terminó bien (1032 paquetes, 69 archivos compilados). npm avisa de 55 vulnerabilidades en dependencias (3 críticas): úsalo solo en tu PC, no lo publiques como servidor.
- Qué es: un estudio de imagen, video, audio y lip sync con IA (app de escritorio Electron o web Next.js).
- **Ojo, no es gratis para video:** los modelos en la nube (Kling, Veo, Seedance, Wan, lip sync…) se pagan con créditos de **MuAPI** y piden su clave (se guarda solo en el navegador). Lo «gratis» es el código y los modelos locales.
- **Modelos locales:**
  - Imágenes con sd.cpp (SD 1.5, SDXL, Z-Image; se descargan desde la app, 2–7 GB cada uno). En este PC corren en CPU (gráficos Intel, 16 GB de RAM): lentos pero funcionan. Z-Image necesita ~16 GB, mejor SD 1.5.
  - Video local con Wan2GP: **no funciona en este PC**, necesita tarjeta NVIDIA (CUDA) de 8 GB o más.
- Cómo abrirlo: `cd C:\Users\eduar\open-generative-ai` y luego `npm run electron:dev` (escritorio, recomendado para modelos locales) o `npm run dev` (web en http://localhost:3000).
- Para TanoSoft: sirve como alternativa a Higgsfield si se compran créditos de MuAPI (comparar precios por segundo antes); para imágenes de fondo o pruebas, los modelos locales son gratis.
