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

## Hacer los videos en la nube (Claude Code en la web) (2026-11-30)

- La clave de ElevenLabs se guarda una sola vez como secreto del entorno `videosAI` (formulario seguro, nunca en el chat). Debe ser la clave que empieza por `sk_`: el «ID» que sale en la lista de claves no sirve (ElevenLabs responde `api_key_id_used_as_api_key`). La clave solo se ve al crearla.
- El proxy pone la clave solo: el script se corre con una clave de mentira y con el proxy activado para `fetch` de Node:
  `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt ELEVENLABS_API_KEY=proxy-injected npm run voz -- --video <nombre>`
- Remotion no puede descargar su navegador ni cargar las fuentes de Google con el navegador «headless shell». Se renderiza con el Chromium completo que ya viene instalado:
  `--chrome-mode=chrome-for-testing --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`
- Render 2D (papel) de 1:29 con `--concurrency=4`: unos 6 minutos.

## Tipos de logo (2026-11-30)

- Para explicar tipos de algo visual, una **marca inventada** (Tintico) en sus 4 versiones es más clara que mostrar logos reales, y evita dibujar marcas ajenas. Las marcas reales solo se nombran o se escriben a mano.
- Los planos se cortan **en la palabra de la voz** con `cutsAt` / `shotsOf` (`logos.tsx`): el peso de cada plano sale de los tiempos de las palabras del `voiceover-*.json`, no a ojo. Así cada plano entra justo cuando la voz lo nombra.
- 1.292 caracteres → 80 s de voz → video de 1:29 (con el regalo de 3 s y el cierre).
- Miniatura con letra Permanent Marker: un título de 16 letras a 116 px se parte en dos y se monta encima del resto; a 88 px y con `whiteSpace: "nowrap"` cabe en una línea.

## EdayCopy en estilo A con textos 3D (2026-11-30)

- El usuario pidió **más cambios de escena, muñequitos y textos animados en 3D y 2D** también para EdayCopy. El video de insumos tiene 36 planos en 78 s (uno cada ~2 s), cortados en las palabras de la voz con `cutsAt` / `shotsOf` (copiados de `logos.tsx`).
- **Texto 3D sin librerías** (`Text3D` en `src/edaycopy/insumos.tsx`): letra Anton con 14 sombras apiladas (da el grosor), `perspective` y entradas `swing` (gira en Y), `flip` (gira en X), `spin` (vuelta completa) y `drop` (cae); después flota y se balancea. Texto 2D: `Letters` (cada letra cae y rebota) y `Typed` (máquina de escribir).
- Props 3D nuevos: `Copier3D` (hoja que sale, hoja fea, pantalla en alerta, atasco), `Toner3D`, `Drum3D` (con la cuchilla y versión gastada), `Rollers3D` (lisos, dos hojas, hoja torcida), `Box3D` y `Shelf`. Personajes: dueño, empleada (fucsia) y técnico de EdayCopy (casco amarillo y llave).
- **En vertical el ángulo horizontal es de solo ~29°**: un objeto de 2 unidades de ancho necesita la cámara a ~5,5 unidades. Unos rodillos vistos de frente se ven de punta: se giran 90° (`rotY`) para que la hoja venga hacia la cámara.
- Para revisar sin esperar el render: `npx remotion bundle --out-dir=<carpeta>` una vez y luego `npx remotion still <carpeta> <Id> f.png --frame=N --scale=0.25` en paralelo (6 a la vez) para el fotograma del medio de cada plano.
- Voz: Brian C. también le queda bien a EdayCopy (latino, sin acento gringo). 1.213 caracteres → 84 s de voz → video de 1:18.
- **Render en la nube con el Chromium completo: usar `--concurrency=1`.** Con 4 (y también con 2) algunos cuadros salen rotos: subtítulos con el recuadro vacío, la imagen repetida en mosaico o corrida. Con 1 proceso salen limpios (2.356 cuadros en unos 25 min). Revisar siempre unos 30 cuadros seguidos del video final, no solo una hoja cada 2,4 s.
- Segundo video de EdayCopy con el mismo estilo (pedido del usuario, aunque la regla dice no repetir estilo): «5 errores que dañan tu fotocopiadora». Para que no se vea igual: ambientes distintos, regalo distinto (lista para revisar) y otro orden de transiciones (`cycle` con zoom, whip, flash y drop).
- **Curiosidades de EdayCopy** (2026-11-30): se buscaron 3 historias en internet y se eligió la «más loca» (la Xerox 914 traía un extintor). Las otras dos quedan como próximos videos: «xerox» viene del griego «escritura seca» y la 914 se alquilaba porque casi nadie la podía comprar. Para que la época se note: copiadora en beige (`body` en `Copier3D`), personajes con corbata y gafas, filtro sepia con rayas de película (`OldFilm`) y un contador de años 2026 → 1959.
- Fuego 3D sin texturas: 5 conos con `emissive` naranja/amarillo que cambian de alto cada cuadro + una `pointLight` naranja. Espuma del extintor: esferas blancas semitransparentes que salen de la boquilla.

## Historia tipo película (Zen · Hiroshima, 2026-11-30)

- Primera vez con la estructura del ejemplo 1 de [ejemplos-de-video.md](ejemplos-de-video.md). Recursos de cine: `Letterbox` (barras negras de 90 px), `PlaceCard` (lugar y fecha que se escriben como subtítulo de película), `Sepia` para el pasado y colores vivos para el presente.
- Cámara en movimiento en todos los planos con `path(f, desde, hasta, cuadros)` (travelling con easing). Persecución: la cámara se mueve con el mismo `x` del objeto (tranvía, avión).
- Simulación de explosión en una maqueta: `City` (manzanas en cuadrícula, ríos en T y el puente) con `ruin`/`topple` (las manzanas cercanas se derrumban según la distancia al hipocentro), bola de fuego (esfera emisiva que crece), onda (`ringGeometry` que se abre) con anillos fijos de 1 y 2 km, y `Mushroom` (tronco + esferas que crecen).
- Tema trágico: los muñequitos nunca aparecen heridos; las víctimas se cuentan con faroles flotando y una cifra, y el tono pasa a esperanza en «hoy».
- 1.383 caracteres con Lina a 1.2 → 89 s de voz → video de ~1:19.
- **El tiempo extra del final (`END_HOLD`, 90 cuadros) se reparte entre todos los planos del último paso según su peso.** Si el último plano es el contacto, hay que darle a mano el peso del cierre (en Hiroshima: `ZEN_STEP_S - …`), si no la tarjeta de contacto sale menos de 1 s. Revisar siempre que el contacto quede ≥ 4 s.
- **Galeón San José** (Zen, 2026-12-01): segunda historia tipo película. Props nuevos en `src/marathon/galeon.tsx`: `Galleon3D` (con versión inglesa, cañonazos, `tilt` y `sink` para hundirlo), `Cannon3D` con los delfines, `Chest3D` (se abre con monedas y esmeraldas), `Remus3D` (robot con luz), `Wreck`/`Seabed`, `CaribeMap` (mapa con ruta animada) y `Flag`. Bajo el agua: `env="archivo"`, poca luz ambiente, una `spotLight` y el filtro `Underwater` (degradado azul + partículas que suben).
- «La historia completa» pedida por el usuario: 1.477 caracteres → 95 s de voz → video de ~1:24, más largo de lo normal pero justificado.

## Primer video con lo aprendido (EdayCopy · anuncio, 2026-12-01)

- Efectos nuevos y reutilizables en `src/efectos/efectos.tsx`: `CommentBubble`, `BeforeAfter`, `DepthScatter`, `Label3D` (texto pegado a un objeto 3D, dibujado en un canvas como sprite), `FovRig` + `vertigo()` (dolly zoom: se aleja la cámara y se cierra el lente), `PhoneMockup` + `ChatBubble` y `HeadlineWall`. El pull-back reveal y el frame break van dentro de cada video.
- **Vértigo**: solo se nota si hay fondo con profundidad (montañas, edificios); sobre un cielo de noche liso no se ve el efecto.
- **Zoom-through cut**: la cámara vuela hasta el panel, la pantalla llena el cuadro con su color y el plano siguiente arranca con ese mismo color que se desvanece; la transición entre los dos es `cut`.
- **Frame break**: la escena va recortada dentro de la foto y el personaje se dibuja otra vez en un `Stage` transparente encima, para que salga del marco.
- **Antes y después**: cada lado tiene su texto en su propia mitad de la pantalla; si los dos textos van en el mismo sitio, se mezclan en la línea divisoria.
- Sonidos hechos con Earshot en `public/sfx/<marca>/` y colocados en las palabras de la voz (`wordFrame`), además de los *whoosh* de las transiciones de la plantilla.
- Un anuncio de 36 s con 537 caracteres de voz.

## Serie de máquinas EdayCopy · «Encontrando tu máquina perfecta» (2026-12-01/02)

- Un video por máquina, de la más básica a la más costosa; lección fija: **cada máquina está diseñada para una tarea**. Capítulos: #1 Ricoh MP 3055 (`src/edaycopy/mp3055.tsx`), #2 MP C3004 color (`mpc3004.tsx`), #3 ¿Qué es mejor, M 2701 o IM 2702? (`comparar2701.tsx`), #4 ¿Comprar o alquilar? (`comprarAlquilar.tsx`, desde el prompt maestro).
- **Error corregido**: una máquina blanco y negro **escanea a color** (el escáner no gasta tóner). Nunca decir que una B/N «escanea en blanco y negro».
- Fichas oficiales: ricoh.ca / ricoh-usa.com / ricoh-americalatina.com (catálogos PDF) y ricoh-ap.com (fichas completas). Fotos oficiales de Ricoh: solo locales.
- **Recortar fotos de producto blancas sobre fondo blanco**: el recorte por color (flood fill) se come la máquina. Usar `remove_background` de Higgsfield y después el **efecto papel recortado** (borde blanco grueso, sombra suave, leve giro): `public/maquinas/comparar-2701-2702/*-papel.png` y el componente `Machine`/`PaperCopier`.
- Ganchos usados en un mismo video: ¿Qué es mejor? (apertura) + ¿Cuál es la diferencia? (mitad) + lista «3 cosas que NO debes hacer» + gancho al próximo video. Sin precios: «$» vs «$$$».
- Logo EdayCopy en HD: `public/logo-edaycopy-hd.png` (de la versión 4K sin fondo); `EdayLogo` ya lo usa.

## Imágenes con IA (2026-12-02)

- **Agrandar/aclarar una imagen**: `upscale_image` de Higgsfield a 4K (2 créditos). Los filtros locales no recuperan la letra pequeña.
- **La IA inventa la letra pequeña** (palabras sin sentido). Revisar con zoom y **reescribir esos textos** con Inter sobre un fondo limpio (`clean()` en `scratchpad/hf4k/fix.py`: filtro máximo + desenfoque y fundido). Si un dato es ilegible en el original (ej. el modelo comparado), no inventarlo: frase genérica y avisar al usuario.
- Logo 4K sin fondo: upscale + quitar el gris por distancia de color con alfa suave y des-contaminación del borde; quitar el marco de la imagen original (5 % del borde).
- Subir a Higgsfield: `media_upload` → `curl -X PUT` con `If-None-Match: *` → `media_confirm`. Hosts permitidos en el entorno: `upload.higgsfield.ai` y `d2ol7oe51mr4n9.cloudfront.net` (resultados en `d8j0ntlcm91z4.cloudfront.net`).

## Zen Travel (2026-12-02)

- **Video de reseñas para WhatsApp** (`src/marathon/opiniones.tsx`): tono personal, pasos con la **grabación de pantalla real** del usuario dentro de un celular (`Phone`: zoom por palabras, anillos de toque, tapas de privacidad con «Aquí sale tu nombre»). Reglas de Google: no pedir 5 estrellas, nada a cambio, solo a quien ha usado el servicio, no reseñas del dueño.
- **Serie «Curiosidades de viajes»** (prompt guardado): marca de agua «ZEN TRAVEL MEDELLÍN» + logo arriba a la derecha al 70 % **todo el video**, dibujada fuera de `Base.Component` para que no desaparezca en las transiciones; `brand.Bug` vacío. #1 Venecia/Japón/Santorini (`curiosidades1.tsx`), en estilo D.
- **Wikimedia**: bajar en tamaños estándar de miniatura (`/thumb/a/ab/Archivo/1920px-Archivo`, si falla 1280 o 960); el archivo original da **429**. Dejar 3–4 s entre descargas. **Openverse** limita las búsquedas anónimas (se bloquea ~10 h tras unas 20 búsquedas seguidas): buscar pocas y con términos simples.
- Fotos panorámicas en vertical: para ver un lugar entero (la caldera de Santorini) usar `contain` sobre un fondo del mismo color, no `cover`.
- Earshot para sonidos nuevos (`public/sfx/zen/`: agua, volcán, aeropuerto, llave); recortarlos a 4 s con ffmpeg.

## PC de 2 millones (TanoSoft, estilo D + 3D, 2026-12-02)

- **Fotos de la pieza exacta cuando las tiendas bloquean**: Mercado Libre pide inicio de sesión, Newegg muestra un control de Cloudflare (no se salta) y curl recibe 403 en Gigabyte, AMD y Kingston. Lo que sí funcionó: la galería del fabricante en el navegador integrado y **Bing Imágenes** (el atributo `m` de cada `a.iusc` trae `murl`, la URL directa del CDN de la tienda). Revisar en cada foto que diga el modelo exacto (ej. «5600GT», no «5600G»). Las fotos de terceros van en `public/pc2m/` (en `.gitignore`) y con crédito en pantalla.
- **La foto real como textura 3D**: la board es un plano con la foto de Gigabyte, y la CPU, la RAM y el SSD en 3D caen sobre el socket y las ranuras reales (posiciones medidas con una cuadrícula sobre la foto). Dos trampas:
  - el `ThreeCanvas` de Remotion **solo repinta cuando cambia el cuadro**: si la textura carga después, el cuadro sale sin la foto. Hay que llamar `advance()` de `useThree` cuando llega la textura y soltar el `delayRender` un cuadro después (`useTex` en `pc2m.tsx`);
  - con `meshStandardMaterial` las luces lavan la foto: usar `meshBasicMaterial` con `toneMapped={false}`.
- **Duración**: el cálculo de 0,058 s por carácter dio ~95 s y el video quedó en **2:04** (la voz de este guion, con siglas deletreadas, es más lenta). Medir con la voz generada antes de prometer la duración.
- **Música**: freesound tiene pistas CC0 que sí pueden ir al repo (`public/music/tech.mp3`, «Free EDM Song» de Seth_Makes_Sounds, recortada los primeros 7,3 s).
- **Marca de agua del prompt** («TANOSOFT» arriba a la derecha, 70 %): se dibuja fuera de `Serie.Component`, como en Zen, para que no desaparezca en las transiciones.
- Los títulos de arriba van desde y ≈ 230: más arriba chocan con la marca TanoSoft de la esquina.
- **Arranque (pedido del usuario, 2026-12-02)**: en el primer intento el gancho era un despiece 3D del PC y al usuario le pareció feo, con piezas que «se ven falsas». Se cambió por una **foto real atractiva** de un PC iluminado (Unsplash, licencia libre, con crédito «referencia»). Como no es este PC, desde «eso cuesta este PC completo» la foto se oscurece y entran las 6 fotos reales de las piezas con su precio. Regla: los modelos 3D de productos reales van dentro del video como apoyo, nunca en los primeros segundos ni en la miniatura.
- **Unsplash**: la búsqueda por curl la bloquea un control anti-bots; buscar en el navegador integrado y bajar la imagen de `images.unsplash.com/photo-<id>?w=1600&q=90&fm=jpg` (ese CDN sí deja).

## ¿Qué PC para GTA 6? (TanoSoft, estilo D + 2D + 3D, 2026-12-02)

- **Fotos oficiales del fabricante**: la página LATAM de Thermaltake (`latam.thermaltake.com`) deja bajar sus fotos con curl si se pide la ruta sin la carpeta `cache/...`: `media/catalog/product/d/s/<archivo>.jpg` sale en 1200 × 1200. Para la tarjeta exacta (Challenger, no otra versión de ASRock) sirvió una tienda (compumaxchile) encontrada con Bing Imágenes; las fotos de Amazon de «RX 7600» mostraban otras marcas.
- **Quitar el fondo blanco sin Photoshop ni PIL**: ffmpeg saca los píxeles crudos, numpy marca lo casi blanco, `scipy.ndimage.label` deja solo lo blanco que toca el borde (así no se borran las partes blancas de la pieza), un desenfoque de 1 px suaviza el borde y ffmpeg guarda el PNG con transparencia. El reflejo gris del piso bajo el gabinete hay que quitarlo aparte (por debajo de las patas, solo se dejan los píxeles oscuros). Con las piezas recortadas sobre la ciudad de noche el video se ve mucho más profesional que con tarjetas blancas.
- **Pesos de las tomas en segundos de voz**: si el peso de cada toma es el segundo en que cambia la frase, la toma arranca casi justo con la palabra. Ojo con el **último paso**: el aire final (90 cuadros) lo estira y corre los cortes; ahí los pesos van en cuadros (`2 + segundo × 25`, y el resto para la última toma).
- **Duración**: 2.973 caracteres de voz → **3:01** (0,063 s por carácter con siglas deletreadas). El estimado de 0,0588 se quedó corto otra vez.
- **Honestidad en temas de juegos sin salir**: no decir que corre el juego; decir quién lo dice (dato de Rockstar, explicación de Digital Foundry) y marcar los ejemplos inventados como ejemplo («en este ejemplo: el cuadro de 100 ms»).

## La señal Wow! (TanoSoft, documental con look de cine, 2026-12-02)

- **Fotos libres sin bloqueos:** la API de Wikimedia Commons (`generator=search`, con `prop=imageinfo` e `iiextmetadatafilter=LicenseShortName|Artist`) devuelve en una sola llamada la licencia, el autor y una miniatura de 1920 px. Ojo: el servidor de miniaturas solo acepta algunos anchos; con 1920 px funciona y con 2560 px devuelve una página de error. Para el espacio conviene ESO (CC BY 4.0) y NASA (dominio público).
- **Dibujar «en vivo» una marca que ya está en la foto:** se hace una copia sin la tinta (numpy marca los píxeles rojos y scipy rellena con el promedio del papel de alrededor) y encima se descubre la original con un `clipPath` que avanza al ritmo de la voz. Queda una sombra muy leve donde estaba la tinta, que casi no se nota.
- **Look de cine sin assets:** grano con `feTurbulence` (cambiando la semilla en cada cuadro, en modo `overlay` al 22 %), viñeta radial y barras negras de 64 px. Los créditos van a 80 px del borde, porque a 36 px los tapa la barra.
- **Música libre:** la búsqueda de freesound con el filtro `license:"Creative Commons 0"` deja bajar la vista previa de alta calidad (`cdn.freesound.org/previews/.../<id>_<user>-hq.mp3`).
- **Recreaciones:** todo lo que nadie fotografió (las ondas, el paso de 72 s, la hipótesis de 2024) lleva la palabra «recreación» o «hipótesis» en pantalla.
- **Revisar cada foto copiada antes de renderizar:** las fotos del usuario llegan con nombres larguísimos y al copiarlas a `public/<video>/` es fácil cruzarlas. En este video `bigear.jpg` quedó con la ilustración de la Tierra y el crédito del Big Ear encima. Después de copiar, abrir cada archivo (o comparar tamaños con `ls -la`) y ver que la imagen sea la que dice el nombre.
- **Recreación 3D fiel a la foto real:** el Big Ear eran dos rejas de acero (una casi vertical y otra inclinada hacia atrás) con un piso metálico en medio. Con `boxGeometry` subdividido y `wireframe` se logra la reja; una copia semitransparente detrás le da cuerpo. Cámara lejos (radio ~36, altura ~19, fov 40) para que en 9:16 quepa todo.
- **Revisar contactos al 80 % de cada toma:** así salieron tres fallos que no se ven al principio de la toma: una fecha que se partía en dos líneas, una toma vacía entre la caída del telescopio y la bandera de golf (se tapó con el pasto que aparece) y un subtítulo que chocaba con el regalo.

## Git y GitHub, los dos aliados (TanoSoft, estilo A + fotos reales, 2026-12-03)

- **Terminal creíble = comandos de verdad:** antes de animar una terminal, se corren los comandos en una carpeta de prueba (en el scratchpad) y se copia la salida tal cual. Así salió `[master (root-commit) fd83d97] Primera versión`, y el error real de `git push` sin remoto («fatal: No configured push destination.»), que sirvió de prueba en el regalo. Ojo: en este computador Git crea la rama `master`, no `main`; la recreación de GitHub usa la misma para que todo cuadre.
- **`git branch` no cambia de rama:** solo la crea. En pantalla va `git switch` justo después, aunque la voz no lo diga, para que la terminal sea coherente.
- **Escribir rápido en tomas de 2 s:** una toma de terminal de ~45 cuadros no alcanza a teclear dos comandos a 1,2 cuadros por letra. A 0,6 cuadros por letra, con 4 cuadros de pausa antes de la salida, sí caben.
- **Fotos libres sin bloqueo:** la búsqueda de Unsplash se lee con el navegador integrado; las fotos con `images.unsplash.com/photo-…` (no `plus.`) son de licencia libre, y el autor sale en la página de la foto (`twitter:creator`). Se descargan con `?w=2000&q=85`.
- **Música cuando Freesound bloquea:** la API de Openverse (`api.openverse.org/v1/audio/?q=…&license=cc0`) busca en Freesound sin pasar por su página. La pista nueva venía 9 dB más fuerte que las otras: se bajó con `volume=-8.5dB` para que la mezcla de la plantilla siga igual.
- **Logos oficiales:** el icono de Git (Jason Long, CC BY 3.0) y la marca de GitHub (Octicons, MIT) se bajan de Wikimedia Commons en PNG de 960 px. La marca de GitHub es negra; en fondos oscuros se invierte a blanco con `filter: invert(1)` (GitHub permite blanco o negro).
- **Líneas 3D entre dos puntos:** un cilindro en el punto medio, girado con `Quaternion.setFromUnitVectors(eje Y, dirección)`. Calcular los ángulos a mano dejó las líneas apuntando a cualquier lado.
- **Miniatura con foto real:** el título va en la parte oscura de la foto (pecho y escritorio), no sobre la cara; la foto se aclara con `brightness(1.45)`.
- **Cada línea de la terminal con su rama:** si el prompt muestra la rama, la línea donde se escribió el comando conserva la rama de ese momento; solo el prompt nuevo cambia a `(nueva-funcion)`. Un solo `branch` para toda la ventana hacía que la primera línea mintiera.

## React: el secreto detrás de las interfaces (TanoSoft, estilo B papel, 2026-12-03)

- **Probar el código del regalo con React de verdad, sin instalar nada:** una página HTML con un *import map* a `esm.sh` (`react@19.1.0`, `react/jsx-runtime` y `react-dom/client`) y Babel standalone. Ojo: con el preset `react` normal sale «React is not defined», porque el código del regalo no importa `React`. Hay que registrar un preset con `runtime: "automatic"` (`Babel.registerPreset("react-auto", …)`) y usar `<script type="text/babel" data-type="module" data-presets="react-auto">`. Se sirve con `python -m http.server` desde `launch.json` y se abre en el navegador integrado.
- **Capturas nítidas del navegador integrado:** el `zoom` del navegador recorta al tamaño de la pantalla y se ve pequeño. Se agranda la página con `document.body.style.zoom = "2.6"` (solo para la captura, sin tocar el código de React), se hacen los clics reales y se recorta cada captura con ffmpeg (`crop`).
- **La nota del regalo se movió arriba a la derecha:** abajo de la marca (top 300) chocaba con títulos, carritos y notas en casi todos los planos. En este video va a `top: 92`, a la altura de la marca de TanoSoft, donde no hay nada.
- **Números en letra de marcador:** en Permanent Marker el «1» parece una raya y el «3» se confunde con un «4». Los contadores y las cantidades van en la letra normal (sans, 800).
- **Rompecabezas de papel:** si las fichas se dibujan en orden, las de después tapan las pestañas de las de antes y quedan cuatro cuadros. Se dibujan al revés, para que cada pestaña quede encima de la ficha vecina.
- **Contar los clics contra el guion:** si el número arranca en 1 y hay tres clics, termina en 4. El guion decía 1 → 2 → 3: van dos clics.
- **Duración:** 1.566 caracteres de voz → **1:31** con el regalo quieto (90 cuadros) y el aire final.

## Las funciones (TanoSoft, estilo C tipografía, 2026-12-03)

- **Capturas de consola cuando el Playground de MDN no corre:** en el navegador integrado, el Playground de MDN (`developer.mozilla.org/es/play`) no muestra nada en su consola, porque el código corre en un iframe de `mdnplay.dev` que no responde ahí. Solución: una página propia servida con `python -m http.server` (configuración `funciones-consola` en `launch.json`). La página ejecuta el código de verdad con `new Function(...)` y pinta cada llamada y lo que devolvió, con el formato de la consola de Chrome (`>` y `<·`). Se cambia de caso con `#con`, `#sin`, `#saludar` y `#formas`; se agranda con `document.body.style.zoom = "2"` y se recorta con ffmpeg (`crop=582:alto:12:12`).
- **Revelar una captura fila por fila:** cada fila de la consola mide 42 px en la captura. Con `clipPath: inset(0 0 Npx 0)` se van mostrando la pregunta y la respuesta al ritmo de la voz («a Ana, a Juan»).
- **Página editable desde fuera:** los editores del Playground de MDN son componentes `mdn-play-editor` dentro de `shadowRoot` y aceptan `editor.value = "…"`. Sirve para cargar código sin escribirlo tecla por tecla.
- **Analogía que se repite en todo el video:** la licuadora (entra algo = parámetros, la prendes = la llamas, sale un jugo = `return`). Se dibuja con líneas (jarra, tapa, base, botón y cuchillas que giran) y vuelve en cada pieza: apagada cuando la función solo está escrita, prendida con `saludar()`, y con el vaso vacío cuando falta el `return`.
- **El regalo con el mismo nombre tres veces:** las 3 formas se muestran como `sumar` para que se vea que son la misma función, con la nota «cada una por separado» (en un solo archivo, declarar `sumar` tres veces da error). En la prueba se usaron `sumar`, `sumar2` y `sumar3`.
- **Música nueva:** «Funky Groove» de code_box (freesound 566952, CC0), encontrada con la API de Openverse y bajada 1,5 dB para igualarla con las demás (`public/music/funky.mp3`).
- **Sin ligaduras en el código:** JetBrains Mono junta `=>` en una sola flecha (⇒) y quien empieza no la reconoce. En los bloques de código va `fontVariantLigatures: "none"`.
- **La nota «al final» y el contador del estilo C** ocupan la esquina de arriba a la derecha (y 130–420). Los títulos grandes van de y 470 hacia abajo para no chocar.
- **`Stretch` con dos palabras se partía en dos líneas** («MIL / USOS»); al kit se le agregó `whiteSpace: "nowrap"`.
- **Duración:** 1.454 caracteres de voz → **1:36** con el regalo quieto (90 cuadros) y el aire final.

## Las funciones en la vida cotidiana (TanoSoft, estilo D fotos reales + 3D, 2026-12-09)

- **El mismo tema, otro ángulo:** ya había un video de funciones (licuadora, estilo C). Este sale del prompt del usuario con tres ejemplos de la calle (café, ascensor, supermercado) y no repite ni frases ni la licuadora.
- **Fotos libres sin bloqueo de Wikimedia:** si se bajan varias seguidas, Wikimedia devuelve archivos de 3 KB (límite de peticiones). Funciona pedirlas por `commons.wikimedia.org/wiki/Special:FilePath/NOMBRE?width=1800`, con un `User-Agent` propio y 8 s entre una y otra. También sirve la API de Openverse con `license=cc0,pdm`. Las fotos van en `public/funciones-vida/` (en `.gitignore`).
- **Fotos con marcas:** se descartaron la taza con estampado de una marca y el panel de ascensor con el logo del fabricante. En la del escáner se ve la marca del aparato: aceptable, pero mejor buscar una sin logo si hay tiempo.
- **La foto no tiene el botón que dice la voz:** el panel real no muestra el 5. Se hace zoom a un botón (el `transformOrigin` del zoom es el mismo punto del botón, así no se corre) y encima se dibujan el aro dorado y un «5» grande cuando el dedo lo presiona.
- **`Photo` con Ken Burns:** un componente que acerca la foto despacio (`scale` de 1,05 a 1,18) hacia un punto (`x`, `y` en %). Con `blur` y `dim` la misma foto sirve de fondo para los muñecos 3D (`Stage` con `floor={null}`).
- **Pesos de los planos contra la voz:** en el primer armado del supermercado, la voz ya decía «recibe a y b» y el código apenas se escribía. Se revisó con cuadros sueltos y se cambiaron los pesos (caja 6,2, código 4,6, consola 2,6, esquema 1,8) y la velocidad de escritura (3 letras por cuadro).
- **Títulos debajo de la nota del regalo:** los títulos grandes que empiezan en y 330 chocan con la nota «al final» de arriba a la derecha. En este video van de y 440 hacia abajo.
- **El anuncio del próximo video (POO) es un componente compartido:** `Proximo` (molde `class Galleta` y tres galletas) vive en `funcionesVida.tsx` y el video de asistencia lo importa de ahí.
- **Código del regalo probado:** `function sumar(a,b){return a+b;}`, `sumar(10, 20)` → 30 y `sumar(5, 7)` → 12, corrido en Node antes de ponerlo en pantalla. Escrito en una sola línea, como en el prompt, cabe en la consola dibujada sin partirse.
- **Cuota de ElevenLabs agotada:** cambiar la clave dentro de la misma cuenta no da más créditos; funcionó la clave de otra cuenta, puesta por el usuario en `.env`. Plan B gratis: VoiceStudio con CosyVoice (`npm run voz -- --local`), unos 2 min por escena en CPU.
- **Duración:** 1.532 caracteres de voz → **1:37** con el regalo quieto (100 cuadros) y el aire final.

## Colombia, un país que parece contener varios mundos (Zen Travel, estilo D, 2026-12-09)

- **Mapa animado sin librerías nuevas:** `ColombiaMap` en `src/marathon/colombia.tsx` dibuja Colombia y sus vecinos con `world-atlas` (1:50m) y `d3-geo`, y mueve una cámara (`translate` + `scale` sobre un `div`) de una parada a la siguiente. A mitad del vuelo se aleja un poco (`sin(t·π)`), para que se vea hacia dónde va. San Andrés y Providencia no salen en el atlas a esa escala: se dibujan como dos círculos en sus coordenadas.
- **Colombia como ventana:** con un `clipPath` hecho con la silueta del país (`geoPath`), las fotos se cambian por dentro del mapa. Sirve para «un mundo entero» y para el cierre.
- **Letra elegante para las ciudades:** Cormorant Garamond itálica (`@remotion/google-fonts/CormorantGaramond`), con una raya lima debajo y la región en versalitas espaciadas. No es Instrument Serif, que está en la lista de señales de IA.
- **Buscar en Commons con la API, no a ciegas:** `scripts` de la sesión (no en el repo) usan `generator=search` con `prop=imageinfo&iiprop=extmetadata` para traer licencia y autor. Se filtran solo JPG de más de 1.100 px con CC0, dominio público, CC BY o CC BY-SA. Con una pausa de 6 s entre búsquedas, igual sale el error 429: hay que reintentar con espera creciente (30 s, 60 s…). Después se baja cada foto por `Special:FilePath` con 8 s entre descargas. Los créditos quedan en `src/marathon/colombia-creditos.json` (sí va al repo) y salen en pantalla.
- **`python -I` ignora `PYTHONIOENCODING`:** en Windows, imprimir nombres con letras raras (ł, ó) rompía el script. La solución es `sys.stdout.reconfigure(encoding="utf-8")` dentro del script.
- **Revisar las fotos en una hoja de contactos** antes de armar el video: salieron siete malas, que se cambiaron:
  - el lulo era la planta;
  - el cóndor se veía diminuto;
  - Monserrate estaba entre la neblina;
  - el silletero estaba en blanco y negro;
  - la foto del ganado no tenía vacas;
  - Nuquí estaba muy oscuro;
  - el rondón tenía un montón de tablas alrededor. Se recortó la olla con PIL: `objectPosition` no sirve cuando además hay `scale`.
- **Fotos del usuario que parecen hechas con IA:** dos calles «de Cartagena» y un ajiaco demasiado perfecto. No se usaron. En su lugar se usaron fotos reales de Commons, siguiendo la regla de no deformar lugares reales.
- **Datos:** la cifra de 83.725 especies es un anuncio del Ministerio de Ambiente (11-09-2026), no un informe con ese nombre. La voz dice «según cifras oficiales de 2026… especies registradas». Los platos de varias regiones (arepa de huevo, mote, tamal) no se le atribuyen a una sola ciudad.
- **Revisión con cuadros sueltos sin abrir el Studio:** `node scripts/cuadros.mjs <composición> <carpeta> cada:100 0.3` empaqueta el proyecto una sola vez y saca un cuadro cada 100. Con PIL se unen en una hoja para verlas todas de una vez.
- **Música y ambientes CC0 con la API de Openverse:**
  - música: «Tropical beach – Cinematic» de szegvari (freesound 595776). Dura 72 s; se repitió tres veces con `acrossfade` de 3 s y se bajó 5,5 dB;
  - ambientes: selva amazónica de felix.blume, olas, ciudad y ballenas. Van recortados en `public/sfx/colombia/` y entran con fundido por región.
- **Duración:** 2.608 caracteres de voz (19 escenas) → **2:20** con el aire final.

## Física, pixel art, Blender y estilos de película (instalación, 2026-12-09)

Detalle de cada repo y su revisión en [recursos.md](recursos.md#3d-física-y-efectos-5-repos-2026-12-09).

- **Remotion no reproduce el video en orden:** cada cuadro se puede renderizar solo y en varios hilos a la vez. Todo lo que «avanza con el tiempo» (física, partículas) hay que calcularlo **desde el cuadro 0 hasta el cuadro actual, con paso fijo** (`1/fps`) y semilla fija. Así el cuadro 40 sale igual siempre. Comprobado en Node: Rapier (una pelota cayendo, 15 pasos de 1/30 s) y PixelFX (`fire/torch`, 20 pasos) dan el mismo resultado al repetir.
- **Rapier en Remotion:** no dejar que `<Physics>` corra solo con el reloj del navegador. Dos caminos:
  1. Calcular la simulación con `@dimforge/rapier3d-compat` (`await RAPIER.init()`, `world.timestep = 1/30`, `world.step()` N veces) dentro de un `useMemo`. Se guardan las posiciones de cada cuadro y se pintan con @react-three/fiber según `useCurrentFrame()`. Es lo más seguro.
  2. `<Physics paused>` y avanzar a mano. Hay que probarlo antes de usarlo en un video.
  Si la escena es larga, conviene guardar las posiciones en un JSON una vez y no recalcular en cada cuadro.
- **PixelFX en Remotion:** `createFx(efecto, {x, y, seed})`, luego `fx.update(1/fps)` tantas veces como el cuadro, después `fx.draw(frame, "back"/"front")` y `composite(frame, imageData.data, null)` para dejar el fondo transparente. Se pinta en un `<canvas>` pequeño (por ejemplo 160×284) y se agranda con `image-rendering: pixelated`. Como es JS sin tipos, TypeScript pide un `declare module "pixelfx"` la primera vez que se importe. Para ver un efecto antes de usarlo: `cd C:\Users\eduar\pixelfx && node tools/render.mjs fire/torch` (deja `records/fire/torch/contact.png`); buscar con `node tools/list.mjs explosion`.
- **El índice de PyPI de `mcp` llega vacío** desde este PC (`curl https://pypi.org/simple/mcp/` → 200 con 0 bytes); otros paquetes bajan bien. Arreglo: pedir la URL de la rueda a `https://pypi.org/pypi/mcp/json`, bajarla de `files.pythonhosted.org`, comprobar el SHA-256 e instalar el archivo `.whl`. Sirve también para el extra `mcp` de Earshot que quedó pendiente.
- **Skills con licencia no comercial (Lemo Opuscar) van en `~/.claude/skills/`**, no en `.claude/skills/` del repo, porque el repo es público y sus guías no se pueden repartir. Las películas que salgan sí son nuestras.
- **Skills que se actualizan solas:** antes de instalar, leer el `setup.sh`. Lemo Opuscar hace `git reset --hard` a la última versión cada vez que se usa, salvo en una copia que no marcó él. Se clonó a mano para que quede fija.
- **Repos traducidos:** si un repo dice ser traducción de otro (pixelfx-zh de patch-gg/pixelfx), comparar el código con `diff -rq`. Si es igual, instalar el original.

## Planear un paseo por tu cuenta (Zen Travel, un efecto de cada repo, 2026-12-09)

- **Entrada propia para no tocar `Root.tsx`** mientras otras sesiones lo editan: `src/RootPaseo.tsx` + `src/index-paseo.ts`. Se renderiza con `npx remotion render src/index-paseo.ts Zen-Paseo …`. `scripts/cuadros.mjs` acepta ahora `ENTRY=src/index-paseo.ts` y `GL=angle` (para 3D).
- **Blender por código, sin abrir la ventana:** `blender.exe --background --python scripts/blender/aeropuerto.py -- <carpeta> 120 75` arma la escena (sala de espera, maleta, pantalla de salidas con CANCELADO que parpadea), guarda el `.blend` y renderiza con EEVEE. En la gráfica Intel del PC: unos 15 s por cuadro a 810×1440; 120 cuadros en ~30 min. Después `ffmpeg` lo pasa a MP4 escalado a 1080×1920.
  - Las ventanas no pueden ser paneles que brillan: tapan las luces de afuera. Se dejan abiertas, con el cielo del «mundo» y luces pequeñas detrás.
  - Con AgX, una emisión roja muy fuerte se ve rosada: el rojo va con fuerza baja (7).
  - **Un video no se puede congelar** con `OffthreadVideo` (`startFrom`/`endAt` de un cuadro da negro después): para el cuadro quieto se usa el último PNG como imagen.
- **Rapier:** la simulación se calcula una vez desde el cuadro 0 con paso de 1/30 s y se guarda la posición de cada cuerpo por cuadro (`src/marathon/paseo/fisica.tsx`). `RAPIER.init()` es asíncrono: se espera con `delayRender`. Así dos planos con cámaras distintas muestran la misma caída. **En vertical la mesa no cabe** con la cámara a 9 unidades: hizo falta alejarla a ~15.
- **PixelFX:** `src/marathon/paseo/pixel.tsx` reproduce el efecto desde su cuadro 0 hasta el actual. La fuente de pixelfx no tiene «¡»: el «ZAS» va sin signos.
- **Estilo de Lemo Opuscar sin su programa:** se leyó `styles/transit-map/STYLE.md` y se rehízo en SVG dentro de Remotion (papel con ruido, líneas a 0/45/90°, punta que dibuja con halo, cámara con `rotateX` en perspectiva, desenfoque arriba y abajo con `backdropFilter`). Los nombres de estación necesitan ~0,6 G para leerse en el celular.
- **Duración:** 1.531 caracteres de voz (12 escenas) → **1:33** con el regalo quieto y el aire final.

## No todos los SSD son iguales: ¿cuál soporta tu placa? (TanoSoft, prompt maestro, 2026-12-10)

- **Las fotos del usuario cargan el video:** KC3000 (NVMe), MX500 (M.2 SATA), WD Green (SATA 2,5″) y un PNY en una board MSI. La de PNY traía la marca de agua de otra página abajo a la derecha: se recortó con PIL (`crop((0,0,1919,975))`) antes de usarla.
- **Un color por tipo en todo el video** (SATA 2,5″ verde, M.2 SATA ámbar, NVMe cian): así la comparación se entiende sin leer.
- **Zoom a un punto exacto de una foto:** `CropZoom` en `src/tanosoft/serie/ssdPlaca.tsx` agranda la foto y la mueve para que el punto (x %, y %) quede en el centro de la ventana. Escalar con `transform-origin` deja el punto pegado al borde. Las muescas se midieron con un recorte con cuadrícula (PIL) antes de poner los aros: MX500 en (65 %, 15 %) y (86 %, 37 %), KC3000 en (89 %, 37 %).
- **Ficha técnica sin inventar datos:** se dibuja una ficha con el sello «EJEMPLO» y la voz dice «en varias placas» o «la mayoría». Lo que varía según el modelo nunca se presenta como regla.
- **Información del sistema** (`msinfo32`) en español muestra «Fabricante de la placa base» y «Producto placa base». Se comprobó en el PC con `msinfo32 /report archivo.txt /categories +SystemSummary`. En portátiles puede salir un nombre interno (aquí `Godiva_RTU`).
- **La voz de Brian es lenta para textos técnicos:** 2.146 caracteres daban 2:25. Se recortó a ~1.700 y se regeneraron solo esas escenas (`npm run voz -- --video tanosoft-ssd-placa 3 4 6 7 10`).
- **Revisar con hojas de contacto:** `node scripts/cuadros.mjs … cada:45 0.3` y luego pegar 20 cuadros por hoja con PIL. Así salieron textos tapados por los subtítulos (todo lo importante va por encima de y ≈ 1450) y una regla que se salía de la pantalla.

## Intel explicado: números y letras de sus procesadores (TanoSoft, prompt maestro, 2026-12-10)

- **Fotos del modelo exacto:** en Wikimedia casi no hay fotos libres de los Intel recientes. Se usaron las que sí son del modelo que se nombra (i7-12700K de Eric Gaba, socket LGA1700, chip abierto del i9-13900K en CC0) y **los demás modelos se dibujan como chips 3D con su nombre exacto** (`Chip` en `src/tanosoft/serie/intel.tsx`, CSS 3D: placa verde con grosor y tapa plateada). Nunca la foto de otro modelo con el nombre cambiado.
- **Bajar de Wikimedia:** `Special:FilePath` a veces devuelve una página de error; funcionó la URL directa `upload.wikimedia.org/wikipedia/commons/x/xy/Archivo` y luego reducir con PIL (las originales eran de 15.000 px). El autor y la licencia salen de la API de Openverse (`creator`, `license`).
- **Siglas en la voz:** la voz lee «ka», «efe», «hache equis», «jáiper tréding»; el mapa `pantalla` las cambia en los subtítulos («catorce seiscientos ka» → 14600K). Las frases largas van antes que las letras sueltas en el mapa.
- **Duración:** 2.907 caracteres daban 3:01 a 1,2×. Se recortaron 4 escenas y se regeneraron solo esas → ~2:49 de voz, ~2:58 con regalo y aire.
- **Muñecos en fila en vertical:** con 4 muñecos la cámara a 7,6 los corta; a 10,5 con `x` ±1,65 y escala 0,72 caben. Las etiquetas de 4 columnas chocan con el ícono del regalo arriba a la derecha: mejor una cuadrícula 2×2 desde y ≈ 500.
- **Votación de ejemplo:** los conteos animados llevan el aviso «ejemplo · los votos reales van en los comentarios» para no inventar datos.

## ¡TANIX ha llegado! Lanzamiento de la mascota (TanoSoft, prompt maestro, 2026-12-10)

- **Recortar poses de una hoja sin redibujar:** el fondo blanco se quita con relleno desde los bordes (`scipy.ndimage.label` sobre los píxeles casi blancos que tocan el borde), así el blanco de dentro (ojos, cartel, taza) se queda. Cada figura grande es una pose; los adornos sueltos («?», bombillo, chispas) se asignan a la pose más cercana. Salen 23 PNG en `public/tanix/` (fuera de git).
- **Escala entera y `image-rendering: pixelated`:** TANIX se muestra a ×2 o ×3 de su tamaño en la hoja, nunca a tamaños intermedios, para que los píxeles sigan cuadrados. A ×4 tapaba los títulos.
- **Animar sin deformar:** respiración y rebote al hablar moviendo la pose entera por múltiplos de su píxel; los cambios de pose se tapan con la nube `spawn/poof` de PixelFX (a `speed` 3 para que no le cubra la cara).
- **PixelFX con texto en inglés:** `ui/level-up` («LEVEL UP!») y `ui/achievement` («ACHIEVEMENT UNLOCKED») escriben en inglés: no se usan. Sirvieron `scifi/warp-in` (con paleta vinotinto), `ui/confetti`, `ui/coin-collect`, `pickups/chest-open`, `pickups/power-star`, `status/confused` y `ui/exclamation`.
- **Foto que se vuelve píxeles:** un `<canvas>` del tamaño de la celda (de 600 a 28) dibuja la foto con `drawImage` y se agranda con `pixelated`; la imagen se carga con `delayRender`.
- **Marcas ajenas:** solo sus colores en dos bloques y el nombre escrito, sin logos (decisión del usuario).

## TANIX corriendo y hablando: rig cuadro por cuadro y boca sincronizada (TanoSoft, 2026-12-10)
- **Borde blanco del recorte:** la hoja trae un contorno gris claro por fuera de la línea negra. Se quita pelando hasta 4 veces los píxeles claros y poco saturados (mín. canal > 100, diferencia < 40) que tocan lo transparente. Los originales quedan en `public/tanix/orig/`.
- **Rig en código, no imágenes que se mueven:** la pose de pie se corta en cabeza, torso, brazos y piernas sobre el mismo lienzo (`public/tanix/rig/`) y cada cuadro se dibuja de nuevo en un canvas al tamaño del sprite con `imageSmoothingEnabled = false`, luego se amplía con `image-rendering: pixelated`. Así TANIX no cambia y el movimiento sale fluido a 30 cuadros.
- **Carrera de frente:** zancada de 16 cuadros; la pierna que sube se acorta (escala vertical), el cuerpo rebota dos veces por zancada, la cabeza va un poco atrasada, y el brazo que va adelante se acorta (escorzo). Rotar los brazos mucho de frente se ve raro: mejor poco giro + escorzo.
- **Boca:** se borra la sonrisa con la piel de la barbilla (`head-nomouth.png`) y se dibuja una elipse píxel a píxel con dientes y lengua. La apertura sale del volumen de la voz en cada cuadro (`scripts/boca.py`), no de un seno: así abre y cierra con las sílabas.
- **Ojo con repetir temas:** ya había un video de «¿Por qué le decimos bug?». Antes de escribir un texto, buscar el tema en `estilos.md`.

- **Versión 2 con poses (2026-12-11):** el rig de partes se vio poco fluido para el usuario. Funciona mejor cambiar de pose completa en palabras clave de la voz (tiempos de `boca-*.json`) con un rebote al entrar y un balanceo según el volumen. Para movimiento real (manos, boca) hace falta IA de video: Higgsfield Wan 2.7 (1,5 créditos/s) o Wan2.2-S2V gratis en Hugging Face (fila larga; en este PC sin NVIDIA no corre local).

## Presentación oficial de TANIX (TanoSoft, prompt maestro, 2026-12-11)
- **Silueta que se llena por partes:** la misma pose tres veces encima: negra (`filter: brightness(0)`), luego la de color recortada con `clip-path: inset(21% 0 70% 0)` para que solo brillen las gafas, luego `inset(0 0 25% 0)` para la camisa, y al final completa. El rayo de PixelFX va detrás de TANIX y más pequeño, o tapa la revelación.
- **Poses con la voz:** la lista `CUES` (palabra → pose) se busca en orden en `boca-*.json`, así la misma palabra repetida («¡Soy», «Y») cae en el lugar correcto.
- **Un mundo por idea:** cuando la voz enumera (curiosidades, computadores, programación, tecnología), un corte por palabra con su color, título e ícono de píxeles queda más dinámico que un solo fondo.
- **Burbujas de comentarios:** con el personaje grande, ponerlas a los lados (`x` 300 y 790, ancho ~480) y debajo del título, o se montan.

## Publicidad Ricoh C125 MF (EdayCopy, prompt del usuario, 2026-12-11)
- **Sin mascota:** el prompt pedía al colibrí animado con lip sync; sin créditos de Higgsfield el usuario prefirió quitarlo. El video se sostiene con fotos oficiales + animación encima.
- **Fotos oficiales de Ricoh (pfu-us.ricoh.com):** el sitio responde 403 a `curl`. Se bajaron desde el navegador integrado con `fetch` en la misma página, empaquetadas en un `.tar` armado en JavaScript (una sola descarga que el usuario guarda) y luego `tar -xf` en `public/maquinas/c125/` (fuera de git).
- **Fotos de estudio con fondo gris (#F2F2F2):** `mix-blend-mode: multiply` + `brightness(1.07) contrast(1.06)` + una máscara radial (`WebkitMaskImage`) para que no se vea el rectángulo gris sobre los degradados. Son 4:3: la caja del componente `Product` es `w × 0,75w`.
- **Datos que no cuadran entre fuentes:** la página web dice «alimentador de 35 hojas que voltea el original», la ficha técnica más nueva (V1, 2026-04-14) dice «SPDF de 50 hojas, una pasada». Cuando dos fuentes oficiales chocan, la voz no da número y dice solo lo que ambas confirman (copia y escanea las dos caras sola).
- **Tarjeta de contacto al final:** dentro del último plano de `makeSerieVideo` el tiempo se estira con `END_HOLD`, así que calcularla desde las palabras la dejaba fuera. Va mejor como `<Sequence from={total - 100}>` encima de todo.
- **Marca de agua:** logo a 100 px arriba a la derecha (top 40) para que no choque con los títulos 3D que empiezan en y ≈ 200.

## Ricoh M 320F (EdayCopy, 2026-12-17)
- Mismo arranque que le gustó al usuario: "Te presento la [máquina] y sus características". Guion y fuentes en `zentravelmed-video/GUION-EDAYCOPY-M320.md`.
- Fotos oficiales de Ricoh: la página de EE. UU. trae PNG transparentes (`images.salsify.com/...eqp-m-320f-10.png`, 508×524) y la de Latinoamérica una vista de arriba del panel de 1008×546 (`media-library/m-320f-...-2.jpg`). Esa vista sirve para acercarse a la pantalla, el teclado y el punto NFC: se dibuja con `mixBlendMode: multiply` sobre fondo claro para que el blanco desaparezca.
- Medir el panel con una cuadrícula roja/azul cada 50 px antes de poner aros y dedos; la clave (2-5-8-0 + tecla verde) cayó justo sobre las teclas reales.
- En los acercamientos al panel los títulos quedan sobre plástico negro: van en una placa blanca (`PlateTitle`), no como texto suelto.
- Una frase del mapa `pantalla` se vuelve UNA palabra ("siete segundos" → "7 segundos", "4 en 1"): `wordIn` debe buscar la palabra completa, no "7".
- Un corte en "y" o "de" puede caer en una palabra anterior ("blanco y negro", "app de Ricoh"): cortar en una palabra única ("mitad") y anclar `wordIn` desde una que salga una sola vez ("fábrica").
- Premio a la mitad que no es un botón: la impresión bloqueada ("un truco para que nadie vea lo que imprimes") funciona bien como promesa.

## Kyocera ECOSYS MA4500 (EdayCopy, 2026-12-16)
- Pedido corto ("entra de una vez diciendo te presento…"): la primera frase de la voz ES el título; el gancho es la foto real de cerca + el nombre. La promesa del premio va en la misma escena ("en la mitad te muestro un botón…").
- Kyocera EE. UU. tiene ficha técnica **en español** (`KDA_..._ES_pdf.download.pdf`): se descarga con curl y se lee con pypdf. Las fotos de la galería salen del HTML de la página (`/adobe/dynamicmedia/deliver/...png`); la portada del PDF trae una foto de cerca grande con fondo transparente, ideal para hacer zoom a cada parte (componente `Zoom` con coordenadas de la foto).
- Premio a la mitad con un botón REAL del panel ("ID Card Copy") encerrado en la foto oficial del panel: se demuestra sin inventar nada.
- Velocidad creíble: hojas saliendo a ritmo real (47/min = una cada ~38 fotogramas) con cronómetro.
- `backface-visibility` no sirvió en el render: para voltear una hoja, escalar en X con cos(ángulo) y cambiar el número a los 90°.
- En el borrador, todo lo que estaba por debajo de y≈1400 quedó tapado por los subtítulos: dejar textos y llamadas arriba de 1400.

## Ricoh IM C4500 y MP C4000 (EdayCopy, prompt del usuario, 2026-12-16)
- **Confirmar el modelo antes de producir:** el afiche del cliente decía «IM C4000», que no existe a color (solo la IM 4000 en blanco y negro y la vieja MP C4000). Se le preguntó al usuario y era la MP C4000. Un afiche hecho con IA no sirve para identificar modelos.
- **Fotos de Ricoh sin bloqueo:** las páginas de ricoh-usa.com cargan las fotos desde `images.salsify.com`, que sí responde a `curl`. Para modelos viejos (MP C4000) la página latina solo trae un ícono: las fotos reales salen del folleto oficial en PDF con `pypdf` (`page.images`), y el mismo PDF da las especificaciones con `extract_text()`.
- **Fotos de folleto con mucho blanco:** recortarlas con PIL (`ImageChops.difference` contra blanco + `getbbox`) antes de usarlas, o la máquina sale diminuta en la caja.
- **Texto sobre fondos claros:** el estilo `big()` blanco con contorno se pierde en fondos claros; en esas escenas usar azul oscuro.
- **Nada debajo de y ≈ 1500:** ahí van los subtítulos; títulos, flechas y etiquetas arriba de esa línea.
- **Comparar velocidades con el mismo reloj:** las dos pilas de hojas arrancan en el mismo cuadro y crecen según sus ppm; si cada una arranca cuando la voz la nombra, la lenta parece la rápida.
- **Colibrí animado sin alterar el logo:** el logo HD se parte en dos PNG (colibrí y resto, `public/edaycopy-colibri/`); el colibrí vuela y termina exactamente en su posición, así que el último cuadro es el logo original.

## La guerra que cambió el mundo: Primera Guerra Mundial (Zen Travel, prompt maestro, 2026-12-11)
- **Mapas históricos reales, no dibujados a mano:** las fronteras de 1914 y 1920 salen de `historical-basemaps` (A. Ourednik, GPL-3.0, `geojson/world_1914.geojson` y `world_1920.geojson` en GitHub). Se recortan a Europa y se redondean a 2 decimales con Python → `src/marathon/primera-guerra-mapas.json` (~385 KB) y se proyectan con `d3-geo` (`geoMercator`, escala 1250 centrada en 16° E, 51° N para que Europa quepa en vertical). Crédito del mapa en pantalla.
- **Componente `MapaEuropa`:** las fronteras se dibujan solas con `pathLength={1}` + `strokeDasharray`; cada país se pinta cuando la voz lo nombra (`wordAt(escena, palabraDeInicio, palabra)` saca el cuadro desde los tiempos de ElevenLabs); `fadeGrey` apaga a Rusia cuando sale; `morph` cruza 1914 → 1920; `labels` con `strike` tachan los imperios que caen.
- **Ojo con los mapas de bandos:** el mapa «Europe, 1914» de West Point pinta Italia, Rumania, Grecia y Portugal como Aliados y Bulgaria como Central, pero en 1914 eran neutrales. En el video cada país se pinta con su año de entrada (otomanos 1914, Bulgaria 1915).
- **Fotos de Wikimedia sin bloquear la API:** la búsqueda (`generator=search`, `gsrnamespace=6`) devuelve 429 si se hacen muchas seguidas: pausa de 2 s entre llamadas y reintentos con espera creciente. `iiurlwidth=1400` baja una miniatura liviana y `extmetadata` trae autor y licencia para el crédito. Con `python -I` no sirve `PYTHONIOENCODING`: usar `sys.stdout.reconfigure(encoding="utf-8")`.
- **Fotos anchas en vertical (`Ancha`):** la misma foto, desenfocada y oscura, de fondo, y la foto nítida en una franja de 760 px. Las fichas de archivo (NARA, foto con dedicatoria) se recortan con PIL a la foto.
- **Curiosidad que se cierra sola:** el atentado de Sarajevo y el Tratado de Versalles caen el mismo 28 de junio, con 5 años de diferencia. Se siembra en el gancho («fíjate en una fecha») y se paga con dos hojas de calendario.
- **Look de documental sin señales de IA:** grano con `feTurbulence` (semilla que cambia cada cuadro), rayas de película cada ~1,5 s, barras negras, sepia y letreros de máquina de escribir; nada de « · » en los títulos.

## TANIX y el código desordenado: ¿por qué nació la POO? (TanoSoft, prompt maestro, 2026-12-11)
- **Planos atados a palabras:** un objeto `T` con `cue("palabra")` que busca en orden en `boca-*.json` da el cuadro de cada corte; la lista `SHOTS` ({from, draw}) arma ~22 planos y las poses van en otra lista con los mismos tiempos. Cambiar la voz solo exige volver a correr `boca.py`.
- **Notificación al inicio:** se arrancó la voz en 5 s (`boca.py NOMBRE 1.2 5.0 0.4`) para que el mensaje holográfico de la tienda se lea antes de que TANIX hable.
- **Ficha que se llena con la voz:** cada atributo/método de «CLASE: PRODUCTO» pasa de 15 % a 100 % de opacidad cuando la voz lo dice; se entiende mejor que mostrarlo todo de una.
- **Wikimedia limita descargas:** tras unas pocas seguidas devuelve una página de error (HTML, no imagen) incluso en `/thumb/`. Revisar con `file` que sea imagen; StockSnap (CC0) descarga sin límite y sirve para productos y escritorios.
- **Títulos con el personaje a la derecha:** alinearlos a la izquierda (`align="left"`) y mover a TANIX a x ≈ 880, o la cabeza tapa el texto.
- **Fuente de código:** `src/fonts` no exporta `mono`; cargar `@remotion/google-fonts/JetBrainsMono` en el archivo.
- **Gancho agregado después (pedido del usuario):** la primera versión abría con 5 s de notificación sin voz y la gente se iba. Para meter una escena de voz al inicio sin regenerar las demás: renombrar `escena-N.mp3` a `escena-(N+1).mp3` de la última a la primera, insertar la escena en `voz-*.json` y un `null`/`[]` al inicio de `seconds`/`words` del manifiesto, y correr `npm run voz -- --video NOMBRE 1` (solo cobra esa escena). Luego `boca.py` con inicio 0.2 s.

## React.js, Next.js y la evolución del desarrollo web (TanoSoft, prompt maestro, 2026-12-11)
- **Primer episodio con el método de enseñanza + plastilina:** la historia (el menú copiado en 20 páginas) es el hilo. El mismo componente `Pages` sale tres veces: copiado, el error (1 de 20 corregida y las otras en rojo) y la solución (`<Menu />` las pone verdes una tras otra). Así el problema y la solución se ven iguales y se entiende sin palabras.
- **Plastilina sin 3D:** bloques con `radial-gradient` de brillo + `box-shadow` interior oscuro abajo y claro arriba + sombra dura. La casa se arma por estados ligados a palabras (`paredes`, `puerta`, `colores`, `abrir`, `luz`) y se parte en 4 planos con TANIX a izquierda o derecha, para que siga habiendo cortes.
- **La voz se pasó de largo:** 2.539 caracteres dieron 2:43 a 1,2. Se reescribieron solo las 3 escenas más largas (`npm run voz -- --video NOMBRE 2 5 6`) y se subió a 1,25 → 2:17 de voz. Para 110–130 s, apuntar a ~1.900 caracteres desde el guion.
- **StockSnap rechaza el `curl` sin agente:** con `-A "Mozilla/5.0 (...)"` descarga bien. Revisar siempre con `file` o PIL que sea imagen.
- **Marcas ajenas:** HTML, CSS, JavaScript, React y Next.js salen como palabra en su color, sin logos.

## Video de bienvenida para la web (TanoSoft, horizontal, 2026-12-11)
- **16:9 con el mismo kit de TANIX:** la composición es 1920×1080. TANIX va fijo a la izquierda (x 420, pies en y 1000, escala 2,4) y el contenido empieza en x 760. Los subtítulos bajan a top 965, letra 50, con margen de 300 px. Cuando TANIX levanta los brazos (pose 15) tapa el texto en x 760: correr ese título 90 px.
- **Datos de la web, no de memoria:** antes de escribir se leyó tanosoft.onrender.com (servicios, flujo n8n Inicio → Filtro → Datos → Enviar, planes y proyectos). Los precios se dejaron fuera porque cambian y el video vive en la misma página.
- **Para una web, el llamado es local:** «escríbenos desde el formulario de esta página», con una flecha, en lugar de «síguenos».

## La historia de Kola Román (Zen Travel, prompt maestro, 2026-12-11)
- **Verificar antes de grabar cambió medio guion:** del prompt no se sostenían el naufragio de 1834, la farmacia de 1835, Carlos Román en 1882, «1934» con «Luis Carlos Carrillo Cuadro», Coca-Cola en 1940 ni FEMSA comprando la «Embotelladora Román» en 1967. Quedaron: «años treinta» (Wikipedia dice 1936 y Saveur 1934), Coca-Cola desde 1927 y la licencia de 1982. Cuando dos fuentes no coinciden en el año, se dice la década.
- **Curiosidad sembrada y pagada:** «hay un apellido ligado al himno nacional… ya vas a ver» en el segundo 8, y se paga al final con Soledad Román y Rafael Núñez (retratos de dominio público en Commons).
- **Producto sin foto libre:** no hay foto CC de la botella, así que se dibujó una botella genérica en SVG (vidrio, líquido rubí con burbujas, tapa que salta) con la etiqueta solo con el nombre, sin copiar el diseño de la marca, y marcada «ILUSTRACIÓN». Las fotos de referencia (botica de Heidelberg, sifón del museo de Praga) llevan su letrero para no pasar por fotos de la Botica Román.
- **Dato que solo dice una fuente:** «la marca sigue siendo de la familia» sale con asterisco en pantalla: «* según la familia Román (Los Informantes, Caracol)».
- **Descargas de Commons sin 429:** `Special:FilePath/NOMBRE?width=1600` con 8 s entre fotos y reintento a los 15 s; las de Flickr se bajan directo. Openverse (`license_type=commercial,modification`) sirve para buscar sin tocar la API de Wikimedia.
- **Duración:** 2.032 caracteres a velocidad 1,2 dieron 1:45 de voz (~1:52 con el aire), dentro de los 100–120 s del prompt.

## El color que hace dar clic: primario, secundario y acento (TanoSoft, pedido del usuario, 2026-12-13)
- **Regla nueva: muy explicativo visualmente.** Cada frase tiene algo que la demuestra: un solo componente `Page` (la página de la panadería) recibe los colores por props y sale en 8 planos: todo vinotinto, armándose, con el recorrido del ojo, con cada zona 60/30/10 marcada, cambiando de color cuando cambia el CSS, con el botón sobre beige y sobre vinotinto. Ver la misma página cambiar enseña más que mostrar páginas distintas.
- **Recorrido del ojo (`Gaze`):** un punto que se mueve con easing entre puntos y deja manchas tipo mapa de calor; sirve para «entraba, miraba y se iba» y para que el ojo salte a la bolita dorada.
- **Error de TANIX con un número comprobable:** el contraste se calculó con la fórmula de WCAG (luminancia relativa): dorado #F2B705 sobre beige = 1,34 : 1, sobre vinotinto = 5,96 : 1; mínimo para componentes 3 : 1 (WCAG 2.1, 1.4.11). El medidor anima el número y marca el mínimo.
- **Transición propia del tema:** en lugar del glitch, un barrido de tres franjas con los colores de la paleta en proporción 60/30/10 (`Wipe`).
- **Mini páginas como los reels del usuario:** fichas de color con nombre y HEX al lado de una página pequeña que usa esa paleta; las paletas salen de las referencias que mandó.
- **Acercamiento a un elemento de un componente escalado:** con `transformOrigin: 0 0`, para centrar el punto (px, py) del componente en (cx, cy) de la pantalla: `x = cx − px·s`, `y = cy − py·s`. El primer intento apuntó a los panes en vez del botón.
- **Duración:** 2.396 caracteres a 1,25 dieron 2:25 de voz (2:29 con el aire).

## Python vs JavaScript línea por línea (TanoSoft, pedido del usuario, 2026-12-13)
- **Probar antes de grabar:** cada fragmento se corrió con `python -I` y `node` en el scratchpad; los errores en pantalla (`IndentationError: expected an indented block after function definition on line 1`, `unexpected indent`, `SyntaxError: expected ':'`, `TypeError: can only concatenate str (not "int") to str`) son copiados de la salida.
- **Corregir la idea del pedido con cuidado:** «en Python no se pueden dejar espacios» se convirtió en «los espacios del inicio son las llaves de Python»: es lo correcto y además da la sorpresa del video.
- **JetBrains Mono une los signos:** `==` y `===` salen como un solo símbolo largo (ligaduras). En un video para principiantes confunde: `fontVariantLigatures: "none"` y `fontFeatureSettings: '"calt" 0, "liga" 0'` en el componente de la línea de código.
- **Espacios visibles:** en las líneas con sangría se dibujan los espacios como `·` amarillos encima del código (`dots` en `Editor`); así «4 espacios = { }» se entiende sin palabras.
- **Tecla con un signo pequeño:** la comilla invertida casi no se ve en la tecla aunque la letra sea grande; lo que la explica es el código con `${nombre}` resaltado debajo.
- **Duración:** 2.535 caracteres a 1,25 dieron 2:32 de voz.

## Respondo sus comentarios: WooCommerce y Angular (TanoSoft, pedido del usuario, 2026-12-13)
- **Formato de respuesta a comentarios:** la tarjeta del comentario (avatar gris, @usuario, texto tal cual con su ortografía, «Responder») abre cada parte y resalta en amarillo la frase que se va a explicar (`hl`, que cambia con la voz: «señales» → «Zoneless»). Al final se agradece con el @ y se invita a comentar: «tu comentario puede ser el próximo».
- **Darles la razón y sumar algo:** en vez de discutir, cada comentario se confirma y se le agrega un dato que casi nadie sabe (la caché del carrito en WooCommerce; Angular 21 sin Zone.js por defecto).
- **Señales con una hoja de Excel:** cambiar A1 y que solo B1 y C1 se enciendan en verde es la forma más rápida de ver la reactividad fina; luego el mismo efecto con `signal`/`computed` y cajas que pasan de 0/0 a 5/10.
- **El ««» rompe el mapa `pantalla`:** «Anyular» entre comillas latinas quedó como «Anyular en los subtítulos, porque la palabra empieza por «. Se corrigió reemplazando el texto en `boca-*.json` y `voiceover-*.json`. Mejor no pegar comillas a una palabra fonética.
- **Letras pixeladas y números:** en Pixelify Sans el 2 parece un 8 a tamaño mediano; los nombres de usuario van en la letra normal (DM Sans).
- **Duración:** 2.049 caracteres a 1,25 dieron 2:02 de voz.

## Por qué la letra también vende (TanoSoft, pedido del usuario, 2026-12-13)
- **Usar las fuentes de verdad:** cada familia se muestra escrita en su propia letra (Playfair, Montserrat, Great Vibes…), cargada con `@remotion/google-fonts`. Así el video enseña lo que dice.
- **Comic Sans no está en Google Fonts:** usar `"Comic Sans MS", Comic Neue` como respaldo. Comic Neue solo admite `subsets: ["latin"]`; con `latin-ext` falla el chequeo de tipos.
- **Demostraciones que funcionaron:** «peligro» redondo frente a afilado; el mismo botón en el computador y en el celular con desenfoque; dos líneas de CSS que cambian la página en vivo; el globo del perro que pasa de Times a Comic Sans.
- **Transición nueva:** una «A» gigante en otra fuente en cada corte. Es barata y va con el tema.
- **Silueta sobre fondo oscuro:** `brightness(0)` deja el emoji negro e invisible; se usa `brightness(0) invert(1)`.
- **Marcar partes de una letra con círculos es frágil:** no se sabe dónde quedan los remates. Funcionó mejor hacer parpadear toda la letra en rojo.
- **Duración:** 2.638 caracteres a velocidad 1,25 dieron 2:38 de voz.

## ¿Qué le pasa a tu cuerpo cuando vuelas? (Zen Travel, pedido del usuario, 2026-12-14)
- **Que se entienda sin voz:** el oído es un corte dibujado en SVG (canal, tímpano, cámara de aire, huesecillos, cóclea y trompa de Eustaquio hasta la garganta) con un solo componente `Ear` y 5 perillas: `bulge` (tímpano hundido), `press` (cuántas moléculas de aire hay afuera), `open` (trompa abierta), `flow` (aire que sube por la trompa) y `pain` (pulso rojo). Cada plano solo cambia esas perillas y la cámara (`EarCam`, zoom a un punto), así la historia (baja el avión → se hunde → duele → tragas → vuelve) se ve en pantalla.
- **Zoom de foto a dibujo:** la foto de la cabina escala ×9 hacia la cabeza de un pasajero y, mientras se acerca, el corte del oído entra desenfocado y crece. Se siente como «entrar» al oído.
- **Demostraciones caseras:** el paquete de papas inflado (suelo vs. avión) explica la expansión de gases mejor que una cifra; las perillas de volumen explican «se apaga el sabor»; el higrómetro y la pierna con glóbulos que corren más rápido cuando el tobillo bombea.
- **Datos:** la FAA limita la presión de cabina a la de 8.000 pies (2.438 m), de ahí «casi como estar en Bogotá» (2.640 m). El «30 % menos sabor» del estudio de Lufthansa no se halló en la fuente original: la voz dice solo «sientes menos». «Un tercio más» sale de la ley de Boyle (101 → 75 kPa).
- **Número de la lista:** el círculo lima de Zen (`ZenNum`) se estaciona arriba a la izquierda en y 175 y tamaño 100; más abajo tapaba los títulos.

## Angular: una tarjeta, 50 productos (TanoSoft, pedido del usuario, 2026-12-14)
- **Compilar el código del video de verdad:** en el scratchpad, `npm i @angular/core@22 @angular/common@22 @angular/compiler@22 @angular/compiler-cli@22 @angular/platform-browser@22 rxjs typescript` y `node node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js -p tsconfig.json`. El tsconfig necesita `rootDir` con el TypeScript nuevo. Así el error NG8001 que sale en pantalla es el texto exacto del compilador.
- **No repetir el tema anterior:** las señales ya se vieron en el video de comentarios, así que este se centró en componentes y símbolos.
- **El mismo objeto en todo el video:** la tarjeta de producto (`ProductCard`) es el sello, la web, el código, el error y el final. Ayuda a seguir la historia sin explicar de nuevo.
- **Mapa `pantalla`:** las frases con espacio también sirven (`"app producto": "app-producto"`, `"ache te eme ele": "HTML"`). Hay que agregar variantes con coma y punto.
- **Símbolos en cajas:** `{{ }}` se partía en dos líneas; se arregló con `whiteSpace: "nowrap"` y letra más pequeña. Los símbolos van en letra mono, nunca en la pixelada.
- **Duración:** 2.662 caracteres a velocidad 1,25 dieron 2:41 de voz.

- **Gancho rehecho (2026-12-15):** el primer gancho, «escribí la misma tarjeta 50 veces», no decía de qué trataba el video. Ahora abre preguntando «¿Qué es Angular y para qué sirve?». Como el gancho promete explicar qué es, se regeneró también la escena 3 para que lo defina. Regla: si el gancho hace una pregunta, el video tiene que responderla en voz.

## Windows vs Linux (TanoSoft, pedido del usuario, 2026-12-14)
- **El mejor gancho fue un error real de programador:** «en mi PC funciona y en internet no». Pasa por las mayúsculas (`Logo.png` frente a `logo.png`). Se probó la parte de Windows en este PC con Python.
- **Comparaciones lado a lado:** dos terminales (`dir`/`ls`, `cls`/`clear`) y dos navegadores (✔ frente a ✘ 404). Se entienden sin explicación.
- **Marcas sin logo:** Windows y Linux salen solo con nombre y colores. El pingüino es un emoji, no el dibujo oficial de Tux.
- **Números que cambian mucho:** las cifras de escritorio de StatCounter de 2026 saltan de un mes a otro, así que se dijo «la mayoría» sin porcentaje. Solo se dieron números estables: 500 de 500 supercomputadores y casi 9 de cada 10 páginas web.
- **Mapa `pantalla` con frases que se cruzan:** «ce ele ese,» quedó como «ce ls,» porque la frase «ele ese» se aplicó primero. «clir.» y «Línus Tórvalds,» no se mapearon. Se corrigieron a mano en `boca-*.json` y `voiceover-*.json`; una palabra vacía `""` sirve para borrar una. Los subtítulos filtran las palabras vacías.
- **Duración:** 3.018 caracteres a velocidad 1,25 dieron 3:04 de voz. Es el más largo de la serie: para el próximo, no pasar de unos 2.600 caracteres.

- **Corrección del usuario (2026-12-15): el gancho debe preguntar el tema tal cual.** La historia de la mayúscula sola no bastaba. Ahora abre con «¿Windows o Linux? ¿Cuál es la diferencia, cuál escoger y qué te brinda Linux?» y la historia queda como ejemplo. En un video «A vs B», las primeras palabras son las preguntas que la gente busca.
- **Rehacer solo unas escenas:** `npm run voz -- --video NOMBRE 1 11` cobra solo esas escenas (590 caracteres). Para meter una escena en medio, primero se corren los mp3 (`escena-11` → `escena-12`…) y las listas `seconds` y `words` del voiceover; después se vuelve a correr `boca.py`. Las correcciones a mano de los subtítulos se conservan.

## El muro que se abrió por un error: caída del Muro de Berlín (Zen Travel, pedido del usuario, 2026-12-14)

- **Segundo video de historia con la misma receta** que la Primera Guerra (`muroBerlin.tsx` copia Archivo, Ancha, Maquina, Titulo, Sello y Marca). Para no repetir el look, el pasado va con tinte frío azul gris en vez de sepia: cambia todo el ambiente con una sola capa.
- **Mapas de 1960 y 1994** de historical-basemaps: traen «West Germany», «East Germany» y «Germany», pero **no Berlín Occidental**. Lo dibujé como un anillo aproximado de unos 20 puntos lon/lat (frontera real del muro: Bornholmer, Bernauer, Reichstag, Checkpoint Charlie, Treptow, Rudow, Potsdam…) y lo dije en el crédito («trazo aproximado»). A escala 50.000–90.000 los polígonos del país cubren toda la pantalla y sirven de fondo.
- **Mostrar cada idea** (regla del 13-12): la fuga es un contador con muñequitos que cruzan de rojo a azul; «familias separadas por una calle» es una calle dibujada con una cerca que cae con rebote; la apertura es una talanquera que se levanta; los martillazos son la foto real que tiembla y suelta trocitos; «hoy se cruza a pie» es un antes/después con cortina.
- **Marcas de corte**: «el» y «y» aparecen muchas veces; usa palabras únicas («vocero», «tramo», «soldados») o una que solo aparezca después de la marca anterior.
- **Subtítulos**: todo texto por debajo de ~y 1250 choca con la caja de subtítulos (contadores, frases en máquina). Revisar la vista previa a escala 0.4 antes del render final lo detectó a tiempo.
- **Datos con matiz**: los 155 km son el muro de concreto, no el alambre de la primera noche; dos periodistas dicen haber hecho la pregunta a Schabowski, así que no se nombra a ninguno.

## La Segunda Guerra Mundial, resumida (Zen Travel, pedido del usuario, 2026-12-14)

- **Nueva estructura: gancho + bucle.** Justo después del gancho se anuncia lo que se llevan al final («tres lugares que hoy puedes visitar»), con 3 cartas boca abajo. A mitad del video vuelven en pequeño («antes de los tres lugares, un dato…») y al final se voltean (rotateY con `backfaceVisibility: hidden`) y queda una lista de 3 s para captura. Regla en INSTRUCCIONES.md (punto 2 de la estructura).
- **Mapas de guerra que se mueven:** `Mapa` usa `geoMercator().rotate([-lon, 0]).center([0, lat])` en vez de `center([lon, lat])`, así funciona también en el Pacífico (cruza el antimeridiano). Componentes nuevos: `Flechas` (curva cuadrática que se dibuja con punta) y `Puntos` (pin o estallido de batalla). Las flechas del Eje van en naranja: en rojo no se veían sobre los países ocupados.
- **historical-basemaps 1938/1945 del mundo entero** pesan ~1,5 MB cada uno: redondear a 2 decimales, quitar puntos repetidos e islas de menos de 0,15° deja los dos en 1,1 MB. Ojo: «Denmark» incluye Groenlandia (se quitó la parte al oeste de -15°) y en 1938 Austria ya está dentro de «Germany».
- **Subtítulos con años compuestos:** el mapa `pantalla` aplica la primera frase que coincide, así que «mil novecientos cuarenta» se comía «mil novecientos cuarenta y uno» → «1940 y uno». Ordenar las claves de la más larga a la más corta. Para no volver a pagar la voz, se corrigió el `voiceover-*.json` uniendo las palabras con un script.
- **Temas sensibles:** retrato de Hitler recortado por encima del brazalete (nada de esvásticas en pantalla); Holocausto con una vela y el número, sin fotos de víctimas; batallas como estallidos dibujados en el mapa.
- **Wikimedia ocupado:** la búsqueda devuelve `cirrussearch-too-busy-error` dentro de un 200 (no un 429). `cs.py` ahora reintenta con espera cuando ve ese error.

## Top 10 de los países más fiesteros (Zen Travel, pedido del usuario, 2026-12-15)

- **Rankings con cifras que no coinciden:** cada fuente cuenta los feriados distinto (Chile sale con 16, 19 o 20; Uruguay con 12, 15 o 21). Se fija UNA regla (feriados nacionales del calendario oficial del año) y se verifica país por país; las cifras dudosas se dejan fuera o se nombran como empate. El desempate se dice en voz (Colombia gana porque sus 19 son de ley).
- **Mapa que señala cada país (estilo B):** `Mapa` en `src/marathon/fiesteros.tsx` dibuja Latinoamérica con world-atlas 50m como papel (bordes blancos + sombra) sobre un `Desk`. `paint` pinta un país en un cuadro y `pins` le pone la etiqueta con el número. Los países ya contados se pasan acumulados (`C10…C2`), así el mapa se va llenando a medida que avanza el top.
- **Cuenta regresiva:** `Num` propio (`Puesto10`) que escribe «#7» y lo estaciona a la derecha DEBAJO de la nota del regalo (y=540); en la posición por defecto chocaban.
- **El #1 se guarda para el final:** el gancho muestra el mapa con «?» en cada país y un «#1?»; el 1 tiene un plano de redoble (mapa oscuro con un foco que se mueve) antes de pintar el país.
- **Fotos:** «Basílica de Chiquinquirá» en Commons trae sobre todo la de Maracaibo (Venezuela); revisar siempre la hoja de contacto antes de usar una foto de un lugar con nombre repetido.
- **Regalo útil para una agencia:** la lista de puentes del año siguiente, calculada con la Pascua y la Ley Emiliani y cotejada con dos fuentes.

## El país que más trabaja en el mundo (Zen Travel, pedido del usuario, 2026-12-15)

- **Datos de la OIT sin navegador:** `https://rplumber.ilo.org/data/indicator/?id=HOW_2EMP_SEX_NB_A&sex=SEX_T&timefrom=2023&type=label&format=.csv` baja un CSV con las horas reales por semana de todos los países. Las *estimaciones modeladas* (`HOW_2EMP_...`) cubren 187 países con el mismo método; la encuesta (`HOW_TEMP_...`) no trae a Japón ni a China. Al ordenar hay que quitar las regiones (Asia, income, World…). Ojo: la columna del indicador lleva comas, así que se lee con `csv`, no con `cut`.
- **Revisar los "vecinos":** antes de decir «el que más trabaja de Suramérica» se miró toda la lista: Guyana (43,3) supera a Colombia, así que la frase quedó «más que todos nuestros vecinos».
- **Congo:** hay dos. El del top es la República del Congo (Brazzaville); la RD del Congo tiene 35,9. En pantalla se aclara.
- **Fotos sin la API de Wikimedia:** la búsqueda de Commons devolvía vacío o 429. Openverse (`api.openverse.org/v1/images/?q=…&source=wikimedia`) da título, autor, licencia y URL; se baja la miniatura `.../thumb/X/XY/archivo/1280px-archivo` directo de upload.wikimedia.org.
- **Estilo C para Zen:** mapa del mundo plano (Mercator) que hace zoom a cada país (escala 165 → 1000–9000) y lo pinta de amarillo; para islas diminutas (Santo Tomé) hay que llegar a escala 9000 y poner un anillo.

## La Guerra Fría, resumida (Zen Travel, pedido del usuario, 2026-12-15)

- **Fotos cuando el buscador de Commons está «too busy»:** pedir las imágenes de los artículos de Wikipedia del tema (`en.wikipedia.org/w/api.php?action=query&prop=images&titles=Cuban Missile Crisis|Soviet submarine B-59|...`) da los nombres exactos de archivo; luego `dl.py` los baja con crédito. También sirve consultar varios títulos de una vez con `prop=imageinfo&titles=File:A|File:B` para saber cuáles existen.
- **Mapa de 1960** (historical-basemaps): trae «USSR», «East Germany», «West Germany», «Korea, Democratic People's Republic of»… Redondeado a 2 decimales y sin islas de menos de 0,15° quedó en 481 KB para el mundo entero.
- **`wordAt` con palabras repetidas:** si la palabra con la que empieza el plano («y») ya aparece antes en la escena, hay que pedir la ocurrencia correcta (`wordAt(i, "y", "200", 2)`); si no, la animación sale antes de tiempo.
- **Flechas que se frenan** (`stop: 0.42`) muestran «nunca se atacaron de frente» sin decir nada.

## ¿Qué es Node.js? (TanoSoft, pedido del usuario, 2026-12-15)
- **El gancho preguntó lo que la gente confunde:** «¿es un lenguaje? ¿un programa?». La respuesta, un sello rojo «NO», es una de las escenas más fuertes. Cada pregunta del gancho tiene su respuesta en voz: qué es, para qué sirve, Netflix y PayPal.
- **Plastilina para lo abstracto:** el *event loop* se explicó con dos cajeras de panadería, una que espera frente al horno y otra que da fichas. El reto (A, C, B) usa la misma imagen, así que se puede pensar sin saber programar.
- **El error se probó de verdad:** se corrió el servidor con y sin `res.end` y `curl` se quedó esperando (código 28). La escena del navegador cargando para siempre sale de esa prueba.
- **Dato con memoria, no con certeza:** lo de Flickr es un recuerdo de Ryan Dahl, por eso la voz dice «recuerda haber visto». npm no publica cifra oficial, así que se dijo «más de cuatro millones».
- **Transición nueva:** un anillo verde que se cierra y se abre, con una bolita de JavaScript dando la vuelta (el ciclo de eventos).
- **Animación de anagrama:** las letras N-O-D-E cambian de lugar en un arco hasta formar D-E-N-O. Sirve para cualquier dato de «mismas letras».

## ¿Qué es Express? (TanoSoft, pedido del usuario, 2026-12-15)
- **Serie con continuidad:** sigue la barbería del video de Node, y el final deja abierto el siguiente tema: si reinicias el servidor, las reservas se borran, así que el próximo video es la base de datos.
- **Plastilina de rutas:** un edificio con puertas. Sin Express, un portero corre llevando a cada visitante; con Express, los letreros `/turnos` y `/reservas` reparten solos. La transición son esas mismas puertas cerrándose.
- **El error y el reto salen de la misma prueba:** se corrieron tres servidores (con `express.json`, sin él y con él debajo de las rutas). El texto real del `TypeError` sale en pantalla.
- **Cifras de la fuente oficial:** las descargas se tomaron de la API de npm (`api.npmjs.org/downloads/point/last-week/express`), no de páginas de terceros, que dan desde 30 hasta 145 millones.
- **Curiosidad que no se pudo comprobar, descartada:** se decía en internet que TJ «no era una sola persona». No apareció fuente seria, así que se usó su carta de despedida (2014), que sí está documentada.
- **Subtítulos:** una palabra con signos (`¿Andefáind?`) o con coma (`Gou,`) no se cambió con el mapa `pantalla` y hubo que corregirla a mano en el voiceover. Desde ahora se agregan al mapa las palabras sin signos.
- **Reutilizar helpers:** `express.tsx` se armó tomando el encabezado y los helpers de `node.tsx` con un script, y solo se escribieron las escenas nuevas.

## Colombia y Corea del Sur (Zen Travel, 2026-12-16, primer video con el prompt maestro de retención)

- **Promesa a mitad del video hecha objeto:** un sobre cerrado «no abrir hasta el final» aparece a la mitad y se abre cuando llega lo prometido. Se entiende sin leer.
- **Dos recompensas distintas:** el bucle del inicio promete algo práctico (cómo viajar a Corea, lista para captura) y la promesa de la mitad promete la parte emocionante (2023). Así no se repite la misma promesa.
- **Wikimedia con límite (429):** tanto la API como upload.wikimedia.org cortan si se piden muchas fotos seguidas. Sirve buscar en Openverse (`source=wikimedia`), sacar el nombre del archivo de la URL (`r['url']`) y bajar con `dl.py` en tandas, quitando de la lista lo que ya no hace falta. Si sale un `.jpg` de 0 bytes, hay que borrarlo antes de hacer la hoja de contacto.
- **Bandera de Corea dibujada:** sin las 4 barras negras (trigramas) se confunde con la de Japón.
- **Emojis de bandera** (🇨🇴) en Windows salen como letras «CO»: mejor dibujarlas con divs.
- **Créditos fijos en el código:** no importar el `creditos.json` de `public/`, porque esa carpeta no va al repo.

## ¿Cómo leer el nombre de una RTX? (TanoSoft, pedido del usuario, 2026-12-16)
- **Primero con «animaciones que enseñan»:** cada idea tiene un color fijo en todo el video (año en azul, talla en naranja, letras en verde, trampa en rojo). El nombre «RTX 40 70» se apaga y solo se enciende la parte que la voz explica en ese momento (`NamePlate` con `lit`).
- **Plastilina que sirve de verdad:** camisetas con etiqueta (año de la colección y talla) explican por qué una tarjeta nueva de gama baja no le gana a una vieja de gama alta. La misma camiseta vuelve en el error, en la venta («a tu medida») y en el reto.
- **Menos cortes en las explicaciones:** unas 32 tomas en 2:57, en promedio una cada ~5 s. El ritmo lo dan las piezas que aparecen con cada palabra (la línea de tiempo, la escalera de tallas, los rayos de luz que se dibujan). El gancho sí corta cada ~3 s.
- **Revisar cuándo aparece cada etiqueta, no solo la toma:** en la primera revisión, la etiqueta «talla» se veía apenas 0,3 s antes del corte. Se movió el corte, y las tomas que arrancaban vacías ahora muestran su primer elemento en cuanto empiezan.
- **Simular los `cue` antes de renderizar:** un script de Python recorre las palabras del voiceover con la misma regla de `cue` y muestra dónde cae cada una. Así se detectó que «¿4060,» empieza con «¿» y por eso no la encontraba `cue("4060")`.
- **Recompensa a mitad (prompt maestro):** la trampa del portátil se anuncia en el minuto 1:20 y se entrega en el 1:47. La pregunta de comentarios es concreta: «¿qué tarjeta tienes tú? Te digo su año y su talla».
- **Datos sin fuente oficial, fuera:** no se dijo qué significan las siglas RTX ni que «Ti» venga de titanio, porque ninguna fuente lo confirma. Las cifras de rendimiento salen con su fuente en pantalla.

## ¿Por qué en Colombia no hay estaciones? (Zen Travel, 2026-12-16, estilo A)

- **Globo 3D con países reales:** pintar `world-atlas` con `geoPath(geoEquirectangular(), ctx)` en un `<canvas>` de 2048×1024 y usarlo como `THREE.CanvasTexture` (con `colorSpace = SRGBColorSpace`) sobre una esfera. Con `rotation.y = 0` queda de frente la longitud −90°; Colombia queda de frente con `spin ≈ −0.28`.
- **Video vertical y 3D:** el ancho visible es la mitad del alto. Las órbitas van como elipses estiradas en z (`scale={[2.5, 1, 3.3]}`) y con la cámara baja; si se hacen circulares, la Tierra se sale de la pantalla.
- **Brillo del sol:** `AdditiveBlending` sobre el canvas transparente de ThreeCanvas sale como un anillo café. Hay que usar esferas normales semitransparentes.
- **Luz de puntos en three 0.187:** `pointLight` necesita `decay={0}` para alumbrar a distancia.
- **Cortes del gancho:** con 5 cortes en 4 segundos, las transiciones se comen los planos y sale un cuadro vacío. Va mejor un collage donde las fotos caen con cada palabra.
- **Muñequitos con título encima:** `look` con y ≈ 1.75 baja al muñeco en el cuadro para que el título no le tape la cabeza.
- **Duración del día:** se calcula con la declinación solar y la refracción (−0,833°) para tener la cifra exacta de cualquier ciudad.

## ¿Por qué se cayeron Tigo y Movistar? (TanoSoft, noticia del día, 2026-12-17)
- **Noticia en curso = decir la fecha de corte:** la voz dice «hasta hoy, 17 de diciembre» y separa lo confirmado (fechas, CRC, compensación) de lo preliminar («fuentes de la empresa», sello «causa oficial: pendiente»). En pantalla, «versión preliminar» y «según Tigo».
- **Plastilina para redes:** dos pueblos con carretera propia que pasan a compartir una sola carretera explican por qué una falla tumba a las dos marcas. El mismo dibujo (`Roads` con `m` de 0 a 1 y `blocked`) sirve para el antes, la fusión y la caída, así el espectador no tiene que aprender un dibujo nuevo.
- **Cuota de ElevenLabs corta:** con ~4.000 caracteres libres, un guion de 2.540 dio 2:21 de voz y deja margen para repetir una escena si sale mal.
- **Cruz que se dibuja:** un SVG con `strokeLinecap="round"` y largo 0 deja puntos rojos visibles antes de tiempo; hay que no dibujarlo hasta su cue.
- **Cortes que se comen un remate:** si el «¡Error!» cae justo antes del corte, la cruz se ve medio segundo. Mover el corte unos cuadros después de la palabra.

## ¿Cómo perdió Colombia el Canal de Panamá? (Zen Travel, 2026-12-17, estilo D)

- **Mapa de las Américas en vertical:** historical-basemaps 1920 recortado a las Américas (lon −170 a −20) pesa solo 157 KB. Panamá, Colombia y Costa Rica van con 3 decimales para el zoom al istmo; el resto, con 2. Con Mercator, escala 620 centrada en −82°, −2° cabe de Nueva York al cabo de Hornos.
- **«Panamá era Colombia» sin otro mapa:** basta pintar Colombia y Panamá del mismo color y, en la separación, cambiar Panamá a rojo. No hace falta el mapa de 1900.
- **Rutas que se dibujan con un barquito:** la función `along()` corta la polilínea proyectada según el avance y pone el barco en la punta, girado con el último tramo. Ruta del cabo de Hornos en blanco punteado y el atajo en dorado encima.
- **Esclusas = corte animado en un solo plano:** un mundo de 3 cámaras, el lago y 3 cámaras, con la cámara que sigue al barco. El barco va por fotogramas clave atados a las palabras («entra», «compuerta», «sube», «lago», «cruza», «baja»). El agua de cada cámara sube con el barco y la regla de 26 m aparece en «lago». La bajada debe ser rápida (unos 33 cuadros): si dura más, el corte se come el final.
- **Emojis que no tiene la fuente:** 🦟 sale como puntitos. Dibujé el mosquito en SVG. 🏊 y 🚢 sí salen.
- **Commons lento (429):** `generator=search` se quedó pegado. Listar la categoría con `list=categorymembers` respondió al instante. Las descargas se trabaron en dos fotos y bastó relanzar solo esas.
- **Retratos pequeños:** si una foto mide menos de 1000 px (Lesseps a 435 px), buscar otra versión en la categoría (un grabado de 1920 px) o ponerla en banda (`Ancha`) en vez de a pantalla completa.
- **Precios para viajar, con fecha:** la mini guía lleva «datos de visitcanaldepanama.com (17-XII-2026), confírmalos antes de ir», porque horario y precio cambian.

## ¿Sabías que…? El cohete (EdayCopy, formato chistoso pedido por el usuario, 2026-12-21)
- **Fórmula:** «¿Sabías que cuando [problema común], lo recomendable es [lo normal]? Y no [algo gigantesco y absurdo]», con cifras de verdad de esa cosa, y remate de tres: «porque así X se queda con…, tú te quedas sin… y tu jefe sin…». La risa sale de que las cifras son ciertas y dichas en serio.
- **Bucle:** el video empieza por el final de la frase («¡Directo a la Luna…!») y termina a la mitad («lo recomendable es mandarla…»). Aquí no van los 3 s de aire ni tarjeta final: el contacto va en una franja durante todo el cierre.
- **Quitar el aire sin tocar la plantilla:** `SerieTemplate` estira el último paso 90 cuadros. Hay que dárselos a la última toma y restarlos del total; si no, todos los cortes del cierre se atrasan.
- **El dato útil va después del remate** (foto, código, no meter nada): 10 s, y conecta el chiste con la venta.
- **Fotogramas de prueba:** `--sequence --every-nth-frame` falla con audio; hay que agregar `--muted`. Son 100 fotogramas en unos 25 s.
- **Ideas para la serie:** el tóner y un petrolero, la hoja arrugada y una aplanadora, el jefe y un portaaviones.

## ¿Con qué edito mis videos? ¿Y Claude? (TanoSoft, 2026-12-21)
- **Borrador de voz gratis e inmediato:** `python -I scripts/voz-borrador.py NOMBRE` usa a Raúl, la voz es-MX que trae Windows, y saca el tiempo de cada palabra. Sirve para armar y revisar el video entero sin gastar créditos; después se corre `npm run voz` y las tomas se reacomodan con `cue`. Es solo para borradores.
- **CosyVoice (VoiceStudio) no sirve para TANIX:** la voz por defecto sale aguda (unos 300 Hz) y tardó casi 2 minutos en una frase.
- **Pixelify Sans confunde la C con la O:** «CAPCUT» se leía «OAPOUT». Para títulos con nombres o palabras con C, usar Fredoka (`clay`).
- **Títulos sobre fondo claro:** letra oscura sin sombra (`dark` en `Title`); la blanca con sombra se ve borrosa.
- **Mostrar el código cambiando la escena:** «azul» → «verde» y 1 → 2 con efecto en vivo explica qué es «video hecho con código» mejor que cualquier definición.

## Voz propia de Leiner, clonada en el PC (2026-12-23)
- **Desde ahora los videos de TanoSoft llevan la voz de Leiner**, también TANIX. El guion lleva `"voz_local": "f951a7f7"` y se genera con `npm run voz -- --local --video NOMBRE` (gratis, unos 20 s por cada segundo de audio).
- **Después de la voz local, siempre `python -I scripts/alinear.py NOMBRE`:** los tiempos por palabra de VoiceStudio son aproximados (hasta 1 s de error); este script los mide de verdad. Luego `boca.py` con velocidad 1.12.
- **Leer lo que se oyó:** el motor a veces agrega una sílaba al inicio («¿Sí?») o deforma una palabra suelta. Se arregla regenerando solo esa frase y empalmando en un silencio.
- **Todo en español latino (pedido de Leiner):** el motor lee en inglés lo que está escrito en inglés. Escribir como se dice: «Clod» (Claude), «Premier» (Premiere), «Cap Cut» en dos palabras (CapCut), «Davínchi» (DaVinci), «Remóshon» (Remotion). Node se dice «nou»; mejor mostrarlo y no decirlo. «Reto:» solo sonó a «Cheto»; «Este es el reto:» salió bien.
- **VoiceStudio no abre por Avast:** iniciarlo con la variable `UV_SYSTEM_CERTS=1`.
- **Las grabaciones y el audio de su voz no van al repositorio público.**
- **Escuchar primero:** mandar una frase de prueba y las escenas con nombres en inglés antes de generar todo. A Leiner le gustó la prueba 2, sacada de un trozo hablado y expresivo; una grabación cantada da una voz arrastrada.
- **Voz más nítida:** `"limpieza": true` en el guion (en `boca.py`): menos ruido y retumbo, más presencia y brillo, volumen parejo. Aprobada por Leiner.
- **Pausas en comas y puntos:** `"respiros": { ".": 0.45, ",": 0.22 }`; agrega silencio solo donde la voz se comió la pausa.
- **Memes:** `"pausas"` en el guion abre un silencio después de una palabra y muestra el clip. Máximo unos 2 s y sin groserías. Los clips tienen dueño: avisar del riesgo.
- **Música:** voz a −15 LUFS y música unos 17 dB más abajo; la del 5 % no se oía. Del pack «sin copyright» de Leiner, solo la de Kevin MacLeod tiene licencia clara (con crédito); hay temas de Nintendo, Sega y otros.
- **No cancelar un pedido a VoiceStudio:** sigue trabajando en él y rechaza el siguiente; `voz.mjs` ya espera su turno.
- **Voz vigente (2026-12-23): el clon de Leiner en ElevenLabs con `"limpieza": true`.** Los clones locales no le gustaron en el video completo. En el guion va `"voz": "env:VOZ_LEINER"`; el ID vive solo en `.env`.
- **Gasto real con esa voz (eleven_v3):** 0,4 créditos por letra (89 letras = 36). El saldo de la API tarda más de un minuto en bajar. Generar una escena, mirar el gasto y seguir.
- **Ahorrar créditos:** la frase de prueba aprobada se puede usar en el video; escribirla con texto del guion. Para arreglar una palabra, regenerar solo esa frase y empalmar en un silencio.
- **No empezar una escena con dos sílabas sueltas:** «Te reto» sonó a «perreto»; «Este es el reto» salió bien.
- **Versión corta de un video largo:** guion, voz y composición aparte (`editarCorto.tsx`); la venta y la página deben verse al menos 1,5 s.
