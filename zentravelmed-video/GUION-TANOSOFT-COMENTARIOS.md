# TanoSoft · Respondo sus comentarios: WooCommerce y Angular (vertical 9:16, 2:06)

- **Pedido (2026-12-13):** un video con dos comentarios que dejaron en el video de React y Next.js:
  - @fbnbnz: «Con woocommerce trabajs rápido y todo casi resuelto. Hay que saber optimizarlo bien»
  - @isaacaguirre247: «También es útil utilizar Angular, es como React, pero trabaja más con señales y Zoneless. React y NextJS es muy buena por la IA más que nada.»
- **Formato nuevo:** video de respuesta a comentarios. Los dos tienen razón y el video lo dice; se explica cada idea con dibujo y se cierra con «depende del proyecto».
- **Composición:** `TanoSoft-Comentarios` en `src/tanosoft/serie/comentarios.tsx`. Voz: `voz-tanosoft-comentarios.json` (Brian C., 2.049 caracteres, a 1,25).

## Partes y lo que se ve

| Parte | Lo que se ve |
|---|---|
| Gancho | los dos comentarios llegan como tarjetas de la app |
| Curiosidad | tienda con VENTAS: 0 y una trampa: «¿cuál será?» (se paga con la caché del carrito) |
| WooCommerce | el comentario con «trabajs rápido» resaltado y sello VERDAD; WORDPRESS + WOOCOMMERCE (GRATIS) y la tienda armada con fichas de LEGO: tienda, productos, carrito, pagos |
| Optimizar | imagen que baja de 4.800 KB a 180 KB, buen hosting, caché como «foto» de la página ya armada y barra de velocidad |
| La trampa | Ana y Luis: Luis ve el carrito de Ana y luego uno vacío; el carrito, el pago y la cuenta salen de la caja de la caché |
| Seguir | botón SEGUIR y una tarjeta de comentario del espectador |
| Angular | el comentario con «señales» y luego «Zoneless» resaltados; hoja de Excel donde al cambiar A1 solo se encienden B1 y C1 |
| Código | `signal(0)`, `computed(() => contador() * 2)`, `contador.set(5)` y las cajas que pasan de 0/0 a 5/10 |
| Sin zonas | árbol de componentes: con Zone.js un clic los revisa todos; con señales cambia solo uno; tarjeta «Angular 21 (nov. 2025): proyectos nuevos sin Zone.js» |
| React + IA | caja de v0 que escribe «Hazme una tienda de pan» y responde con un componente de React |
| Veredicto | tienda que necesitas ya → WooCommerce; app grande de empresa → Angular o React; DEPENDE DEL PROYECTO |
| Venta | «la herramienta según tu negocio», SOFTWARE A TU MEDIDA |
| Cierre | ¿con cuál trabajas?, gracias a los dos usuarios, próximo video: la letra también vende |

## Verificación

- WooCommerce: complemento gratis y de código abierto para WordPress.
- Caché en tiendas: carrito, pago y cuenta deben quedar fuera de la caché ([WP Rocket](https://wp-rocket.me/blog/wordpress-caching/)).
- Señales de Angular: `signal`, `computed`, `set`, `update` ([angular.dev](https://angular.dev/guide/signals)).
- Sin Zone.js: estable en Angular 20.2 y predeterminado en proyectos nuevos desde Angular 21 ([guía oficial](https://v21.angular.dev/guide/zoneless), [heise](https://heise.de/-11086368), [InfoQ](https://www.infoq.com/news/2025/11/angular-21-released)).
- v0 de Vercel genera interfaces en React/Next.js.

## Descripción para publicar

> Me dejaron dos comentarios en el video de React… y los dos tenían razón 👀
> WooCommerce (y la trampa de la caché que deja tiendas sin vender) y Angular con señales y sin Zone.js, explicado con una hoja de Excel.
> ¿Tú con cuál trabajas: WooCommerce, Angular o React? Tu comentario puede salir en el próximo video 👇
> Software a tu medida: tanosoft.onrender.com
> #TanoSoft #WooCommerce #Angular #React #DesarrolloWeb #Programacion
