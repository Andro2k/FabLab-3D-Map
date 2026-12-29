<?php

/**
 * The public-facing functionality of the plugin.
 *
 * @link       https://github.com/Andro2k
 * @since      1.0.0
 *
 * @package    Fablab_3d_Map
 * @subpackage Fablab_3d_Map/public
 */

/**
 * The public-facing functionality of the plugin.
 *
 * Defines the plugin name, version, and two examples hooks for how to
 * enqueue the public-facing stylesheet and JavaScript.
 *
 * @package    Fablab_3d_Map
 * @subpackage Fablab_3d_Map/public
 * @author     Andro 2k <kirito100crack@gmail.com>
 */
class Fablab_3d_Map_Public {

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
	 * @param      string $plugin_name       The name of the plugin.
	 * @param      string $version    The version of this plugin.
	 */
	public function __construct( $plugin_name, $version ) {

		$this->plugin_name = $plugin_name;
		$this->version     = $version;
	}

	/**
	 * Registra los estilos; se cargan solo cuando se usa el shortcode.
	 *
	 * @since    1.0.0
	 */
	public function register_styles() {
		wp_register_style( $this->plugin_name, plugin_dir_url( __FILE__ ) . 'css/fablab-3d-map-public.css', array(), $this->version, 'all' );
	}

	/**
	 * Registra el shortcode [fablab_mapa].
	 *
	 * @since    1.0.0
	 */
	public function register_shortcode() {
		add_shortcode( 'fablab_mapa', array( $this, 'render_shortcode' ) );
	}

	/**
	 * Devuelve un tema válido: oscuro, claro o auto.
	 *
	 * @since    1.2.0
	 * @param    mixed $tema    Valor recibido.
	 * @return   string
	 */
	public static function sanitize_tema( $tema ) {
		return in_array( $tema, array( 'claro', 'auto' ), true ) ? $tema : 'oscuro';
	}

	/**
	 * Devuelve el HTML del mapa. Atributos opcionales: altura (px) y tema.
	 *
	 * @since    1.0.0
	 * @param    array|string $atts    Atributos del shortcode.
	 * @return   string
	 */
	public function render_shortcode( $atts ) {
		$options = (array) get_option( 'fablab_3d_map_options', array() );
		$default = isset( $options['altura'] ) ? $options['altura'] : 640;
		$corners = isset( $options['esquinas'] ) && ! $options['esquinas'] ? 'border-radius:0;' : '';
		$tema    = isset( $options['tema'] ) ? $options['tema'] : 'oscuro';
		$atts    = shortcode_atts(
			array(
				'altura' => $default,
				'tema'   => $tema,
			),
			$atts,
			'fablab_mapa'
		);
		$tema    = self::sanitize_tema( $atts['tema'] );
		$height  = max( 320, absint( $atts['altura'] ) );

		wp_enqueue_style( $this->plugin_name );

		return sprintf(
			'<iframe class="fablab-3d-map fablab-3d-map--%5$s" src="%1$s" title="%2$s" loading="lazy" allowfullscreen style="height:%3$dpx;%4$s"></iframe>',
			esc_url( plugin_dir_url( __FILE__ ) . 'viewer/mapa.html?ver=' . $this->version . '&tema=' . $tema ),
			esc_attr__( 'Mapa 3D del laboratorio', 'fablab-3d-map' ),
			$height,
			$corners,
			$tema
		);
	}
}
