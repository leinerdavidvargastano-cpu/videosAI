# TanoSoft · Python vs JavaScript, línea por línea (vertical 9:16, 2:36)

- **Pedido (2026-12-13):** comparar Python y JavaScript para elegir cuál aprender: variables, funciones, sintaxis, dificultad, para qué sirven, los signos (los dos puntos, las comillas), que en Python «no se pueden dejar espacios» y una evaluación al final.
- **Ajuste a lo pedido:** en Python sí se dejan espacios; lo que pasa es que **los espacios al inicio de la línea (la sangría) son obligatorios y exactos**: hacen el papel de las llaves. Si falta la sangría sale `IndentationError: expected an indented block…`, y si sobra un espacio sale `IndentationError: unexpected indent`. Así lo explica el video, con los dos errores de verdad.
- **Distinto del video viejo «Python o JavaScript»** (5 rounds, Monty Python): aquí todo es código lado a lado, sin repetir frases.
- **Composición:** `TanoSoft-PyVsJs` en `src/tanosoft/serie/pyVsJs.tsx`. Voz: `voz-tanosoft-py-vs-js.json` (Brian C., 2.535 caracteres, a 1,25).

## Partes y lo que se ve

| Parte | Lo que se ve |
|---|---|
| Gancho | PYTHON y JAVASCRIPT entran desde los lados con VS; `print("Hola")` y `console.log("Hola");` con su salida; hoja de examen con 3 casillas |
| Curiosidad | error censurado y la barra espaciadora que se presiona: «¿los espacios?» (se paga en la parte de la sangría) |
| Para qué sirven | navegador con botón, formulario que se llena y pelota animada (JS); barras de datos, red de IA y tareas que se marcan solas (Python); servidores con PY y JS |
| Variables | `nombre = "Ana"` y la caja «nombre» donde cae "Ana"; `let` / `const` con candado; cajas con etiqueta TEXTO y NÚMERO |
| Comillas y signos | "Hola" = 'Hola' (True / true); la tecla de la comilla invertida y `${nombre}`; la `f` de Python; el punto y coma «OPCIONAL» |
| Funciones | `def saludar(nombre):` se escribe por partes y los dos puntos brillan: «aquí empieza un bloque»; `function … { }` con las llaves |
| Sangría (sorpresa) | espacios dibujados como puntos `····` = `{ }`; el `return` se corre a la izquierda → IndentationError; un espacio de más → unexpected indent; en JS todo pegado a la izquierda y corre |
| Seguir | botón SEGUIR → SIGUIENDO |
| Dificultad | `"5" + 3`: Python TypeError con señal de ALTO, JavaScript `53` 🤨; `if edad > 18:` leído como frase |
| Veredicto | camino que se divide (páginas y apps → JavaScript, datos e IA → Python) y luego se une: la lógica es la misma |
| Venta | software a tu medida, en el lenguaje que mejor le sirva |
| Examen | 3 preguntas con código; quietas para responder en comentarios |
| Cierre | burbuja «1) ___ 2) ___ 3) ___», próximo video: la letra también vende |

## Respuestas del examen (para fijarlas en los comentarios)

1. `"22"` (JavaScript une el texto "2" con el 2).
2. Los dos puntos al final: `if edad > 18:`
3. `def`

## Verificación

Todo el código se corrió el 2026-12-13 con Python 3.12.10 y Node 26.13.1; los mensajes de error en pantalla son los que dieron.

## Descripción para publicar

> ¿Python o JavaScript? Los puse lado a lado: variables, comillas, funciones… y el error de los espacios que hace sufrir a todo el que empieza con Python 😅
> Al final hay un examen de 3 preguntas: ¿cuántas aciertas? Responde en los comentarios 👇
> ¿Tu negocio necesita un programa? Lo hacemos a tu medida: tanosoft.onrender.com
> #TanoSoft #Python #JavaScript #Programacion #AprendeAProgramar #Colombia
