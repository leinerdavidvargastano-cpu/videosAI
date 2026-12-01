# Aprendizajes: cómo hacer estos videos

Lo que se ha aprendido haciendo cada video, para que el próximo salga mejor y más rápido. Se actualiza con cada video nuevo. Las reglas están en [INSTRUCCIONES.md](INSTRUCCIONES.md); aquí va el **cómo**.

## El proceso, paso a paso

1. **Elegir el tema** según la rotación: en TanoSoft se alternan *curiosidades* (historia) y *serie de programación*. El tema sale de lo que prometió el video anterior en su cierre.
2. **Elegir variedad** antes de escribir: estilo de animación (A, B o C, distinto al anterior), cantidad de puntos y cuál sorprende, tipo de regalo. Se mira la tabla de [estilos.md](estilos.md).
3. **Escribir el guion** en `zentravelmed-video/voz-<nombre>.json`: una escena por pieza (gancho, promesa, puntos, seguir, regalo, venta, próximo video). Comparar las frases con [ganchos.md](ganchos.md) para no repetir.
4. **Comprobar los datos** en internet y dejar las fuentes en el campo `verificacion`. Si un dato solo lo cuentan algunas fuentes, la voz dice «según cuentan».
5. **Grabar la voz**: `npm run voz -- --video <nombre>` (ElevenLabs). Para volver a grabar solo algunas escenas: `npm run voz -- --video <nombre> 2 5`.
6. **Armar el video** en Remotion (`src/tanosoft/serie/<nombre>.tsx`) con `makeSerieVideo`: cada escena tiene sus planos y cada plano su peso (`w`).
7. **Registrar** la composición y su miniatura en `src/Root.tsx` (con `withCover`, así la miniatura es el fotograma 0).
8. **Renderizar**: `npx remotion render <Id> out/<nombre>.mp4 --concurrency=4` (los de 3D llevan `--gl=angle`). Miniatura: `npx remotion still Miniatura-<Nombre> ../miniaturas/<nombre>.png`.
9. **Revisar** una hoja de fotogramas: `ffmpeg -i video.mp4 -vf "fps=1/2.4,scale=270:-1,tile=8x6" -frames:v 1 hoja.png`. Buscar textos tapados por los subtítulos, cosas cortadas y espacios vacíos.
10. **Normalizar el audio** a -14 LUFS: `ffmpeg -i video.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v copy -c:a aac -b:a 192k video-final.mp4`.
11. **Subir a GitHub** el código, el guion, la voz, la miniatura y lo aprendido (el .mp4 no, pesa mucho).

## Duración y voz

- Con Brian C. (eleven_v3) a velocidad 1.2, cada carácter del guion dura unos **0,058 s en el video**. Para 75–80 s de video: **unos 1.250–1.350 caracteres** en total. Sumar ~6 s de pausas y ~3 s de cierre.
- Los **años dichos completos alargan mucho** («mil novecientos cuarenta y siete» = 33 letras). Mejor «en el cuarenta y siete», o el año solo en pantalla.
- La primera versión del transistor tenía 2.112 caracteres y daba más de 2 minutos: hubo que volver a grabar. Contar caracteres **antes** de grabar ahorra créditos.
- Nombres en inglés: se escriben como se pronuncian («Shókli», «Bardín», «Sílicon Váli») y el campo `pantalla` los devuelve bien escritos a los subtítulos.

## Imagen

- Los subtítulos ocupan más o menos de **y = 1.400 a 1.650** (en 1080×1920). Nada importante por debajo de y = 1.380.
- La esquina de arriba a la izquierda tiene el logo y la de arriba a la derecha el número o la nota «al final»: no poner textos ahí.
- Un fondo dibujado con SVG tiene que llegar hasta abajo (1.920); si no, queda una franja vacía.
- **Pantalla dividida en 2 (arriba/abajo)**: la mitad de abajo va de y = 960 a 1.920 y los subtítulos la tapan desde ~1.400. Lo de la mitad de abajo se pone en sus primeros 400 px (y del panel entre 60 y 400).
- **La letra Permanent Marker (estilo B) no tiene minúsculas**: «i7» sale como «I7». Nombres que llevan minúscula (i5, i7, iPhone…) van con la letra manuscrita Caveat (`hand`, peso 700).
- Con Anton a 130 px caben unos 20 caracteres por línea; a 100 px, unos 26; a 80 px, unos 32 (pero mejor partir en dos líneas). Frases más largas se parten en dos `Slam`. `Stretch` crece hasta 1,35 de ancho: solo para palabras cortas (1–6 letras).
- Lo que se mueve hacia arriba (gotas, flechas) debe tener un tope antes del texto; revisar el último cuadro de su recorrido, no solo el primero.
- La esquina de arriba a la derecha lleva el número de la lista y, debajo (y ≈ 290–420), la nota del regalo: nada de texto ahí mientras haya lista.
- La hoja del regalo debe caber completa arriba de los subtítulos, con letra de 50 px o más, y quedarse ~3 s extra (`hold: 100`).

## Videos de tecnología práctica

- **Serie de hardware encadenada** (2026-11-29): procesador → cuello de botella → SSD o disco duro → RAM. Para elegir el siguiente tema entre dos, gana el que responde la duda que deja la sorpresa del video (si la sorpresa fue «el disco mecánico frena», lo siguiente es «SSD o disco duro»).
- Un hilo visual que se repite (la etiqueta «i7-12700H» con la parte de cada pista encerrada en su color) hace que una lista de 5 pistas se entienda sin perderse.
- La sorpresa más fuerte es la que cambia una decisión de compra, con un dato medido (barras con los puntajes y la fuente en pantalla).

- **Tipos de RAM** (2026-12-01, estilo C): el hilo visual fue una memoria dibujada a escala con su muesca (`Stick` en `ram.tsx`). Con la muesca en otro lugar que la llave de la ranura, se entiende sin palabras por qué DDR4 y DDR5 no se mezclan. Cerró la serie de hardware: procesador → cuello de botella → SSD → RAM → Intel o Ryzen (pedido por el usuario).
- Cuando el usuario cambia el tema prometido (se prometió «cuánta RAM» y pidió «tipos de RAM»), lo prometido puede ir como regalo (la tabla de cuánta RAM), así no queda deuda con quien vio el video anterior.
- En estilo C, los textos de los paneles divididos se ponen en y ≥ 480: más arriba chocan con el contador de la esquina y la nota «al final».
- **Intel o Ryzen** (2026-12-01, estilo A): una comparación entre dos marcas funciona como pelea de boxeo en rounds (ring, muñeco azul y rojo con guantes, tarjeta «ROUND n» al empezar cada punto). El llamado a seguir se volvió pregunta: «¿equipo azul o rojo?», que además invita a comentar.
- En comparaciones de marcas no se dibujan logos: solo los colores y el nombre escrito. Y los datos que cambian rápido (cuál es el procesador más rápido) se buscan el mismo día, porque cada pocos meses sale una generación nueva.
- La tarjeta «ROUND n» comparte pantalla con el número grande de la plantilla, que entra golpeando por el centro (y ≈ 700–1.030): el título va en y ≈ 420 y el subtítulo en y ≈ 585, y la cámara del ring a 8,6 unidades mirando a y = 2,6 para que los muñecos queden abajo.
- 1.384 caracteres → 100 s de voz → video de 1:32. Para que la serie quede cerca de 1:20, quedarse en ~1.200 caracteres.

## Temas de negocio (posicionamiento web, 2026-12-01)

- Un tema que le sirve al dueño de un negocio (que Google lo encuentre) deja la venta casi hecha: el regalo y la venta hablan del mismo problema (página que nadie visita → TanoSoft la hace a tu medida).
- Los datos de SEO se comprueban en la documentación oficial de Google (Search Central y la ayuda de Perfil de Empresa); no prometer «primer lugar», porque Google dice que nadie puede pagar ni pedir un mejor puesto local.
- Nombres de herramientas en inglés: «Serch Cónsol», «Peich Spid Ínsaits» en la voz, y `pantalla` con frases de varias palabras (`"peich spid ínsaits": "PageSpeed Insights"`) para que los subtítulos salgan bien.
- Hilo visual del estilo B: una barra de búsqueda de papel donde la frase se escribe sola en stop-motion (`useTyped` en `seo.tsx`), y resultados recortados (dirección verde, título azul). Se entiende sin explicar.
- 1.393 caracteres → 81 s de voz → video de 1:30 con 6 puntos. Para bajar de 1:25 hay que quedarse en ~1.300.
- En la hoja de fotogramas, un texto de una línea arriba del todo (y ≈ 330) choca con el número y la nota del regalo: mejor ponerlo abajo del dibujo (y ≈ 1.250).

## Historias (serie de curiosidades)

- Lo que funcionó: personas con nombre, un problema, un intento que fracasa o un conflicto (el jefe furioso), el logro y un dato final que sorprende.
- Cada frase de la historia tiene su propio plano y su propio ambiente.
- Videos hechos: LED azul (3D), primer transistor (papel recortado), por qué le decimos bug (3D).
- El giro final funciona mejor si contradice lo que el video acaba de contar (la polilla «inventó» la palabra → no, Edison ya la usaba).

## Estilos

- **C · Tipografía en movimiento** se estrenó con condicionales (kit `src/estilos/tipo.tsx`). Es el más rápido de armar: cada plano es un color plano, 1–3 palabras gigantes y un ícono de línea. Funciona muy bien para explicar código porque el código se escribe solo en pantalla (`CodeBlock`).
- **Metal en 3D**: sin un mapa de reflejos, `metalness` alto se ve casi negro (el plato del disco salía oscuro). Para metal claro: color gris claro, `metalness` ≈ 0,3 y `roughness` ≈ 0,3.
- Antes del render completo en 3D (tarda ~6 min), sacar 6–8 fotogramas sueltos con `npx remotion still <Id> archivo.png --gl=angle --frame=N --scale=0.25` y revisarlos juntos: ahorra renders enteros. Los cuadros de inicio de cada escena salen de sumar `ceil(segundos/1.2*30)+6` (+ `hold`).
- **A · 3D**: un objeto plano (alas, papeles) visto de lado desaparece. Hay que inclinarlo hacia la cámara (la polilla tiene `pitch`) o mirar desde arriba.
- En 3D casi siempre la primera versión queda con la cámara muy cerca: un objeto de ~1 unidad necesita la cámara a 3–4 unidades; un edificio de 5 unidades, a 11–14. Revisar la hoja de fotogramas antes de dar el video por bueno.
- Si un plano explica algo con pasos (el mensaje LOGIN que llega solo hasta LO), se dibuja estático y claro: dos pantallas con su texto, no letras volando.
- El regalo tipo «reto para hoy» con código: probar la lógica antes (con Node o en la consola del navegador) y dejarlo completo en pantalla, con letra de 47 px.

## Voz (más datos)

- Condicionales: 1.279 caracteres → 76 s de voz → video de 1:24. Procesador: 1.440 caracteres → 86 s de voz → 1:34 (se pasó; para ≤ 80 s, quedarse en ~1.250).
- Para que la voz diga bien los modelos: «i siete doce setecientos H» y en `pantalla` se mapea «i siete» → «i7» y «doce setecientos» → «12700». La cuenta de ~0,058–0,060 s por carácter se mantiene.
