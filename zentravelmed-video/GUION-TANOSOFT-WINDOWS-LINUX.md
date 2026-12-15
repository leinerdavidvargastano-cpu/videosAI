# TanoSoft · Windows vs Linux: una mayúscula me tumbó la página (vertical 9:16, 3:34)

- **Pedido (2026-12-14):** «otro tema windows vs linux».
- **Método TANIX:**
  - la historia con un problema: el logo de una veterinaria desaparece al publicar la página;
  - plastilina y vida real;
  - la enseñanza;
  - el error mostrado lado a lado, con la regla para evitarlo;
  - cuál aprender;
  - la curiosidad del pingüino;
  - regalo y reto.
- **Composición:** `TanoSoft-WindowsLinux` en `src/tanosoft/serie/windowsLinux.tsx`.
- **Voz:** `voz-tanosoft-windows-linux.json`, con Brian C. Son 3.018 caracteres a velocidad 1,25, que dan 3:04 de voz.
- **Marcas:** Windows y Linux salen solo con su nombre y sus colores (azul y amarillo pingüino), sin logos.
- **Transición:** la pantalla se parte en una mitad azul y otra amarilla que se cruzan.

## Partes y lo que se ve

| Parte | Lo que se ve |
|---|---|
| Gancho (rehecho 2026-12-15 a pedido del usuario) | «¿Windows o Linux? ¿Cuál es la diferencia, cuál deberías escoger y qué te brinda Linux?» en 5 cortes: pantalla azul y amarilla, 3 diferencias lado a lado, balancín, caja de regalo que se abre, la página sin logo (L ≠ l) y la chuleta borrosa «al final» |
| Historia | portátil con Windows, ✔ al probar, cohete al publicar, mensaje de la dueña: «¿y el perrito del logo?» |
| Curiosidad | servidor con luces, «Linux», un pingüino y un dedo picado: la historia, al final |
| Plastilina | casa amoblada azul (Windows, «$ PAGO») frente a casa por piezas amarilla (Linux, GRATIS) que cambia el color de sus paredes |
| Vida real | tarjetas: oficina y colegio → Windows; Android por dentro → Linux; 500 de 500 supercomputadores → Linux; 9 de cada 10 páginas web → familia de Linux |
| Seguir | botón SEGUIR → SIGUIENDO |
| Diferencias | rutas `C:\Users\ana` frente a `/home/ana`; dos terminales escribiendo `dir` y `ls`, luego `cls` y `clear`; «A ≠ a» |
| El error | `<img src="Logo.png">` frente al archivo `logo.png`; en Windows la página se ve ✔ y en Linux sale ✘ 404 |
| La solución | regla: minúscula, sin espacios, sin tildes (`Foto Perro Café.JPG` ✘ → `foto-perro-cafe.jpg` ✔); el logo vuelve, con confeti |
| Final de la historia | foto del perro real, que ahora es `logo.png` en minúscula |
| Qué te brinda Linux | 1 gratis y de código abierto ($0 + código que se puede leer), 2 revive PCs viejos (Windows 11 «no cumple los requisitos» → enciende con Linux), 3 tú mandas (escritorio que cambia de tema, actualizar «Sí / Luego»), 4 la terminal, la misma de los servidores |
| Cuál aprender | Windows: juegos, Excel, oficina; Linux: servidores, programar, páginas web; «¡LOS DOS!»; una terminal Linux (WSL) dentro de Windows |
| El pingüino | terminal verde de 1991: «es solo un pasatiempo, no será grande»; zoológico en Australia, el pingüino pica el dedo, «PINGÜINITIS», TUX |
| Venta | «probado donde va a vivir», SOFTWARE A TU MEDIDA |
| Regalo | tabla de 6 comandos: dir/ls, cd/cd, cls/clear, copy/cp, del/rm, mkdir/mkdir |
| Reto | `Gato.JPG` frente a `<img src="gato.jpg">`: en Linux, ¿se ve? SÍ / NO |
| Cierre | próximo video: la terminal |

**Respuesta del reto:** NO, porque en Linux `Gato.JPG` y `gato.jpg` son archivos distintos.

## Verificación

- **Mayúsculas:**
  - En este PC con Windows, Python abre `Logo.png` aunque el archivo se llame `logo.png`.
  - En Linux los nombres distinguen mayúsculas.
- **Supercomputadores:** desde noviembre de 2017, los 500 supercomputadores de la lista TOP500 usan sistemas basados en Linux ([Wikipedia TOP500](https://wikimili.com/en/TOP500), [Stackscale 2026](https://www.stackscale.com/blog/the-worlds-most-powerful-supercomputers-in-2026-lineshine-takes-the-lead/)).
- **Páginas web:** W3Techs da a la familia Unix, que incluye Linux, cerca del 92 % de los sitios cuyo sistema conoce ([W3Techs](https://w3techs.com/technologies/details/os-unix)). Por eso el video dice «casi nueve de cada diez».
- **Escritorio:** Windows es el sistema más usado en computadores de escritorio. Las cifras de StatCounter de 2026 cambian mucho de un mes a otro, así que el video no da un número ([StatCounter](https://gs.statcounter.com/os-market-share/desktop/worldwide/)).
- **1991:** Linus Torvalds tenía 21 años y estudiaba en la Universidad de Helsinki. El 25 de agosto de 1991 escribió en comp.os.minix que su sistema era «just a hobby, won't be big and professional» ([Slashdot](https://linux.slashdot.org/story/11/08/25/1535255/linus-first-linux-post-20-years-ago-today), [TechRadar](https://www.techradar.com/pro/its-35-years-since-linus-torvalds-first-revealed-linux-calling-it-just-a-hobby-how-wrong-he-was)).
- **El pingüino:**
  - A Torvalds lo picó un pingüino pequeño en el National Zoo & Aquarium de Canberra, Australia, y él bromeaba con la «penguinitis».
  - Él mismo dice que ya le gustaban los pingüinos antes de eso.
  - A Tux lo dibujó Larry Ewing en 1996.
  - Fuentes: [Wikipedia Tux](https://en.wikipedia.org/wiki/Tux_(mascot)), [How-To Geek](https://www.howtogeek.com/788770/why-is-the-linux-mascot-a-penguin/).
- **WSL** (Subsistema de Windows para Linux) es una herramienta oficial de Microsoft.
- **La veterinaria** es una historia de ejemplo de TANIX, no un cliente real.

## Descripción para publicar

> ¿Windows o Linux? 🤔 Cuál es la diferencia, cuál escoger y qué te brinda Linux que casi nadie te cuenta… explicado con una página que se me cayó por UNA letra mayúscula 😱
> Dónde vive cada uno, las 3 diferencias que todo programador debe saber, 4 cosas que te da Linux gratis y la historia del pingüino que picó al creador de Linux 🐧
> 🎁 Chuleta de 6 comandos al final.
> Reto: archivo Gato.JPG y en el código gato.jpg… en Linux, ¿se ve? 👇
> Software a tu medida: tanosoft.onrender.com
> #TanoSoft #Linux #Windows #Programacion #DesarrolloWeb #Tecnologia

## Verificación de la escena nueva (2026-12-15)
- Windows 11 pide TPM 2.0 y procesadores recientes, así que muchos PCs viejos no pueden instalarlo. Hay distribuciones livianas de Linux para equipos viejos.
- Linux es libre y de código abierto: licencia GPL.
