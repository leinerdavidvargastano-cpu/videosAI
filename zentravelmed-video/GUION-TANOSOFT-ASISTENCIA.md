# TanoSoft · «¿Cuántos fueron el domingo?» La app de asistencia de la iglesia (vertical 9:16)

**Estado: APROBADO, EN PAUSA (2026-12-08).** El usuario dijo «Me gusta, hazlo». La voz está escrita en `voz-tanosoft-asistencia.json` (1.645 caracteres), pero ElevenLabs no la generó: a la cuenta solo le quedaban 23 créditos.

- **Origen:** el usuario pidió un video que presente el software que hizo: el Sistema de Asistencia de la IPUC Villanueva. Problema que resuelve: llevar el registro de quienes asisten a los cultos (niños, adolescentes, hermanos y visitas) y verlo en gráficas: qué día fue el más asistido, dónde están los picos, barras por culto.
- **Idea del usuario para arrancar:** una historia. A le pide la asistencia a B; B no sabe cuántos hermanos fueron a ese culto, se le perdió el cuaderno donde la anotaba y la necesitan con urgencia. B dice: «si tan solo existiera una aplicación para llevar un mejor control».
- **Objetivo:** mostrar que en TanoSoft **sabemos hacer aplicaciones** y animar a iglesias y negocios a pedir la suya. Es el primer video que muestra un trabajo hecho por TanoSoft, no un tema para aprender.
- **Archivos previstos:**
  - composición `TanoSoft-Asistencia` en `src/tanosoft/serie/asistencia.tsx`;
  - voz en `voz-tanosoft-asistencia.json` (Brian C., `eleven_v3`, velocidad 1.2);
  - miniatura `Miniatura-Asistencia` → `../miniaturas/asistencia.png`.

## Variedad frente a los videos anteriores

| | Este video | Los anteriores |
|---|---|---|
| Estilo | **A · muñequitos 3D** para la historia (el pastor y el secretario) + **la app de verdad** dentro de un celular y un portátil 3D (efectos UI world y phone mockup) | Funciones fue C; React, B |
| Forma | **Historia con un problema y su solución**, sin lista con números; después, 3 cosas que hace la app y sorprende **la 3.ª** (la gráfica) | Funciones: lista de 3 |
| Regalo | **lista para revisar (checklist)**: 6 datos que conviene anotar en cada culto, sirva o no una app | Funciones regaló una comparación en una sola imagen |
| Serie | Ni curiosidad ni programación: **caso de TanoSoft**. El cierre anuncia el próximo video: POO (programación orientada a objetos) | — |

## Personajes

- **El pastor** (A): pide la asistencia. Muñequito 3D con camisa blanca y corbata, Biblia bajo el brazo.
- **Andrés, el secretario** (B): lleva la asistencia en un cuaderno. Muñequito con gafas, lapicero detrás de la oreja. El nombre es inventado; no se usa a nadie de la iglesia.
- No sale ninguna persona de la iglesia ni su nombre. En las pantallas de la app solo van **datos de demostración**.

## Guion (voz)

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · Gancho (la explosión primero) | «Andrés, ¿cuántos hermanos vinieron el domingo?» … Y Andrés no tenía ni idea. | Primer plano del pastor con el celular en la oreja (**vertigo**: el fondo se estira) · corte a Andrés, que se congela con el teléfono · **burbuja de comentario**: «¿cuántos vinieron?» |
| 2 · El problema | Todo estaba en un cuaderno. Y el cuaderno… se perdió. | Andrés revuelve el escritorio: papeles que vuelan a varias profundidades (**depth scatter**) · cajón vacío · el cuaderno en cámara lenta cayendo detrás de un mueble (el público lo ve, Andrés no) |
| 3 · La urgencia | Y la necesitaban para hoy: niños, adolescentes, hermanos y visitas, culto por culto. | Reloj de pared que corre rápido · la lista de 4 grupos que aparece y se tacha sola · Andrés sudando |
| 4 · La frase del usuario | «Si tan solo existiera una aplicación para llevar todo esto…» | Andrés mira al cielo; **zoom-through**: la cámara entra en la pantalla de su celular apagado |
| 5 · Curiosidad (antes de ~8 s) | Esa aplicación existe, y la hicimos nosotros. Pero lo mejor no es dónde se anota: es lo que te muestra después. | Sale del celular a un portátil 3D con la pantalla de inicio de sesión de la app · logo «TS» en la esquina |
| 6 · Cosa 1: anotar en segundos | Uno: al final del culto, el secretario abre la app y escribe cuántos niños, adolescentes, hermanos y visitas llegaron. Y listo: queda guardado, aunque se pierda el celular. | **Phone mockup**: celular 3D que gira con la pantalla de registro (grabación de la app) · cuatro contadores que suben · sello «guardado en la nube» · el cuaderno perdido aparece y se aleja |
| 7 · Cosa 2: todo a la mano | Dos: desde el inicio ves la asistencia, las noticias de la iglesia con fotos y un mapa con el templo y los cultos de barrio. | **UI world**: las tarjetas de inicio (Asistencia, Noticias, Mapa) flotan alrededor de Andrés · el mapa de Villanueva con el pin del templo (**sticky text** pegado al pin) |
| Seguir | Y aquí viene la parte que convence a cualquier pastor. Sigue a TanoSoft para que no te pierdas el próximo programa que construyamos. | Botón Seguir que se presiona → Siguiendo · el pastor asiente |
| 8 · Cosa 3: la gráfica (la sorpresa) | Tres: las gráficas. Barras por culto, el día más asistido y los picos del mes, sin sumar nada a mano. Lo que antes tomaba una tarde, ahora sale con un toque. | Gráfica de barras que crece barra por barra · flecha de marcador en el pico con «el día más asistido» · línea de subidas y bajadas · **before + after** con barra deslizante: cuaderno con sumas tachadas / gráfica limpia |
| 9 · Cierre de la historia | El pastor volvió a llamar. Esta vez, Andrés respondió antes de que terminara la pregunta. | Pastor al teléfono · Andrés le muestra el celular con la gráfica · **pull-back reveal**: la cámara se aleja y se ve el templo entero lleno |
| 10 · Regalo (checklist) | Te dejo lo que conviene anotar en cada culto, tengas app o no: fecha y tipo de culto, niños, adolescentes, hermanos, visitas nuevas y quién lo anotó. Tómale pantallazo. | Una sola hoja con 6 casillas que se marcan una a una · **queda quieta 3 s** para la captura |
| 11 · Venta | Esto lo hicimos para una iglesia, pero puede ser tu tienda, tu colegio o tu taller. En TanoSoft creamos el programa que tu negocio necesita, a la medida. | La app se transforma: el título cambia a «Inventario», «Matrículas», «Citas» · logo TanoSoft completo sobre fondo claro · **«SOFTWARE A TU MEDIDA»** · tanosoft.onrender.com |
| 12 · Pregunta para comentarios + próximo | ¿Y en tu iglesia cómo llevan la asistencia: cuaderno, Excel o de memoria? Te leo en los comentarios. En el próximo video: la programación orientada a objetos, explicada con un molde de galletas. | Tres opciones en pantalla: 📓 cuaderno · 📊 Excel · 🧠 memoria · código `class Galleta` y tres galletas de distinto sabor · cierre TANOSOFT · 3 s de aire |

- **Pronunciación** (mapa `pantalla` del json):
  - «Tanosóft» → TanoSoft;
  - «Éxel» → Excel.
- **Frases nuevas:** antes de grabar se comparan con los `voz-*.json` anteriores; el llamado a seguir, la venta y el anuncio del próximo no repiten frases de otros videos.
- **Duración estimada:** ~1.250 caracteres de voz → ~1:15, más 3 s del regalo quieto y 3 s de aire. Cumple el mínimo de 1 minuto.

## Efectos (al menos 6 de los 16)

vertigo (03), burbuja de comentario (16), depth scatter (15), zoom-through (02), phone mockup (05), UI world (08), sticky text (12), before + after (13), pull-back reveal (14).

## Lo que hay que comprobar antes de grabar

La app pide usuario y contraseña (solo para secretarios), así que no se entró a ella. Todo lo que dice la voz se cambia si la app no lo hace así:

| Lo que dice el guion | Cómo se comprueba |
|---|---|
| Se anota por culto: niños, adolescentes, hermanos y visitas | Lo dijo el usuario (2026-12-08); se confirma en la grabación |
| Gráficas de barras, día más asistido y picos | Lo pidió el usuario; **hay que confirmar que la app ya las tiene**. Si no, se muestran solo las que existan o se hacen antes de grabar |
| Inicio con Asistencia, Noticias (con fotos) y Mapa con el templo y los cultos de barrio | README del proyecto y tanosoft.onrender.com |
| «Queda guardado aunque se pierda el celular» | Los datos van en PostgreSQL en el servidor (README) |
| La sección Visitas | Según el README todavía es de demostración: la voz habla de visitas como dato que se anota, no de la sección Visitas |

## Lo que se necesita del usuario

1. **Grabación de pantalla de la app** (celular o computador), con datos de demostración: registrar un culto, el inicio con sus tarjetas, el mapa, las noticias y las gráficas. Las grabaciones van en `public/asistencia/`, fuera del repo.
2. Confirmar que se puede decir que la app es de la **IPUC Villanueva** o si se dice solo «una iglesia» (el guion dice «una iglesia»).

## Miniatura (también es el cuadro 0)

Andrés en 3D con las manos en la cabeza y el cuaderno cayendo, a su lado un celular con la gráfica de barras; texto enorme **«¿CUÁNTOS VINIERON?»** y la marca TanoSoft con «Software a tu medida». Todo lo importante al centro.
