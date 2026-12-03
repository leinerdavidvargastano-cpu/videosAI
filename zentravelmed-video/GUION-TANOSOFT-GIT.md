# TanoSoft · Git y GitHub: los dos aliados de todo programador (vertical 9:16)

**Estado: PRODUCIDO (2026-12-03).** Aprobado con «Sí, hazlo». Video: `out/tanosoft-git-final.mp4` (**1:31**, 2744 cuadros). Miniatura: `miniaturas/git.png`. Música: «Circuit Synthwave» de Doctor_Dreamchip (Freesound 460357, CC0), en `public/music/circuit.mp3`.

**Lo que se decidió:** se dejó el texto completo (con la voz real dura ~1:31, no 1:47) · cierre: el primer mensaje de internet (el video del bug ya existe) · la rama se llama `master`, como la crea Git en este computador.

- **Origen:** prompt maestro del 2026-12-03, guardado en `prompts/README.md`. Fuentes del usuario: `videos/tanosoft/videos/git y github` (4 imágenes).
- **No es el mismo video de antes.** El primero de TanoSoft (`GUION-TANOSOFT.md`, ~41 s) ya habló de Git y GitHub. Este es más largo y enseña los comandos. Ninguna frase del primero se repite: allá Git era «una máquina del tiempo para el código»; aquí la voz usa la comparación del prompt, «guardar partidas de un videojuego». La máquina del tiempo queda solo en la imagen, como pide la escena 2.
- **Archivos previstos:**
  - composición `TanoSoft-Git` en `src/tanosoft/serie/git.tsx`;
  - voz en `voz-tanosoft-git.json` (Brian C., `eleven_v3`, velocidad 1.2);
  - miniatura `Miniatura-Git`.
- **Serie:** programación. Va después de la señal Wow! (curiosidades), así se alternan.
- **Estilo:** A (muñequitos 3D) + fotos reales + terminal real. Es distinto de los tres últimos videos (dos con piezas recortadas y uno documental de cine). Hay un corte cada ~2 s, con 5 transiciones distintas: zoom, barrido, volteo, iris y cubo. El vinotinto y el beige van solo como acentos: cada escena tiene su propio ambiente (oficina de noche, nube, terminal, pantalla dividida).
- **Marca de agua:** el logo de TanoSoft pequeño arriba a la izquierda, durante todo el video.

## Guion (voz)

| Pieza | Voz | Planos (~2 s cada uno) |
|---|---|---|
| 1 · El problema | Imagina que estás programando y, después de horas de trabajo, haces un cambio que daña absolutamente todo. ¿Y si pudieras regresar a una versión anterior de tu proyecto? Al final te regalo cuatro comandos que vas a usar siempre. | **Foto real** de un programador de noche · su pantalla con la app funcionando · un muñequito 3D borra una línea sin querer · la pantalla se llena de errores en rojo · cara de sorpresa · texto «¿Y SI PUDIERAS VOLVER ATRÁS?» · regalo con «al final» |
| 2 · Aparece Git | Aquí entra Git. Es un sistema de control de versiones que registra los cambios de tu proyecto. Es como guardar diferentes partidas de un videojuego: puedes consultar versiones anteriores y recuperar el estado que necesitas. | Muñequito desarrollador saca una máquina del tiempo · versiones del proyecto como fotos en fila (v1, v2, v3) · «GIT = CONTROL DE VERSIONES» · menú de partidas guardadas estilo videojuego · elige la partida buena y la app vuelve a funcionar |
| 3 · Cómo funciona | Por ejemplo, modificas tu código, utilizas Git Add para preparar los cambios y Git Commit para guardar una nueva versión. Si quieres trabajar en una función diferente, puedes crear una rama sin alterar directamente la versión principal. | Editor de código con una línea cambiada · **terminal real**: `git add .` · el archivo pasa a «listo para guardar» (3D) · `git commit -m "Primera versión"` con la salida real de Git · el commit aparece como un punto en una línea · `git branch nueva-funcion` · la línea se divide en dos ramas · **captura real de un grafo de ramas** (GitKraken) |
| Seguir | ¿Te está sirviendo? Sigue a TanoSoft, que ahora viene la nube. | Botón Seguir que se presiona · nube que asoma |
| 4 · GitHub | Pero ¿dónde compartes tu proyecto con otros desarrolladores? Aquí aparece GitHub. Es una plataforma donde puedes alojar repositorios Git, colaborar con otras personas, revisar cambios y organizar el desarrollo de software. | Muñequito empuja el proyecto hacia una nube enorme · página de un repositorio (recreación con nombre inventado, `tanosoft/mi-app`) · programadores en distintos computadores conectados · foto del equipo con la nube (imagen del usuario) · revisión de un cambio «Aprobado» · «GITHUB = COLABORACIÓN Y REPOSITORIOS EN LÍNEA» |
| 5 · La diferencia | ¡Ojo con esto! Git es la herramienta que controla las versiones. GitHub es una plataforma que utiliza Git para alojar proyectos y facilitar el trabajo colaborativo. No son lo mismo. | Pantalla dividida: a la izquierda Git guardando versiones en un portátil, a la derecha GitHub con varias personas · «GIT ≠ GITHUB» gigante |
| 6 · Regalo | El regalo: guarda estos cuatro comandos porque te servirán muchísimo cuando empieces a programar. Eso sí: para usar push, primero conectas tu proyecto a un repositorio remoto. | Tarjeta central, quieta al menos 3 s (se agregan 3 s extra para el pantallazo): `git init` → inicializar un repositorio · `git add` → preparar cambios · `git commit` → guardar una versión · `git push` → enviar cambios al repositorio remoto · nota: «push necesita un remoto: `git remote add origin <url>`» |
| 7 · Venta y cierre | Y si tu negocio necesita un sistema, una plataforma o una aplicación diseñada para sus necesidades, en TanoSoft desarrollamos software a tu medida. Síguenos, porque en el próximo video descubrirás por qué el primer mensaje de internet se cayó en la segunda letra. | Muñequito presenta un software a la medida en una pantalla · logo TanoSoft · dos computadores: «LO» llega y el resto no · cierre: TANOSOFT · TECNOLOGÍA Y PROGRAMACIÓN · SOFTWARE A TU MEDIDA · 3 s de aire |

Pronunciación (mapa `pantalla`): en la voz «Guit», «Guit Add», «Guit Commit», «Guitjab», «push» → en pantalla Git, Git Add, Git Commit, GitHub.

## Dos cambios al texto del prompt

1. **El próximo video.** El prompt promete «por qué a los errores se les llama bugs», pero **ese video ya existe** (`GUION-TANOSOFT-BUG.md`). Y el video del bug prometió algo que todavía no se ha hecho: **el primer mensaje de internet, que se cayó en la segunda letra**. Por eso el cierre promete ese. Es de curiosidades, así que la alternancia de series se mantiene.
2. **Gancho y regalo.** Al gancho se le agrega «Al final te regalo cuatro comandos…», y al regalo la frase sobre el repositorio remoto, porque el prompt pide mostrar que `git push` lo necesita.

## Transiciones, música, sonidos y miniatura

- **Transiciones** (al menos 5 distintas, entre escenas):
  - zoom (1 → 2);
  - barrido (2 → 3);
  - volteo (3 → seguir);
  - iris (seguir → 4);
  - cubo (4 → 5).
  Dentro de cada escena hay cortes duros cada ~2 s.
- **Efectos:** UI World (la terminal y el repositorio), Comment Bubble («¿y si pudieras volver?»), Before + After (pantalla dividida Git | GitHub), Sticky Text en los comandos.
- **Música:** electrónica suave de tecnología, distinta de la de Wow y de la de GTA 6. Tiene licencia libre (CC0) y va baja debajo de la voz.
- **Sonidos:** teclado mecánico en la terminal, glitch cuando la app se daña, «guardar partida» en cada commit, whoosh en la nube y clic en Seguir.
- **Textos en pantalla:** ¿Y SI PUDIERAS VOLVER ATRÁS? · GIT = CONTROL DE VERSIONES · los 3 comandos · GITHUB = COLABORACIÓN Y REPOSITORIOS EN LÍNEA · GIT ≠ GITHUB · tarjeta de los 4 comandos · TANOSOFT · TECNOLOGÍA Y PROGRAMACIÓN · SOFTWARE A TU MEDIDA. Ninguno queda detrás de los subtítulos (todo arriba de y≈1420).
- **Llamados a la acción:**
  - «al final te regalo…» en el gancho;
  - Seguir a la mitad;
  - Síguenos + el próximo video en el cierre.
- **Miniatura (también es el cuadro 0):** foto real del programador de noche con la terminal en rojo, título «¿GIT O GITHUB?» (3 palabras).

## Datos comprobados (documentación oficial)

| Dato | Resultado | Fuente |
|---|---|---|
| Git es un sistema de control de versiones: registra los cambios y permite volver a versiones anteriores | ✅ | [git-scm: About Version Control](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control) |
| `git add .` prepara (stage) los cambios de la carpeta actual | ✅ | [git-scm: git-add](https://git-scm.com/docs/git-add) |
| `git commit -m "Primera versión"` guarda una versión con ese mensaje | ✅ | [git-scm: git-commit](https://git-scm.com/docs/git-commit) |
| `git branch nueva-funcion` **crea** la rama pero **no se cambia a ella**. Para trabajar en ella se usa `git switch nueva-funcion` | ✅ En pantalla se muestra `git switch` justo después, para que la terminal sea coherente; la voz no cambia | [git-scm: git-branch](https://git-scm.com/docs/git-branch), [git-switch](https://git-scm.com/docs/git-switch) |
| `git init` crea un repositorio nuevo | ✅ | [git-scm: git-init](https://git-scm.com/docs/git-init) |
| `git push` envía los commits a un repositorio **remoto**, que hay que tener configurado (`git remote add origin <url>`) | ✅ | [git-scm: git-push](https://git-scm.com/docs/git-push), [git-remote](https://git-scm.com/docs/git-remote) |
| GitHub aloja repositorios Git y sirve para colaborar y revisar cambios (pull requests) | ✅ Git y GitHub no son lo mismo: GitHub usa Git | [GitHub Docs: About GitHub and Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git) |

Las salidas de la terminal se van a copiar de **comandos reales** ejecutados en una carpeta de prueba, para que sean exactas.

## Imágenes

| Imagen del usuario | Uso |
|---|---|
| Captura de GitKraken (grafo de ramas) | ✅ En la escena 3, con crédito «Captura: GitKraken». Es una interfaz real |
| Equipo alrededor de una nube | ✅ Un plano corto en la escena 4 |
| Programador de noche | ⚠️ Mide solo 600 × 360 y se vería borrosa en vertical. Para el arranque y la miniatura se busca una **foto real con licencia libre** de un programador de noche (Wikimedia Commons o similar), como pide la regla del gancho. La suya queda de respaldo |
| «Time Machine» con línea de versiones | ❌ Tiene textos repetidos («v1.1 Bug Fix» y «v2.1 Optimization» salen dos veces): se nota hecha con IA. La máquina del tiempo se hace en 3D |

## Duración

- **Estimada: ~1:47.** Son 1.590 caracteres de voz a 0,063 s cada uno (~1:40), más 3 s del regalo y 3 s de aire al final.
- **El prompt pide 75–85 s**, pero su propio texto ya pasa de 85 s a la velocidad de la voz de TanoSoft.
- **Para dejarlo en ~1:25** habría que recortar el texto. Por ejemplo:
  - escena 2: quitar «puedes consultar versiones anteriores y»;
  - escena 3: quitar «Por ejemplo,»;
  - escena 4: dejar solo «alojar repositorios y colaborar»;
  - escena 7: quitar «una plataforma».
- **Por defecto se deja el texto completo (~1:47)**, como se hizo en el video Wow.

## Producción

- Fotos (fuera del repo, en `public/git/`): `noche.jpg` (@afgprogrammer / Unsplash), `portatil.jpg` (@ricaros / Unsplash), `monitores.jpg` (@max_duz / Unsplash, sin usar), `gitkraken.jpg` y `equipo.jpg` (del usuario), `git-icon.png` (Jason Long, CC BY 3.0) y `github-mark.png` (GitHub Octicons, MIT).
- Salidas de terminal: comandos reales con git 2.56 en Windows.
- Transiciones entre escenas: zoom, barrido (wipe/whip), volteo, iris, cubo y reloj; cortes duros dentro de cada escena.
- Render: `npx remotion render TanoSoft-Git out/tanosoft-git.mp4 --concurrency=4 --gl=angle`, luego loudnorm (−14 LUFS) → `out/tanosoft-git-final.mp4`.
