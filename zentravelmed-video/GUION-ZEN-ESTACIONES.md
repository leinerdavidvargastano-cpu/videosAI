# Zen Travel Medellín · ¿Por qué en Colombia no hay estaciones?

Pedido del usuario (2026-12-16): «otro video de zentravelmed sorprenderme con el tema». Es un tema sorpresa elegido para enganchar a cualquier colombiano y terminar en viajes.

- **Composición:** `Zen-Estaciones` (`src/marathon/estaciones.tsx`), con la voz de Lina (`voz-zen-estaciones.json`).
- **Estilo:** A, juguetes 3D. Lleva un globo terráqueo 3D con los continentes reales (Colombia en amarillo), un sol que lo alumbra, la órbita, una montaña 3D con los pisos térmicos y muñequitos. Encima van fotos reales de Wikimedia. El video anterior de Zen fue B y el de antes D.

## Planificación (prompt maestro de retención)

1. **Título:** «¿Por qué en Colombia no hay estaciones?»
2. **Objetivo:** explicar con una demostración en 3D por qué no hay estaciones (la inclinación de la Tierra, no la distancia al sol), mostrar que en Colombia el clima cambia con la altura y antojar de viajar a vivir las estaciones con Zen.
3. **Gancho (pregunta del tema):** «¿Por qué en Colombia no hay invierno, ni otoño, ni primavera como en las películas?». Cada estación sale en una foto real: nieve en Madrid, otoño en Central Park y cerezos en Tokio. Es un tipo de gancho distinto al del video anterior, que fue de desafío.
4. **Guion:** está en `voz-zen-estaciones.json`, dividido en 14 escenas.
5. **Promesa a mitad del video** (escena 8, ~42 %): «en Colombia sí puedes vivir el frío, y hasta ver nieve. Ya te digo cómo». Se ve como una caja de regalo que se mueve. Se cumple en la escena 10: la caja se abre, sale una montaña 3D y se recorren Cartagena → Medellín → Bogotá → los nevados con un medidor de altura.
6. **Bucle del inicio:** «al final te dejo un calendario para vivir cada estación del mundo». Se cumple en la escena 12 con una lista para tomarle captura.
7. **Momentos de retención:**
   - El mito: la Tierra está más cerca del sol en enero.
   - La demostración de la inclinación de 23°.
   - «la prueba»: las barras con la duración del día en Madrid y en Bogotá.
   - El giro: «las estaciones no se esperan… se viajan».
8. **Pregunta para comentarios:** «si pudieras vivir una sola estación, ¿cuál escogerías? ¿Nieve, cerezos, hojas de otoño o auroras?»
9. **Llamado a seguir:** «Síguenos para más curiosidades del mundo».
10. **Efectos:**
    - Globo 3D que se inclina, gira y orbita.
    - Zoom a Colombia con la línea del ecuador que se enciende.
    - Barras de horas que crecen y un calendario de lluvias que se pinta mes a mes.
    - Montaña que crece desde la caja de regalo y un muñequito que la sube hasta la nieve.
    - Nieve y lluvia encima de las fotos y paneo tipo dron sobre las fotos.

## Datos verificados

| Dato | Fuente |
|---|---|
| La Tierra está más cerca del Sol a comienzos de enero (perihelio, 3-I-2026); las estaciones las causa la inclinación del eje (~23,4°), no la distancia | [NASA APOD](https://apod.nasa.gov/apod/ap250104.html) · [National Geographic](https://www.nationalgeographic.com/science/article/what-is-perihelion-earth-orbit) · [EarthSky](https://earthsky.org/tonight/earth-comes-closest-to-sun-every-year-in-early-january/) |
| Duración del día. Madrid: ~15 h 4 min el 21 de junio y ~9 h 17 min el 21 de diciembre. Bogotá: ~12 h 24 min y ~11 h 51 min (unos 33 minutos de diferencia) | Cálculo astronómico propio (declinación solar con refracción); coincide con timeanddate.com |
| En la región andina llueve más en dos temporadas, marzo–mayo y septiembre–noviembre, por el paso de la Zona de Convergencia Intertropical. «Invierno» y «verano» son los nombres populares de esas temporadas | [IDEAM](https://ideam.gov.co/file-download/download/public/18518) · [Noticias Caracol](https://www.noticiascaracol.com/colombia/por-que-esta-lloviendo-tanto-en-colombia-temporada-rg10) |
| La temperatura baja con la altura (pisos térmicos). Bogotá (~2.600 m): fría, 10–17 °C. Medellín (~1.500 m): templada, «eterna primavera». Costa caribe: cálida todo el año. Hay nieve permanente en los nevados | [Colombia Travel, clima](https://colombia.travel/es/informacion-practica/clima) · [IGAC](https://antiguo.igac.gov.co/sites/igac.gov.co/files/in-gag-pc05-13_zonificacion_climatica_para_levantamiento_de_suelos.pdf) |
| Cerezos de Tokio: finales de marzo y comienzos de abril | [JNTO](https://www.japan.travel/en/see-and-do/cherry-blossom-forecast/) · [japan-guide](https://www.japan-guide.com/e/e2011_when.html) |
| Esquí en Cerro Catedral (Bariloche): de finales de junio o julio a finales de septiembre | [ANBariloche](https://www.anbariloche.com.ar/noticias/2024/10/02/95623-punto-final-para-la-temporada-de-esqui-en-catedral) · [La Nación](https://www.lanacion.com.ar/sociedad/cerro-catedral-precio-y-horario-del-centro-de-esqui-de-bariloche-nid07072025/) |
| Otoño de colores en Nueva York: octubre y noviembre | Temporada habitual de follaje en Central Park (mediados de octubre a comienzos de noviembre) |
| Auroras en el norte de Noruega: de septiembre a marzo | [Visit Norway](https://www.visitnorway.com/things-to-do/nature-attractions/northern-lights/) |

## Fotos (en `public/zen-estaciones/`, fuera del repo)

| Foto | Autor | Licencia |
|---|---|---|
| Central Park en otoño | Ed Yourdon | CC BY-SA 2.0 |
| Bow Bridge en otoño | David Joyce | CC BY-SA 2.0 |
| Cerezos en Inokashira | Manish Prabhune | CC BY-SA 4.0 |
| Cerezos en el río Shakujii | Koujigenba | CC BY-SA 3.0 |
| Cerro Catedral | Pepe Robles | dominio público |
| Aurora en Tromsø | El Coleccionista de Instantes | CC BY-SA 2.0 |
| Fuerte de Cartagena | Martin St-Amant | CC BY-SA 3.0 |
| Medellín | Yairlm.27 | CC BY-SA 3.0 |
| Bogotá y Monserrate | Felipe Restrepo Acosta | CC BY-SA 3.0 |
| Nevado del Ruiz | Luis Alejandro Bernal Romero | CC BY-SA 2.0 |
| Valle de Cocora | Bernard Gagnon | CC BY-SA 4.0 |
| Madrid con la borrasca Filomena | Javier Pérez Montes | CC BY-SA 4.0 |
| Madrid con la borrasca Filomena | Snooze123 | CC BY-SA 3.0 |

Todas las fotos son de Wikimedia Commons.

## Descripción para publicar

¿Por qué en Colombia no hay invierno, otoño ni primavera como en las películas? 🌍 La respuesta no es la distancia al sol… y te va a sorprender 😮 En Colombia las estaciones no se esperan: ¡se viajan! Al final te dejo un calendario para vivir cada estación del mundo 🗓️

Si pudieras vivir una sola estación, ¿cuál escogerías: nieve ❄️, cerezos 🌸, otoño 🍂 o auroras 🌌? Te leo 👇

✈️ En Zen Travel Medellín te armamos el viaje a tu medida.
📲 WhatsApp +57 320 216 4066 · 🌐 www.zentravelmed.com

#Colombia #Estaciones #Curiosidades #Viajes #Nieve #Cerezos #Auroras #ZenTravelMedellín #Medellín
