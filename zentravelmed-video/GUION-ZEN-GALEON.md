# Zen Travel Medellín · El galeón San José, el santo grial de los naufragios (vertical 9:16, estilo A juguetes 3D, tipo película)

Pedido por el usuario el 2026-12-01: «un video del galeón San José, el santo grial de los naufragios, para Zen Travel Med, para publicarlo; dame toda la historia completa de principio a fin en un video explicativo con animación». Estructura del ejemplo 1 de [ejemplos-de-video.md](../ejemplos-de-video.md), igual que Hiroshima.

Composición: `Zen-Galeon` (src/marathon/galeon.tsx) · Voz: `voz-zen-galeon.json` → `npm run voz -- --video zen-galeon` (Lina, eleven_v3, 1.2) · Miniatura: `Miniatura-ZenGaleon` → `miniaturas/zen-Galeon.png` · Render: `npx remotion render Zen-Galeon out/zen-galeon.mp4 --concurrency=1 --gl=angle` (+ banderas de Chromium de la nube), loudnorm → `out/zen-galeon-final.mp4` (~1:24)

Historia completa de 1708 a hoy, 36 planos cortados en la voz. Look de cine con barras negras, letreros que se escriben solos y un filtro azul con partículas para todo lo que pasa bajo el agua. El cierre vende Cartagena, Barú y el Rosario.

| Pieza | Voz | Planos |
|---|---|---|
| Arranque | Mar Caribe, 8 de junio de 1708. Frente a Barú, muy cerca de Cartagena, navega el galeón San José: el barco más rico de su tiempo. | Atardecer en el mar con el letrero «MAR CARIBE, 8 de junio de 1708» · mapa que se acerca a Barú y Cartagena · el galeón navegando con la cámara al lado · cofre que se abre con lluvia de monedas |
| La carga | Viene de Portobelo, en Panamá, cargado de oro, plata y esmeraldas para pagar la guerra de España. Hoy algunos calculan que valdría hasta 20.000 millones de dólares. | Ruta Portobelo → Cartagena en el mapa · bodega con 3 cofres «ORO, PLATA, ESMERALDAS» · bandera con la cruz de Borgoña · contador hasta US$ 20.000 millones |
| Los ingleses | Pero lo están esperando. Barcos ingleses, al mando de Charles Wager, quieren quedarse con ese tesoro. | Vista por un catalejo · tres barcos ingleses que avanzan «Charles Wager» |
| La batalla | Al atardecer empieza el combate. Cañonazos durante horas, hasta que, ya de noche, según la versión de la época, el San José explota… y se hunde en minutos. | Las dos flotas disparando · «¡BUM!» con humo y fogonazos · combate de noche «7:00 p. m.» · «¡EXPLOTA!» · el galeón se inclina y se hunde |
| El costo | De unas 600 personas a bordo, solo sobrevivieron once. Y el tesoro se fue al fondo del mar. | 120 luces que se apagan hasta quedar 11 · cofre bajando hasta el fondo |
| La búsqueda | Por más de 300 años todos lo buscaron. Una empresa de Estados Unidos dijo haberlo encontrado en los ochenta… y empezó una pelea por el tesoro que todavía sigue. | Años 1708 → 2015 sobre el naufragio · barcos buscando · barco con sonar y bandera de EE. UU. «lo encontramos» · dos muñecos jalando el cofre |
| El hallazgo | En el 2015, un robot submarino llamado REMUS lo encontró a 600 metros de profundidad. ¿Cómo supieron que era él? Por los delfines tallados en sus cañones de bronce. | Robot amarillo con su luz bajando · medidor de profundidad 0 → 600 m · científica sorprendida · cañón de bronce con los delfines |
| ¿De quién es? | Hoy lo reclaman Colombia, España, esa empresa y comunidades indígenas de Bolivia, y el caso está en una corte de La Haya. | Las 4 banderas que aparecen al nombrarlas · corte con mazo «La Haya» |
| Las primeras piezas | Y en el 2025, Colombia sacó las primeras piezas: un cañón, una taza de porcelana y tres monedas. | El cañón sube con un cable · las 3 piezas en pedestales |
| Zen | El galeón sigue bajo el mar, pero tú puedes conocer la ciudad que lo esperaba: Cartagena, sus murallas, y las islas de Barú y el Rosario. En Zen Travel Medellín tenemos los mejores planes, y te cotiza una persona. Escríbenos. | Naufragio bajo el mar · muralla, casas de colores y torre del reloj · islas con palmeras y lancha con viajeros · asesora de Zen «los mejores planes» · contacto (≈5 s) |

Datos comprobados en el campo `verificacion` de voz-zen-galeon.json. El valor del tesoro se dice «algunos calculan», porque los historiadores lo discuten; la explosión, «según la versión de la época», porque hay estudios que la ponen en duda.

## Texto para publicar

> El galeón San José: el santo grial de los naufragios 🏴‍☠️⚓ En 1708 se hundió frente a Barú con oro, plata y esmeraldas. 300 años después, un robot lo encontró a 600 metros… y la pelea por su tesoro sigue hasta hoy. El galeón sigue bajo el mar, pero tú puedes conocer Cartagena, Barú y las Islas del Rosario. En **Zen Travel Medellín** tenemos los mejores planes y te cotiza una persona 💬 WhatsApp +57 320 216 4066
>
> #GaleónSanJosé #Cartagena #Barú #IslasDelRosario #HistoriaDeColombia #ZenTravelMedellín #Viajes
