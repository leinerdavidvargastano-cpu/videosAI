# TanoSoft · ¿Qué PC necesitamos para GTA 6? (vertical 9:16, estilo D + 2D + 3D)

**Estado: PRODUCIDO (2026-12-02).** Aprobado con «Sí, hazlo». Video: `out/tanosoft-gta6-final.mp4` (**3:01**, 5.427 cuadros). Miniatura: `miniaturas/gta6.png`.

**Lo que se decidió sin respuesta del usuario (valores por defecto):** ASRock RX 7600 **Challenger** 8 GB OC · RAM = **1 módulo** de 16 GB (no se dice doble canal) · precios e IVA tal cual el pantallazo · este video sale **después** del del primer mensaje de internet · próximo video = **los bucles** (serie de programación).

Prompt maestro del 2026-12-02 (guardado en `prompts/README.md`). Composición prevista: `TanoSoft-GTA6` (`src/tanosoft/serie/gta6.tsx`). Voz: `voz-tanosoft-gta6.json` (Brian C., `eleven_v3`, velocidad 1.2). Miniatura: `Miniatura-GTA6`.

- **Estilo:** D (fotos reales) + 2D (personajes de línea tipo holograma, gráficas) + 3D. Lo pide el prompt. El arranque y la miniatura llevan foto real atractiva, no modelos 3D (regla nueva de hoy).
- **Tipo:** gancho de noticia + 3 curiosidades + la máquina pieza por pieza + presupuesto. La sorpresa fuerte es la 3.ª curiosidad: Rockstar recomendaba **no** instalar todo GTA 5 en Xbox 360.
- **Regalo:** un truco para ver en tu propio PC si hay tirones (panel de métricas de AMD Software con el tiempo de cuadro). Es de un tipo distinto a los dos anteriores (lista para pantallazo y frases).
- **Marca de agua:** «TANOSOFT» arriba a la derecha, al 70 %, por encima de todo, incluidas las transiciones.
- **Duración real: 3:01** (estimada ~2:40; la voz salió a 0,063 s por carácter).
- **Duración estimada (borrador):** **~2:40.** Medida con el ritmo real de la voz del video anterior (0,059 s por carácter), no con la fórmula vieja. Es largo porque el prompt pide 3 curiosidades, 8 piezas, ensamblaje y presupuesto. Abajo hay una propuesta para dejarlo en ~2:00.

## Datos comprobados (2026-12-02)

| Dato | Resultado | Fuente |
|---|---|---|
| GTA VI salió el 19-nov-2026 solo en PS5 y Xbox Series X\|S | ✅ La página oficial dice «Ya disponible» | [Rockstar](https://www.rockstargames.com/VI) |
| Versión de PC | ✅ No anunciada. No hay requisitos de PC. Un reporte (GamesBeat) habla de 2027, pero no es oficial y **no se menciona** | [WION](https://www.wionews.com/technology/gta-6-pc-release-will-rockstar-launch-the-game-on-pc-in-2026-here-s-what-we-know-1795037750643) |
| RX 7600: 8 GB GDDR6, bus de 128 bits, **288 GB/s**, conexión **PCIe 4.0 ×8** | ✅ | [TechPowerUp](https://www.techpowerup.com/gpu-specs/radeon-rx-7600.c4153), [ghacks](https://www.ghacks.net/2023/05/23/here-are-the-amd-radeon-rx-7600-final-specs/) |
| Ryzen 5 5500 y A520 son **PCIe 3.0** → la RX 7600 trabaja en PCIe 3.0 ×8 ≈ **7,9 GB/s** (la mitad de su conexión normal) | ✅ Cálculo con la norma PCIe: 8 GT/s × 8 carriles × 128/130 ÷ 8. 288 ÷ 7,9 ≈ **36 veces** | [PC Gamer](https://www.pcgamer.com/au/amd-ryzen-5-5500-review-performance-benchmarks/), [PCGH](https://www.pcgameshardware.de/Radeon-RX-7600-Grafikkarte-279650/Tests/Release-preis-Benchmark-Specs-Review-1419906/) |
| 8 GB se quedan cortos en algunos juegos: en TechSpot, la RTX 3060 de 12 GB tuvo el 1 % más lento casi 40 % mejor que la RX 7600 en 1080p ultra | ✅ Apoyo de las curiosidades 1 y 2 (en pantalla, no en la voz) | [TechSpot](https://www.techspot.com/review/2686-amd-radeon-7600) |
| 60 FPS = un cuadro cada 16,7 ms. 59 cuadros de 15 ms + 1 de 100 ms = 985 ms → el contador marca ~60 FPS | ✅ Es aritmética (ejemplo, no una medición) | — |
| GTA 5 en Xbox 360: 2 discos; Rockstar recomendaba instalar solo el de instalación y **no** el de juego | ✅ | [Soporte Rockstar](https://support.rockstargames.com/en-US/articles/70WBCPVYJF1twEcuaxYH98/grand-theft-auto-v-xbox-360-and-ps3-installation-requirements) |
| Por qué: leía del disco y del disco duro al mismo tiempo; con todo instalado, texturas y objetos aparecían tarde | ✅ La explicación es de Digital Foundry, no de Rockstar, y se dice así | [Engadget](https://www.engadget.com/2013/09/16/rockstar-doesnt-recommend-installing-gta5-play-disc-on-360/), [Kotaku](https://kotaku.com/how-to-install-gta-v-on-xbox-360-without-hurting-perfor-1327503438) |
| Ryzen 5 5500: 6 núcleos, 12 hilos, AM4, **sin video integrado**, disipador Wraith Stealth en caja | ✅ | [TechPowerUp](https://Techpowerup.com/cpu-specs/ryzen-5-5500.c2756), [Micro Center](https://Microcenter.Com/quickView/674520/amd-ryzen-5-5500-cezanne-36ghz-6-core-am4-boxed-processor-wraith-stealth-cooler-included) |
| A520M K V2 reconoce el Ryzen 5 5500 **desde la BIOS F1** (rev. 1.0 y 1.2) | ✅ Lista oficial de CPU | [Gigabyte](https://www.gigabyte.com/Motherboard/A520M-K-V2-rev-12/support) |
| Patriot P300 512 GB: M.2 NVMe PCIe 3.0 ×4, hasta **1.700 MB/s** de lectura | ✅ (los 2.100 MB/s son del de 1 TB) | [Guru3D](https://www.guru3d.com/story/patriot-launches-the-p300-m-2-pcie-gen3-x4-nvme-ssd-series/), [Newegg](https://www.newegg.ca/patriot-512gb-p300/p/N82E16820225228) |
| Versa H16 TG ARGB C+P: micro-ATX, fuente **Smart BX1 650 W 80 Plus Bronze** y **3 ventiladores ARGB de 120 mm** incluidos; tarjeta de video de hasta 330 mm | ✅ Refrigeración = Wraith Stealth + 3 ventiladores | [Thermaltake LATAM](https://latam.thermaltake.com/versa-h16-tg-argb-c-p.html) |
| AMD Software: Rendimiento → Métricas → panel en pantalla, con «tiempo de cuadro» | ✅ No se dice ningún atajo de teclado: no lo pude confirmar | [AMD](https://amd.com/en/resources/support-articles/faqs/DH3-038.html) |
| Suma: 440 + 240 + 1.580 + 370 + 350 + 450 mil | ✅ $3.430.000; ×1,19 = $4.081.700 | — |

## Aclaraciones honestas que van en el video

1. **No se dice que corre GTA 6.** «Nadie lo sabe aún: Rockstar no ha publicado requisitos para PC.»
2. **PCIe a la mitad:** la RX 7600 usa 8 carriles y esta placa es PCIe 3.0. Se une con la curiosidad 1 y no se exagera: con la memoria de video sin llenar, casi no se nota.
3. **El procesador no tiene video integrado.** Aquí no importa, porque lleva tarjeta.

## Guion por escenas

| # | Voz | Imagen y animación | Texto en pantalla | Efecto / SFX |
|---|---|---|---|---|
| 1 · Gancho | «¡GTA 6 ya está aquí! Pero solo en consolas: Rockstar todavía no ha anunciado la versión para computadores. Entonces, ¿qué PC deberíamos empezar a armar para estar listos? Al final te dejo un truco para ver si tu PC de verdad va fluido.» | Ciudad de noche tipo Vice City (tu imagen 1) con drone lento y luces que parpadean. Corte al **gabinete real Versa H16** que se enciende: se prenden sus 3 ventiladores ARGB. Personaje holograma señala «PC: ???». | ¿QUÉ PC NECESITAMOS PARA GTA 6? | Golpe + riser. Encendido con zumbido |
| 2 · Curiosidad 1 · VRAM | «Primera curiosidad: cuando la memoria de la tarjeta de video se llena, el juego no se cierra. Va a buscar lo que falta a la RAM del computador, pero por un camino mucho más angosto: en este equipo, unos ocho gigas por segundo, contra doscientos ochenta y ocho de la memoria de video. Unas treinta y seis veces más lento. Ahí nacen los tirones.» | 3D: la tarjeta con sus chips de memoria que se llenan como un tanque. Al rebosar, los datos salen por la ranura PCIe, que se ve como una autopista de 8 carriles contra una de 288 carriles. Un camión se atasca. | 288 GB/s vs ~8 GB/s · ×36 más lento | Barras que crecen. Frenazo |
| 3 · Curiosidad 2 · FPS | «Segunda: dos PC pueden marcar sesenta FPS y sentirse distinto. Si cincuenta y nueve cuadros salen en quince milisegundos y uno se demora cien, el contador sigue diciendo sesenta… pero tú ves el salto. Por eso las pruebas serias miran también el uno por ciento más lento.» | 2D: gráfica de tiempo de cuadro que se dibuja en vivo, plana con un pico. Dos pantallas lado a lado marcan «60 FPS», y la de la derecha se congela un instante. | 60 FPS = 16,7 ms por cuadro · 1 % más lento | Antes y después (13). Tic de reloj |
| 4 · Curiosidad 3 · Almacenamiento | «Tercera, de la misma saga: en Xbox 360, GTA 5 venía en dos discos, y Rockstar recomendaba no instalar el segundo. Según Digital Foundry, el juego leía del disco y del disco duro al mismo tiempo; con todo instalado, las texturas aparecían tarde. En un mundo abierto, la ciudad se carga mientras manejas.» | Dos discos 3D giran. Animación de dos tuberías de datos que llenan la ciudad; con una sola tubería, los edificios aparecen tarde («pop-in»). Termina en el SSD NVMe real. | ¿NO instalar el juego? · la ciudad se carga mientras manejas | Zoom-through (02). Zumbido de disco |
| Seguir | «¿Ya vas armando la tuya? Sigue a TanoSoft, que ahora viene la máquina.» | Burbuja de comentario «¿y la PC?» + botón Seguir | SEGUIR | Comment bubble (16) |
| 5 · Piezas (1) | «El procesador: Ryzen 5 5500, seis núcleos, doce hilos, y trae su disipador en la caja.» | Foto real de la caja del 5500 que cae. Se abre y sale el Wraith Stealth. | RYZEN 5 5500 · $440.000 | Pop |
| 5 · Piezas (2) | «La tarjeta de video: ASRock Radeon RX 7600 de ocho gigas. Es la pieza más cara y la que más pesa en los juegos.» | Foto real de la tarjeta exacta + golpe de zoom al precio. | RX 7600 8 GB · $1.580.000 | Digital zoom (06) |
| 5 · Piezas (3) | «Todo va en la Gigabyte A520M K V2, que reconoce este procesador desde su primera BIOS. Dieciséis gigas de RAM Crucial a tres mil doscientos, y un SSD Patriot P300 NVMe de quinientos doce gigas, que lee hasta mil setecientos megas por segundo.» | Board real (la del video anterior). La RAM y el SSD reales caen en su sitio sobre la foto de la board (como en *PC de 2 millones*). | $240.000 · $370.000 · $350.000 · 1.700 MB/s | Clics |
| 5 · Piezas (4) | «Gabinete Thermaltake Versa H16 con fuente de seiscientos cincuenta vatios 80 Plus Bronze y tres ventiladores incluidos.» | Foto real del combo con caja y fuente. Retroceso desde el sello 80 PLUS. | VERSA H16 + 650 W · $450.000 | Pull-back (14) |
| 6 · Ensamblaje | «Un detalle honesto: esta tarjeta usa ocho carriles y esta placa es PCIe 3, así que su conexión trabaja a la mitad. Cuando la memoria de video se llena, se nota más: es la primera curiosidad.» | Fotos reales de las piezas que se ensamblan una sobre otra. La tarjeta entra en la ranura y se marcan sus 8 carriles de 16. | PCIe 3.0 ×8 · conexión a la mitad | Frame break (10) |
| 7 · Presupuesto | «Subtotal: tres millones cuatrocientos treinta mil pesos; con IVA, cuatro millones ochenta y un mil setecientos. ¿Correrá GTA 6? Nadie lo sabe aún: Rockstar no ha publicado requisitos para PC.» | Recibo que se imprime con las 6 piezas y sus precios. Sello «REQUISITOS DE PC: SIN PUBLICAR». | SUBTOTAL $3.430.000 · CON IVA $4.081.700 | Impresora + sello |
| Regalo | «El truco: en el programa AMD Software, entra a Rendimiento, Métricas, y activa el panel en pantalla con el tiempo de cuadro. Si ves picos, ahí están tus tirones.» | Pasos en pantalla, con flechas: AMD Software → Rendimiento → Métricas → panel. Aparece la gráfica de la curiosidad 2. | Rendimiento → Métricas → tiempo de cuadro | Clic de cámara |
| Venta | «Y en tu negocio pasa lo mismo: el mejor programa no es el más caro, sino el hecho para lo que haces. En TanoSoft lo creamos a tu medida.» | Las piezas se vuelven módulos de un programa. TanoSoft · Software a tu medida. | TanoSoft · Software a tu medida | — |
| 8 · Cierre | «Preparar una PC para los juegos del futuro no es comprar lo más caro: es elegir con inteligencia. ¿Tú qué componentes usarías para esta máquina? Te leo en los comentarios. Y en el próximo, programación: los bucles, la forma de que el computador repita una tarea mil veces sin que escribas mil líneas. Activa el seguir para que no se te pase.» | Gabinete real con luz de cine y la ciudad de fondo. 3 s de aire. | ¿TÚ QUÉ LE PONDRÍAS? | Riser + golpe |

**Efectos:** 02, 06, 10, 13, 14 y 16, más gráficas 2D. No se repiten seguidos.

**Pronunciación** (va en el campo `pantalla` del json):

| Se escribe | Se dice |
|---|---|
| PC | «pe ce» |
| RX 7600 | «erre equis setenta y seis cien» |
| A520M | «a quinientos veinte eme» |
| PCIe | «pe ce i e» |
| NVMe | «ene ve eme e» |
| FPS | «efe pe ese» |
| GTA | «ge te a» |

### Si se quiere en ~2:00

- Juntar las piezas 5(1) y 5(2) en una sola frase.
- Quitar del ensamblaje la explicación de PCIe y dejarla solo en pantalla.
- Acortar la curiosidad 2 a su ejemplo.

## Miniatura

- **Título:** «¿QUÉ PC PARA GTA 6?».
- **Imagen:** foto real del gabinete Versa H16 encendido, con la ciudad de noche detrás.
- **Logo:** TanoSoft. Es también el cuadro 0.

## Imágenes de la carpeta del usuario

| # | Imagen | Uso propuesto |
|---|---|---|
| 1 | Ciudad de noche tipo Miami | ✅ Gancho y cierre |
| 4 y 8 | Arte oficial de GTA VI (Rockstar) | ⚠️ Es material con derechos de Rockstar en un video que promociona a TanoSoft. Propuesta: máximo 1–2 s, con crédito «Imagen: Rockstar Games», o no usarlas |
| 3, 5 y 7 | PCs gamer ilustrativos | ❌ No son esta máquina: tienen tarjetas de 3 ventiladores y refrigeración líquida, y parecen hechos con IA. El prompt prohíbe fotos de piezas distintas. Se usa la foto real del Versa H16 |
| 2 | Tarjeta de video en despiece (INNO3D) | ❌ No es la ASRock elegida |
| 6 y 9 | Chips ilustrativos | Solo de fondo en las curiosidades, desenfocados, sin decir que son estas piezas |

Las fotos reales de las piezas exactas (caja del 5500, ASRock RX 7600, Crucial, Patriot P300, Versa H16) se buscan como en *PC de 2 millones*: fuera del repo y con crédito en pantalla.

## Preguntas del borrador (se resolvieron con los valores por defecto de arriba)

1. **¿Qué modelo exacto de ASRock RX 7600?** (Challenger, Phantom Gaming o Steel Legend). Para usar la foto correcta.
2. **La RAM Crucial de 16 GB, ¿es un solo módulo de 16 o dos de 8?** Si es uno solo, trabaja en un canal. Ojo: muchas «Crucial 16 GB 3200» en Mercado Libre son **de portátil** (SODIMM) y no sirven en esta board.
3. **¿Los precios ya incluyen IVA?** En Colombia los precios de tienda casi siempre lo traen. Si es así, el total real es $3.430.000 y sumar el 19 % lo cobraría dos veces.
4. **La board cuesta $240.000 aquí y $357.000 en el video anterior.** ¿Es otra tienda? Para decirlo bien en pantalla.
5. **Orden de publicación.** El video anterior termina prometiendo «el primer mensaje de internet» como el siguiente. Si este va primero, se rompe la promesa.
6. **Próximo video** al final de este.
7. **Visto bueno** a los cambios y al guion → «hazlo».

## Producción (cómo quedó)

- **Fotos:** `public/gta6/` (fuera del repo). Oficiales de Thermaltake (Versa H16 y Smart BX1, latam.thermaltake.com), tienda compumaxchile (RX 7600 Challenger), PcComponentes (caja del 5500, recortada sin etiquetas), comx (Crucial), memoryzone (Patriot P300), Gigabyte (board). Imagen 1 del usuario = ciudad (gancho, curiosidades, cierre); imagen 4 (arte de Rockstar) solo ~1,6 s con crédito; la 8 no se usó.
- **Recorte de fondo blanco:** `cutout.py` (numpy + scipy: relleno desde los bordes + borde suave) → `*-cut.png`. Al gabinete se le quitó también el reflejo del piso.
- **3D:** la board real en 3D (cámara que gira, etiqueta «Ryzen 5 5500 ✓»). El resto, fotos reales y gráficas 2D.
- **Código:** `src/tanosoft/serie/gta6.tsx` (reusa piezas exportadas de `pc2m.tsx`). Composiciones `TanoSoft-GTA6` y `Miniatura-GTA6`.
