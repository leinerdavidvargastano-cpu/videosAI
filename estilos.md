# Los 4 estilos de animación

Cada video usa uno solo, y la misma marca nunca repite el estilo en dos videos seguidos. Llevar la cuenta en la tabla de abajo.

## A · Juguetes 3D
- Muñequitos y objetos 3D (`src/tanosoft/led/kit3d.tsx`, `escenarios.tsx`, barco 3D en `src/marathon/primerCrucero.tsx`).
- Cada ejemplo pasa en un ambiente de color o en un lugar (mar, puerto, cocina…), con la cámara girando.
- Transiciones: cubo, iris, voltear, reloj, empujón. El número gigante cae golpeando y se queda en la esquina.

## B · Papel recortado (scrapbook)
- Kit: `src/estilos/papel.tsx` (Desk, Sticker, Emoji, Paper, Tape, Hand, Strip, Note, Stamp, Doodle, PaperNumber, NoteBadge y las transiciones page, tear y drop). Ejemplo: `src/marathon/primerCruceroPapel.tsx`. En `makeSerieVideo` se pasa `cycle`, `Num: PaperNumber` y `Badge: NoteBadge`.
- Todo en 2D, como recortes de papel, postales y fotos pegadas con cinta sobre un cuaderno o una mesa.
- Movimiento tipo stop-motion: las piezas tiemblan y se mueven a 12 cuadros por segundo, con sombras de papel.
- Garabatos a mano: flechas, círculos con marcador, sellos y notas adhesivas.
- Transiciones: pasar la página, papel que se rasga, foto que cae encima.
- Los números se escriben a mano con marcador.

## C · Tipografía en movimiento
- Kit: `src/estilos/tipo.tsx` (Flat, Split, Slam, Stretch, Label, CodeBlock, Icon con 21 íconos de línea, CounterNumber, FlatBadge y los cortes cut, flash, zoom y whip). Ejemplo: `src/tanosoft/serie/condicionales.tsx`. En `makeSerieVideo` se pasa `cycle` con esos cortes, `Num: CounterNumber` y `Badge: FlatBadge`.
- Letra: Anton (palabras gigantes), JetBrains Mono (código), DM Sans (textos pequeños).
- Fondos planos de un solo color a pantalla completa, que cambian con cada frase.
- Palabras gigantes que entran golpeando, se estiran o se parten, acompañadas de íconos de línea sencillos.
- Pantalla dividida en 2 o en 4, mapas y gráficos simples.
- Cortes secos al ritmo de la voz, con zoom rápido o un destello de color.
- El número sale en un contador que sube hasta el punto en que vamos.

## D · Fotos reales animadas (pedido del usuario, 2026-12-02)
- **Lo que dice la voz se ve en una foto real de internet**: cada frase lleva la foto real de eso que se está diciendo (el lugar, el objeto, la gente, el letrero). Nada de ilustraciones si existe la foto real.
- Fotos de Wikimedia Commons buscadas con la API de Openverse (`source=wikimedia`), bajadas en los tamaños estándar de miniatura (`/thumb/.../1920px-...` o 1280px; el original da error 429). Crédito pequeño en pantalla (autor · licencia · Wikimedia Commons). Las fotos van en `public/<video>/`, fuera del repo.
- **Animación encima de la foto real**: la foto entra como foto impresa (borde blanco, cinta, sombra, leve giro), cae o se desliza y se apila con las anteriores; zoom y paneo tipo dron sobre la foto de fondo; flechas, círculos de marcador, etiquetas pegadas, contadores y sellos que señalan lo importante de la foto; transiciones de foto que cae encima o que se voltea.
- Se puede mezclar con muñequitos 3D o tipografía solo en el gancho o el cierre; el cuerpo del video va con fotos reales.
- Kit: `src/estilos/fotos.tsx` (FotoBg, Polaroid, PhotoStack, Marker y Credit). Primer video: Zen Travel · Curiosidades de viajes #1.

## Registro

| Video | Marca | Estilo | Puntos / sorpresa | Regalo |
|---|---|---|---|---|
| APIs | TanoSoft | A | 5 / el 4.º | APIs gratis |
| SQL y MySQL | TanoSoft | A | 4 pasos | juego + páginas gratis |
| Python o JavaScript | TanoSoft | A | 5 rounds | guías gratis |
| Tu primer programa | TanoSoft | A | paso a paso | código completo |
| Algoritmo | TanoSoft | A | 4 / el 4.º | receta-algoritmo + 2 herramientas |
| Primer crucero (rehecho 2026-11-29) | Zen | B | 6 / el último (el 6.º) | truco extra secreto (ganchos con imán) |
| El primer transistor (curiosidades) | TanoSoft | B | historia, sin lista / Bardeen con dos Nobel | comparación en una sola imagen (ENIAC vs celular) |
| Condicionales (programación) | TanoSoft | C | 3 / el 2.º (Netflix) | reto para hoy (saludo según la hora) |
| ¿Por qué le decimos bug? (curiosidades) | TanoSoft | A | historia, sin lista / Edison ya decía «bugs» | palabras útiles (5 palabras de programador) |
| Cómo leer un procesador (i5/i7, U/H) | TanoSoft | B | 5 / el 5.º (i5 H le gana a i7 U) | checklist para la tienda |
| Cuello de botella en un PC | TanoSoft | C | 4 / el 3.º (disco mecánico) | herramienta gratis de Windows (Administrador de tareas) |
| SSD o disco duro | TanoSoft | A | 5 / el 2.º (más de 30 veces más rápido) | truco extra (ver si tienes SSD o HDD) |
| Logotipo, imagotipo, isotipo e isologo | TanoSoft | B | 4 / el 3.º (las marcas borran su nombre) | comparación en una sola imagen (los 4 tipos) |
| Posicionamiento web (SEO) | TanoSoft | B | 6 / el 6.º (Google califica la versión de celular) | herramientas gratis (Search Console, PageSpeed Insights, Google Trends) |
| Tipos de RAM | TanoSoft | C | 5 / el 3.º (2 × 8 GB en doble canal suele rendir más que 1 × 16) | comparación en una sola imagen (cuánta RAM según lo que haces) |
| Intel o Ryzen | TanoSoft | A | 4 rounds / el 2.º (Ryzen X3D de 8 núcleos le gana en juegos a un Intel de 24) | frases útiles (3 preguntas para el vendedor) |
| PC de 2 millones (prompt maestro) | TanoSoft | D · fotos reales de las piezas exactas + 3D sobre la foto real de la board + personajes de línea tipo holograma | paso a paso de 6 piezas / el procesador ya trae video y disipador | lista con tienda y precio para pantallazo + truco de la BIOS |
| ¿Qué PC para GTA 6? (prompt maestro) | TanoSoft | D · fotos reales de las piezas exactas recortadas sobre la ciudad + gráficas 2D + board real en 3D + holograma | 3 curiosidades + 6 piezas / Rockstar recomendaba NO instalar el disco 2 de GTA 5 | truco: panel de métricas de AMD Software (tiempo de cuadro) |
| La señal Wow! (prompt maestro) | TanoSoft | documental con look de cine · fotos reales (hoja original, Big Ear, NASA, ESO) + recreación 3D del Big Ear + grano y barras | historia + 2 datos raros / el Big Ear ya no existe: su terreno terminó en un proyecto con campo de golf | aprender a leer el código 6EQUJ5 |
| Git y GitHub, los dos aliados (prompt maestro) | TanoSoft | A (muñequitos 3D) + fotos reales (Unsplash, captura de GitKraken) + terminal con salida real de Git + pantalla dividida | paso a paso / Git ≠ GitHub, y `git push` falla sin remoto (error real en pantalla) | los 4 comandos (init, add, commit, push) |
| React: el secreto detrás de las interfaces (prompt maestro) | TanoSoft | B (papel recortado, stop-motion 12 fps) · foto real de papel en el gancho y la miniatura · capturas reales del contador funcionando · 5 ambientes (madera, cafetería, corcho, cuadrícula/estudio oscuro, hoja beige) | explicación paso a paso / el botón del regalo es el de verdad: el código se probó en el navegador y las capturas salen en pantalla | el contador con `useState` (código con colores, 4 s quieto) |
| Las funciones | TanoSoft | C (tipografía en movimiento) · foto real de una licuadora en el gancho y la miniatura · capturas del código corriendo en el navegador | 3 piezas / la 3.ª (si olvidas el `return`, no sale error: sale `undefined`) | comparación en una sola imagen (la misma función escrita de las 3 formas) |
| Las funciones en la vida cotidiana (prompt del usuario) | TanoSoft | D · fotos reales (barista, botones de ascensor, escáner de supermercado, programador) + 3D encima (cliente, cafetera, programador) + plano del ascensor + consola dibujada como la de Chrome | 3 ejemplos / el 2.º (el ascensor: lo usas sin saber cómo funciona) | truco de la consola (F12 → `sumar(5, 7)` → 12) · cierre con el anuncio de POO |
| No todos los SSD son iguales (prompt maestro) | TanoSoft | fotos reales del usuario + C (tipografía Anton) + 3D · un color por tipo de SSD · ficha de ejemplo con sello | 3 tipos + 5 pasos / la sorpresa: las muescas (2 = casi siempre SATA, 1 = casi siempre NVMe) | lista para revisar antes de comprar |
| ¿Cuándo cambiar insumos y repuestos? | EdayCopy | A + textos 3D/2D | 3 / el 2.º (el tambor y la cuchilla también se gastan) | truco + plantilla (contador de copias y bitácora) |
| 5 errores que dañan tu fotocopiadora | EdayCopy | A + textos 3D/2D (pedido: igual que insumos) | 5 / el 5.º (tijeras o cuchillo rayan el tambor) | lista para revisar (checklist) |
| Curiosidades: la fotocopiadora con extintor (Xerox 914) | EdayCopy | A + textos 3D/2D + filtro de película vieja | historia, sin lista / se prendía con ceros y letras O | truco (que no se recaliente) |
| Hiroshima (historia tipo película, ejemplo 1) | Zen | A con look de cine (barras, letreros, sepia) | historia sin lista + 3 datos / el tranvía que volvió a los 3 días | sin regalo (pedido: historia sin cortes) |
| Galeón San José (historia completa tipo película, ejemplo 1) | Zen | A con look de cine + filtro bajo el agua | historia sin lista / los delfines tallados en los cañones | sin regalo (historia sin cortes) |
| Publicidad (alquiler, venta, mantenimiento) | EdayCopy | A + 10 de los 16 efectos (primer video volteado) | cadena de 3 preguntas en comentarios | sin regalo (anuncio) |
| ¿Qué tóner comprar? (genéricos) | EdayCopy | A + efectos (volteado) | 4 preguntas frecuentes en comentarios / no todos los genéricos son malos | lista para comprar bien |
| Zen Travel · Curiosidades de viajes #1 (Venecia, Japón, Santorini) | Zen Travel | D · Fotos reales animadas | 3 curiosidades / Santorini es un volcán | — |
| Colombia, un país que parece contener varios mundos (prompt del usuario) | Zen Travel | D · fotos reales (del usuario + Wikimedia) + mapa animado de Colombia que vuela región por región + nombres en Cormorant Garamond itálica + Colombia como ventana de fotos | 8 regiones en mapa + contador de 83.725 especies / las frutas casi desconocidas (borojó, gulupa, chontaduro) | reto en comentarios (un plato y una ciudad) |
| Planear un paseo por tu cuenta (pedido: un efecto de cada repo nuevo) | Zen Travel | mezcla · foto real en el gancho + física Rapier/three.js + mapa de metro (estilo Transit Map de Lemo Opuscar) + pixel art PixelFX + plano 3D de Blender | 4 / el 3.º (la tarifa más barata muchas veces no incluye la maleta de bodega) | lista para revisar (5 cosas antes de pagar) |
| Intel explicado: números y letras de sus procesadores (prompt maestro) | TanoSoft | A · 3D (chips con el modelo exacto, muñecos) + fotos reales libres (i7-12700K, socket LGA1700, chip abierto del i9-13900K) + código de 4 colores para leer el nombre | 4 partes del nombre + 9 letras / el Core Ultra 5 245K con 14 núcleos y 14 hilos | truco de la BIOS (13.ª y 14.ª generación) + votación del próximo tema |
| ¡TANIX ha llegado! (lanzamiento de la mascota, prompt maestro) | TanoSoft | E · videojuego de 16 bits: poses recortadas de la hoja del usuario + PixelFX (rayo de aparición, nubes, cofre, monedas, confeti) + fuente Pixelify Sans | 7 poses seguidas / la cara de TANIX está inspirada en el fundador (su foto se vuelve píxeles) | consejo: 2–3 colores y un símbolo, siempre iguales |
| TANIX corriendo y hablando (30 s, pedido del usuario) | TanoSoft | E · rig en código cuadro por cuadro (la pose de la hoja cortada en partes) + boca de píxeles sincronizada con la voz + PixelFX (polilla, confeti) | historia corta / la polilla de 1947 pegada en el cuaderno | sin regalo (video corto, pregunta en comentarios) |
| Presentación oficial de TANIX (prompt maestro) | TanoSoft | E · poses de la hoja nueva que cambian con la voz + silueta que se llena por partes + 4 mundos (curiosidades, computadores, programación, tecnología) + PixelFX (rayo, sol, confeti) | presentación sin lista / burbujas de comentarios de ejemplo | sin regalo (presentación; pregunta: ¿qué quieres aprender?) |
| TANIX y el código desordenado: ¿por qué nació la POO? (prompt maestro) | TanoSoft | E · poses de la hoja nueva con la voz + hologramas cian (clase Producto, 4 pilares, bicicleta) + fotos reales libres de tienda y productos + Simula 67 en pantalla verde de época | 4 pilares / Simula nació en Noruega en los años 60 | reto en comentarios (clase Bicicleta) para el próximo episodio |
| React.js, Next.js y la evolución del desarrollo web (prompt maestro, 1.er episodio con el método de enseñanza) | TanoSoft | E · poses de TANIX con la voz + casa de plastilina que se arma por partes + fichas de LEGO + código real con su resultado + fotos CC0 de programadores | historia con problema (el menú en 20 páginas) / el error de TANIX se arregla con un solo componente | reto en comentarios (¿con qué empezarías una tienda virtual?) |
| Video de bienvenida para la página web (horizontal 16:9, pedido del usuario) | TanoSoft | E · TANIX a la izquierda + contenido a la derecha: logo real, navegador y celular, frontend/backend, tabla SQL, flujo n8n, pasos con barra de avance, planes sin precio, proyectos sin nombres, formulario | presentación (7 servicios, 5 pasos) / sin sorpresa | sin regalo: llamado al formulario de la página |
| La historia de Kola Román (prompt maestro, documental) | Zen Travel | D · fotos reales animadas con look documental (grano, viñeta, sepia para el pasado) + botella dibujada + mapa Inglaterra → Cartagena + línea de tiempo + pergaminos | historia sin lista / el apellido del himno (Soledad Román y Rafael Núñez) | receta para captura (plátano en tentación) |
| El color que hace dar clic: primario, secundario y acento, UX y UI (pedido del usuario) | TanoSoft | E · TANIX con poses + página de la panadería que cambia de color en vivo + plastilina (bolitas) + calle desde arriba + círculo cromático + mini páginas con paleta (como los reels del usuario) + medidor de contraste · transición de barrido con los 3 colores | historia con problema / TANIX se equivoca: dorado sobre beige 1,34:1 | 3 paletas con sus códigos (60/30/10) + reto en comentarios |
| Python vs JavaScript línea por línea (pedido del usuario) | TanoSoft | editores de código lado a lado (azul Python arriba, amarillo JavaScript abajo) + cajas para variables + errores reales + camino que se divide · transición de dos mitades que se cierran | comparación por temas / la sangría de Python (IndentationError) y "5" + 3 = 53 | examen de 3 preguntas en comentarios |
| Respondo sus comentarios: WooCommerce y Angular (pedido del usuario) | TanoSoft | tarjetas de comentario de la app + tienda de LEGO + clientes con el carrito equivocado + hoja de Excel + árbol de componentes + código Angular · transición de tarjeta que barre la pantalla | respuesta a 2 comentarios / la caché que guarda el carrito | sin regalo: pregunta ¿con cuál trabajas? y «tu comentario puede ser el próximo» |
| Por qué la letra también vende (pedido del usuario) | TanoSoft | escritorio de madera con tarjeta + plastilina + carretera + menús + ventana tipo Windows 95 + página que cambia en vivo · transición de «A» gigante en otra fuente | historia del abogado / el perro que creó Comic Sans | 3 parejas de Google Fonts + reto funeraria o heladería |
| ¿Qué le pasa a tu cuerpo cuando vuelas? (pedido del usuario) | Zen Travel | infografía médica dibujada (corte del oído con perillas, barriga, lengua, higrómetro, pierna) + zoom de foto a dibujo + fotos CC de aviones y Bogotá + perfil de montañas | 5 / el 3.º (el sabor) | lista para revisar (antes de aterrizar) |
| Angular: una tarjeta, 50 productos (pedido del usuario) | TanoSoft | panadería con 50 tarjetas + sello de plastilina + edificio + editor de código con tarjeta en vivo + navegador en blanco con error real · transición de signos < > que se cierran | la tarjeta copiada 50 veces / de dónde viene el nombre Angular | chuleta de 4 símbolos + reto A/B/C |
| Windows vs Linux (pedido del usuario) | TanoSoft | página de veterinaria + portátil + servidor con luces + casas de plastilina + terminales lado a lado + terminal verde de 1991 + zoológico · transición de mitades azul y amarilla que se cruzan | el logo que desaparece por una mayúscula / el pingüino que picó a Linus | chuleta de 6 comandos + reto SÍ/NO |
| La guerra que cambió el mundo: Primera Guerra Mundial (prompt maestro) | Zen Travel | D · fotos de archivo con look documental (grano, sepia, barras) + mapas con fronteras reales 1914/1920 que se pintan con la voz + máquina de escribir + sellos | historia sin lista / el 28 de junio que se repite (Sarajevo 1914 y Versalles 1919) | pregunta en comentarios (qué hecho histórico sigue) |
| El muro que se abrió por un error: caída del Muro de Berlín (pedido del usuario) | Zen Travel | D · documental frío (tinte azul gris) + mapas reales 1960/1994 y anillo de Berlín Occidental + demostraciones dibujadas (calle que una cerca parte, talanquera que se levanta, ventana con muro que sube) + antes/después con cortina | historia sin lista / la respuesta equivocada de Schabowski | pregunta en comentarios (¿y si despiertas con un muro?) |
| La Segunda Guerra Mundial, resumida (pedido del usuario, 1.ª con gancho + bucle) | Zen Travel | D · documental + mapas reales 1938/1945 donde los países se pintan con la voz, flechas de avance y estallidos de batalla + calendarios, expediente, pacto que se rompe, brújula, vela + cartas que se voltean | historia sin lista / Colombia también entró (1943) | 3 lugares para visitar, anunciados en el bucle y entregados con lista para captura |
| Top 10 países más fiesteros de Latinoamérica por feriados (pedido del usuario, gancho suyo) | Zen Travel | B · papel recortado + mapa de papel de Latinoamérica donde cada país se pinta y recibe su etiqueta con el número + fotos reales impresas con cinta + calendarios con días encerrados + cartas que se tachan | top 10 cuenta regresiva / el 1 es Colombia (empata con Argentina en 19 y gana porque los suyos son de ley) | 13 puentes festivos 2027, anunciados en el bucle y entregados con lista para captura |
