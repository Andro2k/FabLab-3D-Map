# AGENTS.md

Guía para agentes de IA y colaboradores de **FabLab Mapa 3D**, un plugin de WordPress que muestra el mapa 3D del laboratorio FabLab EPN.

## Objetivo

1. **Fase 1:** empaquetar el mapa HTML actual como plugin, insertable con el shortcode `[fablab_mapa]`.
2. **Fase 2:** hacer zonas y equipos editables desde el panel y servirlos al visor por la REST API.

No adelantes trabajo de la fase 2 sin que se pida.

## Estructura

Basada en el WordPress Plugin Boilerplate.

```
fablab-3d-map.php       # Cabecera del plugin y arranque
uninstall.php           # Limpieza al desinstalar
includes/               # Núcleo y registro de hooks
admin/                  # Panel de administración
public/                 # Shortcode, estilos y visor (public/viewer/)
languages/              # Traducciones
tests/                  # Pruebas
docs/                   # Documentación
.github/workflows/      # CI y releases
```

## Código

- Sigue los WordPress Coding Standards (PHPCS con `WordPress`).
- Usa el prefijo `fablab_3d_map_` y clases `Fablab_3d_Map_*`.
- Sanea toda entrada, escapa toda salida y verifica nonces y capacidades.
- Toda ruta REST declara `permission_callback`.
- Carga JS y CSS con `wp_enqueue_*`, solo en las páginas que usan el mapa.
- No uses URLs ni IPs fijas: usa `plugins_url()` y `rest_url()`.
- El mapa debe funcionar con ratón, teclado y pantalla táctil, sin bloquear el desplazamiento de la página en celular.
- Los textos visibles van en español y son traducibles (dominio `fablab-3d-map`).

## Comandos

Estos scripts deben existir en `composer.json`:

```bash
composer install
composer lint    # phpcs
composer test    # pruebas en tests/
```

Ejecútalos antes de dar una tarea por terminada. Si no puedes ejecutarlos, dilo.

## Git

- Nadie hace push directo a `main`; todo entra por pull request.
- Un agente **con acceso directo** al repositorio hace él mismo el commit y el push a su rama.
- Un agente **sin acceso directo** entrega únicamente archivos `.patch` (generados con `git format-patch`), que se aplican con `git am`.
- Ramas: `feat/…`, `fix/…`, `docs/…`.
- Commits con Conventional Commits.
- Todo agente de IA que participe en un commit se firma como coautor. Al final del mensaje, después de una línea en blanco, agrega su propio trailer:

  ```
  Co-authored-by: <nombre del agente> <correo oficial del agente>
  ```

  Ejemplo para Claude: `Co-authored-by: Claude <noreply@anthropic.com>`. No inventes correos ni firmes en nombre de otro agente; si no conoces tu correo oficial, pregunta.
- Nunca subas tokens, contraseñas ni archivos `.env`.

## GitHub Actions

**`ci.yml`**, en cada pull request y push a `main`:
- Instala dependencias con caché de Composer.
- Ejecuta `composer lint` y `composer test` en las versiones de PHP que soporte el plugin.

**`release.yml`**, al crear una etiqueta `v*`:
- Verifica que la etiqueta coincida con `Version` en la cabecera del plugin y `Stable tag` en `readme.txt`.
- Genera `fablab-3d-map.zip` sin `tests/`, `.github/` ni archivos de desarrollo.
- Publica un GitHub Release con ese zip.

Reglas:
- Declara `permissions` con el mínimo necesario.
- Fija las actions a una versión; las de terceros, a un SHA de commit.
- Los secretos van en GitHub Secrets.
- No se fusiona un PR con CI en rojo.
- No hay despliegue automático al sitio sin aprobación.

## Documentación

| Archivo | Contenido |
|---|---|
| `README.md` | Qué es, instalación, uso del shortcode y entorno local |
| `readme.txt` | Ficha en formato WordPress |
| `CHANGELOG.md` | Cambios por versión (formato Keep a Changelog) |
| `docs/arquitectura.md` | Componentes, flujo de datos y decisiones |
| `docs/guia-editor.md` | Cómo actualizar zonas y equipos sin programar (fase 2) |

- Se escribe en español.
- Un cambio de comportamiento actualiza su documentación en el mismo PR.
- Las funciones y hooks públicos llevan PHPDoc.
- No documentes funciones que todavía no existen.

## Registro de agentes

Antes de empezar, lee `docs/agentes.md` y usa tu alias. Al terminar cada tarea, agrega una fila a la bitácora con lo que hiciste, cómo lo verificaste y lo que queda pendiente.

## Definición de terminado

- [ ] Lint y pruebas pasan en CI.
- [ ] Probado en WordPress, en escritorio y celular.
- [ ] Documentación y `CHANGELOG.md` actualizados.
