# Zen Travel Medellín · El muro que se abrió por un error (caída del Muro de Berlín)

**Estado:** producido (2026-12-14). Pedido del usuario: «haz otro video de zentravelmed similar así, a algo de historia» (como el de la Primera Guerra Mundial).

- **Composición:** `Zen-MuroBerlin` (`src/marathon/muroBerlin.tsx`), 1080×1920, 30 fps, ~1:35.
- **Voz:** Lina (`yfUfwZTRubVrsUZWqzwp`), eleven_v3, velocidad 1.2 → `npm run voz -- --video zen-muro-berlin` (1723 caracteres).
- **Render:** `npx remotion render Zen-MuroBerlin out/zen-muro-berlin.mp4 --concurrency=4` y luego loudnorm (-14 LUFS) → `out/zen-muro-berlin-final.mp4`.
- **Estilo:** D documental como el de la Primera Guerra, pero con look frío de Guerra Fría (tinte azul gris en vez de sepia). Fotos reales de archivo con crédito en pantalla, mapas con fronteras reales de 1960 y 1994 (historical-basemaps), y cada idea **mostrada** con una demostración (regla del 2026-12-13).
- **Curiosidad del gancho:** «se abrió por culpa de una respuesta equivocada» → se resuelve en la escena 6 (Schabowski: «de inmediato, sin demora»).

## Narración y planos

| # | Escena | Voz | Lo que se VE |
|---|---|---|---|
| 1 | Gancho | Un muro partió una ciudad en dos durante 28 años… y se abrió por culpa de una respuesta equivocada. ¿Cómo pasó eso? | «¿Un error abrió el muro?» sobre la Puerta de Brandeburgo de noche (1989) → mapa de Berlín que un muro parte en dos mientras corre 1961→1989 → foto real de la rueda de prensa con «Una respuesta equivocada» |
| 2 | Dividida | Después de la Segunda Guerra Mundial, Alemania quedó partida en dos… Y Berlín, dentro del este, también quedó dividida. | Berlín en ruinas, 1945 → mapa real de 1960: el oeste se pinta azul y el este rojo justo cuando la voz los nombra → zoom hasta Berlín, rodeado de rojo, que se parte |
| 3 | La fuga | Entre 1949 y 1961, unas 2,7 millones de personas se fueron del este al oeste, muchas por Berlín. | Muñequitos que cruzan del lado rojo al azul mientras corren el año y el contador hasta 2,7 millones → flechas que pasan por el hueco de Berlín |
| 4 | La noche | En la madrugada del 13 de agosto de 1961… familias enteras quedaron separadas por una calle. | Calendario de noche «13 agosto 1961, domingo» → foto real de ese día en la Puerta de Brandeburgo con alambre de púas que se tiende encima → calle dibujada: dos familias saludándose y una cerca que cae en medio |
| 5 | El muro | El alambre se volvió concreto: unos 155 kilómetros de muro… Al menos 140 personas murieron allí. | Foto de 1961 de una grúa con un bloque → anillo del muro que se dibuja alrededor de Berlín Occidental con contador de km → franja con torre (1977) → Memorial del Muro con «al menos 140» (sin nada gráfico) |
| 6 | El error | El 9 de noviembre de 1989, el vocero Günter Schabowski… de inmediato, sin demora. Pero eso no debía salir hasta la mañana siguiente. | Calendario 9-XI-1989 → foto real de la rueda de prensa → globo «¿Desde cuándo?» con micrófonos → papeles que se revuelven y la respuesta en máquina → hoja «Publicar desde: 10 de noviembre, 4:00» con sello «¡Ya salió!» |
| 7 | Esa noche | Miles corrieron a la frontera. En la calle Bornholmer, los guardias… abrieron… lo rompió a martillazos. | Puntos que corren hacia el muro en el mapa → talanquera del paso que se levanta: «¡Abrieron!» → gente arriba del muro (foto real) → foto real de gente picando el muro, con temblor y trocitos en cada golpe |
| 8 | Un solo país | Menos de un año después, el 3 de octubre de 1990, Alemania volvió a ser un solo país. | Calendario 3-X-1990 → mapa: las dos Alemanias (1960) se funden en una sola (1994) |
| 9 | Hoy | Hoy caminas por donde estuvo el muro: el tramo más largo que queda lo pintaron artistas de 21 países, y la Puerta de Brandeburgo, antes cerrada, se cruza a pie. | Memorial de la calle Bernauer → fotos de la East Side Gallery y del mural «El beso» → antes y después con cortina: Puerta de Brandeburgo 1989 (guardias) / hoy |
| 10 | Cierre | ¿Te imaginas despertar con un muro frente a tu casa? Cuéntanos. Y si quieres conocer Berlín, en Zen Travel Medellín te cotiza una persona, como tú lo deseas. | Ventana con montañas y casas, y un muro que sube frente a ella → «Cuéntanos» → Puerta de Brandeburgo hoy «Conoce Berlín» → ZenContact + «Viajar también es conocer la historia» (3 s de cierre) |

## Fotos (Wikimedia Commons, en `public/zen-muro-berlin/`, fuera de git)

Puerta de Brandeburgo de noche (Raphaël Thiémard, CC BY-SA 2.0) · Berlín 1945 (Otto Donath, Bundesarchiv, CC BY-SA 3.0 de) · Mauerbau 1961 (Helmut J. Wolf, Bundesarchiv) · Puerta de Brandeburgo 13-VIII-1961 (Peter Heinz Junge, Bundesarchiv) · franja de la muerte 1977 (George Garrigues, CC BY-SA 3.0) · rueda de prensa de Schabowski 9-XI-1989 (Thomas Lehmann, Bundesarchiv) · gente sobre el muro 1989 (Sue Ream, CC BY 3.0) · Mauerspechte dic. 1989 (Falk2, CC BY-SA 4.0) · guardias en la Puerta 14-XI-1989 (DoD EE. UU., dominio público) · East Side Gallery (Andrzej Otrębski, CC BY-SA 4.0) · «El beso» (Gzen92, CC BY-SA 4.0) · Puerta hoy (Dietmar Rabich, CC BY-SA 4.0) · Memorial Bernauer (Ansgar Koreng, CC BY-SA 4.0). Bajadas también y no usadas: muro-1961, franja-1984, muro-1986.

Mapas: historical-basemaps (A. Ourednik, GPL-3.0), `world_1960` y `world_1994`, recortados en `src/marathon/muro-berlin-mapas.json`. El contorno de Berlín Occidental es un trazo aproximado (dicho en el crédito).

## Verificación (2026-12-14)

- Unos **2,7 millones** dejaron la RDA y Berlín Oriental entre 1949 y 1961: [berlin.de](https://berlin.de/mauer/en/history/construction-of-the-berlin-wall), [German History in Documents](https://germanhistorydocs.org/en/occupation-and-the-emergence-of-two-states-1945-1961/ghdi:document-3510).
- Madrugada del **domingo 13 de agosto de 1961**, alambre de púas que luego se cambió por bloques y losas de concreto: [berlin.de](https://berlin.de/mauer/en/history/construction-of-the-berlin-wall), [Gobierno federal](https://www.bundesregierung.de/breg-en/issues/construction-berlin-wall-1777024).
- **~155 km** de muro alrededor de Berlín Occidental (el muro de concreto, no el alambre de la primera noche): [Gobierno federal](https://www.bundesregierung.de/breg-en/service/archive/archive/the-inhuman-structure-346284).
- **Al menos 140** muertos en el Muro 1961–1989: [Fundación Muro de Berlín](https://stiftung-berliner-mauer.de/en/node/235), [ZZF Potsdam](https://zzf-potsdam.de/en/node/3246).
- **9-XI-1989**: Schabowski responde «sofort, unverzüglich» (de inmediato, sin demora); la nota tenía embargo hasta las **4:00 del 10 de noviembre**: [bpb](https://www.bpb.de/themen/deutsche-einheit/deutsche-teilung-deutsche-einheit/43731/der-9-november-1989/), [Gobierno federal](https://www.bundesregierung.de/breg-en/service/archive/media-center/on-9-november-1989-guenter-schabowski-announced-to-the-press-that-the-politburo-had-agreed-on-a-new-liberalised-travel-regime-when-asked-when-the-new-regulations-were-to-come-into-effect-he-answered-immediately-without-delay--255658).
- Esa noche los guardias del paso de la **calle Bornholmer** dejaron pasar a la gente: [berlin.de](https://berlin.de/mauer/en/history/opening-of-the-wall).
- Reunificación: **3 de octubre de 1990** (fecha conocida; Día de la Unidad Alemana).
- **East Side Gallery**: tramo más largo que queda (~1,3 km), pintado en 1990 por 118 artistas de **21 países**: [berlin.de](https://berlin.de/landesdenkmalamt/denkmale/berliner-mauer/mauer-denkmale/east-side-gallery-649761.en.php), [Wikipedia](https://en.wikipedia.org/wiki/East_Side_Gallery).
- No se dice en pantalla quién hizo la pregunta (lo reclaman dos periodistas) ni la hora exacta de la apertura.

## Descripción para publicar

Un muro partió Berlín en dos durante 28 años… y se abrió por culpa de una respuesta equivocada 🧱

El 9 de noviembre de 1989 bastaron cuatro palabras: «de inmediato, sin demora». Esa noche miles corrieron a la frontera y el muro empezó a caer. Hoy puedes caminar por donde estuvo y cruzar a pie la Puerta de Brandeburgo.

¿Te imaginas despertar con un muro frente a tu casa? Cuéntanos 👇

✈️ ¿Quieres conocer Berlín? En Zen Travel Medellín te cotiza una persona, como tú lo deseas.
📲 WhatsApp +57 320 216 4066 · 🌐 www.zentravelmed.com

#MuroDeBerlín #Historia #Berlín #Alemania #ViajarEsConocer #ZenTravelMedellín #Medellín #Viajes
