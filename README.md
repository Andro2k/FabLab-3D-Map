# FabLab 3D Map

Plugin de WordPress que muestra el mapa 3D del laboratorio FabLab EPN.

## Instalación

1. Descarga `fablab-3d-map.zip` desde Releases.
2. En WordPress: Plugins → Añadir nuevo → Subir plugin, y actívalo.

## Uso

```
[fablab_mapa]
[fablab_mapa altura="800"]
[fablab_mapa tema="claro"]
```

Para mostrar solo una parte:

| Shortcode | Muestra |
|---|---|
| `[fablab_plano]` | Solo el espacio 3D |
| `[fablab_zonas]` | Tarjetas de las zonas, sin 3D |
| `[fablab_controles]` | Información de la zona y botones para moverse |
| `[fablab_selector]` | Botones de las zonas del espacio |
| `[fablab_zona id="fabricacion"]` | El 3D enfocado en una zona y su descripción |

Los `id` son `fabricacion`, `ventanales`, `filamentos`, `reuniones`, `pcs`, `descanso` y `oficinas`. Todos admiten `tema`; los que muestran el 3D admiten además `altura`.

`altura` se indica en píxeles (mínimo 320, por defecto 640). Nunca supera el 85 % del alto de la pantalla.

`tema` admite `oscuro` (por defecto), `claro` o `auto` (según el dispositivo del visitante).

`[fablab_controles]` y `[fablab_selector]` mueven el 3D que esté en la misma página (`[fablab_plano]` o `[fablab_mapa]`). Su altura se ajusta sola si no indicas `altura`.

## Administración y actualizaciones

El menú **FabLab Mapa** permite copiar el shortcode, ajustar altura y esquinas, ver el mapa y comprobar actualizaciones. Las nuevas versiones salen de los Releases de este repositorio y se instalan desde **Plugins**.

## Desarrollo

```bash
composer install
composer lint
composer test
```

Las reglas de contribución están en [AGENTS.md](AGENTS.md).
