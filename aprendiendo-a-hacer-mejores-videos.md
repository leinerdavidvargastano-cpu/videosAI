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

## Próximo material del usuario

(Pegar aquí, con fecha, cada texto o imagen que mande, y debajo cómo se aplica.)
