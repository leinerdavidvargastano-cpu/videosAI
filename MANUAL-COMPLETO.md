# Manual completo: cómo hacer los videos

Todo lo aprendido haciendo los videos de TanoSoft, Zen Travel Medellín y EdayCopy Digital, en un solo archivo. Actualizado el 2026-12-02.

Los detalles siguen en sus archivos: reglas en [INSTRUCCIONES.md](INSTRUCCIONES.md), lecciones por video en [aprendizajes.md](aprendizajes.md), estilos y registro en [estilos.md](estilos.md), animaciones en [animaciones.md](animaciones.md), ganchos en [ganchos.md](ganchos.md), efectos para grabaciones con persona en [efectos.md](efectos.md) y recursos en [recursos.md](recursos.md).

---

## 1. Para qué son los videos

- **Crecer una cuenta que empezó en 0 seguidores.** Cada video tiene que detener el scroll, retener hasta el final y convertir en seguidor.
- **Vender.** TanoSoft crea *software a tu medida*. Cada video enseña algo y, además, deja claro que hacemos programas a la medida de cada negocio.
- Las historias son las que mejor funcionaron (el LED azul). Por eso TanoSoft alterna **dos series**, un video de cada una:
  - **Curiosidades**: una historia de la tecnología contada como cuento.
  - **Aprender programación / tecnología práctica**: APIs, SQL, condicionales, procesador, RAM…
- Cada video anuncia al final el tema del siguiente. Si el usuario elige el próximo tema, manda su elección.

## 2. Duración y ritmo

| Regla | Valor |
|---|---|
| Duración mínima | **1 minuto** (lo normal: 65–90 s) |
| Ritmo | un corte cada **~2 s** (30 o más planos por minuto) |
| Final | **~3 s de aire** después de la última palabra; nunca cortar en seco |
| Música | se desvanece en el último 1,5 s |

## 3. Estructura de cada video (misma sintaxis, palabras distintas)

1. **Gancho** (2–3 s), sacado o adaptado de `ganchos.md`, con el plano más llamativo.
2. **Promesa del regalo** en los primeros ~8 s.
3. **Contenido**: puntos con número (o historia, comparación o paso a paso). Uno de ellos sorprende de verdad.
4. **Llamado a seguir** a mitad del video (puede ser una pregunta: «¿equipo azul o rojo?»).
5. **El regalo**: algo útil y comprobado, para tomar captura, con ~3 s extra en pantalla.
6. **Venta**: una frase corta de software a tu medida, con su propio plano (el sastre que mide un negocio, por ejemplo).
7. **Gancho al próximo video**: «en el próximo video…».
8. **Cierre**: seguir la página. En TanoSoft no hay tarjeta de contacto; en Zen Travel y EdayCopy sí.

### Ganchos que funcionan

| Fórmula | Ejemplo |
|---|---|
| ¿Qué es mejor: A o B? | ¿Qué es mejor para empezar a programar: Python o JavaScript? |
| ¿Cuál es la diferencia entre A y B? | ¿Cuál es la diferencia entre frontend y backend? |
| Si vas a hacer X, primero mira este video. | Si vas a crear tu primera página web, primero mira este video. |
| Si tuviera que empezar de cero… | …estas son las tres primeras cosas que haría. |
| ¿Sabías que…? | ¿Sabías que cada vez que haces arepas sigues un algoritmo? |
| Lista con sorpresa | Son seis cosas que Google revisa, y la sexta casi nadie la sabe. |
| Pregunta con misterio | ¿Por qué a los errores les decimos bug? La respuesta tiene alas. |

### Las historias (serie de curiosidades)

- Personas con nombre, un problema, un intento que fracasa o un conflicto, el logro y un dato final que sorprende.
- Cada frase de la historia tiene su propio plano y su propio ambiente.
- El mejor giro final contradice lo que el video acaba de contar (la polilla «inventó» la palabra bug → no, Edison ya la usaba).
- No van en lista con números, pero sí llevan regalo, llamado a seguir, venta y gancho al próximo video.

## 4. Que ningún video se parezca al anterior

Antes de escribir, mirar la tabla de registro de `estilos.md` y cambiar:

- **Cantidad de puntos** (3, 5, 6, 7, 9…) y **cuál sorprende** (el 2.º, el último…). Nunca «el cuarto» dos veces seguidas.
- **Tipo de regalo**, rotando: checklist · herramientas gratis · mapa o ruta · calendario · frases útiles · reto para hoy · truco extra secreto · código o plantilla · comparación en una sola imagen.
- **Estilo de animación** (nunca el mismo dos videos seguidos de la misma marca):
  - **A · Juguetes 3D**: muñequitos y objetos 3D, cámara que gira, ambientes de color.
  - **B · Papel recortado**: recortes con cinta, stop-motion a 12 fps, garabatos de marcador, pasar página.
  - **C · Tipografía en movimiento**: fondos planos, palabras gigantes, íconos de línea, cortes secos.
- **Las palabras**: misma estructura, frases nuevas. Antes de grabar, comparar el guion con los `voz-*.json` anteriores y con las listas de cierres y ventas ya usados en `ganchos.md`.
- **Ambientes**: cada ejemplo en su propio lugar (calle de día, restaurante, discoteca con neón, biblioteca, cocina, espacio, parque, estudio de color). La paleta de la marca va como acento, no como fondo de todo.
- **Transiciones**: al menos 5 tipos por video y nunca la misma dos veces seguidas (cubo, volteo, iris, reloj, empujón, zoom, látigo, barrido, pasar página, rasgar…).

## 5. El guion

- Español de Colombia, en tú, tono de tutorial práctico, como alguien que lo está haciendo.
- Explicar con analogías de la vida diaria: restaurante (frontend/backend), casa (HTML/CSS/JS), receta de arepas (algoritmo), pelea de boxeo (Intel o Ryzen).
- **Sin datos inventados.** Todo dato o regalo se comprueba en internet y la fuente queda en el campo `verificacion` del `voz-*.json`. Si solo algunas fuentes lo cuentan, la voz dice «según cuentan».
- Datos que cambian rápido (qué procesador es el más rápido) se buscan el mismo día.
- No prometer lo que nadie puede prometer (en SEO, Google dice que nadie puede pagar un mejor puesto).
- En comparaciones de marcas no se dibujan logos: solo colores y el nombre escrito.
- Sin precios, clientes, resultados ni datos de contacto inventados.
- Si el usuario cambia el tema prometido, lo prometido puede ir como regalo, para no quedar debiendo.

### Cuántos caracteres escribir

| Caracteres del guion | Resultado |
|---|---|
| ~0,058–0,060 s por carácter | Brian C. a velocidad 1,2 |
| ~1.200 | video de ~1:20 |
| ~1.250–1.350 | video de 75–90 s |
| 1.384–1.440 | se pasa: 1:32–1:34 |

- Sumar ~6 s de pausas y ~3 s de cierre.
- **Contar los caracteres antes de grabar** ahorra créditos (la primera versión del transistor tenía 2.112 y hubo que regrabar).
- Los años dichos completos alargan mucho: mejor «en el cuarenta y siete», o el año solo en pantalla.

### Pronunciación (voz) y subtítulos (pantalla)

La voz lee lo que se escribe como se pronuncia; el mapa `pantalla` del `voz-*.json` devuelve el texto bien escrito a los subtítulos.

| En la voz | En pantalla |
|---|---|
| Api, Yeison, ese cu ele | API, JSON, SQL |
| Guit, Guitjab | Git, GitHub |
| Hache Te Eme Ele, Yavascript | HTML, JavaScript |
| i siete doce setecientos H | i7-12700H |
| Serch Cónsol, Peich Spid Ínsaits | Search Console, PageSpeed Insights |
| Shókli, Bardín, Sílicon Váli | Shockley, Bardeen, Silicon Valley |
| Sen Trável Medellín | Zen Travel Medellín |
| Edai Copi Digital | EdayCopy Digital |

## 6. La voz

| Marca | Voz | ID | Modelo y velocidad |
|---|---|---|---|
| TanoSoft | Brian C. – Professional Latin Narrator | `uCQe5kObQIjtylU0HL3m` | `eleven_v3`, 1,2 |
| Zen Travel Medellín | Lina – Colombian Warm & Confident | `yfUfwZTRubVrsUZWqzwp` | `eleven_v3`, 1,2 |

- ElevenLabs plan Starter. La clave va en `.env` y la escribe el usuario.
- Nada en inglés: ni acento gringo ni textos en pantalla en inglés (salvo marcas y código).
- Voces descartadas: Valentina (Zen), las voces de Microsoft (edge-tts) y Jessica (acento gringo, era del plan gratis).
- Lina habla más rápido: revisar los tiempos de los planos con las marcas de tiempo de las palabras después de grabar.
- `eleven_v3` sale bajita (~-17 LUFS): siempre normalizar a -14 LUFS.

## 7. La imagen (pantalla vertical 1080 × 1920)

### Zonas de la pantalla

| Zona | Qué hay ahí |
|---|---|
| Arriba a la izquierda | el logo: no poner textos |
| Arriba a la derecha | número de la lista y, debajo (y ≈ 290–420), la nota del regalo |
| y = 1.400 a 1.650 | subtítulos: nada importante por debajo de y = 1.380 |
| Pantalla dividida (abajo) | la mitad de abajo empieza en 960; lo útil va en sus primeros 400 px |
| Estilo C, paneles divididos | textos en y ≥ 480 |
| Tarjeta «ROUND n» | título en y ≈ 420, subtítulo en y ≈ 585 (el número grande golpea en y ≈ 700–1.030) |

### Texto

- Anton a 130 px: ~20 caracteres por línea; a 100 px: ~26; a 80 px: ~32 (mejor partir en dos).
- `Stretch` solo para palabras cortas (1–6 letras).
- La letra Permanent Marker (estilo B) no tiene minúsculas: i5, i7, iPhone van en Caveat 700.
- La hoja del regalo tiene que caber completa arriba de los subtítulos, con letra de 50 px o más (código: 47 px), y quedarse ~3 s (`hold: 100`).
- Los emojis de banderas salen como letras en Windows: no usarlos.

### 3D

- Kit: `src/tanosoft/led/kit3d.tsx` (`Stage`, `Toy` con ánimos y poses, `orbit()`, `lerp3()`, `Confetti`, `Sparks`, `Smoke`…). Render con `--gl=angle`.
- La primera versión casi siempre queda con la cámara muy cerca: objeto de ~1 unidad → cámara a 3–4; personajes → ≥ 6; una casa entera → ≥ 8,5; edificio de 5 unidades → 11–14.
- Un objeto plano visto de lado desaparece: inclinarlo hacia la cámara o mirar desde arriba.
- Metal claro: gris claro, `metalness` ≈ 0,3 y `roughness` ≈ 0,3 (con `metalness` alto sale casi negro).

### Otros trucos

- Un fondo SVG tiene que llegar hasta y = 1.920 o queda una franja vacía.
- Lo que sube (gotas, flechas) necesita un tope antes del texto: revisar el último cuadro de su recorrido.
- Si un plano explica pasos, dibujarlo estático y claro, no con letras volando.
- Un **hilo visual que se repite** hace que una lista se entienda sin perderse (la etiqueta del procesador con cada parte en su color, la memoria con su muesca, la barra de Google que se escribe sola).
- La sorpresa más fuerte es la que cambia una decisión de compra, con un dato medido y la fuente en pantalla.
- El regalo de código («reto para hoy») se prueba antes en Node o en la consola del navegador.

### Las 19 señales de «hecho con IA» (evitarlas)

Flechas en todos los botones · puntos « · » entre palabras · etiquetas pequeñas encima de todo · fondos crema · una palabra en cursiva · ✨ · todo dentro de tarjetas · la palabra «silencioso» · secciones numeradas por adorno · puntitos verdes que parpadean · brillos detrás del título · la fuente Instrument Serif · bordes de color a la izquierda · tres tarjetas con íconos · píldoras encima del título · la palabra «real» · estadísticas inventadas · frases de dos palabras · apariciones al hacer scroll.

## 8. La miniatura

- Cada video se entrega con **su** miniatura (PNG 1080 × 1920), solo la del video nuevo.
- También es el **fotograma 0** del video (`withCover`), así ninguna plataforma muestra una portada blanca.
- Diseño: título enorme de 2–5 palabras, un muñequito con emoción o el objeto del tema, logo con «Software a tu medida», alto contraste, todo lo importante en el centro.
- Al publicar: en Instagram y Facebook se sube desde la galería; en TikTok y Shorts se elige el primer fotograma.

## 9. El proceso, paso a paso

1. **Tema**: el que prometió el video anterior (o el que elija el usuario), respetando la rotación de series.
2. **Variedad**: estilo, cantidad de puntos, cuál sorprende y tipo de regalo, distintos al video anterior (`estilos.md`).
3. **Guion** en `zentravelmed-video/voz-<nombre>.json`: una escena por pieza, con `pantalla` y `verificacion`. Contar caracteres.
4. **Comprobar datos** en internet y anotar las fuentes.
5. **Voz**:
   ```powershell
   npm run voz -- --video <nombre>
   ```
   Para regrabar solo algunas escenas: `npm run voz -- --video <nombre> 2 5`.
6. **Armar** en Remotion: `src/tanosoft/serie/<nombre>.tsx` con `makeSerieVideo` (cada escena con sus planos y el peso `w` de cada plano).
7. **Registrar** la composición y su `Miniatura-<Nombre>` en `src/Root.tsx`.
8. **Revisar antes del render** (sobre todo en 3D, que tarda ~6 min): sacar 6–8 fotogramas sueltos.
   ```powershell
   npx remotion still <Id> prueba.png --gl=angle --frame=N --scale=0.25
   ```
   El cuadro de inicio de cada escena es la suma de `ceil(segundos/1.2*30)+6` (+ `hold`).
9. **Renderizar**:
   ```powershell
   npx remotion render <Id> out/<nombre>.mp4 --concurrency=4 --gl=angle
   ```
   ```powershell
   npx remotion still Miniatura-<Nombre> ../miniaturas/<nombre>.png
   ```
   Si Chrome se cae con mucho desenfoque: `--concurrency=3 --timeout=120000`.
10. **Hoja de fotogramas** para buscar textos tapados, cosas cortadas y espacios vacíos:
    ```powershell
    ffmpeg -i video.mp4 -vf "fps=1/2.4,scale=270:-1,tile=8x6" -frames:v 1 hoja.png
    ```
11. **Normalizar el audio** a -14 LUFS:
    ```powershell
    ffmpeg -i video.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v copy -c:a aac -b:a 192k video-final.mp4
    ```
12. **Comprobar** con ffprobe que dure 60 s o más.
13. **Entregar** el video y su miniatura.
14. **Subir a GitHub** (repo `videosAI`, rama `videos-remotion`): código, guion, voz, miniatura, la fila nueva en `estilos.md`, el gancho, el cierre y la venta en `ganchos.md`, y lo aprendido en `aprendizajes.md`. El .mp4 no se sube.

## 10. Las marcas

| | TanoSoft | Zen Travel Medellín | EdayCopy Digital |
|---|---|---|---|
| Qué es | la empresa del usuario: software a tu medida | agencia de viajes atendida por personas | reparación y alquiler de fotocopiadoras en Medellín |
| Colores | vinotinto y beige (como acento) | los de su web | CMYK: cian, magenta, amarillo, negro |
| Voz | Brian C. | Lina | — |
| Venta | «software a tu medida», cada vez dicho distinto | «te atiende una persona y te cotiza como tú lo deseas» | — |
| Cierre | seguir la página, sin contacto | contacto (WhatsApp, web, correo) | contacto pequeño al final |
| Pendiente | logo real y contacto | — | condiciones reales del alquiler |

## 11. Herramientas y recursos

- **Remotion** (proyecto `zentravelmed-video/`) con `@remotion/transitions`.
- **Kits propios**: 3D en `src/tanosoft/led/kit3d.tsx`, papel en `src/estilos/papel.tsx`, tipografía en `src/estilos/tipo.tsx`, plantilla de la serie en `src/tanosoft/serie/SerieTemplate.tsx`, mapas en `src/marathon/MapShot.tsx`.
- **ElevenLabs** (voz), **FFmpeg** (revisar y normalizar).
- **Sonido**: Earshot (genera efectos y música de fondo: `bed/playful`, `bed/warm`, `bed/8bit`), la skill Real SFX (pone efectos reales en el cuadro exacto) y Openverse (sonidos con licencia abierta; revisar la licencia).
- **Higgsfield** para piezas de marketing en imagen (`marketing-higgsfield/`); revisar el saldo antes de generar.

## 12. Los errores que ya no hay que repetir

- Videos de 40 s → ahora mínimo 1 minuto.
- Todo con el mismo fondo vinotinto y el mismo corte → ambientes y transiciones variadas.
- Siempre «el cuarto te va a volar la cabeza» y el mismo regalo → variar número, sorpresa y regalo.
- Las mismas frases de cierre en todos → reescribirlas cada vez.
- Portada blanca → miniatura como fotograma 0.
- Final cortado en seco → 3 s de aire.
- Voz con acento gringo → voces latinas fijas por marca.
- Videos de Zen que solo mostraban la página web → animación, mapas y personajes; la web solo en algunos planos.
- Guiones de más de 2.000 caracteres → contar antes de grabar.
- Cámara 3D muy cerca y textos tapados por los subtítulos → revisar fotogramas sueltos y la hoja antes de entregar.
