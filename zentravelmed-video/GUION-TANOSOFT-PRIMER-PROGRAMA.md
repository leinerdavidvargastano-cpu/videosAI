# TanoSoft · Tu primer programa, paso a paso (≈80 s, vertical 9:16) — estilo serie

Composición: `TanoSoft-PrimerPrograma` (src/tanosoft/serie/primer.tsx con SerieTemplate.tsx) · Voz: `voz-tanosoft-primer-programa.json` (Brian C.) → `npm run voz -- --video tanosoft-primer-programa` · Salida: `out/tanosoft-primer-programa-final.mp4` · Miniatura: `miniaturas/tanosoft-PrimerPrograma.png` (también va como fotograma 0)

Cumple lo prometido al final de «¿Python o JavaScript?». Es un tutorial práctico de verdad: se hace en la consola del navegador con JavaScript, sin instalar nada. Primer video con la **venta** de TanoSoft («software a tu medida», regla del 2026-11-29): frase de venta, plano del sastre que mide el negocio y «Software a tu medida» junto al logo.

| Pieza | Voz | Planos (ambiente) |
|---|---|---|
| Gancho | Hoy vas a escribir tu primer programa sin instalar nada: solo necesitas un computador con navegador. Y al final te dejo todo el código en una imagen, para que lo copies. | Niño escribiendo (lila) · «Instalando…» tachado (rosa) · escritorio «Un computador con navegador» (menta) · regalo (arena) · código borroso con candado «al final» (noche) |
| Paso 1 | Paso uno: abre Chrome o Edge en cualquier página y presiona F12. Se abre un panel; entra a la pestaña que dice Consola. | Navegador que se abre · tecla F12 («En Mac: Cmd + Opción + J») · panel con la pestaña Consola |
| Paso 2 | Paso dos: escribe console.log, abre paréntesis, y entre comillas pon: Hola, mundo. Dale Enter… y ahí está tu primera línea de código. | Se escribe console.log("Hola, mundo") · tecla Enter · sale «Hola, mundo» con confeti |
| Paso 3 | Paso tres: haz que tu programa pregunte. Escribe let nombre igual a prompt, y entre comillas: ¿Cómo te llamas? Sale una ventanita; escribe tu nombre. | Niño con signos de pregunta · let nombre = prompt("¿Cómo te llamas?") · ventanita del navegador donde se escribe «Laura» |
| Seguir | Vas muy bien. Para no perderte lo que viene, sigue a TanoSoft. | Barra de avance «3 de 4 pasos» · botón Seguir |
| Paso 4 | Paso cuatro: que te salude. Escribe alert, y entre paréntesis: Hola, más nombre. Enter… ¡y tu programa te saluda por tu nombre! | Niño saludando · alert("Hola, " + nombre) · ventanita «Hola, Laura» con 🎉 |
| Dato | Y esto te va a gustar: ese mismo lenguaje, JavaScript, es el que hace funcionar los botones de casi todas las páginas que visitas. | Ciudad de pantallas de noche · pared de botones (Comprar, Me gusta, Enviar…) |
| Regalo | Aquí tienes el código completo, de principio a fin. Hazle pantallazo y pruébalo hoy mismo. | Caja que se abre · hoja «Tu primer programa» con los 4 pasos y el código (2,5 s extra) |
| Venta | Y si tu negocio necesita un programa hecho a su medida, para ventas, inventario o citas, en TanoSoft lo creamos por ti. | Sastre midiendo una tienda «Software a tu medida» · apps de Ventas, Inventario y Citas · el equipo de TanoSoft armando una app «Lo creamos por ti» |
| Próximo | En el próximo video: qué es un algoritmo, explicado con una receta de arepas. Nos vemos allá. | Arepas en el budare «Receta = algoritmo» · cierre TanoSoft «Software a tu medida» |

Comprobado: F12 abre las herramientas de desarrollador en Chrome y Edge; prompt() y alert() muestran las ventanitas «Esta página dice». Los datos de las apps de ejemplo (pedidos, inventario, citas) son de maqueta.
