<?php
/**
 * Actualizaciones desde los Releases de GitHub.
 *
 * @link       https://github.com/Andro2k
 * @since      1.1.0
 *
 * @package    Fablab_3d_Map
 */

/**
 * Consulta el último Release y lo ofrece como actualización de WordPress.
 */
class Fablab_3d_Map_Updater {

	const REPO  = 'https://github.com/Andro2k/FabLab-3D-Map';
	const API   = 'https://api.github.com/repos/Andro2k/FabLab-3D-Map/releases/latest';
	const CACHE = 'fablab_3d_map_release';

	/**
	 * Ruta relativa del archivo principal del plugin.
	 *
	 * @var string
	 */
	private $basename;

	/**
	 * Versión instalada.
	 *
	 * @var string
	 */
	private $version;

	/**
	 * Constructor.
	 *
	 * @param string $basename    Ruta relativa del archivo principal.
	 * @param string $version     Versión instalada.
	 */
	public function __construct( $basename, $version ) {
		$this->basename = $basename;
		$this->version  = $version;
	}

	/**
	 * Devuelve el último Release, con caché.
	 *
	 * @return array Con 'version' y 'package', o con 'error'.
	 */
	public function get_release() {
		$cached = get_site_transient( self::CACHE );
		if ( is_array( $cached ) ) {
			return $cached;
		}

		$release  = array( 'error' => 'No se pudo consultar GitHub.' );
		$response = wp_remote_get( self::API, array( 'headers' => array( 'Accept' => 'application/vnd.github+json' ) ) );

		if ( ! is_wp_error( $response ) && 200 === wp_remote_retrieve_response_code( $response ) ) {
			$data    = json_decode( wp_remote_retrieve_body( $response ), true );
			$release = array( 'error' => 'El último Release no incluye fablab-3d-map.zip.' );
			$assets  = isset( $data['assets'] ) ? (array) $data['assets'] : array();

			foreach ( $assets as $asset ) {
				$url = isset( $asset['browser_download_url'] ) ? $asset['browser_download_url'] : '';
				if ( 'fablab-3d-map.zip' === $asset['name'] && 0 === strpos( $url, self::REPO . '/releases/download/' ) ) {
					$release = array(
						'version' => ltrim( $data['tag_name'], 'v' ),
						'package' => $url,
					);
				}
			}
		}

		set_site_transient( self::CACHE, $release, isset( $release['error'] ) ? 15 * MINUTE_IN_SECONDS : 6 * HOUR_IN_SECONDS );

		return $release;
	}

	/**
	 * Filtro update_plugins_github.com.
	 *
	 * @param array|false $update         Actualización propuesta.
	 * @param array       $plugin_data    Cabeceras del plugin.
	 * @param string      $plugin_file    Plugin consultado.
	 * @return array|false
	 */
	public function check_update( $update, $plugin_data, $plugin_file ) {
		if ( $plugin_file !== $this->basename ) {
			return $update;
		}

		$release = $this->get_release();
		if ( isset( $release['error'] ) ) {
			return $update;
		}

		return array(
			'id'      => self::REPO,
			'slug'    => 'fablab-3d-map',
			'version' => $release['version'],
			'url'     => self::REPO,
			'package' => $release['package'],
		);
	}

	/**
	 * Botón "Comprobar actualizaciones".
	 */
	public function check_now() {
		if ( ! current_user_can( 'update_plugins' ) ) {
			wp_die( 'No tienes permiso para comprobar actualizaciones.' );
		}
		check_admin_referer( 'fablab_3d_map_check' );

		delete_site_transient( self::CACHE );
		delete_site_transient( 'update_plugins' );
		wp_update_plugins();

		wp_safe_redirect( admin_url( 'admin.php?page=fablab-3d-map' ) );
		exit;
	}

	/**
	 * Sección de actualizaciones de la pantalla del plugin.
	 */
	public function render_section() {
		if ( ! current_user_can( 'update_plugins' ) ) {
			return;
		}
		$release = $this->get_release();

		echo '<h2>Actualizaciones</h2>';
		echo '<p>Versión instalada: <strong>' . esc_html( $this->version ) . '</strong></p>';

		if ( isset( $release['error'] ) ) {
			echo '<p>' . esc_html( $release['error'] ) . '</p>';
		} elseif ( version_compare( $release['version'], $this->version, '>' ) ) {
			echo '<p>Hay una versión nueva: <strong>' . esc_html( $release['version'] ) . '</strong>. ';
			echo '<a href="' . esc_url( admin_url( 'plugins.php' ) ) . '">Actualizar desde Plugins</a></p>';
		} else {
			echo '<p>Tienes la última versión.</p>';
		}

		echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '">';
		echo '<input type="hidden" name="action" value="fablab_3d_map_check">';
		wp_nonce_field( 'fablab_3d_map_check' );
		echo '<button type="submit" class="button"><span class="dashicons dashicons-update" aria-hidden="true"></span> Comprobar actualizaciones</button>';
		echo '</form>';
	}
}
