# TanoSoft · La señal Wow!: el misterio que llegó del espacio (vertical 9:16, documental de cine)

**Estado: PRODUCIDO (2026-12-02).** Aprobado con «Sí, hazlo». Video: `out/tanosoft-wow-final.mp4` (**2:11**, 3931 cuadros). Miniatura: `miniaturas/wow.png`.

**Lo que se decidió sin respuesta del usuario (valores por defecto):** se deja en ~2:10 (no se recortó a 1:55) · próximo video = **las funciones** (serie de programación) · se publica **después** del video de los bucles.

- **Origen:** prompt maestro del 2026-12-02, guardado en `prompts/README.md`.
- **Archivos previstos:**
  - composición `TanoSoft-Wow` en `src/tanosoft/serie/wow.tsx`;
  - voz en `voz-tanosoft-wow.json` (Brian C., `eleven_v3`, velocidad 1.2);
  - miniatura `Miniatura-Wow`.

- **Serie:** curiosidades e historias, la que mejor ha funcionado. Va después del video de programación de los bucles, para alternar las dos series.
- **Estilo:** documental con look de cine: barras negras finas, grano de película, luz volumétrica, azul oscuro, negro y cian. Combina fotos reales (Big Ear, la hoja original, NASA, ESO y NRAO) con una recreación 3D del Big Ear y ondas de radio animadas. **Es distinto de los dos últimos videos** (estilo D, con piezas recortadas).
- **Arranque y miniatura:** la **hoja real** con el «Wow!» en rojo. Es una foto real y llamativa, no 3D, como pide la regla del gancho.
- **Tipo:** historia con suspenso. Los datos sorpresa están a la mitad:
  - el Big Ear ya no existe: su terreno terminó en un proyecto con campo de golf;
  - la hipótesis de 2024, presentada como hipótesis.
- **Regalo:** aprender a leer el código **6EQUJ5**. Es un regalo de otro tipo que los anteriores (lista, frases, truco de un programa).
- **Marca de agua:** el logo de TanoSoft pequeño arriba a la izquierda, visible en todo el video. La plantilla de la serie ya lo trae; esta vez no se agrega el texto «TANOSOFT» a la derecha, porque el prompt pide el logotipo.
- **Duración estimada: ~2:10.** Son 1.988 caracteres de voz a 0,063 s cada uno (el ritmo real del video de GTA 6), más las transiciones y 3 s de aire al final. **El prompt pide 90–120 s**: abajo está cómo dejarlo en ~1:55.

## Datos comprobados (2026-12-02)

| Dato | Resultado | Fuente |
|---|---|---|
| La señal la captó el radiotelescopio Big Ear (Universidad Estatal de Ohio) el **15-ago-1977** | ✅ | [NPR](https://www.npr.org/blogs/krulwich/2010/05/28/126510251/aliens-found-in-ohio-the-wow-signal), [History](https://www.history.com/this-day-in-history/august-15/wow-signal-detected) |
| Nadie la vio en vivo: Jerry Ehman la encontró **días después** en las hojas impresas, rodeó **6EQUJ5** y escribió «Wow!» con tinta roja | ✅ Las fuentes difieren en la fecha de la revisión (17 o 18 de agosto), así que no se dice el día | [Discover](https://www.discovermagazine.com/the-sciences/the-wow-signal-an-alien-missed-connection), [Wikipedia](https://en.wikipedia.org/wiki/Wow!_signal) |
| **72 segundos**: es lo que el Big Ear alcanzaba a ver un punto del cielo mientras la Tierra giraba. La señal sube 36 s y baja 36 s, como se espera de una fuente fija del cielo | ✅ «Duró aproximadamente 72 segundos» es correcto. La explicación de la rotación va en pantalla, no en la voz | [Wikipedia](https://en.wikipedia.org/wiki/Wow!_signal) |
| Llegó muy cerca de la **línea del hidrógeno (~1420 MHz)** | ✅ Las estimaciones varían algunos kHz; no se dice una cifra exacta en la voz | [Wikipedia](https://en.wikipedia.org/wiki/Wow!_signal), [arXiv 2025](https://arxiv.org/html/2508.10657v1) |
| Venía de la constelación de **Sagitario** | ✅ Va solo en pantalla | [Wikipedia](https://en.wikipedia.org/wiki/Wow!_signal) |
| **Nunca se volvió a detectar**, aunque se buscó muchas veces | ✅ | [SETI Institute](https://www.seti.org/wow-signal), [NatGeo](https://www.nationalgeographic.com/science/article/wow-radio-signal-aliens-mystery) |
| Cómo se lee el código: espacio = 0, 1–9 y luego letras (A = 10 … U = 30). **U = el pico**, entre 30 y 31 en la escala del Big Ear (desviaciones sobre el ruido de fondo) | ✅ La escala sale de las fuentes. **6 E Q U J 5 = 6, 14, 26, 30, 19, 5** es aritmética mía con esa escala | [Wikipedia](https://en.wikipedia.org/wiki/Wow!_signal) |
| El Big Ear se **desmanteló en 1998**. En su terreno se hizo una urbanización y la ampliación de un campo de golf | ✅ | [OSU](https://news.osu.edu/osu-terminates-lease-on-big-ear-property/), [CLUI](https://clui.org/ludb/site/big-ear-radio-observatory-site), [bigear.org](https://bigear.org/flatdown.htm) |
| **2024:** Méndez y su equipo (archivo de Arecibo) proponen que un estallido muy fuerte (por ejemplo, de un magnetar) encendió de golpe una nube fría de hidrógeno. Es una **propuesta por comprobar**; Méndez dice que no descartan del todo otra civilización | ✅ Va como hipótesis, no como hecho | [arXiv 2408.08513](https://arxiv.org/abs/2408.08513), [Phys.org](https://phys.org/news/2024-08-wow-deciphered-hydrogen.html) |
| 2012: Arecibo envió una «respuesta» con mensajes de Twitter (por los 35 años) | ✅ Queda fuera de la voz por tiempo. Va solo en pantalla, si cabe | [Space.com](https://www.space.com/17151-alien-wow-signal-response.html) |

## Corrección suave al texto del prompt

- **«dejó a los científicos completamente sorprendidos»** (gancho): se deja así. Pero en el descubrimiento se aclara que **nadie la vio en vivo**: quedó impresa en papel y Ehman la encontró días después. Es verdad, y además engancha.
- **«No inventar declaraciones de científicos»:** solo se cita la palabra «Wow!», que está en la hoja original. No se ponen frases en boca de Ehman ni de Méndez.

## Guion por escenas

| # | Voz | Imagen y animación | Texto en pantalla | Efecto / SFX |
|---|---|---|---|---|
| 1 · Gancho | «En 1977, un radiotelescopio captó una señal procedente del espacio que dejó a los científicos completamente sorprendidos. Fue tan extraña que alguien escribió una sola palabra junto a ella: ¡guáu! Al final te enseño a leer ese código.» | **Cuadro 0 = la hoja real**, con el «Wow!» rojo, en macro y con un barrido lento de cámara. Corte a un cielo real de la NASA, por donde viaja una onda de radio cian. Vuelve a la hoja: el círculo rojo se dibuja sobre 6EQUJ5 | ¿UNA SEÑAL DEL ESPACIO? | Golpe grave + estática de radio |
| 2 · El descubrimiento | «Todo ocurrió el 15 de agosto de 1977. El radiotelescopio Big Ear, en Ohio, estaba escuchando las ondas de radio del universo cuando detectó algo extraordinario. Y nadie lo vio en vivo: quedó impreso en papel.» | Fecha que se escribe como en una máquina de escribir. **Foto aérea real del Big Ear** (tu imagen 1) con un paneo tipo dron. Recreación **3D del Big Ear**: las dos paredes y el piso metálico, con la onda que rebota y entra. Impresora de rodillo que saca la hoja | 15 · AGO · 1977 · BIG EAR, OHIO | Teclas, zumbido de impresora |
| 3 · Los 72 segundos | «La señal duró aproximadamente setenta y dos segundos. Su intensidad y características llamaron tanto la atención que el astrónomo Jerry Ehman rodeó los datos y escribió una palabra que pasaría a la historia: ¡guáu!» | Gráfica 2D que sube 36 s y baja 36 s, con una mini Tierra que gira bajo el haz del telescopio. Zoom a la hoja real: la pluma roja escribe «Wow!» | 72 s · lo que el Big Ear veía un punto del cielo mientras la Tierra giraba | Tic de reloj, trazo de marcador |
| Seguir | «Sigue a TanoSoft: lo más raro viene ahora.» | Burbuja de comentario «¿y qué era?» + botón Seguir, sobre el cielo desenfocado | SEGUIR | Notificación |
| 4 · El gran misterio | «Llegó cerca de la frecuencia del hidrógeno, el elemento más común del universo. Y lo más desconcertante es que nunca se volvió a detectar aquella misma señal. Se han propuesto diferentes explicaciones, pero ninguna ha conseguido resolver definitivamente el misterio.» | Dial de radio que se detiene en ~1420 MHz, con el átomo de hidrógeno. Cielo real de Sagitario (ESO). **Radiotelescopios reales** apuntando al cielo (VLA, foto de NRAO). La señal se apaga entre las estrellas | ~1420 MHz · HIDRÓGENO · SAGITARIO · NUNCA MÁS | Radio que busca, estática |
| 5 · Datos raros | «Un dato raro: el Big Ear ya no existe. En 1998 lo desmantelaron, y su terreno terminó en un proyecto con campo de golf. Y en 2024, un equipo propuso que una nube de hidrógeno se encendió de golpe por el estallido de un magnetar. Es una hipótesis, no un hecho.» | La foto del Big Ear se «desarma» en piezas y cae una bandera de golf (2D). Recreación: nube de hidrógeno que se enciende cuando le llega el destello | 1998: DESMANTELADO · HIPÓTESIS 2024 (por comprobar) | Metal que cae, destello |
| 6 · El final | «¿Fue un fenómeno natural? ¿Una fuente astronómica que todavía no comprendemos? No tenemos una respuesta definitiva. Y quizás lo más fascinante de todo es que el universo todavía guarda secretos que apenas estamos comenzando a descubrir.» | Signos de pregunta que flotan sobre galaxias reales del Hubble/James Webb. **Cámara que se aleja de la Tierra** (foto real de la NASA) hacia la Vía Láctea | EL UNIVERSO TODAVÍA GUARDA SECRETOS | Pad de suspenso que crece |
| Regalo | «El regalo: cada carácter es la fuerza de la señal. Después del nueve siguen letras: la A vale diez, la B once… y la U, el pico, treinta. Por eso se lee así: sube y vuelve a bajar.» | La hoja real con **6 E Q U J 5**. Cada letra se convierte en su número (6 · 14 · 26 · 30 · 19 · 5) y se vuelve una barra: queda la curva que sube y baja. Se sostiene para hacerle pantallazo | 6EQUJ5 = 6 · 14 · 26 · 30 · 19 · 5 | Clic de cámara |
| Venta | «En TanoSoft creemos que cada gran descubrimiento comienza con una pregunta. Y los datos de tu negocio también esconden respuestas: creamos programas a tu medida para encontrarlas.» | La hoja de números se convierte en un panel de un negocio (ventas, clientes) donde un pico se marca en rojo. Logo de TanoSoft con animación de señal | TanoSoft · Software a tu medida | — |
| Cierre | «¿Qué crees que produjo aquella misteriosa señal? Te leo en los comentarios. Síguenos y descubre más historias donde la ciencia y la tecnología parecen superar la imaginación.» + «Y en el próximo volvemos a programar: las funciones, para no escribir el mismo código dos veces.» | Burbuja de comentario «Yo creo que…». El cielo con la onda que se va. 3 s de aire al final | ¿QUÉ CREES QUE LA PRODUJO? | Riser + golpe |

**Pronunciación** (va en el campo `pantalla` del json):

| Se escribe | Se dice |
|---|---|
| Big Ear | «Big Ir» |
| Jerry Ehman | «Yérri Íman» |
| Wow! | «guáu» |
| 6EQUJ5 | «seis, e, cu, u, jota, cinco» |

### Si se quiere en ~1:55 (dentro de los 120 s del prompt)

- Quitar la frase del campo de golf y dejarla solo en pantalla (−9 s).
- Juntar el regalo con el cierre (−4 s).

## Imágenes

**Tus imágenes** (carpeta `mistrios`):

| # | Imagen | Uso propuesto |
|---|---|---|
| 1 | Foto aérea real del Big Ear | ✅ Escena 2 y datos raros. Crédito: «Big Ear Radio Observatory / NAAPO» |
| 2 | Hoja original con el «Wow!» | ✅ Gancho, miniatura, escena 3 y regalo. Mismo crédito |
| 3 | Antena con onda de radio | ❌ **No es el Big Ear** (era un plato, el Big Ear no) y parece hecha con IA. Se reemplaza por la recreación 3D y por fotos reales de radiotelescopios |
| 4 | Tierra con la Vía Láctea | ⚠️ Es ilustrativa. Se propone usar en su lugar fotos reales de la NASA (dominio público) y de la ESO (CC BY 4.0). La tuya queda de respaldo |

**Material real que se buscaría** (con crédito en pantalla):

- NASA: la Tierra desde la Estación Espacial, Hubble y James Webb (dominio público o crédito NASA/ESA).
- ESO: panorámica de la Vía Láctea y región de Sagitario (CC BY 4.0).
- NRAO: radiotelescopios del VLA (CC BY).
- Fotos históricas del Big Ear (bigear.org, con crédito).
- Videos reales de la NASA (dominio público) para movimientos de cámara del espacio.

## Preguntas del borrador (se resolvieron con los valores por defecto de arriba)

1. **Duración:** ¿se deja en ~2:10 o se recorta a ~1:55 para cumplir los 90–120 s?
2. **Próximo video al final.** Por la regla de alternar series, después de una curiosidad va programación. Propuesta: **las funciones** («cómo no escribir el mismo código dos veces»). ¿O prefieres otro misterio?
3. **Orden de publicación:** este va después del video de los bucles (que todavía no está hecho), para no romper la promesa del video de GTA 6. ¿Te parece?
4. **Visto bueno** al guion → «hazlo».

## Producción (cómo quedó)

- **Fotos** en `public/wow/` (fuera del repo):
  - del usuario: el Big Ear y la hoja original;
  - de Wikimedia Commons, con crédito en pantalla: ALMA, un radiotelescopio de la ESO, otro telescopio de la ESO y la Vía Láctea hacia Sagitario (todas CC BY 4.0), el campo profundo del Hubble y la Tierra del Apolo 17 (NASA, dominio público), y Arecibo (NSF, CC BY 4.0).
- **No se usaron** las imágenes 3 y 4 del usuario: la antena no es el Big Ear y las dos parecen ilustraciones.
- **La hoja sin tinta roja:** `printout-clean.jpg` se hizo con `dered.py` (numpy + scipy). Los píxeles rojos se rellenan con el papel de alrededor. Encima se descubre la hoja original por partes: el círculo de arriba hacia abajo y el «Wow!» de izquierda a derecha, en la palabra exacta de la voz.
- **3D:** recreación del Big Ear (piso metálico, reflector plano, reflector curvo y ondas que caen), con la etiqueta «recreación».
- **Look de cine:** barras negras, grano, viñeta, logo pequeño de TanoSoft arriba a la izquierda y subtítulos en cian.
- **Música:** «Alien Sci Fi Ambient» de onderwish (freesound, CC0), en `public/music/mystery.mp3`.
- **Código:** `src/tanosoft/serie/wow.tsx`. Composiciones `TanoSoft-Wow` y `Miniatura-Wow`.
