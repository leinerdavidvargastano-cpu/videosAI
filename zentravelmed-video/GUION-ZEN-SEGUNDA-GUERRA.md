# Zen Travel Medellín · La Segunda Guerra Mundial, resumida

**Estado:** producido (2026-12-14). Pedido del usuario: «vamos a cambiar la forma de hacer los videos… haz un gancho, después un bucle que los tenga a la expectativa, avisa que se va a llevar algo al final del video… la historia de la 2.ª Guerra Mundial, que se vea en la pantalla el mapa y los bandos y las pequeñas peleas y guerras de territorio, resumida en 2 minutos o más, un breve resumen de quién es Hitler».

- **Composición:** `Zen-SegundaGuerra` (`src/marathon/segundaGuerra.tsx`), 1080×1920, 30 fps, ~2:13.
- **Voz:** Lina (`yfUfwZTRubVrsUZWqzwp`), eleven_v3, velocidad 1.2 → `npm run voz -- --video zen-segunda-guerra` (2482 caracteres).
- **Render:** `npx remotion render Zen-SegundaGuerra out/zen-segunda-guerra.mp4 --concurrency=4` y loudnorm (-14 LUFS) → `out/zen-segunda-guerra-final.mp4`.
- **Nueva estructura (regla del 2026-12-14):** gancho → **bucle**: «Y al final te dejo tres lugares de esta guerra que hoy todavía puedes visitar» (3 cartas boca abajo con «?») → historia → recordatorio a mitad («antes de los tres lugares, un dato…», con las 3 cartas pequeñas) → al final las cartas se voltean con las fotos y queda una lista para tomar captura.
- **Mapas:** fronteras reales de 1938 y 1945 (historical-basemaps). Los países se pintan cuando la voz los nombra (rojo = Eje, rojo oscuro = ocupado, azul = Aliados), flechas naranjas de avance, estallidos dorados para las batallas. Las flechas son simplificadas (dicho en el crédito).
- **Cuidado:** nada gráfico (sin muertos ni heridos en pantalla), sin símbolos nazis: el retrato de Hitler de 1938 se recortó por encima del brazalete. El Holocausto se cuenta con una vela y el número.

## Narración y planos

| # | Escena | Lo que se VE |
|---|---|---|
| 1 | Gancho: ¿Cómo un solo hombre llevó al mundo entero a la guerra más grande de la historia? | Mapa que se abre de Europa al mundo mientras se encienden batallas en tres continentes → foto del Día D con el título |
| 2 | Bucle: al final, 3 lugares que hoy puedes visitar | 3 cartas boca abajo con «?» |
| 3 | Quién era Hitler | Expediente con su foto → mapa con pin en Braunau, Austria, 1889 → foto real de soldado en la Primera Guerra → calendario 30-I-1933 + sello «Dictadura» → «persiguió a judíos, opositores, periodistas libres» → mapa: Alemania (con Austria, 1938) y Checoslovaquia (1939) se pintan |
| 4 | Los bandos | Mapa del mundo: Alemania, Italia y Japón se pintan de rojo; Reino Unido, Francia, URSS y EE. UU. de azul, cada uno cuando se nombra |
| 5 | Polonia y Francia | Calendario 1-IX-1939 → foto real de la barrera de la frontera polaca → flecha Berlín→Varsovia + «Declaran la guerra» → Dinamarca, Noruega, Holanda, Bélgica caen una a una con flechas → Francia, «junio 1940» |
| 6 | Inglaterra y la URSS | Europa ocupada con el Reino Unido «casi solo» → San Pablo entre el humo con aviones → el pacto Hitler-Stalin que se rompe en dos → flechas hacia Leningrado, Moscú y Stalingrado |
| 7 | Pacífico | Japón avanza con flechas por Asia → 7-XII-1941 → foto real del Arizona → EE. UU. se pinta: «entra a la guerra» |
| 8 | El giro | Brújula que gira «1942» → Midway, El Alamein, Stalingrado con «el Eje pierde» / «Alemania se rinde» |
| 9 | Colombia | «¿Y Colombia?» con la bandera y las 3 cartas (recordatorio) → Caribe con goletas que se hunden → documento «Estado de beligerancia contra Alemania, 1943» |
| 10 | Normandía | 6-VI-1944 → foto «Into the Jaws of Death» → Alemania entre dos frentes (flechas azules del oeste y del este) |
| 11 | El final | Flechas soviéticas a Berlín → Berlín en ruinas, 30-IV-1945 → Churchill el 8-V-1945, «fin en Europa» → Hiroshima y Nagasaki → firma en el Missouri, 2-IX-1945 |
| 12 | El costo | «70 a 85 millones de muertos» con puntos que se llenan → vela: «6 millones de judíos asesinados en el Holocausto» |
| 13 | Los 3 lugares | Las cartas se voltean: Normandía (cementerio americano), Memorial del USS Arizona, Memorial a los Judíos Asesinados de Europa → lista para captura |
| 14 | Cierre | «¿Cuál visitarías primero?» → ZenContact (3 s de cierre) |

## Fotos (Wikimedia Commons, en `public/zen-segunda-guerra/`, fuera de git)

Into the Jaws of Death (Robert F. Sargent, dominio público) · Hitler 1938 recortado (Heinrich Hoffmann, Bundesarchiv, CC BY-SA 3.0 de) · Hitler en la Primera Guerra (Bundesarchiv 146-1974-082-44, CC BY-SA 3.0 de) · frontera polaca 1-IX-1939 (Hans Sönnke, Bundesarchiv) · St Paul's Survives (Herbert Mason, dominio público) · USS Arizona (NARA, dominio público) · Berlín 1945 (Otto Donath, Bundesarchiv) · Churchill el Día de la Victoria (W. G. Horton, dominio público) · nubes de Hiroshima y Nagasaki (Caron / Levy, dominio público) · rendición en el Missouri (Army Signal Corps, dominio público) · cementerio de Colleville (Myrabella, CC BY-SA 3.0) · Memorial del Arizona (Marina de EE. UU., dominio público) · Memorial de Berlín (Dietmar Rabich, CC BY-SA 4.0). Bajadas y no usadas: midway, stalingrado.

## Verificación (2026-12-14)

- Hitler: nació el 20-4-1889 en Braunau am Inn; canciller el 30-1-1933; se suicidó el 30-4-1945 en su búnker de Berlín: [USHMM, fechas clave de Hitler](https://encyclopedia.ushmm.org/content/en/article/adolf-hitler-key-dates).
- 1-9-1939 invasión de Polonia; Reino Unido y Francia declaran la guerra el 3-9; 22-6-1940 armisticio de Francia; 22-6-1941 invasión de la URSS; 7-12-1941 Pearl Harbor: [USHMM, fechas clave de la guerra](https://encyclopedia.ushmm.org/content/en/article/world-war-ii-key-dates).
- Día D, 6-6-1944: [PBS](https://www.pbs.org/wgbh/americanexperience/features/dday-world-war-two-europe/).
- Rendición alemana 7/8-5-1945: [IWM](https://www.iwm.org.uk/history/victory). Rendición de Japón firmada el 2-9-1945 en el Missouri: [History](https://www.history.com/this-day-in-history/september-2/japan-surrenders).
- Midway (junio de 1942), El Alamein (oct-nov 1942), rendición alemana en Stalingrado (2-2-1943): fechas de conocimiento general; en voz se dice «a comienzos del 43».
- Muertos: 70 a 85 millones según la mayoría de estimaciones ([Statista](https://statista.com/statistics/1293510/second-world-war-fatalities-per-country)); 6 millones de judíos asesinados ([USHMM](https://encyclopedia.ushmm.org/content/en/article/documenting-numbers-of-victims-of-the-holocaust-and-nazi-persecution)).
- Colombia: tras el hundimiento de las goletas Resolute, Roamar y Ruby, declaró el estado de beligerancia contra Alemania a finales de noviembre de 1943 ([Semana](https://semana.com/nacion/articulo/cuando-colombia-sintio-los-tiros-de-la-segunda-guerra-mundial/202100/), [FRUS 1943](https://history.state.gov/historicaldocuments/frus1943v06/d11)). No se dice quién hundió la Ruby (se discutió en su momento) ni la fecha exacta.

## Descripción para publicar

¿Cómo un solo hombre llevó al mundo entero a la guerra más grande de la historia? 🌍

La Segunda Guerra Mundial resumida con mapas: quién era Hitler, los dos bandos, de Polonia a Normandía, de Pearl Harbor a la rendición… y el día en que Colombia también entró 🇨🇴

Al final te dejamos 3 lugares de esta guerra que hoy puedes visitar. ¿Cuál visitarías primero? 👇

✈️ En Zen Travel Medellín te arma el viaje una persona, a tu medida.
📲 WhatsApp +57 320 216 4066 · 🌐 www.zentravelmed.com

#SegundaGuerraMundial #Historia #Normandía #PearlHarbor #Berlín #ViajarEsConocer #ZenTravelMedellín #Medellín
