# Tipos de animación para los videos

Catálogo para variar el estilo de cada video (pedido del usuario el 2026-11-29: «cambia totalmente el estilo, otro tipo de efectos»). Complementa los 10 efectos de [efectos.md](efectos.md), que están pensados para grabaciones con persona; estos se hacen en Remotion dentro de `zentravelmed-video/`.

Regla: en cada video mezclar **al menos 5 tipos distintos** y no repetir la misma transición dos veces seguidas.

## Transiciones entre planos

| Animación | Qué se ve | Cómo hacerla en Remotion |
|---|---|---|
| Corte látigo (whip) | El plano nuevo entra de lado con desenfoque y un destello | `Whip` en `src/marathon/MarathonTemplate.tsx` |
| Cubo | Las dos escenas giran como caras de un cubo | `cube()` de `@remotion/transitions/cube` |
| Volteo (flip) | La escena se voltea como una carta | `flip()` |
| Iris | Un círculo se abre y muestra la escena nueva | `iris()` |
| Reloj (clock wipe) | La escena nueva barre como la aguja de un reloj | `clockWipe()` |
| Empuje con corte (push cut) | Zoom fuerte que empuja la escena anterior con un flash | `pushCut()` |
| Zoom de entrada y salida | Se aleja la escena vieja y se acerca la nueva | `zoomInOut()` |
| Barrido (wipe) / deslizar (slide) | La escena nueva tapa o empuja a la anterior | `wipe()` / `slide()` |
| Zoom a través de un objeto | La cámara se mete en una pantalla, una puerta o un sobre y sale en la escena siguiente | escalar el objeto ×8 en los últimos 8 fotogramas y cortar |

## Animaciones dentro del plano

| Animación | Para qué sirve | Cómo |
|---|---|---|
| Muñequitos 3D | Contar una historia con personajes | `Toy` de `src/tanosoft/led/kit3d.tsx` (ánimos, poses, casco, gorro, herramienta) |
| Cámara 3D: órbita, travelling, grúa | Dar movimiento a cualquier escena | `orbit()` y `lerp3()` del kit 3D |
| Número gigante que golpea | Listas tipo «las 5 cosas…»: el número entra grande y rebota | escala 3 → 1 en 6 fotogramas + sacudida de cámara |
| Tipografía cinética | Palabras clave que caen, rebotan o se escriben | `Label` en `src/tanosoft/frontback/telefono.tsx`, o letra por letra |
| Celular con vida | Mostrar apps, botones que se tocan, menús | `Phone` + `Finger` (`telefono.tsx`) |
| Código que se escribe solo | Explicar programación | `CodeCard` (`src/tanosoft/html/web.tsx`) |
| Página que cambia de estilo | Antes y después | `WebPage` con `look` de 0 a 1 (`web.tsx`) |
| Mapa con vuelo | Viajes, ubicaciones | `MapShot` (`src/marathon/MapShot.tsx`) |
| Pantalla dividida / comparación | «A vs B» | dos mitades con una línea que se mueve |
| Contador de progreso | Retención: «3 de 5» en una esquina | componente fijo sobre todo el video |
| Botón de seguir | Publicidad para crecer la cuenta | tarjeta de perfil con «Seguir» → «Siguiendo ✓» |
| Caja de regalo | El regalo del final | la tapa salta, sale el contenido y confeti |
| Partículas | Celebrar o marcar un momento | `Confetti`, `Sparks`, `Smoke` del kit 3D |
| Sacudida y destello | Golpe en la frase importante | mover la cámara unos píxeles + `Flash` blanco 6 fotogramas |
| Líneas de velocidad | Algo que viaja rápido (datos, un pedido) | rayas que pasan detrás del objeto |
| Foco (spotlight) | Señalar un detalle | todo oscuro menos un círculo |

## Ambientes (no todo vinotinto)

Cada ejemplo va en su propio ambiente, con la paleta de la marca solo como acento (ropa, letreros, botones):

día en la calle (cielo azul, edificios beige) · restaurante con madera y ventanas · oficina de correo · discoteca de noche con neón rosa · biblioteca o bodega · cocina blanca · espacio con estrellas · escritorio de programador · parque con pasto · estudio de color liso (amarillo arena, azul cielo, verde menta).
