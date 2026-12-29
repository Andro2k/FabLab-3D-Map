# Registro de agentes

Cada agente de IA usa un alias fijo y anota aquí lo que hace.

## Alias

| Alias | Agente | Desde |
|---|---|---|
| Claude-B | Claude (chat, entrega parches) | 2026-12-28 |
| Claude-C | Claude (chat, entrega parches) | 2026-12-29 |
| Claude-D | Claude (chat, entrega parches) | 2026-12-28 |

Un agente nuevo toma el siguiente alias libre con el formato `<Modelo>-<Letra>` y agrega su fila. No uses el alias de otro agente.

## Bitácora

Una fila por tarea, la más reciente arriba. Incluye lo que no se probó.

| Fecha | Alias | Cambio | Verificación | Pendiente |
|---|---|---|---|---|
| 2026-12-29 | Claude-C | Shortcodes de controles y selector, vista previa por shortcode, modelo 3D sólido y visor por archivos (1.4.0) | PHPCS (WPCS), pruebas, visor en Chromium (oscuro, claro y 390 px) y panel y página en WordPress 7.3-alpha con SQLite | Probar en el WordPress del FabLab y en un celular real |
| 2026-12-28 | Claude-D | Shortcodes por partes y datos de zonas en `zonas.js` (1.3.0) | Lint, pruebas y capturas de las vistas en Chromium | Probar en WordPress y celular |
| 2026-12-28 | Claude-D | Iconos en los botones del panel y del mapa | Lint, pruebas y captura del visor en Chromium | Ver el panel en WordPress |
| 2026-12-28 | Claude-D | Tema claro, oscuro y automático en el visor (1.2.0) | Lint, pruebas y captura del visor en Chromium | Probar en WordPress y celular |
| 2026-12-28 | Claude-D | Botón para copiar el shortcode y versión en la URL de la vista previa | Lint y pruebas locales; el botón no se probó en navegador | Probar en WordPress; confirmar si el 404 de la vista previa persiste |
| 2026-12-28 | Claude-B | Menú de administración y actualizaciones desde GitHub (1.1.0) | Lint, pruebas y WordPress 7.2 con SQLite, GitHub simulado | Probar una actualización real |
| 2026-12-28 | Claude-B | Shortcode `[fablab_mapa]`, CI, releases y documentación | Lint, prueba del shortcode y CI | — |
