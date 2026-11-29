# TanoSoft · Frontend y backend (≈40 s, vertical 9:16)

Composición: `TanoSoft-FrontendBackend` (src/tanosoft/frontback.tsx) · Voz: `voz-tanosoft-frontend.json` → `npm run voz -- --video tanosoft-frontend` · Salida: `out/tanosoft-frontend-backend-final.mp4`

Estilo tutorial (tú), analogía del restaurante, cortes duros, 2 planos por frase, música lo-fi (warm), voz a 1.2x. Gancho #2 del banco: «¿Cuál es la diferencia entre A y B?».

| Pieza | Voz | Planos |
|---|---|---|
| Gancho | ¿Cuál es la diferencia entre frontend y backend? Te lo explico con un restaurante. | Pantalla partida Frontend / Backend con "¿?" · Fachada del restaurante, la puerta se abre |
| Frontend | El frontend es el salón: todo lo que ves y tocas. Los botones, los colores y el menú de la app. | Salón con cliente, mesa y menú · App que se arma sola (colores, menú, botón) y un dedo toca "Pedir" |
| Backend | El backend es la cocina: no la ves, pero ahí se prepara todo. Guarda tus datos, revisa tu clave y procesa los pagos. | Cocina con chef, olla y vapor · Servidor + 3 tareas con ✅ |
| API | Y entre los dos va el mesero, que se llama API: lleva tu pedido a la cocina y te trae la respuesta. | Mesero que va del salón a la cocina y vuelve con el plato · Celular ⇄ API ⇄ servidor (pedido / respuesta) |
| Ejemplo | Por ejemplo, cuando tocas pagar, el frontend envía el pedido, el backend lo revisa, y en un segundo ves: pago aprobado. | Tocas "Pagar", el sobre vuela al servidor y se revisa · "Pago aprobado" con confeti |
| TanoSoft | En TanoSoft hacemos los dos: un frontend bonito y fácil de usar, y un backend rápido y seguro. | Tarjetas Frontend + Backend = TanoSoft · Iceberg: la app arriba, el backend bajo el agua |
| Cierre | Si no lo sabías, sigue a TanoSoft para más trucos de software. | Logo TanoSoft · chips Frontend / Backend / API |

Pendiente: generar la voz con ElevenLabs. Hasta entonces `src/voiceover-tanosoft-frontend.json` tiene tiempos **estimados** (la vista previa funciona, pero el render falla sin los mp3). Si la voz pronuncia mal "frontend", "backend" o "API", escríbelos como suenan en `voz-tanosoft-frontend.json` y agrega el mapa en `pantalla`.
