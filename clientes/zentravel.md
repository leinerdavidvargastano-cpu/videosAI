# Zen Travel Medellín: lo que sabe el negocio (fuente para guiones)

## Datos del cliente (2026-12-02)
- Zen Travel Medellín es la agencia de viajes.
- TanoSoft desarrolló la página web de Zen Travel y está haciendo su SEO (posicionamiento en Google).
- Objetivo actual: posicionar la ficha de Google de Zen Travel. El usuario va a mandar por WhatsApp, a cada persona que conoce, un video que explica cómo dejar una opinión en la ficha de Google.
- El video de reseñas es de Zen Travel, con un guion distinto a los de la serie: personal y cercano, porque se envía uno a uno por WhatsApp.
- Regla de Google: se puede pedir la opinión, pero no pedir solo 5 estrellas ni dar algo a cambio. El video invita a contar la experiencia y calificar con estrellas.

## Serie Noruega 🇳🇴 (2026-12-04)
Plan de 5 capítulos: 1) fiordos ✅ (`Zen-Noruega-1`, GUION-ZEN-NORUEGA-1.md) · 2) sol de medianoche y auroras ✅ (`Zen-Noruega-2`, GUION-ZEN-NORUEGA-2.md) · 3) Svalbard · 4) rocas imposibles (Preikestolen, Kjeragbolten, Trolltunga) · 5) caminos de película (túnel de Lærdal, Carretera del Atlántico, tren de Flåm).
Formato: estilo D, voz Lina, pastilla roja "🇳🇴 NORUEGA · CAP. N" bajo la marca de agua, colores NOR {rojo #BA0C2F, azul #00205B, hielo #CFEFFF}, cierre con avance del siguiente capítulo. Plantilla: `src/marathon/noruega1.tsx`.
Ojo: la foto "205 Kilometer lang ist der Sognefjord" trae un arcoíris raro; no usarla.

## Curiosidades de Turquía (2026-12-04)
Pedido "otro pais otro video" sin país: elegí Turquía (no usada antes). `Zen-Turquia`, GUION-ZEN-TURQUIA.md, plantilla `src/marathon/turquia.tsx` (5 curiosidades, pastilla roja "🇹🇷 CURIOSIDADES · TURQUÍA").
Países ya usados: Colombia, Noruega (cap. 1-2), Turquía, Egipto (`Zen-Egipto`, GUION-ZEN-EGIPTO.md), México (`Zen-Mexico`, GUION-ZEN-MEXICO.md), Italia (`Zen-Italia`, GUION-ZEN-ITALIA.md — ÚLTIMO capítulo, la serie de países quedó CERRADA); en Top 10: Australia, China, Filipinas, Japón, Namibia, Perú, Tanzania, Colombia, Islandia, Bolivia; Curiosidades #1: Venecia, Japón, Santorini.
Ojo: el emoji 🧍 sale mal en el render (usar figuras SVG). No poner etiquetas Europa/Asia a los lados de una foto si no se sabe la orientación.
Ojo (Egipto): las marcas de palabra deben ir sin "…" ni signos ("luna", no "luna…"): `bare()` los quita y si no coincide `at()` devuelve 0 y puede romper `interpolate` (rango no creciente). Si una toma falla al renderizar stills, el bucle de vista previa la salta sin avisar: revisar los huecos en la hoja.
