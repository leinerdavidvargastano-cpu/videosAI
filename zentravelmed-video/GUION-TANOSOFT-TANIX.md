# Guion · TanoSoft · ¡TANIX ha llegado a TanoSoft!

**Estado: HECHO (2026-12-10).** Video `TanoSoft-Tanix`, 1:22 (73 s de voz). Marcas solo con colores y nombre; foto del usuario al final; voz Brian C.

Prompt maestro del usuario (resumen en `prompts/README.md`). Formato 9:16, **~80 s** (60–75 s de voz más el regalo quieto y 3 s de aire al final).

## Recursos

- **Hoja de 24 poses** `tanix personaje bosetos.png` (1536×1024, fondo blanco). Cada pose se recorta y se le quita el blanco **sin redibujar ni escalar con suavizado** (escala de píxel exacta, `image-rendering: pixelated`), así TANIX es siempre el mismo.
- **Retrato** `Mascota pixel TANIX con laptop.png` (pulgar arriba + portátil): para la miniatura y el cierre.
- **Foto** `tanix.webp`: una persona con la camisa de TanoSoft. Solo se usa si confirmas que eres tú y que se puede mostrar (ver decisiones).
- `imagenes/personaje.jpg` es un robot de antes: no se usa.
- **PixelFX** ya estaba instalado (`patch-gg/pixelfx`, revisado el 2026-12-09): se usa para que TANIX aparezca y se vaya en píxeles, chispas de sorpresa, confeti de celebración, signos de pregunta y transiciones retro. Nunca toca el dibujo de TANIX.

## Cómo se anima sin deformarlo

- **Cambio de pose** = cambio de dibujo de la hoja (como un juego de 16 bits), con un destello de píxeles de PixelFX en medio.
- **Movimiento** dentro de cada pose: respiración (sube y baja 2–4 px), rebote al hablar, inclinación leve, entrada saltando o deslizándose, sombra pixelada en el piso.
- **Boca:** las poses de la hoja tienen la boca dibujada (cerrada o abierta). La boca se sincroniza alternando poses de boca abierta y cerrada cuando el gesto lo permite, más un rebote con cada palabra. No se le pinta una boca nueva encima para no cambiarle la cara. **No será labial exacto como en una animación hecha a mano.**

## Las 9 piezas

| # | Pieza | Voz (TANIX en primera persona) | En pantalla |
|---|---|---|---|
| 1 | Gancho | «¿Alguna vez te has preguntado por qué reconoces algunas marcas con solo ver un símbolo, sin leer su nombre?» | Pantalla oscura, destellos de marcas famosas (ver decisión 1). TANIX entra con un estallido de píxeles **señalando** a la cámara. |
| 2 | Curiosidad | «Ah, y al final te cuento de dónde salió mi cara.» | Pose de **guiño**, un «?» pixelado. |
| 3 | El secreto | «¡No es casualidad! Las grandes marcas repiten sus colores, sus símbolos y sus diseños una y otra vez, hasta que se vuelven familiares. Tu cerebro aprende ese patrón, y por eso sabes de qué marca se trata antes de leer una sola palabra.» | Pose **explicando** con las manos; símbolos que aparecen y se repiten como fichas de un juego; un cerebro pixelado que «guarda» el patrón. Pose **idea** (bombillo). |
| 4 | Historia de TanoSoft | «Y nos preguntamos: ¿por qué nuestros videos no tienen un personaje que ustedes reconozcan al instante? Uno que muestre lo que nos apasiona: la tecnología, programar e inventar cosas nuevas.» | Mundo TanoSoft: logo TS al centro con circuitos y píxeles vinotinto. TANIX entra de lado **saludando** y mira el logo; pose **pensando** con «?». |
| 5 | Seguir | «Si te cae bien este personaje, sigue a TanoSoft, que vienen muchas más.» | Pose **pulgar arriba**, botón «Seguir» que se vuelve «Siguiendo ✓» con monedas de PixelFX. |
| 6 | Presentación | «¡Y así nació TANIX! Desde hoy los acompaño en cada video: curiosidades, tecnología, programación y todo lo que hace increíble este mundo.» | Las 7 poses pedidas en cortes rápidos con destello de píxeles: saluda → ríe → señala → explica → confundido → celebra → portátil. Nombre «TANIX» en letras de videojuego. |
| 7 | Regalo | «Un consejo gratis para tu negocio: elige dos o tres colores y un símbolo, y úsalos siempre igual: en el letrero, en las redes y en los empaques. Repetir es lo que hace que te recuerden.» | Pose **taza de café**; una tienda que pasa de colores sueltos a una marca ordenada; «📸 tómale pantallazo». |
| 8 | Venta + curiosidad resuelta | «Y si tu negocio necesita su propio programa, en TanoSoft lo hacemos a la medida, con tu marca y tus colores. ¿Y mi cara? Está inspirada en una persona de verdad: el fundador de TanoSoft.» | Pose **cartel TS**; luego la foto real se convierte en píxeles hasta volverse TANIX (efecto de PixelFX). |
| 9 | Cierre | «Así que acostúmbrense a verme por aquí, porque esto apenas empieza. ¿Qué tema de tecnología investigamos juntos en el próximo video? Escríbelo en los comentarios. ¡Soy TANIX, y nos vemos en el próximo descubrimiento!» | Primer plano, pose **celebrando** y luego el retrato con portátil junto al logo TS animado. Textos: «TANIX · ¡El nuevo compañero de tus descubrimientos tecnológicos!» y «TANOSOFT · Tecnología, programación e innovación». |

**Voz:** ~1.050 caracteres → ~70 s de voz. El video queda en ~80 s.

**Cambios frente al prompt:** se agregaron las piezas de siempre (curiosidad que se resuelve al final, seguir, regalo y venta de software a la medida). Las frases del prompt se acortaron un poco para no pasar de 75 s de voz.

## Estilo

Estilo nuevo **E · videojuego de 16 bits**: fondos de circuitos y píxeles en vinotinto, negro y rosado, interfaz de juego (barra de vida, monedas, «¡NUEVO PERSONAJE DESBLOQUEADO!»), fuente pixelada para títulos, cortes cada ~2 s, música electrónica alegre (`music/funky.mp3` o `tech.mp3`). Marca de agua TS arriba a la derecha todo el video.

## Decisiones que necesito de ti

1. **Logos de McDonald's, Adidas y Apple.** Dibujarlos en un video que vende TanoSoft puede traer reclamos de esas marcas. **Recomiendo** no dibujar los logos: mostrar solo sus colores con el nombre escrito («rojo y amarillo → McDonald's») o un juego de «¿adivinas cuál es?» con siluetas genéricas. Si prefieres los logos tal cual, los pongo.
2. **La foto `tanix.webp`:** ¿eres tú y la puedo mostrar en el final («mi cara está inspirada en el fundador»)? Si no, la curiosidad se cambia por otra.
3. **Voz de TANIX:** el prompt pide voz juvenil. Brian C. (la voz de TanoSoft) es un narrador adulto. Como TANIX va a salir en todos los videos, conviene escoger ya su voz: **seguir con Brian** o **probar 2–3 voces jóvenes latinas** de ElevenLabs y te mando las muestras.

## Fuentes

- Efecto de mera exposición (ver algo repetidas veces lo vuelve familiar y agradable): Zajonc, R. B. (1968), *Attitudinal effects of mere exposure*, Journal of Personality and Social Psychology.
- Reconocimiento de marca por colores y símbolos: se dice en general, sin cifras.

## Descripción para publicar

> ¿Por qué reconoces una marca sin leer su nombre? 🤔 No es casualidad, y por eso TanoSoft ahora tiene su propio personaje: ¡llegó TANIX! 🎮
> Al final te cuento de dónde salió su cara, y te dejo un consejo gratis para que recuerden tu negocio.
> 💬 ¿Qué tema de tecnología investigamos juntos en el próximo video?
> Software a la medida de tu negocio 👉 tanosoft.onrender.com
> #TanoSoft #TANIX #PixelArt #Marketing #Branding #Tecnología #Programación #Colombia
