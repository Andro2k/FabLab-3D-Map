# Arquitectura

El shortcode `[fablab_mapa]` (`public/class-fablab-3d-map-public.php`) inserta un iframe que carga `public/viewer/mapa.html`, un visor autocontenido.

**Decisión:** usar un iframe para aislar los estilos y scripts del visor de los del tema, sin reescribirlo. La separación entre datos y visor queda para la fase 2.

Los datos de las zonas viven en `public/viewer/zonas.js`: el visor lo carga como script y `get_zonas()` lee el mismo JSON desde PHP. Al cambiar de versión hay que actualizar el `?ver=` de ese script en `mapa.html` (una prueba lo comprueba). Las vistas parciales usan `?vista=plano` o `?vista=zona&zona=`.

El tema llega al visor por la URL (`?tema=`). En tema claro, los colores del lienzo se derivan de los oscuros con la función `tinta()`.

## Actualizaciones

`Fablab_3d_Map_Updater` consulta el último Release de GitHub (caché de 6 horas) y lo entrega a WordPress mediante la cabecera `Update URI`. Solo acepta el archivo `fablab-3d-map.zip` publicado en este repositorio.
