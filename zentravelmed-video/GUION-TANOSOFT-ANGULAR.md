# TanoSoft · Angular: una tarjeta, 50 productos (vertical 9:16, 2:54)

- **Pedido (2026-12-14):** «otro video de tanosoft tema: angular». En el video de comentarios ya se vieron las señales y Zoneless, así que este explica los **componentes** y los símbolos `{{ }}`, `[ ]` y `( )`.
- **Método TANIX:** historia con problema (la tarjeta copiada 50 veces), sello de plastilina, edificio, enseñanza, código real, error de TANIX y su arreglo, curiosidad del nombre, regalo y reto.
- **Composición:** `TanoSoft-Angular` en `src/tanosoft/serie/angular.tsx`.
- **Voz:** `voz-tanosoft-angular.json`, con Brian C. Son 2.662 caracteres a velocidad 1,25, que dan 2:41 de voz.
- **Transición:** dos signos de ángulo (rojo y amarillo) que se cierran desde los lados.

## Partes y lo que se ve

| Parte | Lo que se ve |
|---|---|
| Gancho (rehecho 2026-12-15 a pedido del usuario) | «¿Qué es Angular y para qué sirve? ¿Y qué significan esos símbolos raros?» en 5 cortes: «¿Qué es Angular?», una app que se arma por piezas, los símbolos {{ }} ( ) [ ] [( )] temblando, la tarjeta ×50 y la chuleta borrosa «al final». La curiosidad ahora define Angular: herramienta de Google para hacer páginas y apps con piezas reutilizables |
| Historia | Ctrl + V, 50 tarjetas; la dueña pide el botón verde; contador de botones cambiados uno por uno; 3 quedan sin cambiar, marcados en rojo |
| Curiosidad | «Angular, hecho por Google»; «el secreto está en su nombre» |
| Plastilina | un sello de plastilina estampa 3 panes; cambia el sello y las copias nuevas salen con croissant |
| Vida real | edificio cuyas ventanas se repiten piso por piso; página web con la tarjeta, el botón y el menú repetidos |
| Enseñanza | componente = HTML (lo que se ve) + TypeScript (datos y acciones) + CSS (la tarjeta sin estilo se viste) |
| Seguir | botón SEGUIR → SIGUIENDO |
| Símbolos | `{{ }}` MUESTRA (cambia a «Pan»), `( )` ESCUCHA (los clics suben el carrito), `[ ]` ENVÍA; truco «[ ] entra, ( ) sale» |
| Código | `producto.ts` con `input`, `signal` y `update`, y la tarjeta en vivo; `tienda.ts` con `@for`, y aparecen Pan, Café y Torta |
| El error | pantalla en blanco + `error NG8001: 'app-producto' is not a known element`; se agrega `imports: [Producto]` en verde y aparecen los productos |
| Final de la historia | una línea de CSS y los 50 botones quedan verdes: 50 DE 50 ✔ |
| El nombre | etiquetas HTML con los `< >` brillando, un ángulo dibujado, ANGLE → ANGULAR |
| Venta | «cambias una vez, cambia todo», SOFTWARE A TU MEDIDA |
| Regalo | chuleta: `{{ }}`, `[ ]`, `( )` y `[( )]`, la «banana en la caja» |
| Reto | botón Comprar: ¿A `{{ }}`, B `[ ]` o C `( )`? |
| Cierre | próximo video: los servicios, el mesero que lleva los datos |

**Respuesta del reto:** C, `( )`, como en `(click)`.

## Verificación

- **El código compila** con Angular 22.3.3 (`ngc` con `strictTemplates`). Se usaron:
  - `Producto` con `input('Pan')`, `signal(0)` y `update`;
  - `Tienda` con `imports: [Producto]` y `@for (p of productos; track p)`.
- **El error es real:** si se quita `imports`, el compilador da exactamente `error NG8001: 'app-producto' is not a known element` ([angular.dev/errors/NG8001](https://angular.dev/errors/NG8001), [importar componentes](https://angular.dev/guide/components/importing)).
- **Versión de Angular:** Angular 22 salió en junio de 2026 ([InfoQ](https://infoq.com/news/2026/08/angular-v22-released), [endoflife.date](https://endoflife.date/angular)).
- **El nombre:** Miško Hevery contó que su compañero Adam Abrons lo propuso porque el HTML usa signos de ángulo `< >` ([InfoWorld](https://www.infoworld.com/article/2205974/whats-so-special-about-googles-angularjs.html), [historia de Angular en Medium](https://medium.com/the-startup-lab-blog/the-history-of-angular-3e36f7e828c7)).
- **La panadería** es una historia de ejemplo de TANIX, no un cliente real.

## Descripción para publicar

> ¿Qué es Angular y para qué sirve? 🤔 ¿Y qué significan esos símbolos raros que asustan a todos? Te lo explico con una tienda donde escribí la misma tarjeta 50 veces 😅
> Angular lo arregla con componentes: un sello que haces una vez y reutilizas en todo lado. Te explico {{ }}, [ ] y ( ) sin enredos, con código real y el error que todos cometemos.
> 🎁 Chuleta de símbolos al final (con la «banana en la caja»).
> Reto: ¿qué símbolo usas para que un botón escuche el clic? 👇
> Software a tu medida: tanosoft.onrender.com
> #TanoSoft #Angular #Programacion #DesarrolloWeb #TypeScript #Frontend
