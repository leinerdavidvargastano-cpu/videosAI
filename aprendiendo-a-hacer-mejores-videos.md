# Aprendiendo a hacer mejores videos

El usuario dijo el 2026-12-01: «aprende a hacer videos mejores, te voy a pasar texto para que lo guardes, porque esos videos están muy sencillos, necesito que estén mejor». Aquí se guarda **todo lo que manda**, tal cual y con la fecha, y debajo cómo se aplica en estos videos (Remotion + muñequitos 3D, sin presentador en cámara). Leer este archivo antes de hacer cualquier video.

## Diagnóstico de los videos hasta ahora (2026-12-01)

Lo que los hace ver sencillos, para corregirlo:

- Muñequitos y objetos muy básicos (esferas, cápsulas y cajas sin textura).
- Luz plana: sin sombras, contraluz, niebla, reflejos ni profundidad de campo.
- Cámara repetida: casi siempre órbita o acercamiento recto.
- Los personajes «están», no actúan la historia ni reaccionan entre ellos.
- Demasiado texto grande encima de la imagen.
- Sonido pobre: música genérica y pocos efectos sincronizados con lo que pasa.
- Transiciones de catálogo (cubo, iris, barrido) en vez de cortes que salen de la acción.

---

## Material 1 · «16 video effects Claude can create» (2026-12-01)

Imagen guardada en [referencias/16-efectos-claude.png](referencias/16-efectos-claude.png). Es de un creador que habla a cámara con su figura recortada; en nuestros videos el «presentador» es un muñequito, un objeto o la escena.

| # | Efecto | Qué es | Cómo hacerlo en nuestros videos | ¿Ya lo usamos? |
|---|--------|--------|-------------------------------|----------------|
| 01 | Headline wall | Muro de titulares o tarjetas que aparecen uno tras otro detrás del sujeto | Tarjetas de noticia (inventadas solo como diseño, sin falsificar medios reales) que entran escalonadas y llenan la pantalla detrás del muñequito; la cámara retrocede | No |
| 02 | Zoom-through cut | La cámara atraviesa un objeto y sale en la escena siguiente | Corte propio: la cámara 3D avanza hasta meterse en el objeto (pantalla, ventana, agua, cofre) y la escena nueva arranca saliendo de algo parecido. Reemplaza al cubo/iris | No (solo el `zoom` 2D) |
| 03 | Vertigo | Dolly zoom: la cámara se aleja mientras el lente hace zoom; el sujeto queda igual y el fondo se estira | En Three.js: mover la cámara hacia atrás y bajar el `fov` al mismo tiempo (`fov = 2·atan(alto / (2·distancia))`). Para momentos de impacto («¡explota!», «casi nadie lo sabe») | No |
| 04 | Green screen | El sujeto recortado sobre otro fondo | El muñequito o el objeto sobre un fondo real o ilustrado (foto de Cartagena, mapa, documento antiguo) con sombra en el piso para que no flote | No |
| 05 | Phone mockup | Celular con una pantalla que se mueve | Celular 3D que entra girando y muestra el WhatsApp de la marca, la web o el chat con la asesora | No |
| 06 | Digital zoom | Acercamiento brusco en edición | Golpe de zoom (escala 100 → 130 % en 3–5 cuadros) + sonido *whoosh* en las frases clave | Parcial (`PUNCH` en los primeros videos) |
| 07 | **Paper cut** (resaltado en la imagen) | Todo como recortes de papel con borde blanco, sombra y movimiento de stop-motion | Estilo B ya existe (`src/estilos/papel.tsx`). Mejorarlo: borde blanco grueso alrededor de cada recorte (como el de la imagen), varias capas a distintas profundidades y movimiento a 12 cuadros por segundo | Sí, en TanoSoft y Zen (crucero) |
| 08 | UI world | Ventanas y botones de apps flotando alrededor | Tarjetas de interfaz (chat de WhatsApp, cotización, mapa) flotando en 3D alrededor del muñequito, con sombra y profundidad | No |
| 09 | Orbit | La cámara gira alrededor del sujeto | Ya se usa mucho: **usarla menos** y solo para presentar algo importante, con un sujeto que se mueve mientras la cámara gira | Sí (demasiado) |
| 10 | Frame break | El sujeto se sale del marco | El muñequito o el objeto (el galeón, la bomba, el tóner) rompe el borde de una foto o tarjeta y sobresale hacia la cámara | No |
| 11 | Doodle boil | Garabatos a mano que tiemblan | Flechas, círculos y subrayados blancos que se dibujan solos y tiemblan cada 2–3 cuadros encima de lo que se explica (kit `Doodle` del estilo B) | Parcial |
| 12 | Sticky text | Texto pegado a algo que se mueve | Etiquetas que siguen a un objeto 3D en movimiento (proyectar la posición 3D a la pantalla en cada cuadro), por ejemplo «Enola Gay» pegado al avión o «tóner» pegado al cartucho | No |
| 13 | Before + after | Antes y después lado a lado o con barra deslizante | Pantalla partida con una barra que se desliza: Hiroshima 1945 / hoy, copia rayada / copia limpia, ruina / ciudad | No |
| 14 | Pull-back reveal | La cámara se aleja y revela que la escena era parte de algo más grande | Empezar muy cerca de un detalle (una moneda, un delfín del cañón, un ojo) y alejarse hasta mostrar el barco entero o la ciudad | No |
| 15 | Depth scatter | Objetos dispersos a varias profundidades, con desenfoque | Muchos objetos (monedas, hojas, papeles, iconos) flotando delante y detrás del sujeto, los cercanos desenfocados (profundidad de campo) y moviéndose a distinta velocidad (paralaje) | No |
| 16 | Comment bubble | Burbuja de comentario de redes que aparece | Burbujas tipo comentario de TikTok/Instagram con una pregunta del público («¿y cuánto vale el tesoro?») que el video responde; sirve como gancho o para cambiar de tema | No |

### Qué cambia desde ya

1. Cada video usa **al menos 6 de estos 16 efectos**, elegidos según la historia, y nunca el mismo efecto dos veces seguidas.
2. Prioridad para construir primero (son los que más cambian la calidad): **zoom-through cut (02)**, **vertigo (03)**, **pull-back reveal (14)**, **depth scatter (15)**, **sticky text (12)** y **before + after (13)**.
3. La órbita (09) deja de ser el movimiento por defecto.
4. Cada efecto nuevo se programa una sola vez como componente reutilizable (en `src/efectos/`) y se prueba en un clip corto antes de usarlo en un video completo.

---

## Material 2 · «Tu video no era aburrido: su explosión llegaba tarde» (2026-12-01)

Texto del usuario, tal cual:

> ¿Por qué tus videos no captan la atención de las personas? Porque guardas la explosión para el final y para entonces ya no hay nadie. Imagina una plaza llena y cada persona viendo su celular. Prendes tu cohete con un «hola, bienvenidos, hoy les voy a hablar de...» y la mecha apenas avanza. En tres segundos, la gente ya se fue. Y sí, tu cohete explota y está increíble, pero en una plaza vacía. Por eso, voltea tu video: lo mejor que ibas a decir al final, dilo primero. Pero un estallido solo dura un segundo y la gente vuelve a bajar la mirada. Así que deja otra mecha prendida: una pregunta que solo se contesta si se quedan. Cada respuesta prende el siguiente cohete y nadie se va hasta el último. Tu video no era aburrido: su explosión llegaba tarde.

### Las reglas que salen de aquí

1. **Voltear el video.** El dato más fuerte, la imagen más impactante o el resultado va en el **primer segundo**, no al final. Nada de «hola», «bienvenidos», «hoy te voy a contar», ni de arrancar con fecha y lugar.
2. **Primer cuadro = la explosión también en imagen.** El plano 1 es el más espectacular del video (el barco explotando, la nube en hongo, el tesoro), no un paisaje tranquilo.
3. **Dejar otra mecha prendida enseguida.** Justo después del estallido, una pregunta que solo se responde si se quedan («¿y sabes por qué todavía nadie lo ha sacado?»).
4. **Cadena de cohetes.** Cada respuesta prende la siguiente pregunta: el video es una cadena de pregunta → respuesta → pregunta nueva, cada 8–12 s. Nunca un tramo largo de explicación sin una pregunta abierta.
5. **El último cohete también explota.** El cierre (la venta) llega como respuesta a la última pregunta, no como un anuncio pegado.

### Así fallaban nuestros videos

| Video | Cómo arrancaba (mecha lenta) | Dónde estaba la explosión |
|---|---|---|
| Hiroshima | «Hiroshima, 6 de agosto del 45. Son las 8:14…» | La explosión en el segundo ~25 y los datos sorprendentes después del minuto |
| Galeón San José | «Mar Caribe, 8 de junio de 1708. Frente a Barú…» | Los 20.000 millones y la pelea por el tesoro en el medio; el hallazgo con el robot al minuto |
| EdayCopy (insumos, errores, extintor) | Pregunta tipo «¿sabías que…?» (mejor), pero el dato fuerte llegaba después | El extintor sí iba en el gancho; los demás guardaban la sorpresa para el punto 2 o 5 |

### Ejemplo: el galeón volteado

- **0–2 s (explosión):** «Hay 20.000 millones de dólares hundidos frente a Cartagena… y cuatro países se pelean por ellos.» (Imagen: el cofre de oro en el fondo del mar, con las 4 banderas.)
- **Mecha 1:** «¿Cómo llegó ese tesoro ahí?» → la batalla de 1708 y el hundimiento.
- **Mecha 2:** «Pasaron 300 años… ¿y cómo lo encontraron?» → el robot y los delfines de los cañones.
- **Mecha 3:** «¿Y por qué todavía no lo han sacado?» → la pelea en La Haya y las primeras piezas.
- **Último cohete:** «¿Y tú puedes ir a verlo?» → «el galeón no, pero sí la ciudad que lo esperaba: Cartagena» → venta de Zen.

### Ejemplo: Hiroshima volteado

- **0–2 s:** «Esta bomba explotó a 600 metros del suelo… y tres días después, un tranvía volvió a andar por esa ciudad.»
- **Mecha 1:** «¿Cómo sobrevive una ciudad a esto?» → la historia de esa mañana.
- **Mecha 2:** «Pero lo más increíble fue un hombre que sobrevivió a dos bombas…» → Yamaguchi.
- **Último cohete:** «¿Y qué hay hoy donde cayó?» → la Cúpula, la Llama, Miyajima → venta de Zen.

---

## Próximo material del usuario

(Pegar aquí, con fecha, cada texto o imagen que mande, y debajo cómo se aplica.)
