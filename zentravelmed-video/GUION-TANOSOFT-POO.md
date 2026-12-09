# TanoSoft · POO: la programación orientada a objetos con un molde de galletas (vertical 9:16, estilo D)

**Estado: BORRADOR (2026-12-09), esperando aprobación.**

- **Origen:** el usuario dijo «el siguiente video es POO». Pegó un prompt de funciones (café, ascensor, supermercado) y pidió usarlo **como modelo** para este.
- **Lo que se toma del modelo:**
  - fotos y videos de la vida diaria **antes** de explicar la programación;
  - personajes animados que tocan objetos de las fotos;
  - código corto en pantalla;
  - el esquema de tres ejemplos cotidianos;
  - poco texto, subtítulos legibles, música tecnológica y efectos de sonido en las transiciones;
  - marca de agua TanoSoft todo el tiempo y cierre con el logo animado.
- **Promesa que cumple:** el video de la app de asistencia termina con «la programación orientada a objetos, explicada con un molde de galletas». Por eso el primer ejemplo es el molde.
- **Serie:** programación. El próximo debería ser una curiosidad, porque las dos series se alternan. Queda pendiente: el tema lo eliges tú.
- **Archivos previstos:**
  - composición `TanoSoft-POO` en `src/tanosoft/serie/poo.tsx`;
  - voz en `voz-tanosoft-poo.json` (Brian C., `eleven_v3`, velocidad 1.2);
  - miniatura `Miniatura-POO` → `../miniaturas/poo.png`.

## Variedad frente a los videos anteriores

| | Este video | Los anteriores |
|---|---|---|
| Estilo | **D · fotos reales + 2D/3D**: fotos reales de cada ejemplo (molde con galletas, parqueadero, celular con contactos), muñequitos 3D que interactúan con la foto, código con colores. Ocho ambientes distintos | Asistencia fue A (3D), Funciones C (tipografía), React B (papel) |
| Lista | **3 piezas** (clase, objeto, métodos) con ejemplos de la vida diaria; la sorpresa va en **la 2.ª**: todas las galletas salen del mismo molde, pero cada una guarda sus propios datos | Asistencia y Funciones sorprendieron en la 3.ª |
| Regalo | **mini reto con plantilla**: la clase `Mascota` para completar en tu celular | Funciones regaló una comparación en una sola imagen; Asistencia, un checklist |

Extra en la pieza 3: en JavaScript hasta un texto trae métodos (`"hola".toUpperCase()`).

## Guion (voz)

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · Gancho | ¿Qué tienen en común un molde de galletas, un parqueadero lleno de carros y los contactos de tu celular? Que así piensa un programador cuando usa objetos. | **Foto real** de un molde con galletas recién cortadas (el plano más llamativo y la miniatura) · corte rápido a la **foto real** de un parqueadero · **foto real** de una mano con un celular en la lista de contactos · **«LOS OBJETOS ESTÁN EN TODAS PARTES»** |
| 2 · El molde (clase) | Uno: el molde. Con un solo molde cortas cien galletas, todas con la misma forma. En programación, ese molde se llama clase: dice cómo va a ser cada cosa, pero todavía no es ninguna. | Contador 1/3 · foto del molde: un muñequito 3D lo presiona sobre la masa · animación 3D: salen galletas iguales en fila · `class Galleta { }` se escribe solo · **«CLASE = MOLDE»** |
| 3 · Las galletas (objetos) | Dos: las galletas. Cada galleta que sale es un objeto. Y aquí está lo curioso: todas salen del mismo molde, pero cada una guarda lo suyo. Una es de chocolate, otra de fresa. | Contador 2/3 · tres galletas recortadas sobre fondo de cocina, cada una con su etiqueta: `sabor: "chocolate"` · `"fresa"` · `"vainilla"` · `new Galleta("fresa")` con `new` resaltado · **«OBJETO = LO QUE SALE DEL MOLDE»** |
| Seguir | Si esto ya te sirvió, sigue a TanoSoft, porque la tercera es la que usas todos los días sin saberlo. | Botón Seguir que se presiona → Siguiendo · contador quieto en 2/3 |
| 4 · El parqueadero (métodos) | Tres: lo que saben hacer. En un parqueadero cada carro tiene su color y su placa, pero todos saben acelerar y frenar. Esas acciones se llaman métodos, y se escriben una sola vez en la clase. | Contador 3/3 · **foto real** del parqueadero desde arriba · etiquetas sobre tres carros: color y placa distintos · flechas: los tres apuntan al mismo bloque `acelerar() { }` · **«DATOS PROPIOS · ACCIONES COMPARTIDAS»** |
| 5 · Tu celular | Tus contactos funcionan igual: cada uno tiene nombre y número, y todos tienen el botón de llamar. Y en JavaScript va más lejos: hasta un texto trae métodos. Escribes hola punto toUpperCase y te devuelve HOLA en mayúsculas. | **Foto real** del celular con contactos · tres tarjetas de contacto que salen de la pantalla con `nombre` y `numero` · botón **llamar()** compartido · **captura real de la consola del navegador**: `"hola".toUpperCase()` → `'HOLA'` |
| 6 · Por qué importa | ¿Para qué sirve todo esto? Para que un programa con miles de usuarios no tenga miles de copias del mismo código: un molde, y todos los objetos que necesites. | Programador real trabajando (foto) · la pantalla se divide: de una clase salen 1, 10, 1.000 tarjetas de usuario en cascada · **«UN MOLDE, MIL OBJETOS»** |
| 7 · Regalo | Tu reto de hoy: completa esta clase Mascota con un nombre y un método que haga sonar a tu mascota. Tómale pantallazo y pruébala. | Una sola imagen con la plantilla `class Mascota { constructor(nombre) { … } sonido() { … } }` y los huecos marcados · **queda quieta 3 s extra** para el pantallazo |
| 8 · Venta | Con estas mismas ideas construimos programas a la medida: inventarios, citas, asistencia. Si tu negocio necesita uno, en TanoSoft lo hacemos. | Collage rápido de pantallas de apps (asistencia, tienda, taller) que salen del mismo «molde» TanoSoft · logo · tanosoft.onrender.com |
| 9 · Comentarios + próximo | Si tu negocio fuera una clase, ¿qué método le pondrías primero? Te leo en los comentarios. Y en el próximo video, una curiosidad que te va a cambiar cómo ves tu computador. | Tres respuestas de ejemplo en burbujas · cierre con el logo animado de TanoSoft · 3 s de aire |

**Largo de la voz:** unos 1.500 caracteres, alrededor de **1:40** a velocidad 1.2 (el mínimo es 1:00).

## Código que sale en pantalla (se probará en el navegador antes de grabar las capturas)

```js
class Galleta {
  constructor(sabor) {
    this.sabor = sabor;
  }
  hornear() {
    return `Galleta de ${this.sabor} lista`;
  }
}

const g1 = new Galleta("fresa");
g1.hornear(); // "Galleta de fresa lista"
```

## Datos que hay que verificar antes de producir

| Afirmación | Cómo se verifica |
|---|---|
| `"hola".toUpperCase()` devuelve `'HOLA'` | correrlo en la consola del navegador y usar esa captura |
| Los métodos definidos en una `class` se comparten entre objetos (prototipo) | `g1.hornear === g2.hornear` → `true` en la consola |
| `new Galleta("fresa").hornear()` → «Galleta de fresa lista» | correrlo en la consola |

## Lo que se necesita

- **Fotos reales con licencia libre (Openverse o Unsplash):** un molde con galletas, un parqueadero desde arriba, una mano con un celular y un programador trabajando. Van en `public/poo/` y quedan fuera del repo.
- **Del usuario:** el tema del próximo video de curiosidades para el cierre, o dejar el cierre como está.

## Miniatura

Foto real del molde con galletas, con el texto **«¿UN MOLDE DE GALLETAS?»** y abajo, más pequeño, «así funciona la POO». El logo TanoSoft va abajo. Es también el cuadro 0 del video.
