# TanoSoft · 5 cosas que tienes que saber de las APIs (≈73 s, vertical 9:16) — estilo nuevo

Composición: `TanoSoft-Apis` (src/tanosoft/serie/apis.tsx, plantilla nueva en SerieTemplate.tsx, ambientes y utilería en escenarios.tsx) · Voz: `voz-tanosoft-apis.json` → `npm run voz -- --video tanosoft-apis` · Salida: `out/tanosoft-apis-final.mp4`

## Voz

Brian C. – Professional Latin Narrator (`uCQe5kObQIjtylU0HL3m`, biblioteca de ElevenLabs, plan Starter), elegida por el usuario el 2026-11-29 entre 7 muestras como voz fija de la serie. Para regrabar:

```
npm run voz -- --video tanosoft-apis
npx remotion render TanoSoft-Apis out/tanosoft-apis.mp4 --gl=angle --concurrency=3 --timeout=120000
```

Luego loudnorm a -14 LUFS → `out/tanosoft-apis-final.mp4`. `scripts/voz.mjs` guarda el avance después de cada escena.

## Qué cambia en el estilo

- Cada ejemplo tiene su ambiente: estudio azul, rosa, menta, arena y lila; restaurante con luz de día; calle con sol y nubes; atardecer; discoteca de noche con neón; bóveda; archivo. El vinotinto queda como acento (ropa, letreros, la caja del regalo).
- Transiciones distintas en cada corte (`@remotion/transitions`): empuje, cubo, iris, volteo, deslizar, reloj y barrido.
- Lista con número: en cada punto entra un número gigante que golpea en el centro y se queda en la esquina («3/5»).
- Un regalo 🎁 espera en la esquina hasta que aparece, al final.
- Subtítulos en caja oscura neutra y la marca pequeña arriba a la izquierda.

## Guion

| Pieza | Voz | Planos |
|---|---|---|
| Gancho | Estas son las cinco cosas que tienes que saber de las APIs, y la cuarta te va a volar la cabeza. Quédate hasta el final: te tengo un regalo. | «5» gigante con íconos de apps girando · muñequito con la cabeza que explota · caja de regalo saltando |
| 1 | Primera: una API es como un mesero. Tu app no entra a la cocina del servidor; le da el pedido al mesero, y él le trae la respuesta. | Restaurante de día: «Tu app» le pide a «API» · el mesero entra a «Servidor» · vuelve con el plato |
| 2 | Segunda: cada pedido va a una dirección, como una carta. Por ejemplo: tráeme el clima de Medellín. | Niño echa la carta en un buzón en la calle · sobre con la dirección api.open-meteo.com |
| 3 | Tercera: la respuesta llega en JSON, datos en orden: ciudad, Medellín; temperatura, veinticuatro grados. Y la app los pinta bonitos en tu pantalla. | La carta vuelve volando al atardecer · respuesta.json · app del clima: Medellín 24° |
| Seguir | Si esto te sirve, sigue la página: aquí aprendes programación desde cero. | Perfil de TanoSoft: clic en «Seguir» · niño celebrando en el escritorio |
| 4 | Cuarta, y casi nadie lo sabe: cuando entras a una app con «Continuar con Google», esa app nunca ve tu contraseña. Google comprueba que eres tú y le da a la app un permiso, como la manilla de una discoteca. | Cabeza que explota · pantalla de inicio con «Continuar con Google» · 🙈 «La app nunca la ve» · discoteca: el portero «Google» revisa al niño · le pone la manilla «Permiso» y entra |
| 5 | Quinta: muchas APIs piden una llave secreta para saber quién está pidiendo. Esa llave nunca se publica, porque otros la usarían a tu nombre. | Llave dorada en la bóveda · ladrón se la lleva y suena la alarma · código con sello «NO LA PUBLIQUES» |
| Regalo | Y tu regalo: cuatro APIs gratis para practicar hoy, sin registrarte. Toma captura. | La caja se abre con confeti · hoja de cuaderno con PokéAPI, Open-Meteo, Dog API y JSONPlaceholder (2,5 s extra para la captura) |
| Próximo | En el próximo video: dónde guarda una app todo lo que sabe de ti. Sigue a TanoSoft para no perdértelo. | Pasillo de un archivo gigante «¿Qué sabe de ti?» · «Bases de datos» + botón Seguir |

Regalo comprobado el 2026-11-29: las cuatro APIs respondieron sin clave (ver "verificacion" en voz-tanosoft-apis.json).
