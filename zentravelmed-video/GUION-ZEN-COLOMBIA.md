# Zen Travel (ZENTRAVELMED) · «Colombia, un país que parece contener varios mundos»

- **Formato:** vertical 9:16 (1080×1920), ~2:28, para Reels, TikTok y Facebook.
- **Voz:** Lina (`yfUfwZTRubVrsUZWqzwp`, `eleven_v3`, velocidad 1.2). Texto en [voz-zen-colombia.json](voz-zen-colombia.json).
- **Composición:** `Zen-Colombia` en Remotion ([src/marathon/colombia.tsx](src/marathon/colombia.tsx)), con la plantilla de la serie (`makeSerieVideo`), el outro `ZenContact` y la miniatura como cuadro 0 (`Miniatura-Zen-Colombia`).
- **Fotos:** las del usuario (Amazonas, Cocora, platos) y fotos reales de Wikimedia Commons con licencia libre. Los créditos salen en pantalla. Las fotos van en `public/zen-colombia/`, que no se sube al repositorio.
- **Música:** «Tropical beach – Cinematic» de szegvari (Freesound 595776, CC0). **Ambientes:** selva amazónica de felix.blume (CC0), olas (CC0), ciudad (CC0) y ballenas (CC0), todos de Freesound.

## Escenas

| # | Tiempo aprox. | Voz | Imagen |
|---|---|---|---|
| 1 | 0–8 s | «Hay países que tienen playas, otros montañas y otros selvas… ¡pero Colombia tiene prácticamente un mundo entero dentro de sus fronteras!» | Montaje rápido (un corte cada ~1 s): Amazonía desde el aire, palmas de Cocora, ballena, Cartagena, frutas, café y bandeja paisa. |
| 2 | 8–15 s | «…desconocidas incluso para los propios colombianos.» | Zoom al mapa de Colombia y signos de pregunta sobre las fotos. |
| 3 | 15–29 s | Biodiversidad, con «83.700 especies registradas». | Jaguar, oso de anteojos, colibrí, cóndor, delfín rosado, rana, orquídea, palmas y Amazonía. Contador animado: **83.725 ESPECIES REGISTRADAS** (cifra del Ministerio de Ambiente, 2026). |
| 4 | 29–42 s | Frutas: «¿Has probado el borojó, la gulupa… o el chontaduro?» | Desfile de 11 frutas, cada una con su nombre y su color, y una pausa visual con signos de pregunta. |
| 5 | 42–58 s | Historia: raíces indígenas, españolas y africanas. Maíz y papa (América); trigo, ganado y cerdo (España). | Mapa de tres orígenes con flechas que llegan a Colombia; ingredientes antiguos que pasan a los platos de hoy. |
| 6 | 58–62 s | «Ahora, viajemos región por región… y fíjate cuál te provoca más.» | Mapa animado de Colombia con las 8 paradas. |
| 7–14 | 62–118 s | Medellín, Bogotá, Eje Cafetero, Cartagena, Barranquilla, Amazonas, Pacífico e islas. | Para cada región, el mapa vuela al punto con el nombre de la ciudad en letra elegante, seguido de un plano general y un primer plano de la comida. |
| 15 | 118–125 s | «Colombia no es solamente un destino…» | Lo mejor del video en cortes rápidos. |
| 16–17 | 125–139 s | El reto: un solo plato y una sola ciudad, en los comentarios. | Comparación de plato y ciudad, y burbujas de comentarios. |
| 18 | 139–145 s | Like y seguir a Zentravelmed. | Botón de like y el logo. |
| 19 | 145–148 s (+3 s de aire) | «ZENTRAVELMED. Colombia tiene mucho más por descubrir.» | Logo animado y tarjeta de contacto (WhatsApp, web y correo). |

Marca de agua **ZENTRAVELMED** con el logo arriba a la derecha durante todo el video. Subtítulos de la plantilla.

## Datos comprobados (2026-12-09)

- **83.725 especies registradas:** dato anunciado por el Ministerio de Ambiente el 11-09-2026. Son especies **registradas**, no el total de especies que existen ([Radio Nacional](https://radionacional.co/actualidad/medio-ambiente/colombia-registra-83725-especies-segun-cifras-del-minambiente), [Minambiente](https://www.minambiente.gov.co/colombia-acelera-acciones-para-conservar-su-biodiversidad-y-cumplir-las-metas-globales-al-2030/), [kit de cifras del SiB Colombia](https://cifras.biodiversidad.co/files/Kit_prensa-Cifras_Sobre_Biodiversidad_de_Colombia.pdf)). La voz dice «según cifras oficiales de 2026», porque es un anuncio del Ministerio y no un informe con ese título.
- **Ballenas jorobadas** en Nuquí y Bahía Solano: de julio a octubre, con el pico en agosto y septiembre ([Colombia Travel](https://colombia.travel/es/blog/3-lugares-en-colombia-en-los-que-puedes-ver-las-ballenas-jorobadas), [Dimar](https://www.dimar.mil.co/dimar-inicia-la-temporada-de-avistamiento-de-ballenas-en-bahia-solano-con-controles-para-un-turismo)). En pantalla: «temporada: julio a octubre».
- **Maíz y papa**, domesticados en América. **Trigo, ganado y cerdo** llegaron con los españoles en el siglo XVI (intercambio colombino).
- **Platos de varias regiones:** ninguno se le atribuye a una sola ciudad. La arepa de huevo y el mote de queso van como «Caribe», y el tamal va sin ciudad. Los demás:
  - chorizo santarrosano: Santa Rosa de Cabal;
  - arroz de lisa: Barranquilla;
  - butifarra soledeña: Soledad;
  - rondón: raizal de San Andrés y Providencia.
- **Feijoa y mangostino** no son nativos de Colombia, pero se cultivan aquí. Por eso la voz dice «frutas que encontramos aquí».

## Cambios frente al prompt del usuario

- «Un informe nacional de 2026 registra…» pasó a «Según cifras oficiales de 2026, aquí hay más de 83.700 especies registradas», porque la fuente es un anuncio del Ministerio.
- Se agregó un puente corto antes del mapa: «Ahora, viajemos región por región… y fíjate cuál te provoca más». Deja una curiosidad que se cierra con el reto.
- Comentarios: «algunos de los más interesantes», para no repetir «comentarios».
