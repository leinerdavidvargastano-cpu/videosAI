# TanoSoft · Intel explicado: ¿qué significan los números y las letras? (vertical 9:16)

**Estado: HECHO (2026-12-10).** Video `TanoSoft-Intel`, ~2:58. Voz recortada (gancho, gamas, qué más mirar y candidatos) para no pasar de 3:00.

- **Origen:** prompt maestro del usuario («PROMPT MAESTRO TANOSOFT · INTEL EXPLICADO»), guardado en `../prompts/README.md`.
- **Se parece a un video que ya existe:** «Cómo leer el nombre de un procesador» (2026-11-29, `GUION-TANOSOFT-PROCESADOR.md`, 1:34). Para no repetirlo:
  - aquel comparaba con carros; este lee el nombre **como una dirección** de Colombia: calle, número y letra;
  - aquella sorpresa era «un i5 H le gana a un i7 U»; esta es otra (14 núcleos y 14 hilos);
  - aquel regalo era una lista; este es un truco (la BIOS);
  - este agrega lo que aquel no tenía: Core Ultra, letras T, P, HX, HK, Y y G7, núcleos, hilos, socket, modelos por gama y perfiles.
- **Duración:** el prompt pide 2:30–3:00. La voz va en ~2.700 caracteres, que con la voz de Brian dan unos **3:00–3:10**. Después de generar la voz se mide y se recortan las escenas más largas (candidatos y portátiles) hasta que quede en 3:00 o menos.
- **Archivos previstos:** composición `TanoSoft-Intel` en `src/tanosoft/serie/intel.tsx` · voz `voz-tanosoft-intel.json` (Brian C., `eleven_v3`, velocidad 1.2) · miniatura `Miniatura-Intel` → `../miniaturas/intel.png`.

## Estilo

- **A (muñequitos 3D) + fotos reales de los procesadores.** El anterior de TanoSoft fue fotos + tipografía; este no lo repite.
  - Chips 3D girando con el nombre impreso (gancho, despiece del nombre, chip abierto con sus partes).
  - Fotos reales de cada modelo cuando se nombra.
  - Muñequitos 3D que hacen de vendedor y de comprador. Los perfiles son 4 muñequitos: estudiante, gamer, gamer con stream y editor.
- **El nombre se parte en pedazos:** las letras del modelo se separan en el aire y cada pedazo toma un color. La gama va en azul Intel, la generación o serie en amarillo, el modelo en blanco y la letra en rojo. Esos colores se mantienen todo el video.
- **Poco texto por pantalla:** el nombre del modelo y una o dos palabras.
- **Marca de agua** TANOSOFT arriba a la derecha todo el video. Al final, el logo animado.
- **Música** tecnológica CC0. Efectos de sonido: whoosh en los cortes y un clic cuando cada letra encaja.

## Variedad frente a los videos anteriores

| | Este video | Anteriores |
|---|---|---|
| Estructura | gamas → dirección → letras de escritorio → letras de portátil → qué más mirar → candidatos → perfiles | SSD: 3 tipos + 5 pasos |
| Sorpresa | **el Core Ultra 5 245K: 14 núcleos y solo 14 hilos** (Intel quitó el Hyper-Threading en esa serie). Se siembra en el gancho y se resuelve en «qué más mirar» | Procesador: i5 H vs i7 U; SSD: las muescas |
| Regalo | **truco extra:** si tienes un Core de escritorio de 13.ª o 14.ª generación, actualiza la BIOS | SSD: lista; Procesador: lista |
| Cierre | **el público elige el próximo tema** (lo pide el prompt; no se anuncia un tema) | |

## Guion (voz)

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · Gancho (0–8 s) | ¿Sabes qué significa la F de un Intel? ¿O por qué uno termina en K, otro en U y otro en H X? Esas letras cambian el computador que te llevas. Hoy aprendes a leerlas. | **Foto real** de un Intel (cuadro 0 = miniatura) → chips 3D girando con i5-12400F, i7-14700K, i5-1235U y Core Ultra 7 265H · la F, la K, la U y la HX salen volando hacia la cámara · **«INTEL EXPLICADO»** |
| 2 · Curiosidad | Y hay un Intel nuevo con catorce núcleos… y solo catorce hilos. Guarda esa. | Chip 3D con 14 cuadritos que se encienden y un «¿?» |
| 3 · Gamas | Primero, la gama. i3 es la de entrada; i5, gama media para jugar y trabajar; i7, gama alta; i9, la más potente. Los nuevos se llaman Core o Core Ultra cinco, siete y nueve. Pero un i7 viejo no siempre le gana a un i5 nuevo: la generación también cuenta. | Escalera 3D de 4 escalones con un chip en cada uno · los nombres nuevos se ponen encima de los viejos (i5 → Core 5 → Core Ultra 5) · un i7 viejo con telarañas frente a un i5 nuevo con brillo |
| 4 · Los números | Léelo como una dirección. Core i5 catorce seiscientos K: i5 es la gama, catorce la generación, seiscientos el modelo y la K, la letra. Otro: doce cuatrocientos F, generación doce. Pero en los Core Ultra cambia: en el doscientos sesenta y cinco K, el dos es la serie, y ya va por la serie tres. | **«Core i5-14600K»** como letrero de calle colombiano (Calle 14 # 600 K) que se parte en 4 colores · el i5-12400F hace lo mismo · Core Ultra 7 265K: el «2» se ilumina con la etiqueta «serie 2» |
| 5 · Letras de escritorio | En escritorio: K, se puede acelerar con una placa compatible. F, no trae gráficos: sin tarjeta de video, no hay imagen. KF, las dos cosas. T, gasta menos energía. Y sin letra, el modelo normal. | **Fotos reales** del i5-14600K, i5-12400F, i7-14700KF e i5-14500T · cada letra cae sobre su chip · monitor negro con el F · velocímetro con la K |
| Seguir | Si ya entiendes más que el vendedor, sigue a TanoSoft. Faltan los portátiles. | Muñequito comprador que le gana al vendedor · botón Seguir |
| 6 · Letras de portátil | En portátiles las letras cambian. U gasta poco y cuida la batería. P, un punto medio en algunas generaciones. H, más potencia. HX, para portátiles muy potentes. Y en modelos viejos verás Y, de consumo muy bajo, o G siete, que habla de los gráficos. | Tres portátiles 3D (delgado, de oficina y gamer) con su letra · ejemplos en pantalla: i5-1235U, i7-13620H, i9-14900HX, Core Ultra 7 155H y 265H · la Y y la G7 en sepia («modelos viejos») |
| 7 · Qué más mirar (resuelve la curiosidad) | Pero el nombre no lo dice todo. Los núcleos son los que trabajan y los hilos reparten las tareas. ¿El de catorce y catorce? Es el Core Ultra cinco doscientos cuarenta y cinco K: Intel le quitó el Hyper-Threading a esa serie. Por eso no compares solo un número. Mira también los gigahercios, la caché, si trae gráficos y el socket: un Core de catorce generación no entra en la placa de un Core Ultra doscientos. | Chip 3D que se abre: núcleos como cuadritos y la caché como una bodega pequeña · **«14 NÚCLEOS · 14 HILOS»** con la foto del 245K · dos sockets 3D (LGA1700 y LGA1851) y el chip que no encaja |
| 8 · Candidatos | Para comparar: económicos, el i3 doce cien o el i5 doce cuatrocientos F. Gama media: i5 catorce cuatrocientos F, catorce seiscientos K o Ultra cinco doscientos cuarenta y cinco K. Gama alta: i7 catorce setecientos K, Ultra siete doscientos sesenta y cinco K o i9 catorce novecientos K. Son candidatos, no un ranking: revisa precio y pruebas el día que compres. | Tres estanterías 3D (económico, medio, alto) con la **foto real** de cada chip · etiqueta «generación 12», «14» o «Ultra serie 2» en cada uno para que no parezcan iguales |
| 9 · Perfiles | Para estudiar, un i3 o un i5 basta. Para jugar barato, un i5 con buena tarjeta gráfica. Para jugar y hacer de todo, i5 o i7. Y para editar, i7, i9 o un Ultra, según el programa. | 4 muñequitos 3D en su escritorio, cada uno con su chip encima |
| 10 · Regalo | Un truco que pocos saben: si tu Intel de escritorio es de trece o catorce generación, actualiza la BIOS. Intel sacó parches para un problema de inestabilidad. | Pantalla de BIOS dibujada con «Actualizar» · **3 s quieta** para el pantallazo |
| 11 · Venta | Así como eliges el procesador según lo que haces, en TanoSoft hacemos el programa según cómo trabaja tu negocio. | Muñequito dueño de negocio con su programa a la medida · logo |
| 12 · Cierre | Ahora eliges tú el próximo tema: ¿Ryzen, tarjetas gráficas, RAM, placas madre o armar un PC desde cero? Escríbelo en los comentarios y lo leemos para decidir. Guarda esta guía y síguenos. | 5 piezas 3D girando (Ryzen, gráfica, RAM, placa, PC) con burbujas de votos · **«¿QUÉ QUIERES APRENDER EN EL PRÓXIMO VIDEO?»** · logo TanoSoft animado · 3 s de aire |

## Ajustes frente al prompt

- **Precios:** el prompt pide investigar precios en Colombia antes de decir cifras. Propuesta: **no decir precios** porque cambian cada semana y el video queda viejo; se dice «revisa precio y pruebas el día que compres». Si quieres precios, mándame capturas de la tienda (como en el video del PC de 2 millones) y los pongo con la fecha.
- **El cierre del prompt** («guarda, comparte y síguenos») se deja corto. Lo principal es la votación del próximo tema.
- **HK** no se dice en voz para no alargar: es casi igual a HX y solo aparece en generaciones viejas. Va solo en pantalla.
- **Venta:** el prompt no la trae; se agregó una línea porque todo video de TanoSoft vende software a la medida.

## Datos verificados (2026-12-10)

| Afirmación | Fuente |
|---|---|
| Letras: K desbloqueado, F necesita gráfica dedicada, KF ambas, T consumo optimizado, U eficiente en portátil, P rendimiento en portátiles delgados, H alto rendimiento, HX y HK lo más alto desbloqueado, Y muy bajo consumo, G1–G7 nivel de gráficos | [Intel: números de procesador](https://www.intel.com/content/www/us/en/processors/processor-numbers.html), [Intel soporte 000058567](https://www.intel.com/content/www/us/en/support/articles/000058567.html) |
| En Core Ultra el primer dígito es la **serie** (1xx = serie 1, 2xx = serie 2…) | [Intel soporte 000097596](https://www.intel.com/content/www/us/en/support/articles/000097596.html), [Kingston](https://www.kingston.com/en/blog/pc-performance/intel-processor-chipset-names-explained) |
| La serie 3 (Panther Lake) salió en enero de 2026 y algunos llevan X (Core Ultra X9 388H) | [Micro Center CES 2026](https://www.microcenter.com/site/mc-news/article/intel-at-ces-2026.aspx), [PCWorld](https://www.pcworld.com/article/3023938/intels-core-ultra-series-3-cpu-names-are-different-now-heres-what-they-mean.html) |
| Core Ultra 5 245K: 14 núcleos (6P + 8E), 14 hilos; 265K: 20 y 20. La serie 200S no tiene Hyper-Threading. Socket LGA1851 | [Intel soporte 000099656](https://www.intel.com/content/www/us/en/support/articles/000099656.html), [TechPowerUp](https://techpowerup.com/review/intel-core-ultra-5-245k/33.html) |
| Core Ultra 7 265H: 16 núcleos, 16 hilos | [Intel ARK 265H](https://www.intel.com/content/www/us/en/products/sku/241750/intel-core-ultra-7-processor-265h-24m-cache-up-to-5-30-ghz/specifications.html) |
| 12.ª a 14.ª generación usan LGA1700; Core Ultra 200S usa LGA1851 («solo para Core Ultra serie 2») | Intel soporte 000099656 |
| 13.ª y 14.ª de escritorio: inestabilidad por voltaje (Vmin Shift); Intel la corrige con microcódigo **por actualización de BIOS** (0x12B y luego 0x12F) y amplió la garantía 2 años | [Intel: causa raíz](https://community.intel.com/t5/Blogs/Tech-Innovation/Client/Intel-Core-13th-and-14th-Gen-Desktop-Instability-Root-Cause/post/1640815), [garantía](https://community.intel.com/t/additional-warranty-updates-on-intel-core-13th-14th-gen-desktop-processors/125708/1), [PC Gamer](https://www.pcgamer.com/hardware/processors/intel-cpu-crashes-what-you-need-to-knowmicrocode-to-blame-but-fix-incoming-this-month-alongside-two-year-extended-warranty/) |
| Núcleos e hilos de los modelos que salen en pantalla (i3-12100 4/8, i5-12400F 6/12, i5-14400F 10/16, i5-14600K 14/20, i7-14700K 20/28, i9-14900K 24/32, i5-1235U 10/12, i7-13620H 10/16, i9-14900HX 24/32, Ultra 7 155H 16/22) | **se confirman uno por uno en Intel ARK antes de grabar** |

## Lo que se necesita

- **Fotos reales de cada modelo.** Primero se buscan en Wikimedia (Openverse). Las que no aparezcan del modelo exacto se marcan «referencia», o puedes ponerlas en `OneDrive\Desktop\videos\tanosoft\videos\intel` como hiciste con los SSD.

## Miniatura

Foto real de un Intel con las letras **F · K · U · HX** saliendo del nombre y el texto **«¿QUÉ SIGNIFICA LA F?»**. Logo TanoSoft con «Software a tu medida».

## Descripción para publicar

> ¿F, K, U, H, HX…? Las letras de un Intel cambian el computador que te llevas. Aprende a leer el nombre antes de gastar tu plata.
> ¿Qué quieres aprender en el próximo video? Escríbelo en los comentarios y lo elegimos con ustedes.
> TanoSoft · software a tu medida · tanosoft.onrender.com
> #Intel #Procesador #CoreUltra #ArmarPC #Tecnología #TanoSoft
