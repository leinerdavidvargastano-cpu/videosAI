# Instrucciones para hacer los videos

Todo lo que el usuario ha pedido, en un solo lugar. Se aplica a **todos** los videos. Si una regla nueva contradice una vieja, gana la más reciente (la fecha va entre paréntesis).

## Meta

- Crecer una cuenta que empezó con 0 seguidores. Cada video tiene que enganchar, retener hasta el final y convertir en seguidores. (2026-11-29)
- **Vender**: TanoSoft es una empresa que crea **software a tu medida**. Cada video, además de enseñar, deja claro que hacemos programas a la medida de cada negocio. (2026-11-29)
- **Dos series en TanoSoft, alternadas** (2026-11-29): los videos que cuentan una historia funcionaron mejor (el LED azul). Se sube uno de cada una, por turnos:
  - **Curiosidades**: una historia de la tecnología contada como cuento (personas, un problema, un giro, el resultado). Primera: el primer transistor.
  - **Serie para aprender programación**: APIs, SQL, algoritmo, condicionales…
  - El video de curiosidades anuncia al final el próximo tema de la serie de programación, y al revés. Excepción pedida por el usuario (2026-11-29): después del video del bug va otra curiosidad (el primer mensaje de internet). Si el usuario elige el próximo tema, manda su elección. Las historias no van en lista con números, pero sí llevan regalo, llamado a seguir, venta y gancho al próximo video.

## Atrapar la atención en 2 segundos (2026-12-06)

La meta es **audiencia**: que la gente vea lo que sea, pero que **se quede viendo**.

- **Los primeros 2 segundos deciden todo**: si no los atrapas ahí, pasan al siguiente video. Se abre con una **pregunta o una curiosidad**, nunca con una intro lenta ni con el logo.
- **Retener con curiosidad, no pidiéndolo**: no decir literalmente «quédate» o «no te vayas»; que quieran quedarse porque algo quedó sin responder. (2026-12-06) La frase «quédate hasta el final, te tengo un regalo» **queda prohibida**: suena rara. En su lugar se siembra una curiosidad que solo se resuelve al final (ver punto 2 de «Estructura de cada video»).
- **Dejar al espectador en el aire** (estilo meme): cortar antes del desenlace para que lo terminen en los comentarios. Ejemplo: alguien lanza un balón y el video se corta antes de que caiga; nadie sabe qué pasó y en los comentarios lo discuten. Comentarios buenos o malos sirven: lo importante es que hablen.
- **Fórmula: risa → dato → curiosidad → vendes.**
- **Una marca para cada empresa**: no solo TanoSoft; también **EdayCopy Digital** y **ZenTravelMed**, cada una reconocible de un video a otro.

## Cuando el usuario manda información (2026-12-01)

- Si el usuario manda un audio, una transcripción o datos de un cliente **sin pedir un video**, solo se **guardan** (en `clientes/<marca>.md`) y se le cuenta qué se guardó. **No se hace un video** a menos que lo pida. («No quería que me hicieras un video, solo que guardaras en memoria esos datos.»)
- El repo es **público**: de los audios se guarda lo técnico y lo de marca; precios, márgenes, nombres de clientes, de empleados (salvo los autorizados) y finanzas no se suben.

## Prompts maestros y aprobación del guion (2026-12-02)

- Cuando el usuario manda un **prompt maestro** (rol, estructura, reglas, entregables), se guarda en [prompts/README.md](prompts/README.md) y **primero se presenta el guion y la planificación**; el video se produce solo cuando el usuario dice «hazlo» / «haz el video». Si pide «mándame el guion», se le envía como archivo `.md`.
- **Prompt maestro de alta retención (2026-12-16, rige para todos los videos):** [prompts/PROMPT-MAESTRO-RETENCION.md](prompts/PROMPT-MAESTRO-RETENCION.md). Lo clave: rotar el tipo de gancho (curiosidad, comparación, advertencia, misterio, desafío), encadenar curiosidades, **promesa de recompensa a mitad del video que de verdad se cumpla al final**, pregunta de comentarios concreta (nunca «¿qué opinas?»), FAQ de 2–3 preguntas si aporta, cierre natural invitando a seguir y a proponer el próximo tema.
- Si el guion del usuario tiene un error (un dato que no cuadra con la pregunta final, una foto hecha con IA que deforma un lugar), se le dice antes y se propone el cambio.
- Todo dato se comprueba en fuentes antes de generar la voz, y se anota en `verificacion` del `voz-*.json` y en el `GUION-*.md` (con links).

## Estilo D · Fotos reales animadas (2026-12-02)

- El usuario pidió **combinar imágenes reales con animación**: lo que dice la voz se muestra con su **foto real de internet** (Wikimedia Commons vía Openverse), animada encima (foto impresa que cae con cinta, marcador, contadores, sellos, zoom tipo dron). Ver [estilos.md](estilos.md) (estilo D) y el kit `src/estilos/fotos.tsx`. Créditos de cada foto en pantalla.
- No usar fotos hechas con IA que deformen lugares reales; si el usuario manda una, se avisa y se cambia por una real.

## Aprender a hacer mejores videos (2026-12-01)

- El usuario dijo que los videos están «muy sencillos». Antes de cada video, leer [aprendiendo-a-hacer-mejores-videos.md](aprendiendo-a-hacer-mejores-videos.md): ahí está todo lo que manda para mejorar (empezando por los 16 efectos) y la regla de usar al menos 6 efectos distintos por video.
- **Voltear el video** (2026-12-01): lo más explosivo va en el primer segundo (en voz y en imagen) y enseguida una pregunta que solo se responde si se quedan; el video es una cadena de pregunta → respuesta → nueva pregunta. Prohibido arrancar con saludo, fecha o lugar.

## Ejemplos del usuario (2026-11-30)

- Antes de escribir un guion, leer [ejemplos-de-video.md](ejemplos-de-video.md): ahí están los ejemplos que el usuario manda para copiar. **Los videos no pueden seguir todos la misma plantilla** ni verse estáticos: cada plano con movimiento de cámara y escenas como de película cuando hay historia.

## Duración y ritmo

- Mínimo **1 minuto**. Lo normal: 65–80 s. (2026-11-29)
- Un corte cada ~2 s, con muchos cambios de escena. (2026-11-28)
- Dejar ~3 s de aire después de la última palabra; nunca cortar en seco. (2026-11-28)

## Estructura de cada video (misma sintaxis, palabras distintas)

1. **Gancho** (2–3 s, con voz desde el primer segundo: nunca silencio ni una escena muda al inicio, aunque el prompt maestro empiece así; 2026-12-11) del banco `ganchos.md`: lista con número («las 5 cosas… la cuarta te va a volar la cabeza»), «¿cuál es la diferencia…?», «si vas a hacer X, mira este video», etc.
2. **Bucle de expectativa justo después del gancho** (2026-12-14, pedido del usuario: «haz un gancho, después un bucle que los tenga a la expectativa, avisa que se va a llevar algo al final del video»). Reemplaza a la regla del 2026-12-06 que prohibía anunciar el regalo: ahora **sí se anuncia** que al final se llevan algo concreto (sin la frase gastada «quédate hasta el final, te tengo un regalo»), y se recuerda una vez a mitad del video. Al final se entrega lo prometido, en pantalla para tomar captura. Cada video lo dice con otras palabras. Ejemplos:
   - «Y al final te dejo los 3 lugares de esta historia que hoy puedes visitar.»
   - «Antes de terminar te doy el dato que casi nadie conoce.»
   - «Guárdate este video: al final viene la lista para revisar.»
3. **Contenido** en puntos con número, cada ejemplo en su propio ambiente. Uno de los puntos debe sorprender de verdad.
4. **Llamado a seguir** a mitad del video («sigue la página para aprender más»).
5. **El regalo**: algo útil y comprobado, para tomar captura (2–3 s extra en pantalla).
6. **Venta**: una frase corta de que TanoSoft crea software a la medida de tu negocio (cada vez dicha distinto), con su plano propio. Sin inventar precios, clientes ni datos de contacto.
7. **Gancho al próximo video**: «en el próximo video: [tema siguiente]».
8. **Cierre**: seguir a la página. Sin tarjetas de contacto.

**No repetir las mismas palabras de un video a otro** (2026-11-29): la estructura es la misma, pero el gancho, la promesa del regalo, el llamado a seguir, la frase de venta, el anuncio del próximo video y el cierre se dicen cada vez de otra forma. Antes de grabar, comparar el guion con los de los videos anteriores (`voz-*.json`) y cambiar cualquier frase repetida.

## Pilar obligatorio: aprendizaje progresivo, explicado con plastilina (2026-12-11)

Todo video **educativo** de TanoSoft (serie de programación) explica el tema subiendo la dificultad poco a poco, como si se le enseñara a un niño que nunca ha oído de programación. Va dentro del punto 3 (Contenido) de la estructura de arriba; el gancho, la curiosidad, la venta y el cierre se mantienen.

1. **Plastilina:** la idea con plastilina, bloques, juguetes, carritos, cajas u objetos de la casa, sin palabras técnicas. Ejemplo para clases y objetos: «Imagina un molde de plastilina con forma de carro. Con ese mismo molde haces muchos carros de colores distintos. El molde es la clase y cada carrito es un objeto.» En pantalla, TANIX jugando con plastilina en 3D.
2. **Vida real:** el mismo concepto en una situación cotidiana (una fábrica de carros, una tienda con productos, un restaurante que recibe pedidos, un supermercado que calcula precios).
3. **Técnico:** el nombre correcto y su definición clara, con diagramas y estructuras.
4. **Código real:** código que funciona, cada instrucción explicada, marcar qué parte es el concepto, ejecutarlo y mostrar el resultado.
5. **Más difícil:** TANIX resuelve una situación más compleja con lo aprendido, dentro de un proyecto real.
6. **Reto para el espectador:** un ejercicio del tema para responder en comentarios; las mejores respuestas pueden salir en el próximo video.

**Reglas:** nunca empezar por lo técnico difícil; no suponer conocimientos previos; una animación para cada explicación; sin infantilizar a TANIX ni el diseño del video; precisión técnica en todos los niveles; no saltarse el código cuando el tema lo permita.
**Filosofía del usuario:** «Si no puedes explicar un concepto utilizando plastilina, todavía necesitas encontrar una manera más sencilla de enseñarlo.»
**Duración:** con seis niveles estos videos quedan más largos (~1:30–2:00); cada nivel en pocos planos rápidos, para mantener un corte cada ~2 s.

## Método de enseñanza TanoSoft (2026-12-11, todos los videos educativos con TANIX)

**Filosofía:** «No enseñamos programación para memorizar código. Enseñamos a pensar, comprender y resolver problemas utilizando la tecnología.» El video debe lograr tres cosas: que entretenga siguiendo la historia de TANIX, que se aprenda algo real y que den ganas de hacer el reto.

**Estructura narrativa obligatoria.** Une este método con el pilar de plastilina de arriba y con la estructura general (gancho, venta, cierre):

| # | Parte | Qué lleva |
|---|---|---|
| 1 | Gancho | situación sorprendente o problema interesante, con voz desde el primer segundo |
| 2 | Historia | TANIX se enfrenta a una dificultad realista del tema; el problema es el hilo de todo el episodio y la solución no se dice todavía |
| 3 | Curiosidad | por qué necesita resolverlo (qué se rompe o qué pierde si no); aquí va la pregunta que se resuelve al final |
| 4 | Analogía | nivel plastilina (juguetes, sin palabras técnicas) y luego vida real (carros, restaurante, supermercado, videojuegos, celulares, tienda, electrodomésticos) |
| 5 | Enseñanza | nombre y definición técnica correcta, con diagramas; la analogía ayuda, pero nunca reemplaza la definición |
| 6 | Práctica | código real y funcional en el lenguaje adecuado (JavaScript, Python, HTML/CSS, React, SQL…), cada parte explicada, ejecutado y con su resultado en pantalla |
| 7 | Solución | TANIX resuelve el problema del inicio (y, si cabe, un caso más difícil dentro de un proyecto real); aquí entra la frase de venta de software a la medida |
| 8 | Reto | pregunta que obliga a pensar (no obvia), en pantalla quieta unos segundos para razonar |
| 9 | Cierre | comentar, like y seguir a TanoSoft; las mejores respuestas pueden salir en el próximo episodio |

**Aprender de los errores:** en algunos episodios TANIX se equivoca: escribe código con un error, prueba soluciones, encuentra qué hizo mal, lo corrige y dice qué aprendió. No siempre lo sabe todo.

**TANIX:** tiene personalidad y diálogos propios. Muestra sorpresa, curiosidad, frustración y satisfacción, y aprende con la audiencia. Interactúa con escenarios y objetos reales y aparece durante toda la historia, no solo al inicio y al final. Su diseño no se cambia.

**Producción:** fotos y videos realistas, animación 2D y 3D, TANIX dentro de escenarios reales, ejemplos visuales cotidianos, código legible en pantalla, transiciones dinámicas, efectos tecnológicos, subtítulos sincronizados y marca de agua de TanoSoft todo el tiempo. Nada que parezca una presentación de diapositivas.

**Calidad:**
- información real y verificada;
- no presentar ejemplos inventados como hechos reales;
- nada de relleno;
- nada de explicaciones enredadas;
- nunca sacrificar la precisión por una analogía graciosa;
- primero lo sencillo y luego lo complejo.

## Regla obligatoria: prioridad absoluta a la comprensión (2026-12-15)

Pedido del usuario: **«No quiero animaciones que simplemente se vean bonitas. Quiero animaciones que enseñen.»** El objetivo del video es que cualquier persona entienda perfectamente lo que se explica. La animación es una herramienta de enseñanza, no un adorno. Prioridad: **comprensión → claridad → precisión técnica → estética visual**. Prefiere una animación sencilla de plastilina que explique perfectamente un proceso antes que una animación 3D de calidad cinematográfica que no se entiende. El espectador debe terminar el video entendiendo algo que antes no entendía.

**1. De lo simple a lo técnico (4 niveles, en este orden)**
1. *Explicación intuitiva*: como si se lo enseñaras a un niño, con objetos cotidianos (juguetes, plastilina, cajas, vehículos), sin palabras técnicas al comienzo. Primero se entiende la idea general.
2. *Representación visual*: la animación muestra exactamente cómo funciona: los elementos, la relación entre ellos, flechas, movimientos, colores, comparaciones y etiquetas. Nada se mueve sin que se explique qué representa.
3. *Explicación técnica*: los nombres correctos, relacionando cada término con lo que se acaba de ver, y qué pasa por dentro y por qué.
4. *Aplicación práctica*: un ejemplo de la vida real, y cuando corresponda código, diagramas, interfaces o procedimientos reales, explicando cada paso.

**2. Reglas para las animaciones**
- Mostrar procesos completos, no solo resultados: qué entra, qué pasa adentro y qué sale.
- Todo lo que se mueve tiene que dejar claro por qué se mueve y qué representa.
- Acercamientos a las partes importantes y comparaciones antes/después.
- Flechas para direcciones y relaciones; etiquetas sencillas en cada componente.
- Colores consistentes: cada elemento conserva su color en todo el video.
- Un proceso complejo se divide en etapas pequeñas.
- Cada escena dura lo suficiente para entenderla; nada de transiciones rápidas que impidan seguir la explicación.

**3. Regla de oro: mostrar exactamente lo que se dice.** Cada frase importante de la voz tiene su representación visual. Mal: explicar un procesador con circuitos futuristas, luces y partículas sin significado. Bien: una instrucción entra, se procesa y sale un resultado, cada etapa con su etiqueta. Si es una base de datos, no basta con un computador con números flotando: se muestra cómo llega la solicitud, cómo se consulta, cómo se encuentra el registro y cómo vuelve la respuesta.

**4. Cada escena responde:** ¿qué estoy viendo?, ¿qué representa cada elemento?, ¿qué está pasando?, ¿por qué pasa?, ¿qué debo aprender? Si no ayuda a responder alguna, se simplifica o se reemplaza.

**5. Simplicidad visual:** diagramas claros antes que escenarios 3D innecesarios (2D/3D solo cuando ayuden); no saturar con textos, números y elementos al mismo tiempo; fondos limpios y buen contraste; **un concepto principal por escena**.

**6. Control de calidad antes de entregar:**
- ¿Una persona sin conocimientos previos lo entiende?
- ¿La animación explica lo que dice la narración?
- ¿Se entiende qué hace cada componente?
- ¿Se muestran los procesos y no solo los resultados?
- ¿La explicación técnica es correcta?
- ¿Se entiende sin investigar conceptos adicionales?

Si alguna respuesta es no, se simplifica y se rehace la escena.

**Relación con otras reglas:** esta regla manda sobre la del corte cada ~2 s. En las explicaciones, el diagrama se queda en pantalla el tiempo que haga falta, y el ritmo se mantiene con acercamientos, flechas y etapas que aparecen dentro de la misma escena. Los cortes rápidos quedan para el gancho, la venta y el cierre. El método de 9 partes y los niveles de plastilina siguen; esta regla define cómo debe verse cada explicación.

## Variedad entre videos (2026-11-29)

Los videos se estaban viendo iguales. Desde ahora:

- **Números distintos**: cambiar cuántos puntos tiene la lista (3, 6, 7, 9…) según el tema, y cuál es el punto que sorprende (el segundo, el tercero, el último, el sexto…). **No repetir «el cuarto»** ni la misma cantidad dos videos seguidos. A veces el video no es una lista (comparación, historia, paso a paso).
- **Regalos distintos**: nunca el mismo tipo de regalo dos videos seguidos. Tipos para rotar:
  - lista para revisar (checklist)
  - herramientas o apps gratis, comprobadas
  - mapa o ruta con lugares
  - calendario: la mejor época o el mejor día para algo
  - frases o palabras útiles
  - un reto o ejercicio para hacer hoy
  - un truco extra secreto (un punto «de regalo» que no estaba en la lista)
  - el código o la plantilla lista para copiar
  - una comparación en una sola imagen
- **3 estilos de animación**, rotando (nunca el mismo estilo dos videos seguidos de la misma marca). Detalle en `estilos.md`:
  - **A · Juguetes 3D**
  - **B · Papel recortado**
  - **C · Tipografía en movimiento**

## Guion

- Español de Colombia, en tú, tono de tutorial práctico.
- Explicar con analogías de la vida diaria (restaurante, casa, carta, discoteca…).
- Sin cifras inventadas: todo dato o regalo se comprueba (fuentes en el campo `verificacion` del `voz-*.json`).
- Las siglas se escriben como se dicen («Api», «Yeison», «ese cu ele») y el campo `pantalla` las muestra bien en los subtítulos.

## Voz

- ElevenLabs plan Starter. Voz fija de la serie TanoSoft: **Brian C. – Professional Latin Narrator** (`uCQe5kObQIjtylU0HL3m`, modelo `eleven_v3`, velocidad 1.2). (2026-11-29)
- Voz fija de **Zen Travel Medellín**: **Lina – Colombian Warm & Confident** (`yfUfwZTRubVrsUZWqzwp`, colombiana, `eleven_v3`, velocidad 1.2). Valentina NO le gustó al usuario. En Zen la venta es «te cotiza una persona, a tu comodidad y como tú lo deseas» y el cierre sí lleva el contacto (WhatsApp, web y correo). (2026-11-29)
- Para EdayCopy se usa Brian C. también (serie de máquinas); en el texto de la voz se escribe «Edai Copi» y se corrige en pantalla con `pantalla`. Para Zen: «Sen Trável» → «Zen Travel». (2026-12-01)
- Nada en inglés: ni voz con acento gringo ni texto en pantalla en inglés (salvo nombres de marcas y código).

## Imagen

- **Escenarios variados**: cada ejemplo en un ambiente distinto (estudios de color, calle, restaurante, discoteca de noche, bóveda, archivo…). El vinotinto y el beige de TanoSoft van como acento, no como fondo de todo. (2026-11-29)
- **Efectos variados**: mezclar al menos 5 tipos de `animaciones.md`; nunca la misma transición dos veces seguidas.
- Animación 3D con muñequitos (`src/tanosoft/led/kit3d.tsx`); en vertical, cámara a ≥ 6 unidades (≥ 8,5 si sale una casa entera).
- Evitar las 19 señales de «hecho con IA»: píldoras encima de títulos, puntos « · » entre palabras, fondos crema, ✨, todo dentro de tarjetas, la palabra «silencioso», brillos detrás del título, la fuente Instrument Serif, bordes de color a la izquierda, tres tarjetas con íconos, la palabra «real», estadísticas inventadas, frases de dos palabras, apariciones al hacer scroll.

## Miniatura (2026-11-29)

- ~~Cada video se entrega con su miniatura (PNG 1080×1920).~~ **Desde 2026-12-11 ya no se hacen ni se mandan miniaturas: solo se entrega el video.** (Antes: 2026-11-29.)
- La miniatura también va como **primer fotograma del video**, así la plataforma no muestra una pantalla blanca aunque no se cambie la portada.
- Diseño: título enorme de 2–5 palabras, un muñequito con emoción o el objeto del tema, el logo con «Software a tu medida» y alto contraste. Todo lo importante en el centro (las cuadrículas de perfil recortan arriba y abajo).
- Se guardan en `miniaturas/` (en esta carpeta y en GitHub) y salen de las composiciones `Miniatura-*` de Remotion.

## Dónde se guarda todo

- **Videos y miniaturas para el usuario**: se copian a `/home/user/videosAI/videos/` y las imágenes a `/home/user/videosAI/imagenes/` (carpetas fuera de git) y se le envían por el chat.
- **Fotos de terceros** (Ricoh, Wikimedia, fotos que manda el usuario, grabaciones de su pantalla) van en `public/maquinas/`, `public/zen-curiosidades/`, `public/zen-resena/` y **no se suben al repo público** (están en `.gitignore`).

- Código, guiones, voz, miniaturas e instrucciones: en esta carpeta y en GitHub (repo `videosAI`, rama `videos-remotion`).
- **GitHub es el manual para aprender a hacer estos videos** (2026-11-29): además del código, se sube el cómo (pasos, comandos, recursos) y lo aprendido en cada video, en [aprendizajes.md](aprendizajes.md). Se actualiza con cada video.
- Los .mp4 renderizados quedan en `zentravelmed-video/out/` (no van a GitHub por su tamaño).
- Ganchos nuevos del usuario: tal cual en `ganchos.md`, y se suben a GitHub.
- **Descripción para publicar** (2026-12-09): con cada video se entrega un texto corto listo para pegar al publicarlo (2 a 4 líneas que despierten curiosidad, la pregunta para comentarios, el contacto de la marca y unos hashtags). Va en el mensaje final y al final del guion (`GUION-*.md`).
