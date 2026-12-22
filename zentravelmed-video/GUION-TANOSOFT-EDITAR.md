# TanoSoft · ¿Con qué programa edito mis videos? ¿Y Claude los puede hacer? (2026-12-21)

Pedido del usuario: «hazme un video de programas para editar videos ... y como hacer videos con ia en claude».
Composición `TanoSoft-Editar` · código `src/tanosoft/serie/editar.tsx` · guion de voz `voz-tanosoft-editar.json` (1.733 caracteres) · 2:11 en borrador.

**Estado: BORRADOR.** La voz es la de Windows (Raúl, es-MX), porque a ElevenLabs le quedaban 489 caracteres hasta el 9 de enero de 2027. Para la versión final con Brian:

```
npm run voz -- --video tanosoft-editar
python -I scripts/boca.py tanosoft-editar 1.25 0.2 0.3
npx remotion render TanoSoft-Editar out/tanosoft-editar.mp4
```

Las tomas se acomodan solas a la voz nueva (`cue`). Aun así, revisar los cuadros antes de publicar.

| Parte | Lo que se ve |
|---|---|
| Gancho (comparación) | ventana de edición contra ventana de Claude Code · hoja «instrucción para copiar» |
| Plastilina | cocina: el cuchillo pica una cinta de película (editar) · la receta dictada y la olla «Claude» de donde sale el video |
| Programas | poste con tres caminos · CapCut: celular con subtítulos y candados · DaVinci: ruedas de color, 4K gratis, computador con ventiladores · Premiere: pistas y calendario de pagos |
| Claude | línea de tiempo vacía · cámara tachada · código → Remotion → cuadros del video |
| Recompensa a mitad | «este video es código»: «azul» pasa a «verde» y cambia el fondo; 1 pasa a 2 y TANIX crece |
| El error | «hazme un video bonito» → resultado genérico · se corrige con tema, duración, formato y escenas, y la muestra cambia con cada dato |
| 4 pasos | instalar Node y Claude Code (el plan gratis no lo incluye) · comandos de Remotion · pedir · revisar («Cfaé» → «Café») y exportar |
| Preguntas | ¿necesito programar? · ¿sirve para editar mi paseo? |
| Venta / regalo / reto / cierre | sistema genérico → a tu medida · instrucción para copiar · 20 fotos para hoy: ¿CapCut o Claude? · «¿qué video quieres hacer?» |

Respuesta del reto: **CapCut**. Las fotos ya existen y es para hoy: solo hay que juntarlas.

## Verificación

- Claude Code pide cuenta Pro, Max, Ultra, Team, Enterprise o Console; el plan gratis no lo incluye ([documentación](https://code.claude.com/docs/en/setup)).
- Comandos: `npx create-video@latest --yes --blank`, `npx remotion skills add`, `npm run dev`, y `claude` en otra terminal ([Remotion](https://www.remotion.dev/docs/ai/claude-code)).
- DaVinci Resolve gratis: hasta 3840×2160 y 60 cuadros por segundo ([Blackmagic Design](https://www.blackmagicdesign.com/products/davinciresolve)).
- CapCut: los elementos Pro necesitan suscripción para exportar ([ayuda de CapCut](https://www.capcut.com/help/join-capcut-pro-for-exporting)).
- Las pantallas son recreaciones y el código que sale es simplificado para explicar; no es el código literal del video.

## Descripción para publicar

> ¿Con qué edito mis videos: CapCut, DaVinci, Premiere… o se lo pido a Claude? 🎬
> Si ya grabaste, edita. Si no grabaste nada, Claude escribe el código y Remotion lo convierte en video. Este video está hecho así 👀
> 🎁 Al final: la instrucción lista para copiar.
> Reto: 20 fotos y el video es para hoy, ¿CapCut o Claude? 👇
> Software a tu medida: tanosoft.onrender.com
> #TanoSoft #Claude #Remotion #CapCut #DaVinciResolve #EdicionDeVideo #IA
