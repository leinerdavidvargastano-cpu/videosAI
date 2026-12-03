# TanoSoft · Las funciones: escribe una vez, úsalo siempre (vertical 9:16, estilo C tipografía en movimiento)

**Estado: PRODUCIDO (2026-12-03).** Aprobado con «Sí, hazlo». Video: `out/tanosoft-funciones-final.mp4` (1:36, −14 LUFS). Miniatura: `../miniaturas/funciones.png` (también es el cuadro 0).

- **Lo que se usó:**
  - fotos de Unsplash con licencia libre: la licuadora con mango (Andrea Niosi) para el gancho y la miniatura, y la licuadora con fresas (CGXL MEDIA). Van en `public/funciones/`, fuera del repo;
  - **capturas del código corriendo de verdad en el navegador** (`consola-con`, `-sin`, `-saludar` y `-formas`). El Playground de MDN no ejecutaba el código en el navegador integrado, así que se hizo una página propia: corre cada ejemplo y muestra lo que devuelve con el formato de la consola de Chrome;
  - música CC0 «Funky Groove» de code_box (freesound 566952), en `public/music/funky.mp3`.
- **Cambio frente al borrador:** la duración. La voz quedó en 1.454 caracteres, pero a ese ritmo da 1:36 y no 1:20.

- **Origen:** el usuario pidió «el siguiente video es de funciones».
- **Promesas que cumple:**
  - la Señal Wow!: «las funciones, para no escribir el mismo código dos veces»;
  - React: «las funciones, la base de cada componente de React».
- **Serie:** programación. El próximo es una curiosidad (ver el cierre).
- **Archivos previstos:**
  - composición `TanoSoft-Funciones` en `src/tanosoft/serie/funciones.tsx`;
  - voz en `voz-tanosoft-funciones.json` (Brian C., `eleven_v3`, velocidad 1.2);
  - miniatura `Miniatura-Funciones` → `../miniaturas/funciones.png`.

## Variedad frente a los videos anteriores

| | Este video | Los anteriores |
|---|---|---|
| Estilo | **C · tipografía en movimiento**: palabras gigantes, fondos de color planos que cambian con cada frase, código en JetBrains Mono. Lleva **foto real** en el gancho y la miniatura y **capturas reales de la consola** | React fue B (papel), Git fue A (3D) y Wow, documental |
| Lista | **3 piezas**; sorprende **la 3.ª** (si olvidas el `return`, no sale error: sale `undefined`) | React y Git fueron paso a paso; Wow fue una historia |
| Regalo | **comparación en una sola imagen**: la misma función escrita de las 3 formas de JavaScript | React regaló código para copiar; Git, 4 comandos |

## Guion (voz)

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · Gancho | ¿Copias y pegas el mismo código una y otra vez? Hay una forma de escribirlo una vez y usarlo siempre: las funciones. Al final te dejo un resumen en una sola imagen para guardar. | **Foto real** de una licuadora con fruta (el plano más llamativo) · Ctrl+C / Ctrl+V que se repite y el mismo código se apila 5 veces hasta llenar la pantalla · tachón · **«FUNCIONES»** gigante que golpea · «🎁 al final» |
| 2 · Qué es | Una función es como una licuadora: le echas algo, la prendes y te devuelve un jugo. Son tres piezas, y la tercera es la que más se olvida. | Licuadora dibujada en línea: entra fruta → botón → sale jugo · pantalla dividida en 3: **NOMBRE / LO QUE ENTRA / LO QUE SALE** · contador 0/3 |
| 3 · Pieza 1: el nombre | Uno: el nombre. Escribes function, un nombre como saludar, y entre llaves lo que hace. Ojo: escribirla no la ejecuta. Como la licuadora, no hace nada hasta que la prendes: la llamas por su nombre con paréntesis. | Contador 1/3 · el código `function saludar() { … }` se escribe solo, con `function`, el nombre y las llaves marcados · **«ESCRIBIRLA ≠ EJECUTARLA»** · licuadora apagada · `saludar()` y la licuadora se prende |
| 4 · Pieza 2: los parámetros | Dos: los parámetros, lo que le echas. Con saludar de nombre, la misma función saluda a Ana, a Juan o a quien le pases. | Contador 2/3 · `saludar(nombre)` con `nombre` resaltado · tres llamadas seguidas: «Hola, Ana» · «Hola, Juan» · «Hola, ___» · **«UNA FUNCIÓN, MIL USOS»** |
| Seguir | ¿Cuántas líneas te ahorrarías? Sigue a TanoSoft, que la tercera es la que más falla. | Botón Seguir que se presiona → Siguiendo · contador detenido en 2/3 |
| 5 · Pieza 3: return (la sorpresa) | Tres: return, el jugo que sale. Le devuelve el resultado a quien la llamó. Y si se te olvida, no sale ningún error: te responde undefined, o sea, aquí no hay nada. | Contador 3/3 · `return a + b` y sale un 5 · **pantalla dividida**: con return → `5` / sin return → `undefined`, ambas como **capturas reales de la consola del navegador** · la licuadora prendida con el vaso vacío · **«SIN RETURN = UNDEFINED»** |
| 6 · El puente | ¿Y el contador de React del video pasado? Ese componente era una función. Y la flechita del botón, también. | El código del contador de React con `function Contador()` en un círculo de marcador · `() => setNumero(numero + 1)` resaltado · **«TODO ES UNA FUNCIÓN»** |
| 7 · Regalo | El regalo: la misma función en las tres formas que vas a ver en JavaScript. Las tres dan cinco. Guárdala en tu galería. | Una sola imagen con 3 bloques, uno debajo del otro: `function` · `const … = function` · flecha `=>`. Cada uno lleva su `sumar(2, 3) → 5`. **Queda quieta 3 s extra** para el pantallazo |
| 8 · Venta | Una función hace el trabajo una vez y te sirve siempre. Así es el software que creamos en TanoSoft: a la medida de tu negocio, para que lo de todos los días salga solo. | Facturas, inventario y recordatorios que entran a una «función» y salen hechos · logo TanoSoft · **«SOFTWARE A TU MEDIDA»** |
| 9 · Próximo y cierre | En el próximo, por fin, la historia del primer mensaje de internet. Iban a escribir LOGIN y el sistema se cayó antes de terminar la palabra. Sigue a TanoSoft para verla. | «LO» que se escribe en una pantalla verde vieja y se corta · «¿qué pasó?» · cierre TANOSOFT · TECNOLOGÍA Y PROGRAMACIÓN · SOFTWARE A TU MEDIDA · 3 s de aire |

- **Pronunciación** (mapa `pantalla` del json; se prueba la voz antes de grabar todo):
  - «fánshon» → function;
  - «ritérn» → return;
  - «andefáind» → undefined;
  - «Yavascript» → JavaScript;
  - «Riáct» → React;
  - «lóguin» → LOGIN.
- **Frases nuevas:** se compararon con los `voz-*.json` anteriores. El llamado a seguir, la venta y el anuncio del próximo no repiten frases de ningún video.

## El código que sale en pantalla (probado en Node el 2026-12-03)

```js
function saludar(nombre) {
  return "Hola, " + nombre;
}
saludar("Ana");   // "Hola, Ana"
saludar("Juan");  // "Hola, Juan"

function sumarSinReturn(a, b) { a + b; }
sumarSinReturn(2, 3);  // undefined
```

**El regalo: las 3 formas (las tres dan 5):**

```js
// 1. Declaración
function sumar(a, b) {
  return a + b;
}

// 2. Expresión
const sumar = function (a, b) {
  return a + b;
};

// 3. Flecha
const sumar = (a, b) => a + b;

sumar(2, 3); // 5
```

- En el regalo, cada forma va **en su propio bloque**: con el mismo nombre en un solo archivo daría error. Para la prueba se usaron `sumar`, `sumar2` y `sumar3`, y las tres dieron `5 5 5`.
- Las capturas de la consola (con return y sin return) se toman de verdad en el navegador, como se hizo con el contador de React.

## Datos comprobados

| Dato | Resultado | Fuente |
|---|---|---|
| Una función es un bloque de código con nombre que se escribe una vez y se llama cuando se necesita | ✅ | [MDN: Functions](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions) |
| Definir una función no la ejecuta; se ejecuta al llamarla con paréntesis | ✅ | MDN: Functions («Calling functions») |
| Sin `return`, la función devuelve `undefined` y no sale error | ✅ (probado en Node) | [MDN: return](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/return) |
| Las 3 formas: declaración, expresión y flecha | ✅ (probado en Node) | [MDN: Arrow functions](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions) |
| Un componente de React es una función de JavaScript | ✅ | [react.dev: Your First Component](https://react.dev/learn/your-first-component) |
| El primer mensaje de ARPANET (1969) iba a ser «LOGIN» y el sistema se cayó antes de terminar | ✅ (para el anuncio) | Relato de Leonard Kleinrock (UCLA); se vuelve a revisar al hacer ese video |

## Imágenes, transiciones, sonido y miniatura

- **Imágenes:**
  - foto real de una licuadora con fruta, con licencia libre y crédito (Unsplash o Wikimedia). Va en `public/funciones/`, fuera del repo;
  - capturas reales de la consola del navegador;
  - el resto, tipografía e íconos de línea del kit C.
- **Fondos:** un color plano por frase. Se alternan amarillo, azul, verde, negro y vinotinto; el vinotinto y el beige solo como acento.
- **Transiciones (al menos 5, nunca la misma dos veces seguidas):**
  - corte con zoom;
  - destello;
  - barrido rápido (whip);
  - corte seco;
  - iris;
  - volteo.
- **Efectos:**
  - palabras que golpean y se estiran;
  - pantalla dividida en 2 y en 3;
  - contador 0/3 → 3/3;
  - código que se escribe solo;
  - marcador que encierra palabras;
  - foto real con zoom tipo dron en el gancho.
- **Sonido:**
  - teclas al escribir el código;
  - «pop» cuando sale el resultado;
  - licuadora corta al prenderla;
  - golpe en cada palabra gigante;
  - música CC0 distinta de las de React, Git y Wow.
- **Miniatura (también es el cuadro 0):** la foto real de la licuadora, **«DEJA DE COPIAR Y PEGAR»** (5 palabras) en letras gigantes, un `function` pequeño en JetBrains Mono y la marca TanoSoft. Todo lo importante va al centro.

## Duración

- **Estimada: ~1:20.** Son unos 1.430 caracteres de voz, más 3 s del regalo quieto y 3 s de aire al final.
- Cumple el mínimo de 1 minuto.
