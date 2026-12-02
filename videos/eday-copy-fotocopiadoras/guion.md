# Eday Copy Digital: 3 fallas de tu fotocopiadora (y cómo arreglarlas)

Video corto vertical (9:16, 78 s, con voz en off) de curiosidades con la [estructura de las 8 piezas](../../plantilla-8-piezas.md). Termina vendiendo los servicios de Eday Copy Digital.

- **Nicho:** fotocopiadoras e impresión (venta, tóner, mantenimiento).
- **Público:** oficinas, colegios, papelerías y centros de copiado.
- **Objetivo de la llamada a la acción:** que escriban por WhatsApp (enlace del perfil) para pedir servicio técnico o cotizar.
- **Archivos:** `eday-copy-fotocopiadoras.mp4` (video final con voz), `voz.wav` (voz en off original), `voz_elevenlabs.py` (genera la voz) y `render.py` (genera de nuevo el video).
- **Voz:** ElevenLabs, voz prediseñada "Brian" con el modelo `eleven_multilingual_v2`. Se genera un audio por escena con `voz_elevenlabs.py`, así que cada escena empieza justo con su parte de la narración (cortes en `voz_cortes.json`). En el video va acelerada ×1,12. Para cambiar de voz: `VOICE_ID=<id> python videos/eday-copy-fotocopiadoras/voz_elevenlabs.py` y después `render.py`.

> **Revisa antes de publicar:** los servicios de la llamada a la acción (venta de equipos, tóner y repuestos, mantenimiento y reparación) son una suposición. Si Eday Copy Digital no ofrece alguno, o quieres añadir ciudad, teléfono o @usuario, cambia la lista `SERVICIOS` y la escena 8 de `render.py` y vuelve a ejecutarlo.

## Guion

La columna "Voz" es lo que dice la narración. En pantalla van los textos clave. Los tiempos son los del video final.

| # | Pieza | Tiempo | Voz | En pantalla y efecto | Sonido |
|---|-------|--------|-----|----------------------|--------|
| 1 | Gancho | 0–3 s | "¿Tu fotocopiadora te odia? Spoiler: casi nunca es culpa de ella." | "¿TU FOTOCOPIADORA TE ODIA?" con sacudida y un ERROR rojo que parpadea. **Digital zoom.** | impact + glitch |
| 2 | Introducción | 3–8 s | "Te muestro las 3 fallas más comunes y cómo arreglarlas tú mismo, sin pagar un técnico." | "3 FALLAS COMUNES" y los números 1, 2, 3 que aparecen. **Headline wall.** | pop ×3 |
| 3 | Cuerpo 1 | 8–21 s | "Falla uno: el atasco de papel. Casi siempre es el papel: húmedo o pegado. Airea la resma antes de cargarla, guárdala cerrada y, si se atasca, saca la hoja en el sentido en que avanza, nunca hacia atrás." | Fotocopiadora con una hoja atascada y lista de 3 soluciones con check. **UI world.** | swipe + click |
| 4 | Bucle abierto 1 | 21–25 s | "Pero hay una falla que arruina todas tus copias… y la causa es diminuta." | "…Y LA CAUSA ES DIMINUTA" con lupa. **Digital zoom.** | riser |
| 5 | Cuerpo 2 | 25–41 s | "Falla dos: una raya negra en cada copia. Si usas el alimentador automático, la culpa suele ser un cristal estrechito al lado del cristal grande. Una gota de corrector o polvo ahí raya todas las hojas. Límpialo con un paño de microfibra y alcohol isopropílico, sin rociar directo." | Hoja con raya negra que un paño limpia. **Doodle** que señala el cristal. | swipe + pop |
| 6 | Bucle abierto 2 | 41–45 s | "Y la tercera… si la ignoras, te sale carísima." | "SI LA IGNORAS, TE SALE CARA" en rojo. **Digital zoom.** | riser + impact |
| 7 | Cuerpo 3 | 45–63 s | "Falla tres: copias claras o que se borran al pasar el dedo. Si salen claras, el tóner está bajo: sácalo y agítalo suave de lado a lado. Pero si el tóner se borra con el dedo, falla el fusor, la pieza que lo derrite sobre el papel. Esa no la toques: está caliente y es trabajo de técnico." | Dos tarjetas: "CLARAS → tóner" y "SE BORRAN → fusor ⚠". | click + impact |
| 8 | Llamada a la acción | 63–78 s | "Ahí entramos nosotros. En Eday Copy Digital vendemos fotocopiadoras, tóner y repuestos, y hacemos mantenimiento y reparación. Escríbenos por WhatsApp desde el enlace del perfil y guarda este video para cuando lo necesites." | Logo EDAY COPY DIGITAL, lista de servicios y botón "ESCRÍBENOS POR WHATSAPP". **Glass type** / **chart grow** opcional. | subdrop + notify |

## Variantes del gancho

1. "Si tu fotocopiadora saca rayas negras, mira esto antes de llamar al técnico."
2. "3 fallas de fotocopiadora que puedes arreglar en 2 minutos."
3. "El 'daño' de tu fotocopiadora podría ser una gota de corrector."

## Texto para la publicación

> ¿Atascos, rayas negras o copias claras? 🖨️ Estas son las 3 fallas más comunes de una fotocopiadora y cómo resolverlas tú mismo. Si es el fusor o algo más serio, en **Eday Copy Digital** te ayudamos: venta de equipos, tóner, repuestos, mantenimiento y reparación. Escríbenos por WhatsApp 📲 (enlace en el perfil).
>
> #fotocopiadoras #impresoras #toner #mantenimiento #oficina #tips #EdayCopyDigital

## Revisión de condiciones

- **Estructura:** las 8 piezas en orden, con 2 bucles abiertos que se cierran en el cuerpo siguiente.
- **Textos y datos:** van escritos en edición, no generados con IA (ver la nota de [efectos.md](../../efectos.md)). No hay cifras inventadas: se dice "casi siempre" en lugar de porcentajes.
- **Seguridad:** no se pide abrir el fusor ni piezas calientes; se manda a un técnico.
- **Sonidos:** solo del pack de [sonidos/](../../sonidos/LICENCIAS.md) (generados con Earshot, uso comercial sin atribución). La base rítmica la genera `render.py`. No hay música de terceros. La voz es de ElevenLabs (plan Starter, con uso comercial).
- **Marca:** colores CMYK (cian, magenta, amarillo y negro), como el tóner.

## Volver a generar el video

Necesita Python 3 con Pillow y NumPy, y FFmpeg. Desde la raíz del repositorio:

```bash
python videos/eday-copy-fotocopiadoras/render.py
```
