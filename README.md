# FabLab 3D Map

Plugin de WordPress que muestra el mapa 3D del laboratorio FabLab EPN.

## Instalación

1. Descarga `fablab-3d-map.zip` desde Releases.
2. En WordPress: Plugins → Añadir nuevo → Subir plugin, y actívalo.

## Uso

```
[fablab_mapa]
[fablab_mapa altura="800"]
```

`altura` se indica en píxeles (mínimo 320, por defecto 640). Nunca supera el 85 % del alto de la pantalla.

## Desarrollo

```bash
composer install
composer lint
composer test
```

Las reglas de contribución están en [AGENTS.md](AGENTS.md).
