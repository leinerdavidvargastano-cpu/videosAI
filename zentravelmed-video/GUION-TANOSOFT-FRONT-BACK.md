# TanoSoft · Frontend y backend (≈42 s, vertical 9:16, 3D)

Composición: `TanoSoft-FrontBack` (src/tanosoft/frontback/frontback.tsx + utilería 3D en restaurante.tsx + teléfono 2D en telefono.tsx) · Voz: `voz-tanosoft-front-back.json` → `npm run voz -- --video tanosoft-front-back` · Salida: `out/tanosoft-front-back-final.mp4`

Render: `npx remotion render TanoSoft-FrontBack out/tanosoft-front-back.mp4 --gl=angle --concurrency=3 --timeout=120000`, luego loudnorm a -14 LUFS.

Gancho del banco: «¿Cuál es la diferencia entre A y B?». Explicación con un restaurante: el salón es el frontend y la cocina es el backend. 20 planos con corte duro, muñequitos 3D, vinotinto y beige, voz a 1.2x.

| Pieza | Voz | Planos |
|---|---|---|
| Gancho | ¿Cuál es la diferencia entre el frontend y el backend? Imagina un restaurante. | Teléfono con la app («Frontend») · El teléfono se voltea: engranajes, base de datos y servidor («Backend») · Restaurante desde la calle, dos clientes entrando |
| Frontend | El frontend es el salón: las mesas, el menú y el mesero. En una app, es todo lo que ves y tocas. | Salón con mesas, clientes y mesero con bandeja · El mesero toma el pedido, el cliente señala el menú · La app se arma pieza por pieza y el dedo toca el botón |
| Backend | El backend es la cocina: no la ves, pero ahí se preparan los pedidos y se guardan los ingredientes. | Cocina vista desde arriba; la cámara baja detrás de la pared y ya no se ve · Chef revolviendo ollas, sartén con chispas · Chef guardando un frasco en la despensa |
| Pedido | Cuando tocas «comprar», el frontend lleva el pedido a la cocina, el backend lo revisa en la base de datos y te responde en segundos. | Dedo toca «Comprar» y sale volando la comanda · Mesero lleva la comanda hasta la puerta de la cocina · Despensa = «Base de datos»: se busca el frasco y se enciende en verde · Llega el plato, se levanta la tapa, la app dice «Pedido listo ✓» |
| Los dos | Un salón bonito con una cocina lenta deja a todos con hambre. Y la mejor cocina, sin salón, no tiene clientes. | Cocina con humo, comandas acumuladas y el reloj volando · Clientes tristes con platos vacíos · App que se queda en «Cargando…» · Cocina perfecta con platos listos · Salón vacío, pasa una bola de paja, el chef se asoma triste |
| Cierre | Una buena app necesita las dos. Si no lo sabías, sigue a TanoSoft. | Todo el restaurante funcionando (cocina atrás = Backend, salón adelante = Frontend) · Logo TanoSoft |

Sin cifras inventadas: solo conceptos generales (ver el campo "verificacion" de voz-tanosoft-front-back.json).
