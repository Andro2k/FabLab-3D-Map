# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [1.4.0] - sin publicar

### Añadido
- Shortcodes `[fablab_controles]` y `[fablab_selector]`, conectados con el 3D de la misma página.
- Vista previa de cada shortcode en el panel.
- Nombre de la zona en las etiquetas del mapa.

### Cambiado
- El modelo 3D se dibuja con volúmenes sólidos y un color por zona.
- El visor está separado en CSS, escena, pintor e interacción.
- El panel ya no lista `[fablab_zona]` (sigue funcionando) ni muestra la vista previa única.

### Eliminado
- El indicador de ángulos y zoom sobre el mapa.

## [1.3.0] - 2026-12-28

### Añadido
- Shortcodes `[fablab_plano]`, `[fablab_zonas]` y `[fablab_zona id="…"]`, con su lista en el panel.

### Cambiado
- Los datos de las zonas están en `public/viewer/zonas.js`.

## [1.2.0] - 2026-12-28 (incluida en la publicación 1.3.0)

### Añadido
- Iconos en los botones del panel y del mapa.
- Tema claro, oscuro o automático para el mapa (ajuste y atributo `tema`).
- Botón para copiar el shortcode.

### Corregido
- La vista previa ya no reutiliza en caché un visor de otra versión.

## [1.1.0] - 2026-12-28

### Añadido
- Menú "FabLab Mapa" con ajustes y vista previa.
- Comprobación de actualizaciones desde GitHub Releases.

## [1.0.0]

### Añadido
- Shortcode `[fablab_mapa]` con el visor 3D.
- CI y releases con GitHub Actions.
