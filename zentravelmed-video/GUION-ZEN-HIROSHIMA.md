# Zen Travel Medellín · Hiroshima: la historia, la simulación y lo que casi nadie sabe (vertical 9:16, estilo A juguetes 3D, tipo película)

Pedido por el usuario el 2026-11-30 (es el **ejemplo 1** de [ejemplos-de-video.md](../ejemplos-de-video.md)): contar la bomba de Hiroshima con muñequitos y escenas como de película, datos sorprendentes de internet, una simulación de la explosión, lugares turísticos históricos y al final Zen Travel Medellín con los mejores planes.

Composición: `Zen-Hiroshima` (src/marathon/hiroshima.tsx) · Voz: `voz-zen-hiroshima.json` → `npm run voz -- --video zen-hiroshima` (Lina, eleven_v3, 1.2) · Miniatura: `Miniatura-ZenHiroshima` → `miniaturas/zen-Hiroshima.png` · Render: `npx remotion render Zen-Hiroshima out/zen-hiroshima.mp4 --concurrency=1 --gl=angle` (+ banderas de Chromium de la nube), loudnorm → `out/zen-hiroshima-final.mp4`

Estructura nueva (no la plantilla de siempre): arranque en frío con lugar, fecha y hora → la historia paso a paso → simulación → el costo, con respeto → 3 datos sorprendentes → Hiroshima hoy como destino → venta de Zen con contacto. Sin regalo y sin «sigue» a mitad: la historia no se corta. Look de cine en 1945: barras negras, letreros de máquina de escribir, tono sepia. Cámara siempre en movimiento (travelling junto al tranvía, persecución del avión, cámara que baja con la bomba, grúa sobre la nube).

| Pieza | Voz | Planos |
|---|---|---|
| Arranque | Hiroshima, 6 de agosto del 45. Son las 8:14 de la mañana. La gente va al trabajo en tranvía, los niños van a la escuela… y nadie sabe lo que va a pasar en un minuto. | Vuelo sobre la ciudad de juguete con el letrero «HIROSHIMA, 6 de agosto de 1945» · reloj que marca 8:14 · travelling junto al tranvía · niños caminando a la escuela · la cámara sube al cielo «en 1 minuto…» |
| El avión | Arriba, un avión llamado Enola Gay busca su blanco: un puente con forma de te, fácil de ver desde el cielo. | Cámara que persigue al B-29 entre nubes «ENOLA GAY» · vista desde arriba con la mira sobre el puente en T |
| La caída | 8:15. Suelta la bomba. Cae durante 43 segundos… y no toca el suelo: explota a 600 metros de altura. | «8:15» en rojo · la bomba sale del avión · cronómetro y altímetro mientras cae · corte lateral con la línea de 600 m |
| La explosión | Un destello más brillante que el sol. Una bola de fuego, una onda que arrasa casi todo en dos kilómetros, y una nube gigante en forma de hongo. | Pantalla blanca · bola de fuego sobre la ciudad · onda expansiva con anillos de 1 y 2 km y edificios que caen · grúa que sube con la nube en hongo |
| El costo | Se calcula que unas 140.000 personas murieron antes de terminar ese año. | Faroles flotando en el río de noche y la cifra |
| Dato 1 | Pero hay datos que casi nadie conoce. Tres días después, un tranvía volvió a andar por la ciudad destruida… y dos de esos tranvías todavía funcionan. | Viajera sorprendida · calendario 6 → 9 de agosto y tranvía entre ruinas · el mismo tranvía hoy, en la ciudad de colores |
| Dato 2 | Unos 170 árboles sobrevivieron. Los ginkgos volvieron a echar hojas, y siguen vivos. | Contador 0 → 170 mientras brotan los árboles · ginkgo amarillo con la viajera |
| Dato 3 | Y un ingeniero, Tsutomu Yamaguchi, sobrevivió a la bomba de Hiroshima… y tres días después, a la de Nagasaki. | Ingeniero con maletín · mapa de Japón con el viaje Hiroshima → Nagasaki |
| Hoy | Hoy Hiroshima está llena de vida. Puedes ver la Cúpula que quedó en pie, la Llama de la Paz que no se apagará hasta que no existan armas nucleares, y muy cerca, la isla de Miyajima, con su puerta roja sobre el mar. | Ciudad de colores · Cúpula de la Bomba Atómica con turistas · Llama de la Paz · torii rojo de Miyajima sobre el mar al atardecer |
| Zen | ¿Quieres conocer Japón y su historia? En Zen Travel Medellín tenemos los mejores planes, y te cotiza una persona, a tu comodidad y como tú lo deseas. Escríbenos. | Viajeros y avión que despega «¿quieres conocer Japón?» · asesora de Zen con el logo «los mejores planes» · contacto (WhatsApp, web y correo) |

Datos comprobados en el campo `verificacion` de voz-zen-hiroshima.json. Respeto: ningún muñequito aparece herido; la explosión es una simulación sobre una maqueta, y el número de víctimas se cuenta con faroles flotando (como la ceremonia de faroles de Hiroshima). A Tsutomu Yamaguchi solo se le nombra.
