# TanoSoft · ¿Qué es Node.js? (vertical 9:16, 3:09)

Pedido del usuario (2026-12-15). Composición `TanoSoft-Node` en `src/tanosoft/serie/node.tsx`. Voz: Brian C. (`voz-tanosoft-node.json`, 3.148 caracteres). Música: `music/tech.mp3`. Transición: anillo verde (el *event loop*) que se cierra sobre la pantalla y se vuelve a abrir, con una bolita amarilla de JavaScript que da la vuelta.

## Partes

| Parte | Qué se ve |
|---|---|
| Gancho | «¿Qué es Node.js?» en verde · tarjetas «¿Lenguaje? ¿Programa? ¿O qué?» · pantalla roja Netflix / azul PayPal «¿usan Node?» · navegador que carga para siempre con reloj · la ruta borrosa «🎁 al final» |
| Historia | barbería con poste de rayas que gira y un celular con turnos · el cuadro «JS» atrapado dentro del navegador, chocando contra la pared, con el servidor afuera |
| Curiosidad | barra de carga que llega a 100 %, creador «?», «me arrepiento 😬» |
| Qué es | «¿Node es un lenguaje?» → sello rojo «NO» · JavaScript = el lenguaje · el cuadro JS salta del navegador al PC / servidor: «¡libre!» · motor V8 con pistones |
| Plastilina | panadería: cajera 1 se queda frente al horno y la fila crece · cajera 2 (Node) da fichas 🎟️, la fila avanza, campana 🔔 y pan |
| Para qué sirve | chats, juegos, tiendas, Netflix · barras Java vs Node: «−35 %» en tiempo de respuesta (PayPal) |
| Seguir | botón «seguir» → «siguiendo ✔» y recordatorio de la ruta |
| Código | `server.js` real que se escribe línea por línea con la voz, «puerto 3000» · terminal `node server.js` · navegador `localhost:3000` → «¡Hola desde Node! 👋» |
| El error | navegador «esperando respuesta…» para siempre 💀⏳ · el código sin `res.end` en rojo · visita que va y nunca vuelve: «nunca dijo ya terminé» · línea agregada en verde y «💈 Reserva 3:00 pm ✔» |
| npm | bodega de cajas 📦 con contador hasta +4.000.000, correos, base de datos, `npm install ...` |
| La barra de carga | Ryan Dahl, navegador «flickr.com» (solo los dos puntos de colores) subiendo una foto · 2009 JSConf Berlín · 2018 «Lo que lamento de Node.js» · las letras N-O-D-E se revuelven en D-E-N-O |
| Venta | marca TanoSoft con destello y fila de clientes con ✅ |
| Regalo | camino con 5 paradas para captura: 1 JavaScript básico, 2 Node + terminal, 3 npm, 4 Express (rutas), 5 base de datos |
| Reto | `reto.js` con A, B en setTimeout 0, C → «? ? ?» |
| Cierre | «Express» entra rápido con líneas de velocidad: próximo video |

Respuesta del reto: **A, C, B**. El `setTimeout` en cero no se ejecuta de una: queda en la fila (como la ficha de la cajera) y sale cuando el código de arriba termina. Probado con Node v26.13.1.

## Verificación

- Node.js corre JavaScript fuera del navegador con el motor V8 de Chrome. Ryan Dahl lo presentó en JSConf EU, Berlín, el 8 de noviembre de 2009 ([halyph · JSConf 2009](https://halyph.github.io/wiki/Lang-JS/talks/2009_node_js_jsconf_eu)).
- La barra de carga: Dahl **recuerda** una barra de subida de fotos en Flickr (por eso la voz dice «recuerda haber visto») ([SiliconANGLE 2013](https://siliconangle.com/2013/04/01/the-birth-of-node-where-did-it-come-from-creator-ryan-dahl-shares-the-history/)).
- Deno, anagrama de Node, lo anunció en la charla «10 Things I Regret About Node.js» (JSConf EU 2018) ([halyph · 2018](https://halyph.github.io/wiki/Lang-JS/talks/2018_10-things-i-regret-about-nodejs), [InfoQ](https://www.infoq.com/news/2018/12/deno-v8-typescript)).
- PayPal 2013: la misma página en Node bajó 35 % el tiempo de respuesta medio frente a Java ([PayPal Engineering](https://medium.com/paypal-engineering/node-js-at-paypal-4e2d1d08ce4f), [InfoQ](https://infoq.com/news/2013/11/paypal-java-javascript)).
- Netflix: lo que ve el usuario sale de Node ([The New Stack](https://thenewstack.io/netflix-uses-node-js-power-user-interface/)).
- npm no publica cifra oficial: ~4,3 millones (Socket, oct 2026) a ~6 millones (ecosyste.ms) → «más de cuatro millones» ([Socket](https://socket.dev/glossary/npm-registry.md)).
- Código probado en este PC: con `res.end` responde; sin él, `curl` se queda esperando hasta el límite (código 28).
- La barbería es una historia de ejemplo de TANIX.

## Descripción para publicar

> ¿Qué es Node.js? 🤔 ¿Un lenguaje? ¿Un programa? ¿Y por qué lo usan Netflix y PayPal?
> Te lo explico con una panadería de plastilina 🍞, un servidor real de 5 líneas y el error que lo dejó cargando para siempre 😅
> 🎁 Al final: la ruta para aprender Node en 5 pasos.
> Reto: A, B con setTimeout en 0, y C… ¿en qué orden salen? 👇
> Software a tu medida: tanosoft.onrender.com
> #TanoSoft #NodeJS #JavaScript #Programacion #DesarrolloWeb #Backend
