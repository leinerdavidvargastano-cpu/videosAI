# Zen Travel Medellín · ¿Cómo perdió Colombia el Canal de Panamá?

Pedido del usuario (2026-12-17): «un video de tema historico: el canal de panama». El enfoque es colombiano: Panamá era parte de Colombia hasta 1903.

- **Composición:** `Zen-CanalPanama` (`src/marathon/canalPanama.tsx`), con la voz de Lina (`voz-zen-canal-panama.json`).
- **Estilo:** D, documental en clave cálida (sepia, grano, barras). Lleva fotos de archivo de Wikimedia Commons con su crédito en pantalla y un mapa real de 1920 (historical-basemaps). En el mapa, Colombia y Panamá se pintan con la voz y las rutas de los barcos se dibujan en vivo. Las esclusas se explican con un corte animado: un barco sube 3 escalones de agua hasta el lago Gatún (26 m), lo cruza y baja al Pacífico. El video anterior de Zen fue A (juguetes 3D).

## Planificación (prompt maestro de retención)

1. **Título:** «¿Cómo perdió Colombia el Canal de Panamá?»
2. **Objetivo:** contar la historia del canal desde Colombia (el intento francés, el «no» del Senado, la separación, el tratado firmado por un francés), explicar cómo funcionan las esclusas y antojar de ir a verlas con Zen.
3. **Gancho (pregunta del tema + dato que sorprende):** «¿Cómo perdió Colombia el Canal de Panamá? Porque hace poco más de cien años… Panamá era Colombia». Los dos videos anteriores abrieron con una pregunta de curiosidad y con un desafío.
4. **Guion:** está en `voz-zen-canal-panama.json`, dividido en 17 escenas (2:44 de voz).
5. **Promesa a mitad del video** (escena 8, ~40 %): «guarda esta cifra: treinta y seis centavos». Se ve un recibo de peaje con el nombre tapado. Se cumple en la escena 12: Richard Halliburton cruzó el canal nadando en 1928 y le cobraron por peso.
6. **Bucle del inicio:** «al final te dejo una mini guía para ver los barcos cruzar el canal, con horario y precio». Se ve la ficha borrosa. Se cumple en la escena 15 con la ficha legible, para tomarle captura.
7. **Momentos de retención:**
   - La ruta por el cabo de Hornos contra el atajo (−14.000 km).
   - 22.000 muertos y la quiebra francesa.
   - El «NO» del Senado.
   - El francés que firmó por Panamá.
   - La escalera de agua.
8. **Pregunta para comentarios:** «si Colombia hubiera firmado en 1903, ¿el canal sería colombiano hoy?» (SÍ / NO).
9. **Llamado a seguir:** «Síguenos para más historias como esta».

## Datos verificados (2026-12-17)

- **Ruta Nueva York–San Francisco:**
  - Por Panamá son 5.262 millas náuticas; por el cabo de Hornos, 13.135. La diferencia es de 7.873 mn, unos 14.580 km. Fuente: tabla de 1913 de L. Marshall, *The Story of the Panama Canal* ([USF ETC](https://etc.usf.edu/maps/pages/10400/10479/10479z.htm)).
  - [Princess](https://www.princess.com/en-int/blog/panama-canal-history) dice «casi 8.000 millas».
- **Intento francés:**
  - Duró de 1881 a 1889, con Ferdinand de Lesseps, el del Canal de Suez.
  - Murieron unas 22.000 personas de fiebre amarilla y malaria, según [History.com](https://www.history.com/articles/panama-canal-construction-dangers) y [Hektoen](https://hekint.org/2021/09/17/death-disease-and-discrimination-during-the-construction-of-the-panama-canal-1904-1914/). Otras fuentes dan entre 20.000 y 22.000, así que en pantalla dice «cálculo aproximado».
  - La compañía quebró en 1889.
- **Tratado Herrán-Hay:**
  - Se firmó el 22-I-1903.
  - El Senado de Colombia lo rechazó el 12-VIII-1903 ([Wikipedia](https://en.wikipedia.org/wiki/Hay%E2%80%93Herr%C3%A1n_Treaty), [TR Center](https://www.theodorerooseveltcenter.org/encyclopedia/foreign-affairs/hay-herran-treaty/)).
- **La separación:**
  - Panamá se declaró independiente el 3-XI-1903, menos de 3 meses después del rechazo.
  - El USS Nashville estaba en Colón e impidió el paso de las tropas colombianas ([Wikipedia](https://en.wikipedia.org/wiki/Secession_of_Panama_from_Colombia), [History.com](https://www.history.com/this-day-in-history/November-3/panama-declares-independence)).
- **Tratado Hay–Bunau-Varilla:**
  - Se firmó el 18-XI-1903, 15 días después de la independencia.
  - Philippe Bunau-Varilla era francés y llevaba 17 años sin vivir en Panamá ([Wikipedia](https://en.wikipedia.org/wiki/Hay%E2%80%93Bunau-Varilla_Treaty)).
- **Construcción de EE. UU. y Gorgas:**
  - EE. UU. construyó el canal entre 1904 y 1914.
  - William Gorgas fue jefe de sanidad desde 1904. Para 1906 había eliminado la fiebre amarilla de la Zona del Canal, drenando criaderos y fumigando ([Smithsonian](https://www.sil.si.edu/Exhibitions/Make-the-Dirt-Fly/bugwar.html), [CDC](https://www.cdc.gov/malaria/about/history/panama_canal.html)).
- **Esclusas:**
  - Suben los barcos al lago Gatún, 26 m (85 pies) sobre el nivel del mar.
  - Son 3 escalones de subida y 3 de bajada ([Linda Hall](https://www.lindahall.org/experience/digital-exhibitions/the-land-divided-the-world-united/08-locks)).
- **Apertura:** el 15-VIII-1914 cruzó el vapor Ancón ([UPI 1914](https://www.upi.com/Archives/1914/08/15/Great-canal-at-Panama-is-opened/9831731120304/)).
- **El canal hoy:** cruzarlo toma entre 8 y 10 horas; mide unos 80 km.
- **Halliburton:**
  - Nadó el canal en 1928.
  - Le cobraron según su peso y pagó 36 centavos, el peaje más bajo de la historia ([Guinness](https://www.guinnessworldrecords.com/world-records/lowest-toll-panama-canal)).
- **Tratado Urrutia-Thomson:**
  - EE. UU. le pagó a Colombia 25 millones de dólares.
  - Ratificado en 1921; Colombia reconoció a Panamá ([Wikipedia](https://en.wikipedia.org/wiki/Thomson%E2%80%93Urrutia_Treaty), [La Estrella de Panamá](https://www.laestrella.com.pa/panama/publicando-historia/25-millones-y-un-canal-el-acuerdo-que-reconcilio-a-panama-y-colombia-CG21141065)).
- **Torrijos-Carter:**
  - Los tratados se firmaron el 7-IX-1977.
  - Panamá asumió el canal a las 12:00 del 31-XII-1999 ([Office of the Historian](https://history.state.gov/milestones/1977-1980/panama-canal)).
- **Centro de Visitantes de Miraflores** ([visitcanaldepanama.com](https://visitcanaldepanama.com/es/sitios-de-interes/centro-de-visitantes-de-miraflores/), consultado el 17-XII-2026):
  - Abre todos los días. La boletería atiende de 8:00 a. m. a 5:00 p. m. y el centro, de 8:00 a. m. a 6:00 p. m.
  - Entrada para adultos no residentes: B/. 17,22, con la película IMAX incluida.
  - La visita dura más o menos 1,5 horas.
  - La portada publica cada día «¿A qué hora pasan los barcos?».

## Fotos (Wikimedia Commons, carpeta `public/zen-canal-panama/`, fuera de git)

Los créditos están en `public/zen-canal-panama/creditos.json` y se muestran en pantalla.

- **Barco en Miraflores:** Dozenist, CC BY-SA 3.0.
- **Esclusas de Miraflores:** Stan Shebs, CC BY-SA 3.0.
- **Locomotora «mula»:** Jean-Philippe Boulet, CC BY 3.0.
- **Esclusas de Gatún:** Mariordo, CC BY-SA 3.0.
- **Dominio público:**
  - grabado de Lesseps (R. Taylor)
  - acción de la compañía francesa (1880)
  - excavación francesa (1886)
  - USS Nashville
  - Bunau-Varilla y Gorgas (Bain News Service)
  - mosquito *Aedes aegypti* (J. Gathany, CDC)
  - excavadora en el corte Culebra (1904)
  - vapor Ancón (1914)
  - Richard Halliburton
- **Mapa:** historical-basemaps 1920 (A. Ourednik), GPL-3.0. Las rutas y el trazo del canal están dibujados a mano y son aproximados.

## Descripción para publicar

¿Cómo perdió Colombia el Canal de Panamá? 🇨🇴🚢 Hace poco más de 100 años, Panamá era Colombia… y todo cambió en solo 3 meses de 1903. Te cuento quién firmó el tratado (spoiler: ni siquiera era panameño 😮), cómo suben los barcos por una escalera de agua y quién cruzó el canal pagando 36 centavos. Al final te dejo una mini guía para ver los barcos en persona 📸

Si Colombia hubiera firmado en 1903, ¿el canal sería colombiano hoy? ¿SÍ o NO? Te leo 👇

✈️ En Zen Travel Medellín te armamos el viaje a Panamá a tu medida.
📲 WhatsApp +57 320 216 4066 · 🌐 www.zentravelmed.com

#CanalDePanamá #Panamá #Colombia #Historia #Curiosidades #Viajes #ZenTravelMedellín #Medellín
