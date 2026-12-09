# TanoSoft · Las funciones en la vida cotidiana: café, ascensor y supermercado (vertical 9:16, estilo D)

**Estado: BORRADOR (2026-12-09), esperando aprobación.**

- **Origen:** el usuario pegó un prompt completo («PROMPT PARA VIDEO – TANOSOFT · Las funciones en programación explicadas con la vida cotidiana») y aclaró: «un video de funciones y cierras con… el siguiente video que es POO».
- **Orden de la serie:** asistencia → **funciones (este)** → POO. El guion de POO ya está en borrador en `GUION-TANOSOFT-POO.md`.
- **Diferencia con el video de funciones anterior** (`GUION-TANOSOFT-FUNCIONES.md`, 2026-12-03): aquel fue estilo C (tipografía) con una licuadora y las 3 piezas (nombre, parámetros, return). Este sigue el prompt del usuario:
  - fotos y videos reales de tres situaciones (café, ascensor, supermercado);
  - personajes animados sobre la foto;
  - otra pregunta de gancho y otras palabras: no repite «licuadora», «escríbela una vez, úsala siempre» ni el regalo de las 3 formas.
- **Archivos previstos:**
  - composición `TanoSoft-FuncionesVida` en `src/tanosoft/serie/funcionesVida.tsx`;
  - voz en `voz-tanosoft-funciones-vida.json` (Brian C., `eleven_v3`, velocidad 1.2);
  - miniatura `Miniatura-FuncionesVida` → `../miniaturas/funciones-vida.png`.

## Estilo (lo que pide el prompt)

- **D · fotos y videos reales + animación 2D y 3D.** Cada ejemplo arranca con una foto real (cafetería, ascensor, caja de supermercado). Sobre la foto entran muñequitos 3D y piezas animadas: ingredientes que entran a una máquina, el botón 5 que se ilumina, productos que pasan por el escáner.
- **Ritmo:** corte cada ~2 s, zooms, transiciones rápidas con efecto tecnológico (barrido de líneas de código, píxeles). Nada de diapositivas.
- **Siempre se muestra el ejemplo antes de decir la palabra «función».**
- **Pantalla:** marca de agua TANOSOFT siempre; poco texto (un título corto por escena); subtítulos grandes.
- **Sonido:** música tecnológica moderna y efectos en las transiciones (whoosh, bip del escáner, campanita del ascensor, chorro de café).

## Variedad frente a los videos anteriores

| | Este video | Los anteriores |
|---|---|---|
| Estilo | **D** (fotos reales + 2D/3D) | Asistencia fue A (3D), Funciones C (tipografía) |
| Lista | **3 ejemplos**; la sorpresa va en **el 2.º**: el ascensor (usas algo sin saber cómo funciona por dentro) | Asistencia y Funciones sorprendieron en el 3.º |
| Regalo | **truco para probar hoy**: escribir la función `sumar` en la consola del navegador del celular o del PC | Funciones regaló una comparación; Asistencia, un checklist |

## Guion (voz)

La voz sigue el texto del prompt. Se le agregan las partes fijas de la serie: seguir, regalo, venta, comentarios y anuncio de POO.

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · Gancho (0–6 s) | ¿Sabías que preparar un café, usar un ascensor y pagar en el supermercado tienen algo en común con la programación? | **Foto/video real** de una persona sirviendo café (el plano más llamativo y la miniatura) → corte a un **ascensor real** con las puertas cerrándose → **caja registradora real** · **«¡LAS FUNCIONES ESTÁN EN TODAS PARTES!»** |
| 2 · El café | Uno: la cafetería. Tú pides un café y el barista sigue sus pasos: moler, echar el agua, servir. Tú no le explicas nada, solo pides. Eso es una función: un bloque de pasos con un nombre, que hace una tarea específica. | Contador 1/3 · **foto real** de una cafetería; un cliente 3D pide en el mostrador · **animación 3D**: granos, agua y leche entran a una máquina y sale una taza humeante · los pasos aparecen como tres fichas en fila · **«FUNCIÓN = TAREA ESPECÍFICA»** |
| 3 · El ascensor (la sorpresa) | Dos: el ascensor. Presionas el cinco y llegas. No sabes cómo se mueven los cables ni el motor, y no te hace falta. Con las funciones pasa igual: llamas una que escribió otra persona y la usas sin abrirla. | Contador 2/3 · **foto real** del panel del ascensor; un dedo 3D presiona el **5**, que se ilumina · corte: el ascensor en corte transversal con cables y motor dibujados en 2D (lo que no ves) · **«LLAMAR UNA FUNCIÓN = PEDIR UNA TAREA»** |
| Seguir | Si ya te imaginas dónde más hay funciones, sigue a TanoSoft. El tercer ejemplo lo ves cada vez que haces mercado. | Botón Seguir → Siguiendo · contador quieto en 2/3 |
| 4 · El supermercado | Tres: la caja del supermercado. Recibe los precios, los suma y te devuelve el total. En código se ve así: la función sumar recibe a y b, y devuelve a más b. Le pasas diez y veinte, y te devuelve treinta. | Contador 3/3 · **foto real** de una caja registradora · productos animados pasan por el escáner con un bip y el total sube en la pantallita · el código se escribe solo: `function sumar(a, b) { return a + b; }` · `sumar(10, 20)` → **30** (**captura real de la consola del navegador**) · **«ENTRADAS → PROCESO → RESULTADO»** |
| 5 · Por qué importan | ¿Y para qué sirven? Para organizar el código, no repetir instrucciones y que un programa grande sea fácil de arreglar: si cambias la función, se arregla en todas partes donde la usas. | **Foto real** de un programador frente a dos pantallas · la pantalla se divide en cuatro tareas (login, carrito, pago, factura) y el mismo bloque `sumar` se ilumina dentro de las cuatro · **«UNA VEZ, EN TODAS PARTES»** |
| 6 · Regalo | Te dejo un truco para hoy: abre la consola de tu navegador, escribe la función sumar y llámala con tus números. Es tu primera función funcionando. Tómale pantallazo a los pasos. | Una sola imagen con 3 pasos: **F12 → Consola** · el código de `sumar` · `sumar(5, 7)` → `12` · **queda quieta 3 s extra** para el pantallazo |
| 7 · Venta | Con funciones así armamos programas completos. Si tu negocio necesita uno hecho a su medida, en TanoSoft lo construimos. | Collage de pantallas de apps (la de asistencia, una tienda, un taller) · logo · tanosoft.onrender.com |
| 8 · Comentarios + próximo | ¿Qué otra cosa de tu día a día funciona como una función? Te leo en los comentarios. Y en el próximo video: la programación orientada a objetos, explicada con un molde de galletas. | Tres respuestas de ejemplo en burbujas · `class Galleta` y tres galletas de distinto sabor (como el cierre del video de asistencia) · **animación del logo TanoSoft** · 3 s de aire |

**Largo de la voz:** unos 1.550 caracteres. A velocidad 1.2 sale en **1:35–1:45**. El prompt pedía 75 s; queda más largo por las partes fijas (seguir, regalo, venta y comentarios), y el mínimo es 1:00.

## Datos que hay que verificar antes de producir

| Afirmación | Cómo se verifica |
|---|---|
| `sumar(10, 20)` devuelve `30` | correrlo en la consola del navegador y usar esa captura |
| F12 abre la consola en Chrome y Edge del PC | probarlo |
| En el celular, Chrome no trae consola | **verificar**; si es cierto, el regalo dice «en tu computador» y no «en tu celular» |

## Lo que se necesita

- **Fotos o videos reales con licencia libre (Openverse, Unsplash o Pexels):** persona sirviendo café, cafetería con barista, panel de botones de un ascensor, caja registradora escaneando y un programador con dos pantallas. Van en `public/funciones-vida/` y quedan fuera del repo.
- **Música** tecnológica CC0 y efectos reales: bip de escáner, campana de ascensor y café sirviéndose. Se buscan en los recursos guardados (Real SFX).

## Miniatura

Foto real de una taza de café humeante, con el texto **«¿UN CAFÉ ES UNA FUNCIÓN?»** y el logo TanoSoft. Es también el cuadro 0 del video.
