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
