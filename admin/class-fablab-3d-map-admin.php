<?php

/**
 * The admin-specific functionality of the plugin.
 *
 * @link       https://github.com/Andro2k
 * @since      1.0.0
 *
 * @package    Fablab_3d_Map
 * @subpackage Fablab_3d_Map/admin
 */

/**
 * The admin-specific functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the admin-specific stylesheet and JavaScript.
 *
 * @package    Fablab_3d_Map
 * @subpackage Fablab_3d_Map/admin
 * @author     Andro 2k <kirito100crack@gmail.com>
 */
class Fablab_3d_Map_Admin {

	/**
	 * The ID of this plugin.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $plugin_name    The ID of this plugin.
	 */
	private $plugin_name;

	/**
	 * The version of this plugin.
	 *
	 * @since    1.0.0
	 * @access   private
	 * @var      string    $version    The current version of this plugin.
	 */
	private $version;

	/**
	 * Initialize the class and set its properties.
	 *
	 * @since    1.0.0
	 * @param      string $plugin_name       The name of this plugin.
	 * @param      string $version    The version of this plugin.
	 */
	public function __construct( $plugin_name, $version ) {

		$this->plugin_name = $plugin_name;
		$this->version     = $version;
	}

	/**
	 * Carga los estilos solo en la pantalla del plugin.
	 *
	 * @since    1.0.0
	 * @param    string $hook    Pantalla actual.
	 */
	public function enqueue_styles( $hook ) {
		if ( 'toplevel_page_' . $this->plugin_name !== $hook ) {
			return;
		}
		$public = plugins_url( 'public/', __DIR__ );
		wp_enqueue_style( $this->plugin_name, $public . 'css/fablab-3d-map-public.css', array(), $this->version );
		wp_enqueue_style( $this->plugin_name . '-admin', plugin_dir_url( __FILE__ ) . 'css/fablab-3d-map-admin.css', array(), $this->version, 'all' );
	}

	/**
	 * Carga el script solo en la pantalla del plugin.
	 *
	 * @since    1.2.0
	 * @param    string $hook    Pantalla actual.
	 */
	public function enqueue_scripts( $hook ) {
		if ( 'toplevel_page_' . $this->plugin_name !== $hook ) {
			return;
		}
		wp_enqueue_script( $this->plugin_name, plugins_url( 'public/js/fablab-3d-map-public.js', __DIR__ ), array(), $this->version, true );
		wp_enqueue_script( $this->plugin_name . '-admin', plugin_dir_url( __FILE__ ) . 'js/fablab-3d-map-admin.js', array(), $this->version, true );
	}

	/**
	 * Agrega el menú "FabLab Mapa".
	 *
	 * @since    1.1.0
	 */
	public function add_menu() {
		add_menu_page( 'FabLab Mapa', 'FabLab Mapa', 'manage_options', $this->plugin_name, array( $this, 'render_page' ), 'dashicons-location-alt' );
	}

	/**
	 * Registra los ajustes del mapa.
	 *
	 * @since    1.1.0
	 */
	public function register_settings() {
		register_setting( 'fablab_3d_map', 'fablab_3d_map_options', array( 'sanitize_callback' => array( $this, 'sanitize_options' ) ) );
	}

	/**
	 * Sanea los ajustes antes de guardarlos.
	 *
	 * @since    1.1.0
	 * @param    mixed $input    Valores del formulario.
	 * @return   array
	 */
	public function sanitize_options( $input ) {
		$input = (array) $input;

		return array(
			'altura'   => min( 2000, max( 320, absint( isset( $input['altura'] ) ? $input['altura'] : 640 ) ) ),
			'esquinas' => empty( $input['esquinas'] ) ? 0 : 1,
			'tema'     => Fablab_3d_Map_Public::sanitize_tema( isset( $input['tema'] ) ? $input['tema'] : '' ),
		);
	}

	/**
	 * Muestra la pantalla del plugin.
	 *
	 * @since    1.1.0
	 */
	public function render_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		require plugin_dir_path( __FILE__ ) . 'partials/fablab-3d-map-admin-display.php';
	}
}
