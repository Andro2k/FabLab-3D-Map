# Arquitectura

El shortcode `[fablab_mapa]` (`public/class-fablab-3d-map-public.php`) inserta un iframe que carga `public/viewer/mapa.html`, un visor autocontenido.

**Decisión:** usar un iframe para aislar los estilos y scripts del visor de los del tema, sin reescribirlo. La separación entre datos y visor queda para la fase 2.
