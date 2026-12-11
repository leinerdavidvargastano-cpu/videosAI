# TanoSoft · React.js, Next.js y la evolución del desarrollo web (TANIX) — HECHO (2:21, 2026-12-11)

Prompt maestro del usuario (2026-12-11), guardado en `prompts/README.md`. Es el primer episodio con el **método de enseñanza TanoSoft** y el **pilar de plastilina** (INSTRUCCIONES.md).
Voz: Brian (TANIX dice todo). Duración estimada: ~2:00 (≈2.000 caracteres de voz). Ya existe un video de React (papel recortado, contador con `useState`): este no repite sus frases y va por otro camino (tienda, componentes y Next.js).

| # | Parte del método | Voz de TANIX | En pantalla |
|---|---|---|---|
| 1 | Gancho (0–8 s) | «Si HTML y CSS sirven para crear páginas web, ¿por qué los programadores usan React y Next.js? ¿Acaso HTML y CSS ya no sirven?» | TANIX frente a un computador con una web moderna; los cinco nombres pasan rápido con sus colores; texto «¿HTML Y CSS ESTÁN PASADOS DE MODA?» |
| 2 | Historia + error de TANIX (8–30 s) | «Me llegó un encargo: “¡Necesitamos una tienda virtual con cientos de productos, usuarios, carrito de compras y muchas páginas!” Arranqué con HTML, CSS y JavaScript, página por página. El menú, copiado en cada una. Las tarjetas de los productos, copiadas cientos de veces. Y un día cambié el menú… en una sola página. ¡Espera! Si el mismo menú está en veinte páginas, ¿tengo que corregirlo veinte veces? Ojo: el problema no era HTML ni CSS. Era cómo tenía organizado un proyecto tan grande.» | foto real de un programador; archivos `.html`, `.css` y `.js` que crecen; el menú copiado en 20 pestañas; TANIX corrige una y las otras 19 quedan con el menú viejo (en rojo) |
| 3 | Curiosidad | «La respuesta empieza con una casa de plastilina.» | TANIX saca bolas de plastilina de colores |
| 4 | Analogía: plastilina (30–45 s) | «Imagina que construyes una casa con plastilina. HTML es la estructura: las paredes, la puerta, las ventanas. CSS es la decoración: los colores, los tamaños y dónde va cada cosa. Y JavaScript hace que las cosas pasen: abrir la puerta, prender la luz, que un botón responda. ¡Así funciona una página web!» | casa de plastilina que se arma por partes (gris → color → la puerta se abre y la luz se prende); textos HTML = ESTRUCTURA, CSS = DISEÑO, JAVASCRIPT = INTERACTIVIDAD |
| 5 | Analogía + enseñanza: React (45–70 s) | «Pero mi tienda tiene cientos de botones, tarjetas y menús. Piensa en una ficha de LEGO: la fabricas una vez y la usas todas las veces que quieras. React trabaja con una idea parecida: es una biblioteca de JavaScript para construir interfaces con componentes reutilizables. Un botón, un menú, la tarjeta de un producto, el carrito. Mira: la función Saludo devuelve un título. La uso como si fuera una etiqueta, tres veces… y sale tres veces. Y si arreglo el menú en su componente, se arregla en todas las páginas a la vez.» | fichas de LEGO que se vuelven bloques de la tienda; código real `function Saludo() { return <h1>¡Hola, Tanix!</h1>; }` y `<Saludo />` ×3 con su resultado al lado; las 20 pestañas del error pasan a verde de una vez |
| 6 | Enseñanza: Next.js (70–92 s) | «Pero una tienda completa necesita más: muchas páginas, navegación, datos que se cargan y contenido que se prepara en el servidor antes de llegar a tu celular. Aquí entra Next.js, un framework construido sobre React. La diferencia: con una biblioteca tú decides cómo organizar todo; un framework te da la estructura y las reglas del proyecto. Creo una carpeta productos con un archivo page, y ya tengo la página barra productos. ¡Es como una caja de herramientas más completa!» | piezas que se conectan en una app; árbol `app/productos/page.js` → la URL `/productos` aparece en el navegador; íconos de rutas, servidor, datos e imágenes optimizadas; caja de herramientas que se abre |
| 7 | Solución + venta (92–108 s) | «Entonces, ¿dejamos de usar HTML y CSS? ¡Para nada! En React se escribe JSX, que se parece mucho a HTML, y CSS sigue dando todo el diseño. No se reemplazan: trabajan juntas. Así construimos en TanoSoft tiendas y sistemas web a la medida de cada negocio.» | pantalla en tres columnas (HTML y CSS / React / Next.js) que se juntan en la tienda funcionando; «A TU MEDIDA» |
| 8 | Reto (108–120 s) | «Ahora te pongo a prueba: si tuvieras que construir una tienda virtual, ¿con qué empezarías y por qué? ¿HTML, CSS y JavaScript, React o Next.js?» | la pregunta quieta en pantalla unos segundos, con las tres opciones |
| 9 | Cierre | «Déjame tu respuesta en los comentarios: las más interesantes pueden salir en el próximo video. Dale like y sigue a TanoSoft para aprender programación conmigo.» | burbuja de comentario de ejemplo, logo de TanoSoft y TANIX despidiéndose; ~3 s de espacio al final |

**Datos verificados:**
- React se define como una biblioteca para interfaces de usuario.
- Next.js se presenta como «The React Framework».
- En el App Router, las carpetas dentro de `app/` arman la URL y un archivo `page.js` hace pública esa ruta, así que `app/productos/page.js` corresponde a `/productos` ([documentación de Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/page)).
- Next.js trae renderizado en el servidor, carga de datos y optimización de imágenes (`next/image`).
- El código de Saludo es JSX válido.

**Reglas de calidad cumplidas:**
- nunca se dice que HTML o CSS estén obsoletos;
- React no reemplaza a nadie;
- se diferencian biblioteca y framework;
- Next.js está construido sobre React;
- no se mencionan frameworks de CSS.

**Plan de producción:**
- **TANIX:** con las poses de la hoja nueva, que cambian con la voz como en el video de POO, y presente en todas las escenas (confundido en el gancho; frustrado en el error; idea, señalando o feliz en la solución; megáfono en el cierre).
- **Fotos reales libres:** programador y computador (ya hay de StockSnap); se busca alguna más de oficina.
- **Logos de otras marcas:** van solo con nombre y color (HTML naranja, CSS azul, JavaScript amarillo, React cian, Next.js negro y blanco), sin copiar logos, según la regla de marcas.
- **Plastilina y LEGO:** formas con textura de plastilina en 3D (three.js, como el kit de `src/tanosoft/led`) o dibujadas con sombreado de plastilina.
- **Código:** con colores y legible, y siempre con su resultado al lado.
- **Ritmo:** un corte cada ~2 s, glitch entre escenas, subtítulos y marca de agua de TanoSoft.

## Cómo quedó
- **Voz:** se acortaron las escenas 2, 5 y 6 porque la primera versión duraba 2:43; la voz va a velocidad 1,25. El texto final está en `voz-tanosoft-react-next.json`, sin ninguna idea menos. Total 2:21, todavía por encima de los 110–130 s del prompt.
- **Producción:** `src/tanosoft/serie/tanixReactNext.tsx`, composición `TanoSoft-TanixReactNext`, 29 planos atados a las palabras de la voz.
- **Fotos:** CC0 de StockSnap en `public/react-next/` (fuera de git).
- **Plastilina:** la casa se arma con la voz (paredes → puerta → ventanas → colores y tamaños → la puerta se abre, la luz se prende, el timbre se oprime).
- **El error de TANIX:** corrige 1 de 20 páginas; después arregla `<Menu />` una vez y las 20 se ponen verdes.

## Descripción para publicar
¿HTML y CSS ya están pasados de moda? 🤔 TANIX tenía que crear una tienda virtual con cientos de productos… y terminó corrigiendo el mismo menú en veinte páginas. Así descubrió para qué sirven React y Next.js (y por qué HTML y CSS siguen siendo la base).

🧱 Lo explicamos con plastilina, con LEGO y con código real.

🧩 Reto: si tuvieras que construir una tienda virtual, ¿con qué empezarías y por qué? ¿HTML, CSS y JavaScript, React o Next.js? Las respuestas más interesantes pueden salir en el próximo video.

💻 En TanoSoft creamos tiendas y sistemas web a la medida de tu negocio: tanosoft.onrender.com

#programacion #React #NextJS #HTML #CSS #JavaScript #desarrolloweb #TanoSoft #TANIX
