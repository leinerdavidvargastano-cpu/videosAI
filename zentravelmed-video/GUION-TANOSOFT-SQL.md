# TanoSoft · SQL y MySQL no son lo mismo (≈78 s, vertical 9:16) — estilo serie

Composición: `TanoSoft-Sql` (src/tanosoft/serie/sql.tsx con la plantilla SerieTemplate.tsx) · Voz: `voz-tanosoft-sql.json` (Brian C.) → `npm run voz -- --video tanosoft-sql` · Salida: `out/tanosoft-sql-final.mp4` · Miniatura: `miniaturas/tanosoft-Sql.png` (también va como fotograma 0)

Render: `npx remotion render TanoSoft-Sql out/tanosoft-sql.mp4 --gl=angle --concurrency=3 --timeout=120000`, luego loudnorm a -14 LUFS.

Misma estructura que el video de APIs, con palabras nuevas (regla del 2026-11-29): 4 puntos en vez de 5, otro gancho, otra promesa de regalo, otro llamado a seguir y otro cierre. Pronunciación: «ese cu ele», «mai ese cu ele», «ese cu lait» y «Postgres»; en los subtítulos salen SQL, MySQL, SQLite y PostgreSQL.

| Pieza | Voz | Planos (ambiente) |
|---|---|---|
| Gancho | SQL y MySQL no son lo mismo, y casi todo el que empieza los confunde. Te lo aclaro en cuatro pasos, y no te vayas antes del final, que te dejo un juego gratis para practicar. | «SQL y MySQL» (rosa) · SQL ≠ MySQL (arena) · dos muñequitos confundidos (lila) · escalera 1-2-3-4 (menta) · regalo que se mueve (arena) · detective con lupa (noche) |
| 1 | Uno: una base de datos es la bodega donde una app guarda todo: usuarios, pedidos, mensajes. Por dentro parece una hoja de cálculo, con filas y columnas. | Pasillo de una bodega gigante · cajas «Usuarios», «Pedidos», «Mensajes» a la estantería (atardecer) · tabla «clientes» con filas y columnas que se iluminan |
| 2 | Dos: SQL es el idioma con el que le pides cosas a esa bodega. Escribes: selecciona los clientes de Medellín, y ella te los entrega. | Mostrador: el niño le habla «SQL» al bodeguero · el bodeguero busca en los estantes · consulta.sql · resultado: 3 filas de Medellín |
| 3 | Tres: MySQL no es un idioma, es un programa que habla SQL. Piensa en el español y en las personas que lo hablan: PostgreSQL y SQLite también lo hablan, cada uno con su acento. | «MySQL» con el sello «NO es un idioma» · ventana del programa MySQL · tres muñequitos dicen «¡Hola!» · sus nombres: MySQL, PostgreSQL, SQLite · «mismo idioma, otro acento» (AUTO_INCREMENT, SERIAL, INTEGER PRIMARY KEY) |
| Seguir | Si llegaste hasta aquí, ya vas un paso adelante. Síguenos, que esta serie apenas arranca. | Niño que sube un escalón («Un paso adelante») · botón Seguir gigante |
| 4 | Y el cuatro es el que más sorprende: tu celular está lleno de bases de datos. WhatsApp, por ejemplo, guarda tus chats en una base de datos SQLite, ahí mismo en tu teléfono. | Cabeza que explota · el celular se voltea y está lleno de bases de datos · chat · los mensajes caen a la base de datos · msgstore.db |
| Regalo | Lo prometido: un juego gratis donde aprendes SQL resolviendo un crimen, y tres páginas para practicar sin instalar nada. Guarda esta imagen. | Detective · la caja se abre · tablero de corcho con 4 notas (2,5 s extra para la captura) |
| Próximo | Y en el siguiente video, la pregunta del millón: ¿con qué empiezo, Python o JavaScript? Dale seguir a TanoSoft y te avisamos. | Niño con signos de pregunta · pantalla dividida Python VS JavaScript · campana 🔔 y botón Seguir |

Regalo comprobado el 2026-11-29 (las 4 páginas respondieron): mystery.knightlab.com y sqlbolt.com (en inglés), db-fiddle.com y sqliteonline.com. Los clientes de la tabla son inventados para el ejemplo.
