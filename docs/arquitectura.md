# Arquitectura

El shortcode `[fablab_mapa]` (`public/class-fablab-3d-map-public.php`) inserta un iframe que carga `public/viewer/mapa.html`, un visor autocontenido.

**Decisión:** usar un iframe para aislar los estilos y scripts del visor de los del tema, sin reescribirlo. La separación entre datos y visor queda para la fase 2.

## Actualizaciones

`Fablab_3d_Map_Updater` consulta el último Release de GitHub (caché de 6 horas) y lo entrega a WordPress mediante la cabecera `Update URI`. Solo acepta el archivo `fablab-3d-map.zip` publicado en este repositorio.
