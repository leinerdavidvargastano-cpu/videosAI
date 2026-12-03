# TanoSoft · React: el secreto detrás de las interfaces interactivas (vertical 9:16, estilo B papel)

**Estado: PRODUCIDO (2026-12-03).** Aprobado con «Sí, hazlo». Video: `out/tanosoft-react-final.mp4` (1:31). Miniatura: `../miniaturas/react.png` (también es el cuadro 0).

- **Lo que se usó:**
  - el botón del contador son **capturas reales**: el código del regalo corriendo con React 19 en el navegador, con clics de verdad (`public/react/clics-0…3.png`);
  - el logo oficial de React (Wikimedia Commons, `React-icon.svg`);
  - música CC0 «Free Uplifting Music» de Seth_Makes_Sounds (freesound 670819), guardada en `public/music/uplift.mp3`;
  - tus imágenes: la página web de papel (gancho y miniatura) y el escritorio con el monitor (un plano corto).
- **Transiciones entre escenas:** rasgado, pasar página, caída, barrido, iris y volteo. Dentro de cada escena van cortes duros.

- **Origen:** prompt maestro del 2026-12-03, guardado en `prompts/README.md`. Fuentes del usuario: `videos/tanosoft/videos/react` (5 imágenes).
- **Archivos previstos:**
  - composición `TanoSoft-React` en `src/tanosoft/serie/react.tsx`;
  - voz en `voz-tanosoft-react.json` (Brian C., `eleven_v3`, velocidad 1.2);
  - miniatura `Miniatura-React`.
- **Serie:** programación (igual que Git; ver la nota del próximo video).
- **Estilo B, como pide el prompt:**
  - papel recortado con sombra, cinta, tarjetas y trazos de marcador;
  - movimiento a **12 cuadros por segundo** (stop-motion: cada pose dura 2–3 cuadros del video);
  - contraste con lo último: Git fue de muñequitos 3D y Wow documental de cine.
- **Ambientes distintos por escena:**
  - escritorio de madera (gancho);
  - mesa de cafetería (la explicación);
  - oficina con corcho (componentes);
  - estudio tecnológico oscuro (estado y código);
  - hoja beige sobre un escritorio (regalo).
  El vinotinto y el beige van como acentos.
- **Marca de agua:** el logo de TanoSoft pequeño arriba a la izquierda, durante todo el video.

## Guion (voz)

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · Gancho | ¿Cómo logra una página web cambiar de contenido, actualizar un contador y responder a tus clics sin recargar toda la página? La respuesta puede estar en React. Y al final te regalo el código de tu primer contador. | **Foto real** de una página web hecha en papel (imagen del usuario) · página de papel con el botón **COMPRAR** · una mano de papel lo presiona y la interfaz cambia en el acto (el carrito pasa de 0 a 1) · zoom al botón · piezas de papel volando · **«¿QUÉ ES REACT?»** con el logo oficial · regalo con «al final» |
| 2 · La explicación | React es una biblioteca de JavaScript que permite construir interfaces de usuario mediante componentes. Imagínate que una página web fuera un rompecabezas: cada pieza tiene una función y todas trabajan juntas. | Mesa de cafetería: la página **desarmada en tarjetas** (encabezado, menú, botones, imágenes, productos) · etiqueta escrita con marcador: «biblioteca de JavaScript» (no lenguaje) · piezas de rompecabezas de papel que encajan · todas se unen en una página terminada · **«REACT = COMPONENTES REUTILIZABLES»** |
| 3 · Componentes | Por ejemplo, puedes crear un componente para un botón, otro para una tarjeta de producto y otro para el menú. Después puedes reutilizarlos en diferentes partes de tu aplicación sin tener que escribir todo desde cero. | Tienda en tarjetas sobre un corcho, con cinta: encabezado, menú, tarjetas de producto, botones y carrito, cada uno con su rótulo de marcador · un sello de goma que estampa **la misma tarjeta** tres veces con productos distintos · **«UN COMPONENTE = UNA PIEZA DE TU INTERFAZ»** |
| Seguir | ¿Ya le vas cogiendo el hilo? Sigue a TanoSoft, que falta lo mejor. | Botón Seguir de papel que se presiona → Siguiendo |
| 4 · Props y State | React también permite pasar información entre componentes mediante Props y manejar datos que cambian mediante State. Por ejemplo, puedes mostrar diferentes productos y actualizar un carrito cuando alguien presiona un botón. | Dos tarjetas iguales con distinto nombre y precio; una flecha de marcador lleva el «sobre» de props hasta cada una · **«PROPS = INFORMACIÓN»** · una mano presiona «+» y la cantidad sube 1 → 2 → 3 · el carrito se actualiza · **«STATE = DATOS QUE CAMBIAN»** |
| 5 · El momento sorprendente | Y aquí viene lo interesante: cuando actualizas el estado de un componente, React vuelve a renderizarlo para reflejar los cambios en pantalla. Así puedes construir interfaces interactivas que responden a las acciones del usuario. | Estudio oscuro: contador en pantalla, la mano presiona varias veces y el número cambia · **pantalla dividida**: a la izquierda el código, con `setNumero` resaltado; a la derecha el botón funcionando · **«CAMBIAS EL ESTADO → REACT ACTUALIZA LA INTERFAZ»** |
| 6 · Regalo | El regalo: guarda este ejemplo. Con unas pocas líneas puedes crear tu primer contador interactivo en React. | Hoja beige sobre un escritorio: el código se escribe línea por línea · al lado, el botón funcionando («Clics: 0 → 1 → 2 → 3») · **el código queda quieto 3 s extra** para el pantallazo |
| 7 · Venta y cierre | En TanoSoft utilizamos la tecnología para convertir ideas en soluciones reales. Desarrollamos software a tu medida, pensado para las necesidades de cada negocio. Síguenos y descubre cómo la programación puede transformar tus ideas. En el próximo video: las funciones, la base de cada componente de React. | Las tarjetas de papel se doblan y se vuelven una plataforma web: tienda virtual, panel administrativo y aplicación empresarial (ejemplos) · logo TanoSoft · próximo video · cierre TANOSOFT · TECNOLOGÍA Y PROGRAMACIÓN · SOFTWARE A TU MEDIDA · 3 s de aire |

Pronunciación (mapa `pantalla`): «Riáct» → React, «Yavascript» → JavaScript, «Props» → Props, «Steit» → State. Se prueba la voz antes de grabar todo.

## El código del regalo (el del prompt, sin cambios)

```jsx
import { useState } from 'react';

function Contador() {
  const [numero, setNumero] = useState(0);

  return (
    <button onClick={() => setNumero(numero + 1)}>
      Clics: {numero}
    </button>
  );
}

export default Contador;
```

- ✅ Es correcto: `useState(0)` arranca en 0 y cada clic llama a `setNumero(numero + 1)`.
- En pantalla va **con sangrías y resaltado de sintaxis**: el prompt lo trae sin sangrías, y así se ve desordenado. Los caracteres son los mismos.
- **Se prueba de verdad.** Esta misma página se abre en el navegador con React y se hacen clics reales. Las capturas de esos clics (Clics: 0, 1, 2, 3) son las que salen en la escena 5 y en el regalo, para que el código y la animación coincidan.

## Un cambio al texto del prompt: el próximo video

- **El prompt promete «qué es una API»**, pero **ese video ya existe**: «5 cosas que tienes que saber de las APIs» (`GUION-TANOSOFT-APIS.md`, 29-nov).
- **Promesas pendientes:**
  - Wow → **las funciones**;
  - el bug y Git → **el primer mensaje de internet**.
- **Recomiendo cerrar con «las funciones, la base de cada componente de React».** En React, cada componente es una función de JavaScript (`function Contador()`), así que el puente sale natural.
- **Orden de publicación sugerido:** Wow → funciones → … El de Git y este de React pueden ir en cualquier orden, siempre que el siguiente cumpla lo que el anterior prometió.

## Otros ajustes al prompt

1. **Gancho:** se agrega «Y al final te regalo el código de tu primer contador».
2. **Seguir a la mitad:** «¿Ya le vas cogiendo el hilo? Sigue a TanoSoft, que falta lo mejor». La frase es distinta de la de Git.
3. **«Sin recargar toda la página»:** se deja, porque el prompt dice «puede estar en React» y eso es justo. React actualiza solo las partes que cambian; no se dice que sea la única forma.

## Datos comprobados (documentación oficial, react.dev)

| Dato | Resultado | Fuente |
|---|---|---|
| React es una **biblioteca** de JavaScript para interfaces de usuario (no un lenguaje) | ✅ | [react.dev](https://react.dev/) («The library for web and native user interfaces») |
| Las interfaces se arman con **componentes**, piezas reutilizables | ✅ | [react.dev: Your First Component](https://react.dev/learn/your-first-component) |
| **Props:** información que un componente le pasa a otro | ✅ | [react.dev: Passing Props](https://react.dev/learn/passing-props-to-a-component) |
| **State:** la memoria del componente, datos que cambian; se maneja con `useState` | ✅ | [react.dev: State](https://react.dev/learn/state-a-components-memory), [useState](https://react.dev/reference/react/useState) |
| Al actualizar el estado, React **vuelve a renderizar** el componente | ✅ | [react.dev: Render and Commit](https://react.dev/learn/render-and-commit) |
| Un componente de React es una función de JavaScript | ✅ (para el puente al próximo video) | [react.dev: Your First Component](https://react.dev/learn/your-first-component) |

## Imágenes

| Imagen del usuario | Uso |
|---|---|
| Página web hecha en papel, con una mano que pone el «LOGO» | ✅ **Arranque y miniatura**: es una foto real de papel recortado y encaja con el estilo B |
| Escritorio con un monitor y código React | ✅ Un plano corto del «estudio tecnológico» |
| Celular de papel en fondo naranja | ❌ Se ve la marca de Amazon en la pantalla |
| Botones «COUNTER» pixelados | ❌ Es un contador de videojuego, no de React; podría confundir |
| Promo de React con «TanoSoft — Tecnología que impulsa» | ❌ El logo de TanoSoft que trae es otro (una «T»), no el de la marca, y tiene señales de IA (iconos y textos genéricos). La regla dice no usar logos deformados |

El logo de React se baja de Wikimedia Commons, sin deformarlo.

## Transiciones, música, sonidos y miniatura

- **Transiciones (al menos 5):**
  - de papel: rasgado, pasar página, caída;
  - y además: barrido, iris y volteo.
  Dentro de cada escena hay cortes duros.
- **Efectos:** Paper Cut (todo el estilo), Sticky Text en los títulos, Before + After en la pantalla dividida.
- **Música:** tecnológica moderna con licencia libre (CC0), distinta de las de Git, Wow y GTA 6.
- **Sonidos:**
  - papel (al cortar y al pegar);
  - cinta al pegar;
  - clic en cada botón;
  - «pop» cuando la interfaz se actualiza;
  - marcador al escribir.
- **Textos en pantalla:**
  - ¿QUÉ ES REACT?
  - REACT = COMPONENTES REUTILIZABLES
  - UN COMPONENTE = UNA PIEZA DE TU INTERFAZ
  - PROPS = INFORMACIÓN · STATE = DATOS QUE CAMBIAN
  - CAMBIAS EL ESTADO → REACT ACTUALIZA LA INTERFAZ
  - el cierre de TanoSoft.
  Todo va arriba de los subtítulos.
- **Miniatura (también es el cuadro 0):** la foto real de la página de papel, el logo de React y **«¿QUÉ ES REACT?»** (3 palabras).

## Duración

- **Estimada: ~1:30.** Son 1.566 caracteres de voz al ritmo real del video de Git (~1:22 de voz), más 3 s del código quieto y 3 s de aire al final.
- **El prompt pide 75–85 s:** queda unos 5 s por encima por el aire, el regalo y las llamadas a seguir.
