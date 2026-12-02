# TanoSoft · Armar un PC de ~2 millones (vertical 9:16, estilo D + 3D)

**Estado: PRODUCIDO (2026-12-02).** Aprobado con «Sí, hazlo». Render: `out/tanosoft-pc2m-final.mp4` · miniatura `miniaturas/pc2m.png`.

Prompt maestro del 2026-12-02 (guardado en `prompts/README.md`). Es el video que se prometió al final de *Intel o Ryzen*. Composición prevista: `TanoSoft-PC2M` (`src/tanosoft/serie/pc2m.tsx`) · voz `voz-tanosoft-pc2m.json` (Brian C., `eleven_v3`, 1.2) · miniatura `Miniatura-PC2M`.

- **Estilo:** D · Fotos reales animadas, con 3D (despiece, socket, M.2) y personajes 2D tecnológicos. No son los muñequitos redondos del kit 3D: son figuras de línea fina, tipo holograma/HUD, que señalan y empujan las piezas reales. El último video de TanoSoft (Intel o Ryzen) fue A, así que no se repite el estilo.
- **Tipo:** paso a paso de 6 piezas, sin lista numerada de "sorpresa". El dato que sorprende es que **el procesador ya trae disipador y video**: no hace falta comprar ni tarjeta gráfica ni ventilador para el procesador.
- **Regalo:** la lista completa (pieza, tienda y precio) en una sola imagen para tomar captura, más un truco de compra. Es de tipo distinto al anterior (frases útiles).
- **Marca de agua:** «TANOSOFT» arriba a la derecha, ~70 % de opacidad, en todo el video y en las transiciones. Si el usuario manda el logo oficial, se usa sin alterarlo.
- **Duración real:** 2:04 (124 s con 3 s de aire al final). Se calculó ~95 s, pero la voz con siglas deletreadas salió más larga.

## Datos comprobados (2026-12-02)

| Dato | Resultado | Fuente |
|---|---|---|
| Ryzen 5 5600GT: 6 núcleos, 12 hilos, AM4, gráficos Radeon integrados, DDR4-3200 | ✅ | [nanoreview](https://nanoreview.net/en/cpu/amd-ryzen-5-5600gt), [Memory Express](https://www.memoryexpress.com/Products/MX00128450) |
| El 5600GT en caja trae disipador Wraith Stealth | ✅ (no hay que comprar ventilador) | [Micro Center](https://Microcenter.Com/quickView/676053/amd-ryzen-5-5600gt-cezanne-am4-36ghz-6-core-boxed-processor-wraith-stealth-cooler-included) |
| A520M K V2: AM4, soporta la familia Ryzen 5000 G | ✅ | [Gigabyte rev 1.0](https://www.gigabyte.com/Motherboard/A520M-K-V2-rev-10/sp) |
| A520M K V2 y el 5600GT por nombre | ⚠️ No lo encontré en la lista. El 5600GT salió en 2024 y una board con BIOS vieja puede no reconocerlo. Además no encontré Q-Flash Plus, así que no se puede actualizar sin un procesador viejo. **Hay que pedirla con BIOS actualizada.** Última BIOS: F7d (rev 1.0) y F2d (rev 1.2), del 17-nov-2026 | [Soporte Gigabyte](https://www.gigabyte.com/Motherboard/A520M-K-V2-rev-12/support) |
| A520M K V2: 2 ranuras DDR4 (hasta 64 GB, doble canal), 1 M.2 2280 **PCIe 3.0 x4**, 4 SATA, PCIe 3.0 x16 | ✅ Las dos ranuras quedan llenas | [Gigabyte rev 1.1](https://www.gigabyte.com/Motherboard/A520M-K-V2-rev-11/sp) |
| Kingston NV3 500 GB: M.2 2280, NVMe **PCIe 4.0 x4**, hasta 5000/3000 MB/s | ✅ En esta board trabaja a velocidad PCIe 3.0, así que **no se muestran los 5000 MB/s** | [B&H](https://www.bhphotovideo.com/c/product/1850030-REG/kingston_snv3s_500g_500gb_nv3_m_2_2280.html/overview), [Tom's Hardware](https://tomshardware.com/pc-components/ssds/kingston-nv3-ssd-review) |
| Unitec 550 W 80 Plus Bronze | ⚠️ Solo aparece en tiendas; no encontré ficha oficial de Unitec ni registro 80 Plus | [The Mark](https://themark.com.co/producto/fuente-550w-unitec-80bronce) |
| Gabinete Unitec 6613: micro-ATX/ITX, **sin fuente y sin ventiladores instalados** | ✅ (según la publicación) | [Mercado Libre](https://articulo.mercadolibre.com.co/MCO-872489168-caja-chasis-gabinete-micro-atx-para-pc-unitec-6613-_JM) |
| Suma: 670.000 + 357.000 + 400.000 + 340.000 + 195.415 + 89.500 | ✅ $2.051.915 | — |

## Cambios que propongo al prompt (necesitan el visto bueno)

1. **Gancho volteado.** Va primero el número y la imagen más fuerte. Se quita «Hoy vamos a demostrarte», porque es la regla de no arrancar con «hoy te voy a contar».
2. **Promesa del regalo, seguir a mitad, frase de venta y próximo video.** Son reglas fijas de TanoSoft que el prompt no trae.
3. **Cuatro aclaraciones honestas** que salen de la verificación:
   - la board se pide con BIOS actualizada;
   - el SSD trabaja a velocidad PCIe 3.0 en esta board;
   - el gabinete viene vacío;
   - el total no incluye monitor, teclado, mouse ni Windows.
4. **Fuente:** se dice «anunciada como 80 Plus Bronze», salvo que el usuario mande foto de la etiqueta con la certificación.
5. **Precios:** en pantalla, «Precios consultados en diciembre de 2026».

## Guion por escenas

| # · tiempo | Voz | Imagen y animación | Texto en pantalla | Efecto / transición | SFX |
|---|---|---|---|---|---|
| 1 · 0–7 s · Gancho | «Dos millones cincuenta y un mil pesos: eso cuesta este PC completo. ¿Creías que necesitabas cuatro o cinco millones? Aguanta hasta el final: ahí te dejo la lista con tienda y precio para guardarla.» | Cuadro 1 = la explosión: el PC estalla en un despiece 3D en el aire y las 6 piezas flotan a distintas profundidades. Golpe de zoom sobre el total. | ¿PC POR 2 MILLONES? ¡VAMOS A ARMARLA! · $2.051.915 | Depth scatter (15) + digital zoom (06) | impacto + whoosh |
| 2 · 7–21 s · Procesador | «Empezamos por el cerebro: el AMD Ryzen 5 5600GT. Seis núcleos, doce hilos y gráficos integrados: arrancas sin comprar tarjeta de video. Y en la caja trae su propio disipador.» | Foto real del 5600GT cae como foto impresa. La cámara la atraviesa y sale al modelo 3D que gira. Un personaje de línea señala los núcleos. Se abre la caja y aparece el disipador. | 6 NÚCLEOS · 12 HILOS (pegado al chip que gira) · $670.000 | Zoom-through (02) real → 3D + sticky text (12) | whoosh, clic |
| 3 · 21–31 s · Board | «Todo se conecta a la Gigabyte A520M K V2, una placa AM4: el punto donde se une todo el sistema.» | Foto real de la board. El procesador 3D se sale del marco de la foto y encaja en el socket con un clic. Flechas a mano marcan el socket, las 2 ranuras y el M.2. | GIGABYTE A520M K V2 · $357.000 | Frame break (10) + doodle boil (11) | clic metálico |
| 4 · 31–42 s · RAM | «Memoria: dieciséis gigas en dos módulos de ocho, a tres mil doscientos megahercios. Las dos ranuras quedan llenas y trabajan en doble canal: varias aplicaciones abiertas sin pelear.» | Foto real de los 2 Kingston. Dos personajes-módulo de línea fina caminan y se encajan en las ranuras. | 2 × 8 GB = 16 GB · DDR4 3200 · $400.000 | Corte con destello | dos clics |
| Seguir · 42–46 s | «¿Ya lo vas armando en la cabeza? Sigue a TanoSoft, que faltan tres piezas.» | Burbuja de comentario «¿y el disco?» que salta a la siguiente escena. | Botón SEGUIR | Comment bubble (16) | pop |
| 5 · 46–56 s · SSD | «Para el sistema, los programas y tus archivos: un Kingston NV3 de quinientos gigas, NVMe. Es un disco PCIe 4, pero esta placa lo usa a velocidad PCIe 3. Funciona igual, solo que no llega a su tope.» | Foto real del NV3. Animación 3D del M.2 que entra inclinado, baja y se atornilla. | M.2 NVMe 500 GB · $340.000 · aquí: PCIe 3.0 | Sticky text (12) en el M.2 | deslizar + tornillo |
| 6 · 56–68 s · Fuente y gabinete | «La energía la da una fuente Unitec de quinientos cincuenta vatios, anunciada como 80 Plus Bronze. Y todo va en un gabinete micro ATX Unitec 6613. Ojo: viene vacío, sin fuente y sin ventiladores.» | Macro de la etiqueta de la fuente; la cámara se aleja hasta ver el gabinete por dentro. Las piezas entran volando. | FUENTE 550 W · $195.415 · GABINETE · $89.500 | Pull-back reveal (14) | zumbido eléctrico |
| 7 · 68–82 s · Resultado | «Y así queda: un PC por cerca de dos millones, pensado para estudiar, trabajar, programar y el día a día, y que puedes mejorar después.» | El despiece del cuadro 1 se arma al revés y queda el PC cerrado. Se imprime la tabla como un recibo. Vertigo sobre el total. | Tabla de las 6 piezas · TOTAL $2.051.915 · «Se pasa por $51.915» · «Sin monitor, teclado, mouse ni Windows» · «Precios de dic. 2026» | Vertigo (03) | impresora + golpe |
| Regalo · 82–88 s | «Ahí está la lista con tienda y precio: hazle pantallazo. Y el truco: antes de pagar la board, pregunta si trae la BIOS actualizada para el 5600GT.» | La tabla queda quieta 3 s para la captura. Sello «PREGUNTA ANTES DE PAGAR». | Lista completa + «¿BIOS actualizada para 5600GT?» | — | cámara de foto |
| Venta · 88–92 s | «Un buen PC se arma escogiendo cada pieza para lo que vas a hacer. Así creamos el software en TanoSoft: a la medida, con lo que tu negocio necesita y nada de más.» | Las piezas del PC se convierten en ventanas de un programa que se arma. | TanoSoft · Software a tu medida | Transición de la pieza al programa | — |
| Cierre · 92–98 s | «¿Tú qué le cambiarías? Te leo en los comentarios. En el próximo video, una historia: el primer mensaje de internet, que solo alcanzó a mandar dos letras. Sigue a TanoSoft para verlo.» | PC terminado con luz de cine. Logo TanoSoft en 3D. 3 s de aire. | ¿QUÉ LE CAMBIARÍAS? | Logo 3D | riser + golpe final |

**Efectos (9 de los 16):** 02, 03, 06, 10, 11, 12, 14, 15 y 16. Ninguno se repite seguido.
**Música:** tecnológica instrumental sin derechos, baja cuando habla la voz.
**Subtítulos:** dinámicos, palabra por palabra. En el campo `pantalla` las siglas van bien escritas.
**Pronunciación para la voz:**

| Se escribe | Se dice |
|---|---|
| 5600GT | «cinco mil seiscientos ge te» |
| A520M | «a quinientos veinte eme» |
| NVMe | «ene ve eme e» |
| DDR4 | «de de erre cuatro» |

## Miniatura

- **Título:** «¿PC POR 2 MILLONES?» (4 palabras).
- **Imagen:** el PC en despiece 3D en el centro.
- **Logo:** TanoSoft con «Software a tu medida».
- **Diseño:** alto contraste, todo lo importante al centro. También va como cuadro 0 del video.

## Decisiones tomadas sin respuesta del usuario

1. **Fotos:** no llegaron fotos propias. Se usaron fotos de fabricante y de tiendas, con crédito en pantalla y fuera del repo (`public/pc2m/`): Gigabyte (board), publicación de tienda en Amazon y Buyn (procesador), PCH Connect y Visão VIP (RAM), Dynaquest y AAA Wave (SSD), The Mark (fuente), Mercado Libre (gabinete). Arranque y miniatura: foto de referencia de Christian Wiediger en Unsplash (licencia libre); desde «eso cuesta este PC completo» entran las fotos de las piezas reales.
2. **Logo:** no llegó el logo oficial. La marca de agua es el texto «TANOSOFT» (70 %) y el cierre usa el TanoMark de la serie. Si llega el logo oficial, se cambia en `Watermark` de `src/tanosoft/serie/pc2m.tsx`.
3. **Próximo video:** curiosidad del primer mensaje de internet (ARPANET, 29-oct-1969, solo alcanzó a mandar «LO»).
