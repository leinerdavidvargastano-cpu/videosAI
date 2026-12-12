# TanoSoft · Video de bienvenida para la página web — HECHO (1:17, 2026-12-11)

Pedido del usuario (2026-12-11): «un video de bienvenida y qué hacemos, no olvides a TANIX», **horizontal** para publicarlo en tanosoft.onrender.com.
Composición `TanoSoft-TanixBienvenida` (1920×1080), `src/tanosoft/serie/tanixBienvenida.tsx`. Voz: Brian (TANIX). Los datos salen de la web del 2026-12-11; no lleva precios (cambian), ni nombres de clientes.

| # | Parte | Voz de TANIX | En pantalla |
|---|---|---|---|
| 1 | Bienvenida | «¡Hola! Soy TANIX, y te doy la bienvenida a TanoSoft. ¿Tu negocio todavía no está en internet, o tienes una idea que nadie ha sabido construir?» | TANIX saluda; «¡BIENVENIDO A» + logo real; las dos preguntas |
| 2 | Qué hacemos | «Aquí la hacemos realidad. Creamos páginas web modernas, rápidas y que se ven bien en cualquier pantalla, del celular al computador.» | rayo de luz; página en un navegador y la misma en un celular |
| 3 | Servicios | páginas, tiendas en línea, frontend, backend, bases de datos, automatizaciones con n8n, mantenimiento | tarjetas; pantalla dividida frontend y backend; tabla SQL; flujo n8n Inicio → Filtro → Datos → Enviar (el mismo de la web); lista de mantenimiento |
| 4 | Cómo trabajamos | escuchamos → alcance → diseño → programación → entrega; tres planes | 5 pasos con barra de avance; 3 planes sin precios |
| 5 | Proyectos | página de una empresa de fotocopiadoras, de una agencia de viajes y un sistema de asistencia con estadísticas y mapa | 3 fichas de proyectos; confeti |
| 6 | A la medida | «Porque en TanoSoft no hacemos plantillas: hacemos software a la medida de tu negocio. Desarrollamos soluciones, construimos futuro.» | «PLANTILLA» tachada; logo + eslogan de la web |
| 7 | Contacto | «¿Listo para empezar? Escríbenos desde el formulario de esta página y cuéntanos tu idea. ¡Te espero!» | formulario de ejemplo y flecha «aquí en la página»; logo + tanosoft.onrender.com |

**Para la web:** el primer cuadro es la portada (TANIX saludando + logo), sirve como `poster` del `<video>`. Si se pone en reproducción automática, debe ir silenciado (`muted`) porque los navegadores bloquean el sonido automático.
