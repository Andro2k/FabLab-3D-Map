# Arquitectura

El shortcode `[fablab_mapa]` (`public/class-fablab-3d-map-public.php`) inserta un iframe que carga `public/viewer/mapa.html`, un visor autocontenido.

**Decisión:** usar un iframe para aislar los estilos y scripts del visor de los del tema, sin reescribirlo. La separación entre datos y visor queda para la fase 2.

## Visor

| Archivo (`public/viewer/`) | Responsabilidad |
|---|---|
| `zonas.js` | Datos de las zonas; `get_zonas()` lee el mismo JSON desde PHP |
| `escena.js` | Geometría del laboratorio (las paredes llevan `wall: true`) |
| `pintor.js` | Dibujo: `window.fablabPintar(ctx, escena)`; se puede sustituir sin tocar lo demás |
| `mapa.js` | Cámara, interacción y paneles |
| `mapa.css` | Estilos y vistas parciales |

Al cambiar de versión hay que actualizar los `?ver=` de `mapa.html` (una prueba lo comprueba). Las vistas parciales usan `?vista=plano`, `controles`, `selector` o `zona&zona=`. El tema llega por `?tema=`.

El pintor ordena las caras por profundidad (algoritmo del pintor). Las paredes del fondo se dibujan antes que los muebles y las del frente después, translúcidas. Dos piezas que se atraviesan pueden ordenarse mal.

## Sincronización entre bloques

Cada iframe avisa con `postMessage` la zona elegida; `public/js/fablab-3d-map-public.js` la reenvía a los demás de la página y ajusta la altura de controles y selector. Ambos lados comprueban el remitente.

## Actualizaciones

`Fablab_3d_Map_Updater` consulta el último Release de GitHub (caché de 6 horas) y lo entrega a WordPress mediante la cabecera `Update URI`. Solo acepta el archivo `fablab-3d-map.zip` publicado en este repositorio.
