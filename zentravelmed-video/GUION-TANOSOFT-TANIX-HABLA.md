# TanoSoft · TANIX corriendo y hablando (30 s) — HECHO

Pedido del usuario: arreglar el borde blanco del recorte, animar a TANIX cuadro por cuadro (no imágenes
moviéndose), boca que habla, 30 s, corriendo y hablando. Animación elegida: rig en código. Texto: lo escribió Claude a pedido.

## Texto (voz Brian)
1. ¡Espérenme, espérenme! Vengo corriendo porque esto te va a encantar.
2. ¿Sabías que en 1947, una computadora de Harvard falló… por culpa de una polilla de verdad? Estaba atrapada entre sus piezas.
3. Los ingenieros ya les decían bug a los fallos, así que la pegaron en su cuaderno con una nota: el primer bug real encontrado. Hoy ese cuaderno está en un museo.
4. Soy TANIX, de TanoSoft. ¿Cuál es el error más raro que te ha pasado con tu computador? Cuéntamelo en los comentarios.

## Verificación
- 9 de septiembre de 1947, Harvard Mark II, polilla en el relé 70 del panel F, nota «First actual case of bug being found».
- El cuaderno con la polilla está en el Museo Nacional de Historia Estadounidense (Smithsonian, NMAH 334663).
- La palabra «bug» ya se usaba antes; no se dice quién la encontró (no está claro).
- Fuentes: https://www.si.edu/object/log-book-computer-bug:nmah_334663 · https://www.computerhistory.org/tdih/September/9/ · https://daily.jstor.org/the-bug-in-the-computer-bug-story

## Cómo está hecho
- `src/tanosoft/serie/tanixRig.tsx`: la pose de pie cortada en cabeza, torso, brazos y piernas (public/tanix/rig/), redibujada cada cuadro en un canvas pequeño y ampliada en píxeles: carrera de frente (zancada de 16 cuadros, rebote, brazos alternados con escorzo) y boca de píxeles con dientes y lengua.
- `scripts/boca.py`: une las escenas de voz en `voz.wav` (a 1,2×) y mide el volumen de cada cuadro → `src/boca-tanosoft-tanix-habla.json` (apertura de la boca + tiempos de cada palabra para los subtítulos).
- Escenas: calle de píxeles corriendo → sala de 1947 con la polilla (PixelFX butterfly en colores café) → cuaderno con la nota → calle otra vez con logo y comentario.

## Descripción para publicar
¿El primer bug de la historia fue… un bicho de verdad? 🦋 En 1947 una polilla se metió en una computadora de Harvard y la pegaron en el cuaderno. TANIX te lo cuenta corriendo.
¿Cuál es el error más raro que te ha pasado con tu computador? Te leo en los comentarios 👇
Software a la medida para tu negocio: tanosoft.onrender.com
#TanoSoft #TANIX #programacion #curiosidades #bug #historiadelacomputacion #pixelart

## Versión 2 (2026-12-11): con las poses nuevas
El usuario vio el rig poco fluido. Higgsfield no fue posible (sin créditos) y la IA gratis de Hugging Face (Wan2.2-S2V) tardaba demasiado, así que pidió hacerlo con las imágenes.
- TANIX usa las 22 poses de la hoja nueva («Hoja de stickers del personaje TanoSoft.png», fondo transparente) en `public/tanix/v2/`.
- La pose cambia en palabras clave (lista `CUES` en tanixHabla.tsx): corre, celebra, piensa, se asusta, explica, guiña, se ríe, idea, letrero, señala, pulgar, y al final brazos arriba.
- Cada cambio entra con un rebote (se aplasta y estira) y mientras habla se balancea con el volumen de la voz.
