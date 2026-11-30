# EdayCopy Digital · ¿Cuándo cambiar insumos y repuestos? (vertical 9:16, estilo A juguetes 3D + textos 3D y 2D)

Pedido por el usuario el 2026-11-30: «¿necesitas tóner, tintas, insumos para tus máquinas? cuándo se cambian los repuestos, cada cuánto se cambian los insumos, cuchillas y rodillos; en EdayCopy tenemos más de 6 años prestando servicio y somos distribuidores de Ricoh, HP, Epson, Toshiba y más». Después pidió más cambios de escena, muñequitos y textos animados en 3D y 2D, como los videos de TanoSoft.

Composición: `EdayCopy-Insumos` (src/edaycopy/insumos.tsx) · Voz: `voz-eday-insumos.json` → `npm run voz -- --video eday-insumos` (Brian C. – Professional Latin Narrator, eleven_v3, 1.2) · Miniatura: `Miniatura-EdayInsumos` → `miniaturas/eday-Insumos.png` · Render: `npx remotion render EdayCopy-Insumos out/eday-insumos.mp4 --concurrency=4 --gl=angle` (+ las banderas de Chromium de la nube), loudnorm → `out/eday-insumos-final.mp4`

3 piezas; sorprende la **segunda** (el tambor y la cuchilla también se gastan). Regalo: **truco + plantilla** (el contador de copias y la bitácora de cambios). 36 planos, cada uno cortado en una palabra de la voz (`cutsAt`).

| Pieza | Voz | Planos |
|---|---|---|
| Gancho | ¿Tu fotocopiadora empezó a sacar copias feas? No siempre es el tóner. Te muestro las tres piezas que más se gastan, y al final, un truco para saber cuándo cambiarlas. | Copiadora 3D con alerta y dueño asustado · hojas grises y «FEAS?» en 3D · tóner 3D tachado «NO SIEMPRE ES EL TÓNER» letra por letra · las 3 piezas en pedestales con un «3» que gira · regalo con el técnico señalando |
| 1 · Tóner o tinta | Uno: el tóner o la tinta. Cámbialo cuando la máquina te avise o cuando las copias salgan claras. Y ten uno de repuesto: quedarte sin tóner a mitad de un trabajo sale caro. | Tóner 3D girando · panel «TÓNER BAJO» parpadeando · copia normal vs. clara · muñequita llevando el tóner de repuesto · dueño furioso con monedas que caen «sale caro» |
| 2 · Tambor y cuchilla (sorpresa) | Dos, y casi nadie lo sabe: el tambor y su cuchilla de limpieza también se gastan. El tambor suele durar lo que varios tóneres. Si ves fondo gris, rayas finas o una mancha que se repite, ya toca cambiarlo. | Muñeco con la cabeza explotada · tambor 3D con su cuchilla · tambor gastado con chispas · 1 tambor = 4 tóneres que caen · hoja gris · hoja con rayas · manchas encerradas · técnico cambiándolo |
| Seguir | Si en tu negocio hay una fotocopiadora, sigue a EdayCopy Digital: aquí te enseñamos a cuidarla. | Oficina con la copiadora · logo + botón Seguir → Siguiendo |
| 3 · Rodillos | Tres: los rodillos. Con el uso se ponen lisos y dejan de agarrar el papel. Si toma dos hojas, ninguna, o la mete torcida, son los rodillos. | Rodillos 3D con la hoja · rodillos lisos y brillantes · dos hojas · ninguna · hoja torcida · copiadora atascada y dueño encogiéndose de hombros |
| Regalo | Y el truco: busca el contador de copias en el menú de la máquina. Anota el número cada vez que cambies una pieza, y así sabrás cuánto te dura cada una. Toma captura. | Regalo que se abre · pantalla «Menú › Contador» contando · bitácora de cambios para tomar captura (3 s extra) |
| Venta | En EdayCopy Digital llevamos más de seis años prestando servicio, y somos distribuidores de Ricoh, HP, Epson, Toshiba y más. | Logo que gira sobre la copiadora · «+6 años» con los 3 muñequitos · bodega con cajas y técnico · marcas en tarjetas que voltean |
| Productos | Tenemos tóner, tintas, repuestos, cuchillas y rodillos para tu máquina. | Tóneres saltando con las palabras · tambor y rodillos «cuchillas y rodillos» |
| Cierre | Escríbenos por WhatsApp, y síguenos para más trucos de fotocopiadoras. | Logo, tarjeta de WhatsApp con los dos números y la web, muñequitos con confeti |

No se dan cifras de vida útil (dependen del modelo). Las marcas solo se escriben (sin logos). Contacto confirmado por el cliente (EDAY_CONTACT en src/edaycopy/components/Copier.tsx).
