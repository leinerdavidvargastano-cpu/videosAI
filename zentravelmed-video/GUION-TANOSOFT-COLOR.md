# TanoSoft · El color que hace dar clic: primario, secundario y acento (UX y UI) — vertical 9:16, 2:29

- **Pedido (2026-12-13):** un video de teoría del color para TanoSoft. Un color primario, uno secundario y uno que llame la atención justo donde el usuario tiene que dar clic: **un color que nadie espera**. Hablar de UX y UI. Referencias del usuario: reels con la paleta (3 fichas con HEX) junto a una página web que la usa; su propia recomendación: vinotinto #701F36, beige #E8DCC8 y dorado amarillo #F2B705.
- **Regla nueva del usuario:** los videos tienen que ser **muy explicativos visualmente** y **entretenidos**. Cada idea se ve: la página cambia de color en vivo, el recorrido del ojo, las barras 60/30/10, el medidor de contraste.
- **Composición:** `TanoSoft-TanixColor` en `src/tanosoft/serie/tanixColor.tsx`. Voz: `voz-tanosoft-color.json` (Brian C., `eleven_v3`, 2.396 caracteres, unida a 1,25 con `boca.py`).

## Método de enseñanza (9 partes)

| # | Parte | Lo que se ve |
|---|---|---|
| 1 | Gancho: «nadie tocaba el botón de pedir» | página de la panadería, contador de visitas subiendo y CLICS: 0; el botón vinotinto se pierde; acercamiento: el botón se vuelve dorado |
| 2 | Historia: la panadería, todo vinotinto y beige, el botón también | taller con estantes de pan, la página que se arma, «¿Y EL BOTÓN?», calendario de 7 días y «0 PEDIDOS», recorrido del ojo que entra, mira y se va sin tocar el botón |
| 3 | Curiosidad: «casi lo vuelvo a arruinar» | ficha dorada con «?» que se agrieta (se paga en la parte 7) |
| 4 | Plastilina y vida real | 10 bolitas (6 vinotinto, 3 beige, 1 dorada) y el ojo que salta a la dorada; calle vista desde arriba con un taxi amarillo; obreros grises y uno con chaleco naranja |
| 5 | Enseñanza: regla 60-30-10, UI y UX, efecto Von Restorff, círculo de colores | la página con cada zona marcada y una barra que se llena 60/30/10; pantalla dividida UI / UX con el cursor que va directo al botón; cuadrícula gris con un cuadro dorado que se sale; círculo cromático con los pares marino-amarillo, botella-fucsia, chocolate-cobalto y una mini página con cada paleta (como los reels) |
| — | Seguir | botón SEGUIR → SIGUIENDO |
| 6 | Código | `:root` con `--primario`, `--secundario`, `--acento`; `.boton { background: var(--acento) }` cambia una línea y el botón de la página se vuelve dorado |
| 7 | TANIX se equivoca y corrige | botón dorado sobre beige que se desvanece: medidor 1,34 : 1 en rojo con la marca de mínimo 3 : 1; sobre vinotinto: 5,96 : 1 en verde; comparación lado a lado; llegan pedidos |
| — | Venta | «hasta el color de un botón» · SOFTWARE A TU MEDIDA |
| — | Regalo | 3 paletas con sus códigos (TanoSoft, marino, botella) en proporción 60/30/10 |
| 8 | Reto | marca verde bosque y blanco: ¿de qué color el botón de comprar y por qué? |
| 9 | Cierre | burbuja de comentario, próximo episodio: «la letra también vende» (tipografía), like y seguir |

## Verificación

- 60-30-10: pauta de diseño que viene de la decoración de interiores; el video la llama «regla de diseño», no ley.
- Efecto Von Restorff (Hedwig von Restorff, 1933): lo que se sale del grupo se recuerda más ([Laws of UX](https://lawsofux.com/von-restorff-effect/)).
- Contrastes calculados con la fórmula de WCAG 2.x: dorado sobre beige 1,34 : 1; dorado sobre vinotinto 5,96 : 1. WCAG 2.1, criterio 1.4.11: componentes de interfaz mínimo 3 : 1.
- La panadería «Migas», sus pedidos y los nombres de las mini páginas son ejemplos de TANIX, no clientes.

## Descripción para publicar

> Mi página tenía visitas todos los días… y nadie tocaba el botón de pedir. 🎨
> El problema era un color. Te explico la regla 60-30-10, la diferencia entre UI y UX y el error de contraste que casi me arruina todo.
> Reto: si tu marca es verde bosque y blanco, ¿de qué color pondrías el botón de comprar? Te leo en comentarios 👇
> Software y páginas a tu medida: tanosoft.onrender.com
> #TanoSoft #DiseñoWeb #UX #UI #TeoriaDelColor #Programacion #Colombia
