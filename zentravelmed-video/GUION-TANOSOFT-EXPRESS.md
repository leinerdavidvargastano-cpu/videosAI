# TanoSoft · ¿Qué es Express? (vertical 9:16, 2:52)

Pedido del usuario (2026-12-15); lo anunció el final del video de Node y sigue la historia de la barbería. Composición `TanoSoft-Express` en `src/tanosoft/serie/express.tsx`. Voz: Brian C. (`voz-tanosoft-express.json`, 2.760 caracteres). Música: `music/funky.mp3`. Transición: dos puertas de plastilina que se cierran y se abren (las rutas son puertas).

## Partes

| Parte | Qué se ve |
|---|---|
| Gancho | «¿Qué es Express?» entrando con líneas de velocidad · gente que pasa de «Node» a «Express»: «casi todos terminan aquí» · código largo que se encoge: «¡mucho menos!» · ANTES 😵 / DESPUÉS 😎 con el poste de la barbería · la plantilla borrosa «🎁 al final» |
| Historia | la barbería pide más (globos: ver turnos, reservar, cancelar, ver barberos) · monstruo hecho de `if (req.url === ...)` con ojos y dientes |
| Curiosidad | sobre cerrado: «su creador se despidió», «¿a dónde se fue? Al final» |
| Qué es | Express cae encima de Node como un piso · rutas, leer datos, responder · contador hasta 227.455.182 descargas en una semana |
| Plastilina | edificio con 3 puertas: sin Express un portero corre llevando a cada visitante; con Express, letreros `/turnos` `/reservas` `/barberos` y cada quien llega solo = rutas |
| Antes y después | el código de Node puro línea a línea · `app.get` / `app.post` resaltados y «Cuando pidan /turnos, muéstralos» |
| Seguir | botón seguir y recordatorio de la plantilla |
| Middleware | guardia de plastilina entre la puerta y el barbero con su planilla; `express.json()` abre el paquete: `{ hora: "3:00 pm" }` |
| El error | celular que manda la reserva · el error real en rojo con `req.body ... undefined` resaltado · silla vacía «¿y el guardia?» · `app.use(express.json())` arriba en verde → «3:00 pm · confirmada ✔» |
| El creador | TJ Holowaychuk · línea 2010 → 2014 · carta «Adiós, Node.» (4 de julio de 2014) · Node ➜ Go · Express y su comunidad |
| Venta | marca TanoSoft con rutas `/clientes` `/pedidos` `/pagos`: «tu idea → software» |
| Regalo | plantilla de servidor Express de 11 líneas, para captura |
| Reto | `express.json()` debajo de las rutas → SÍ / NO |
| Cierre | botón reiniciar y las reservas se desvanecen («vivían en la memoria») → próximo video: base de datos |

Respuesta del reto: **NO**. Los middleware corren en orden; si el guardia está debajo, las rutas se ejecutan antes y `req.body` sigue siendo `undefined`. Probado con Express 5.3.0.

## Verificación

- Express es un framework minimalista que corre encima de Node.js. Lo creó TJ Holowaychuk; la primera versión salió en 2010 ([Wikipedia](https://en.wikipedia.com/wiki/Express.js)).
- «Farewell Node.js», 4 de julio de 2014: dice que ya no disfruta trabajar con Node y se pasa a Go ([la carta en Medium](https://medium.com/@tjholowaychuk/farewell-node-js-4ba9e7f3e52b)). StrongLoop tomó el proyecto en 2014; hoy lo mantiene un comité técnico ([Express v5](https://expressjs.com/2024/10/15/v5-release), [v5.1 latest](https://expressjs.com/2025/03/31/v5-1-latest-release)).
- Descargas: API oficial de npm, del 8 al 14 de diciembre de 2026 = 227.455.182 (`api.npmjs.org/downloads/point/last-week/express`). Muchas son dependencias de otros paquetes, por eso la voz dice solo «se descarga».
- Código probado en este PC con Express 5.3.0: con `app.use(express.json())` responde «¡Reservado a las 3:00 pm!». Sin él: `TypeError: Cannot destructure property 'hora' of 'req.body' as it is undefined.`. Con `express.json()` debajo de las rutas: el mismo error.
- Las reservas guardadas en un arreglo se pierden al reiniciar, porque viven en la memoria.
- La barbería es la historia de ejemplo de TANIX que viene del video de Node.

## Descripción para publicar

> ¿Qué es Express y por qué casi todos los que aprenden Node terminan usándolo? 🤔
> El mismo servidor de la barbería, antes 😵 y después 😎, el «guardia» que todos olvidan y el error que me dejó las reservas en undefined.
> 🎁 Al final: plantilla de servidor Express lista para copiar.
> Reto: si pongo express.json() DEBAJO de las rutas… ¿funciona, sí o no? 👇
> Software a tu medida: tanosoft.onrender.com
> #TanoSoft #ExpressJS #NodeJS #JavaScript #Backend #Programacion
