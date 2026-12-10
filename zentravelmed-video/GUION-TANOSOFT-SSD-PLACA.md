# TanoSoft · No todos los SSD son iguales: ¿cuál soporta tu placa madre? (vertical 9:16)

**Estado: HECHO (2026-12-10).** Aprobado por el usuario («Sí, hazlo»). La voz final se recortó para que el video no pase de ~2 min: el texto exacto que se grabó está en `voz-tanosoft-ssd-placa.json`. Render: `npx remotion render TanoSoft-SsdPlaca out/tanosoft-ssd-placa.mp4 --gl=angle --concurrency=3` → loudnorm → `out/tanosoft-ssd-placa-final.mp4`.

- **Origen:** prompt maestro del usuario («PROMPT MAESTRO DE VIDEO – TANOSOFT · No todas las memorias SSD son iguales»), guardado en `../prompts/README.md`.
- **Fotos del usuario** (en `OneDrive\Desktop\videos\tanosoft\videos\ssd`, 4 imágenes):
  1. Kingston **KC3000** · PCIe 4.0 NVMe M.2 (una muesca)
  2. PNY **M.2 NVMe** instalado en una board MSI (trae la marca de agua «TECH CRITTER» abajo a la derecha: se recorta)
  3. Crucial **MX500 M.2 SATA** (dos muescas)
  4. WD Green **SATA de 2,5″**
  Se copian a `public/ssd-placa/` (fuera del repo).
- **Diferencia con el video «SSD o disco duro»** (2026-11-29): aquel comparó SSD contra disco mecánico. Este es solo de SSD y de compatibilidad con la placa. No repite «más de treinta veces más rápido» ni el truco del Administrador de tareas.
- **Orden de la serie:** el video anterior anunció POO. Este lo pediste tú y se mete antes; POO sigue pendiente.
- **Archivos previstos:** composición `TanoSoft-SsdPlaca` en `src/tanosoft/serie/ssdPlaca.tsx` · voz `voz-tanosoft-ssd-placa.json` (Brian C., `eleven_v3`, velocidad 1.2) · miniatura `Miniatura-SsdPlaca` → `../miniaturas/ssd-placa.png` · video final copiado a `OneDrive\Desktop\videos\tanosoft\videos\ssd`.

## Estilo

- **Fotos reales + C (tipografía en movimiento) + 3D.** El anterior de TanoSoft fue D; este no repite: las 4 fotos reales llevan el peso, y encima van palabras gigantes, conectores dibujados en 2D y un muñequito 3D técnico (el de `kit3d.tsx`) que señala las piezas.
- **Lo que pide el prompt:** zoom macro a los conectores (las muescas del MX500 y del KC3000 se marcan con círculos de marcador), comparación animada de 3 columnas, ficha técnica animada **inventada y marcada como «EJEMPLO»** (no de una placa real), encendido final.
- **Colores:** cada tipo de SSD tiene su color en todo el video: **SATA 2,5″ verde**, **M.2 SATA ámbar**, **M.2 NVMe cian**. Vinotinto y beige de TanoSoft solo como acento.
- **Ritmo:** corte cada ~2 s; transiciones distintas (whip, zoom digital, flash, barrido de circuito, foto que cae).
- **Marca de agua** «TANOSOFT» arriba a la derecha, ~70 %, todo el video. Logo animado al final.
- **Sonido:** música electrónica CC0 baja, whoosh en cortes, clic al encajar el SSD, zumbido de error en el gancho, arranque de PC al final.

## Variedad frente a los videos anteriores

| | Este video | Anteriores |
|---|---|---|
| Estructura | **3 tipos → la trampa del M.2 → 5 pasos para revisar la ficha** | Funciones vida: 3 ejemplos |
| Sorpresa | **la muesca**: el M.2 SATA y el NVMe se ven casi iguales; la pista está en el conector | |
| Regalo | **lista para revisar** antes de comprar (5 casillas, 3 s quieta) | Funciones vida: truco de la consola; asistencia: checklist (hace 2 videos, no seguido) |

## Guion (voz)

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · Gancho (0–7 s) | ¡Ojo! Este ese ese de es de los más rápidos… y hay placas donde ni siquiera arranca. No todos los ese ese de sirven para tu computador. | **Foto real KC3000** con zoom rápido (cuadro 0 = miniatura) → corte a la **foto del PNY en la board** · una X roja y zumbido de error · **«NO TODOS LOS SSD SON IGUALES»** |
| 2 · Curiosidad | Y hay una pista que se ve a simple vista, sin abrir nada. Ya te la muestro. | Lupa 3D que pasa sobre el conector dorado, borroso a propósito |
| 3 · Los 3 tipos (8–28 s) | Hay tres tipos. Uno: el ese ese de SATA de dos punto cinco pulgadas, que se conecta con un cable de datos y otro de energía. Dos: el eme punto dos SATA, pequeñito, pero por dentro usa la misma tecnología SATA. Tres: el eme punto dos ene ve eme e, que va por pe ce i e y puede ser varias veces más rápido. | Contador 1/3 · **foto WD Green** con los 2 cables dibujados entrando · contador 2/3 · **foto MX500** · contador 3/3 · **foto KC3000** · pantalla en 3 columnas (verde/ámbar/cian) con la misma barra de velocidad: SATA ~560 MB/s, NVMe PCIe 4.0 hasta 7.000 MB/s (con fuente) |
| 4 · La trampa (sorpresa, 28–45 s) | Aquí es donde muchos se equivocan. Eme punto dos es la forma, no la tecnología. Mira: este es SATA y este es ene ve eme e, y casi son iguales. La pista está en el conector: la mayoría de los SATA tienen dos muescas, y los ene ve eme e, una sola. Pero no te fíes solo de eso: hay placas que aceptan los dos y otras solo uno. Y revisa el largo: veintidós ochenta, veintidós cuarenta y dos, veintidós treinta… | **MX500 y KC3000** lado a lado → zoom macro a los conectores, círculos de marcador en las **2 muescas** y en **la 1** · **«M.2 = FORMA, NO TECNOLOGÍA»** · regla animada que mide 30, 42, 60 y 80 mm (2230, 2242, 2260, 2280) |
| Seguir | Si ya estás pensando en cambiar el disco, sigue a TanoSoft antes de ir a la tienda. | Botón Seguir → Siguiendo sobre la foto del PNY |
| 5 · Cómo saber (45–68 s) | No tienes que adivinar. Uno: busca el modelo exacto de tu placa; en Windows sale en Información del sistema. Dos: entra a la página oficial del fabricante. Tres: abre las especificaciones, en almacenamiento. Cuatro: mira si la ranura eme punto dos acepta SATA, ene ve eme e o los dos, y qué pe ce i e soporta: tres, cuatro o cinco. Cinco: revisa los tamaños que admite. | Muñequito 3D frente a un monitor · captura dibujada de **«Información del sistema» → Fabricante y Modelo de la placa base** · navegador genérico «sitio oficial del fabricante» · **ficha técnica animada con sello «EJEMPLO»**: «M2_1: PCIe 4.0 x4 · 2242/2260/2280», «M2_2: SATA y PCIe 3.0 x4 · comparte con SATA_5/6», y cada línea se ilumina con el paso que se dice |
| 6 · Detalles (68–88 s) | Y tres detalles más. Si pones un pe ce i e cuatro en una ranura pe ce i e tres, funciona, pero a la velocidad de la tres. Algunos ene ve eme e se calientan: un disipador ayuda. Y en varias placas, usar cierta ranura eme punto dos apaga algunos puertos SATA. Eso también sale en el manual. | Velocímetro que choca contra un tope «PCIe 3.0» · cámara térmica dibujada sobre el KC3000 y un disipador que baja · puertos SATA que se apagan uno a uno en la ficha de ejemplo |
| 7 · Regalo | Antes de comprar, toma pantallazo de esta lista. | **Una sola imagen, 3 s quieta:** ☐ Modelo exacto de la placa ☐ ¿SATA, NVMe o los dos? ☐ Generación PCIe ☐ Tamaño (2280, 2242…) ☐ ¿Qué puertos SATA se apagan? |
| 8 · Venta | Y si tu negocio necesita un programa que funcione como tú trabajas, en TanoSoft te lo hacemos a la medida. | Pantalla de una app de inventario de repuestos (piezas de PC) · logo · «Software a tu medida» |
| 9 · Comentarios + cierre | Ahora sí: el ese ese de correcto es el que tu placa entiende, no el más rápido de la vitrina. ¿Qué placa tienes tú? Escríbela en los comentarios y te digo cuál le sirve. Y si quieres una segunda parte con ese ese de baratos contra los más rápidos, pídela abajo. | **Foto del PNY instalado** → encendido animado y barra de carga rápida · burbujas de comentarios de ejemplo («B450M…», «H610…») · **logo TanoSoft animado** · 3 s de aire |

**Largo de la voz:** quedó en ~1.700 caracteres (2:17 de voz a velocidad 1.0 → 1:54 a 1.2); con el regalo quieto y el aire final, el video dura unos 2:03.

**Ajustes frente al prompt:**
- La frase de cierre del prompt (guarda, like, sigue) se acortó para no encadenar cuatro pedidos seguidos (guarda, like, sigue, comenta): el «sigue» ya va a mitad del video y el «guarda» va en el regalo. Se mantienen la pregunta de la placa y la petición de la segunda parte.
- El paso «limitaciones de capacidad» del prompt no se dice en voz (sería un dato difícil de verificar por placa); sí queda en la ficha de ejemplo como «capacidad máxima: ver manual».

## Datos verificados (2026-12-10)

| Afirmación | Fuente |
|---|---|
| M.2 es solo la forma; puede ser SATA o NVMe, y el SATA va a velocidad SATA | [Dell KB 000144170](https://www.dell.com/support/kbdoc/en-us/000144170), [Sandisk: tipos de SSD](https://www.sandisk.com/topics/ssd/types-of-ssds) |
| M.2 SATA suele ser llave B+M (dos muescas); NVMe x4 usa llave M (una muesca). No es regla absoluta: por eso la voz dice «la mayoría» | Dell KB, [TechRadar (Kingston)](https://www.techradar.com/features/the-differences-between-sata-and-nvme-ssds) · confirmado con tus fotos MX500 (2) y KC3000 (1) |
| 2280 = 22 mm de ancho × 80 mm de largo; existen 2230, 2242, 2260, 2280 | Dell KB, Sandisk |
| SATA 6 Gb/s llega a ~560 MB/s (Samsung 870 EVO: 560 MB/s, «límite de la interfaz SATA») | [Samsung 870 EVO](https://www.samsung.com/uk/memory-storage/sata-ssd/870-evo-1tb-sata-3-2-5-ssd-mz-77e1t0b-eu) |
| Kingston KC3000: PCIe 4.0 x4 NVMe, M.2 2280, lectura hasta 7.000 MB/s | [Kingston KC3000](https://www.kingston.com/en/ssd/kc3000-nvme-m2-solid-state-drive) |
| Un PCIe 4.0 en ranura PCIe 3.0 funciona a velocidad 3.0 | PCIe es compatible hacia atrás ([Tom's Hardware](https://forums.tomshardware.com/threads/about-pcie-4-0-ssd-in-pcie-3-0-slot.3740078)); ya se dijo en el video del PC de 2 millones |
| Algunas placas apagan puertos SATA al usar ciertas ranuras M.2 (depende del modelo) | [Manual ASUS ROG Strix B550-F](https://mspoweruser.com/asus-rog-strix-b550-f-gaming-wifi-manual/), foros ROG/ASRock — la voz dice «en varias placas» |
| Arrancar Windows desde NVMe necesita BIOS UEFI | [Supermicro FAQ 25061](https://www.supermicro.com/en/support/faqs/faq.php?faq=25061), [Kingston soporte NV3](https://www.kingston.com/unitedkingdom/en/support/technical/products/snv3s) — queda en la descripción, no en la voz, para no alargar |
| «Información del sistema» de Windows muestra «Fabricante de la placa base» y «Producto placa base» | **comprobado en el PC del usuario** (2026-12-10, `msinfo32`) |

## Miniatura

Foto real del **KC3000** inclinado, con una X roja sobre una ranura y el texto **«¿TU PLACA LO ACEPTA?»**, logo TanoSoft con «Software a tu medida». Es también el cuadro 0.

## Descripción para publicar

> Compraste el SSD más rápido… y tu placa no lo reconoce. 😬 M.2 no significa que sirva en cualquier computador: te muestro cómo revisarlo antes de pagar.
> ¿Qué placa madre tienes? Déjala en los comentarios y te digo qué SSD le sirve.
> TanoSoft · software a tu medida · tanosoft.onrender.com
> #SSD #NVMe #M2 #PlacaMadre #ArmarPC #TanoSoft
