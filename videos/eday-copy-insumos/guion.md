# Eday Copy Digital: ¿cuándo cambiar insumos y repuestos?

Video corto vertical (9:16, 72 s, voz de ElevenLabs) con la [estructura de las 8 piezas](../../plantilla-8-piezas.md). Enseña cuándo cambiar el tóner o la tinta, el tambor con su cuchilla y los rodillos, y cierra vendiendo los insumos y repuestos de Eday Copy Digital.

- **Público:** oficinas, colegios, papelerías y centros de copiado con equipos Ricoh, HP, Epson, Toshiba y otros.
- **Objetivo de la llamada a la acción:** que escriban por WhatsApp (enlace del perfil) para comprar insumos o repuestos.
- **Archivos:** `eday-copy-insumos.mp4` (video final), `voz.wav` y `voz_cortes.json` (voz por escenas), `voz.py` (genera la voz) y `render.py` (genera el video; usa el motor de [../eday-copy-fotocopiadoras/render.py](../eday-copy-fotocopiadoras/render.py)).
- **Voz:** ElevenLabs, "Brian", `eleven_multilingual_v2`, un audio por escena, acelerada ×1,12 en el video.

## Guion

| # | Pieza | Tiempo | Voz | En pantalla y efecto |
|---|-------|--------|-----|----------------------|
| 1 | Gancho | 0–6 s | "¿Sabías que tu fotocopiadora te avisa antes de dañarse? Casi nadie sabe leer las señales." | "TE AVISA" en grande y alertas que aparecen alrededor de la fotocopiadora. **Digital zoom** y sacudida. |
| 2 | Introducción | 6–11 s | "Te digo cuándo cambiar cada insumo y cada repuesto, para que no se te pare en el peor momento." | "CUÁNDO CAMBIAR" y los 3 temas numerados. **Headline wall.** |
| 3 | Cuerpo 1 | 11–23 s | "Primero, el tóner o la tinta. Cámbialo cuando la máquina te avise o cuando las copias empiecen a salir claras. Y ten siempre uno de repuesto: quedarte sin tóner a mitad de un trabajo sale caro." | Cartucho con el nivel bajando de 100 % a 8 % y "¡TÓNER BAJO!". Lista con check. **Chart grow** (al revés). |
| 4 | Bucle abierto 1 | 23–25 s | "Pero el tóner no es lo que más se gasta en silencio…" | "NO ES LO QUE MÁS SE GASTA". **Digital zoom.** |
| 5 | Cuerpo 2 | 25–37 s | "Es el tambor y su cuchilla de limpieza. El tambor suele durar lo que varios tóneres, y la cuchilla se cambia con él. ¿La señal? Fondo gris, rayas finas, o una mancha que se repite en el mismo lugar de cada hoja." | Tambor girando con la cuchilla encima, 4 tóneres y las 3 señales. **UI world.** |
| 6 | Bucle abierto 2 | 37–41 s | "Y hay unas piezas pequeñitas que causan muchos de los atascos…" | "PEQUEÑITAS" y una alerta. **Digital zoom.** |
| 7 | Cuerpo 3 | 41–53 s | "Los rodillos. Con el uso se ponen lisos y dejan de agarrar el papel: toman dos hojas, ninguna, o la meten torcida. Revisa el contador de copias: ahí sabes cuándo toca cada cambio." | Rodillos girando con una hoja que pasa, las 3 señales y un contador de copias que sube. |
| 8 | Llamada a la acción | 53–72 s | "En Eday Copy Digital llevamos más de seis años prestando servicio, y somos distribuidores de Ricoh, HP, Epson, Toshiba y más. Tenemos tóner, tintas, repuestos, cuchillas y rodillos para tu máquina. Contáctanos por WhatsApp desde el enlace del perfil." | Logo, "+6 AÑOS" con contador, marcas, productos y botón "CONTÁCTANOS POR WHATSAPP". |

## Variantes del gancho

1. "¿Tu fotocopiadora saca fondo gris? No es el tóner."
2. "Cada cuánto se cambia el tambor de una fotocopiadora (casi nadie lo sabe)."
3. "3 repuestos que tu fotocopiadora te pide a gritos."

## Texto para la publicación

> ¿Necesitas tóner, tintas o repuestos para tu máquina? 🖨️ Aprende a reconocer cuándo cambiar el tóner, el tambor, la cuchilla y los rodillos antes de que tu equipo se pare. En **Eday Copy Digital** llevamos más de 6 años prestando servicio y somos distribuidores de Ricoh, HP, Epson, Toshiba y más. Escríbenos por WhatsApp 📲 (enlace en el perfil).
>
> #fotocopiadoras #toner #tintas #repuestos #Ricoh #HP #Epson #Toshiba #EdayCopyDigital

## Revisión de condiciones

- **Datos:** no se dan cifras de vida útil, porque cambian mucho según el modelo. Se usan señales visibles y el contador de copias. "El tambor suele durar lo que varios tóneres" es una regla general; confírmala con los equipos que más vendes.
- **Marcas:** Ricoh, HP, Epson y Toshiba aparecen solo como texto (sin logos), porque Eday Copy Digital es distribuidor. Confirma que la frase "distribuidores de" es correcta para todas.
- **Sonidos:** del pack de [sonidos/](../../sonidos/LICENCIAS.md); la base rítmica la genera el script. La voz es de ElevenLabs (plan Starter, con uso comercial).

## Volver a generar

```bash
python videos/eday-copy-insumos/voz.py
```

```bash
python videos/eday-copy-insumos/render.py
```
