# TanoSoft · Frontend y backend (≈70 s, vertical 9:16; mínimo 1 minuto)

Composición: `TanoSoft-FrontendBackend` (src/tanosoft/frontback.tsx) · Voz: `voz-tanosoft-frontend.json` → `npm run voz -- --video tanosoft-frontend` · Salida: `out/tanosoft-frontend-backend-final.mp4`

Estilo tutorial (tú), analogía del restaurante, cortes duros, 2 planos por frase, música lo-fi (warm), voz a 1.2x. Gancho #2 del banco: «¿Cuál es la diferencia entre A y B?».

| Pieza | Voz | Planos |
|---|---|---|
| Gancho | ¿Cuál es la diferencia entre frontend y backend? Si vas a crear una app, primero tienes que entender esto. Te lo explico con un restaurante. | Pantalla partida Frontend / Backend con "¿?" · Plano de una app con 💡 · Fachada del restaurante |
| Frontend | El frontend es el salón: todo lo que ves y tocas. Los botones, los colores, las letras y el menú de la app. Tiene que verse bonito, pero sobre todo ser fácil de usar. | Salón con cliente y menú · App que se arma sola y un dedo toca "Pedir" · Balanza: "Fácil de usar" pesa más que "Bonito" |
| Herramientas frontend | Se construye con tres cosas: HTML, que arma la estructura; CSS, que le pone el estilo; y JavaScript, que hace que reaccione cuando lo tocas. | Capas HTML / CSS / JavaScript que caen y se apilan · El mismo botón: feo (HTML) → con estilo (CSS) → reacciona al tocarlo (JS) |
| Backend | El backend es la cocina: no la ves, pero ahí se prepara todo. Guarda tus datos, revisa tu clave y procesa los pagos. | Cocina con chef, olla y vapor · Servidor + 3 tareas con ✅ |
| Herramientas backend | Ahí se programa con lenguajes como Python o JavaScript, y se usa una base de datos, que es como la despensa: ahí se guarda todo lo que la app necesita recordar. | Tarjetas Python y JavaScript (Node.js) con código que se escribe · Despensa con frascos (usuarios, pedidos, pagos, menú) + base de datos |
| API | Y entre los dos va el mesero, que se llama API: lleva tu pedido a la cocina y te trae la respuesta. | Mesero que va del salón a la cocina y vuelve con el plato · Celular ⇄ API ⇄ servidor |
| Ejemplo | Por ejemplo, cuando tocas pagar, el frontend envía el pedido, el backend revisa tu tarjeta, lo guarda en la base de datos, y en un segundo ves: pago aprobado. | Tocas "Pagar" y el sobre vuela al servidor · El pedido #1024 se guarda en la tabla · "Pago aprobado" con confeti |
| Si falla | Si el salón es feo y confuso, el cliente se va. Pero si la cocina falla, la comida nunca llega. Por eso los dos importan. | App fea y caótica, el cliente se va · Servidor en llamas, "Error 500", "Los dos importan" |
| TanoSoft | En TanoSoft hacemos los dos: un frontend bonito y fácil de usar, y un backend rápido y seguro. | Tarjetas Frontend + Backend = TanoSoft · Iceberg: la app arriba, el backend bajo el agua |
| Cierre | Si no lo sabías, sigue a TanoSoft para más trucos de software. | Logo TanoSoft · chips Frontend / Backend / API |

Pronunciación: en la voz se escribe "hache te eme ele" y "ce ese ese"; en pantalla sale "HTML" y "CSS" (mapa `pantalla`, que ahora acepta frases de varias palabras).

Pendiente: generar la voz con ElevenLabs. Hasta entonces `src/voiceover-tanosoft-frontend.json` tiene tiempos **estimados** (la vista previa funciona, pero el render falla sin los mp3). Si la voz pronuncia mal "frontend", "backend" o "API", escríbelos como suenan en `voz-tanosoft-frontend.json` y agrega el mapa en `pantalla`.
