# TanoSoft · La historia del LED azul (≈40 s, vertical 9:16, 3D)

Composición: `TanoSoft-LedAzul` (src/tanosoft/led/ledazul.tsx + kit 3D en src/tanosoft/led/kit3d.tsx) · Voz: `voz-tanosoft-led.json` → `npm run voz -- --video tanosoft-led` · Salida: `out/tanosoft-led-azul-final.mp4`

Render: `npx remotion render TanoSoft-LedAzul out/tanosoft-led-azul.mp4 --gl=angle --concurrency=3 --timeout=120000` (el 3D usa three.js y necesita `--gl=angle`), luego loudnorm a -14 LUFS.

20 planos con corte duro (~2 s cada uno), muñequitos 3D, colores vinotinto y beige, voz a 1.2x.

| Pieza | Voz | Planos |
|---|---|---|
| Gancho | ¿Sabías que hacer una luz LED azul fue casi imposible? La roja y la verde ya existían, pero la azul se resistió casi treinta años. | LED azul que no prende (chispas, humo) · Rojo ✅ verde ✅ azul ❌ · Científicos frustrados en la mesa · Años 1962→1992 (el pelo se pone gris) |
| Luz blanca | Y sin azul no hay luz blanca: ni pantallas, ni bombillos LED. | Focos rojo + verde, falta el azul · Televisor y bombillo apagados |
| Empresas | Empresas gigantes lo intentaron durante años… y fracasaron. | Rascacielos y ejecutivos · Explosión en el laboratorio, "FRACASO" |
| Nakamura | Hasta que Shuji Nakamura, un ingeniero de una pequeña empresa en Japón, arregló su propia máquina a mano, día tras día. | Pequeña fábrica con cerezos · Nakamura con llave arreglando el reactor · Sol y luna girando |
| Jefe | Su jefe le pidió que parara. Él no le hizo caso. | Jefe enojado "¡Para ya!" · Nakamura le da la espalda y sigue |
| Éxito | En 1993 encendió el primer LED azul brillante, y en 2014 ganó el Premio Nobel junto a Akasaki y Amano. | "1993" + reactor azul · LED azul se enciende, confeti · Medalla Nobel 2014 · Akasaki, Nakamura y Amano en la tarima |
| Cierre | Lo difícil es lo que vale. Si no lo sabías, sigue a TanoSoft. | Televisor y bombillo encendidos · Ciudad con luces azules y blancas · Logo TanoSoft |

Datos verificados en el campo "verificacion" de voz-tanosoft-led.json (LED rojo 1962; LED azul brillante 1993; Nobel de Física 2014 para Akasaki, Amano y Nakamura).
