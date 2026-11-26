# Sonidos: lista y licencias

## Pack generado con Earshot (26/11/2026)

25 sonidos creados en local con [Earshot](https://github.com/Leonxlnx/earshot) 1.0.0 (licencia MIT). Earshot no copia archivos de audio: genera cada sonido con código, a partir de modelos aprendidos de grabaciones de dominio público (CC0). Según su autor, todo lo que genera es tuyo, sin atribución. Puedes usarlos en videos comerciales.

Esta carpeta es la biblioteca principal de la skill **Real SFX**. Si añades o cambias sonidos, pídeme que vuelva a indexarla.

| Carpeta | Archivos | Diseño Earshot | Duración | Uso sugerido (ver [efectos.md](../efectos.md)) |
|---------|----------|----------------|----------|-------------------------------|
| `whoosh/` | `whoosh_1-3.wav` | whoosh/deep | 1,5–2,5 s | Orbit, zoom through |
| `whoosh/` | `swipe_1-3.wav` | whoosh/fast | 0,2–0,3 s | Digital zoom, cortes rápidos |
| `impact/` | `impact_1-3.wav` | boom/deep | 0,4 s | Gancho, frame break, revelaciones |
| `impact/` | `subdrop_1-2.wav` | fall/sub | 1,7 s | Gancho, antes de la llamada a la acción |
| `riser/` | `riser_1-2.wav` | rise/tension | 4–4,5 s | Bucles abiertos (tensión antes del giro) |
| `pop/` | `pop_1-3.wav` | pop/soft | 0,3 s | Doodle boil, headline wall, textos que aparecen |
| `ui/` | `click_1-3.wav` | click/trackpad | 0,2–0,4 s | Phone mockup, UI world |
| `ui/` | `notify_1-2.wav` | notify/pair | 1,9 s | Phone mockup, chart grow (logro) |
| `ui/` | `typing_1-2.wav` | keyboard/mechanical | 2,5 s | UI world, escribir un prompt en pantalla |
| `glitch/` | `glitch_1-2.wav` | glitch/short | 0,3 s | Transiciones, glass type |

Para generar más: `python -m earshot make "three variations of a soft whoosh" -o sonidos/whoosh/soft.wav`

## Opcional: grabaciones reales de Freesound (Openverse)

No están descargadas, porque Freesound no permite descargas automáticas. Todas son **CC0**. Para usarlas, abre el enlace, inicia sesión en Freesound, pulsa **Download** y guarda el archivo en esta carpeta.

| Guardar como | Sonido original | Autor | Duración |
|--------------|-----------------|-------|----------|
| `whoosh-swipe.mp3` | [Swipe Whoosh](https://freesound.org/people/qubodup/sounds/60007) | qubodup | 0,4 s |
| `whoosh-swosh.mp3` | [Swosh swoosh whoosh air sound](https://freesound.org/people/qubodup/sounds/60026) | qubodup | 0,5 s |
| `whoosh-deep.mp3` | [Deep Whoosh #1](https://freesound.org/people/Kinoton/sounds/351256) | Kinoton | 3,2 s |
| `impact-boom.mp3` | [BOOM IMPACT 2](https://freesound.org/people/XHALE303/sounds/535592) | XHALE303 | 2,0 s |
| `impact.mp3` | [Impact](https://freesound.org/people/chriskalos/sounds/172779) | chriskalos | 2,6 s |
| `pop-short.mp3` | [Pop 2](https://freesound.org/people/greenvwbeetle/sounds/244654) | greenvwbeetle | 0,1 s |
| `pop.mp3` | [Pop (made by DuffyBro)](https://freesound.org/people/DuffyBro/sounds/319107) | DuffyBro | 2,2 s |
