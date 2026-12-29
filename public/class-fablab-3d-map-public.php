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
	 * Registra el script que sincroniza los bloques del mapa.
	 *
	 * @since    1.4.0
	 */
	public function register_scripts() {
		wp_register_script( $this->plugin_name, plugin_dir_url( __FILE__ ) . 'js/fablab-3d-map-public.js', array(), $this->version, true );
	}

	/**
	 * Registra los shortcodes del mapa.
	 *
	 * @since    1.0.0
	 */
	public function register_shortcode() {
		add_shortcode( 'fablab_mapa', array( $this, 'render_shortcode' ) );
		add_shortcode( 'fablab_plano', array( $this, 'render_plano' ) );
		add_shortcode( 'fablab_zona', array( $this, 'render_zona' ) );
		add_shortcode( 'fablab_zonas', array( $this, 'render_zonas' ) );
		add_shortcode( 'fablab_controles', array( $this, 'render_controles' ) );
		add_shortcode( 'fablab_selector', array( $this, 'render_selector' ) );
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
	 * Devuelve las zonas del laboratorio, leídas del mismo archivo que usa el visor.
	 *
	 * @since    1.3.0
	 * @return   array
	 */
	public static function get_zonas() {
		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Archivo local del plugin.
		$js    = (string) file_get_contents( __DIR__ . '/viewer/zonas.js' );
		$start = strpos( $js, '[' );
		$end   = strrpos( $js, ']' );
		$zonas = false === $start ? null : json_decode( substr( $js, $start, $end - $start + 1 ), true );

		return is_array( $zonas ) ? $zonas : array();
	}

	/**
	 * Devuelve el HTML del mapa completo. Atributos opcionales: altura (px) y tema.
	 *
	 * @since    1.0.0
	 * @param    array|string $atts    Atributos del shortcode.
	 * @return   string
	 */
	public function render_shortcode( $atts ) {
		return $this->render_viewer( $atts, 'fablab_mapa' );
	}

	/**
	 * Shortcode [fablab_plano]: solo el espacio 3D.
	 *
	 * @since    1.3.0
	 * @param    array|string $atts    Atributos del shortcode.
	 * @return   string
	 */
	public function render_plano( $atts ) {
		return $this->render_viewer( $atts, 'fablab_plano', '&vista=plano' );
	}

	/**
	 * Shortcode [fablab_zona id="..."]: el 3D enfocado en una zona, con su descripción.
	 *
	 * @since    1.3.0
	 * @param    array|string $atts    Atributos del shortcode.
	 * @return   string Vacío (comentario HTML) si la zona no existe.
	 */
	public function render_zona( $atts ) {
		$id = isset( $atts['id'] ) ? $atts['id'] : '';

		if ( ! in_array( $id, array_column( self::get_zonas(), 'slug' ), true ) ) {
			return '<!-- fablab_zona: id no válido -->';
		}

		return $this->render_viewer( $atts, 'fablab_zona', '&vista=zona&zona=' . $id );
	}

	/**
	 * Shortcode [fablab_zonas]: tarjetas de todas las zonas, sin 3D.
	 *
	 * @since    1.3.0
	 * @param    array|string $atts    Atributos del shortcode.
	 * @return   string
	 */
	public function render_zonas( $atts ) {
		$options = (array) get_option( 'fablab_3d_map_options', array() );
		$atts    = shortcode_atts( array( 'tema' => isset( $options['tema'] ) ? $options['tema'] : 'oscuro' ), $atts, 'fablab_zonas' );
		$cards   = '';

		wp_enqueue_style( $this->plugin_name );

		foreach ( self::get_zonas() as $zona ) {
			$cards .= sprintf(
				'<li class="fablab-zona" style="border-top-color:%1$s"><span class="fablab-zona__categoria">%2$s</span><h3>%3$s</h3><p class="fablab-zona__lugar">%4$s</p><p>%5$s</p></li>',
				esc_attr( $zona['color'] ),
				esc_html( $zona['category'] ),
				esc_html( $zona['name'] ),
				esc_html( $zona['location'] ),
				esc_html( $zona['desc'] )
			);
		}

		return '<ul class="fablab-zonas fablab-zonas--' . self::sanitize_tema( $atts['tema'] ) . '">' . $cards . '</ul>';
	}

	/**
	 * Shortcode [fablab_controles]: información de la zona y botones para moverse.
	 *
	 * @since    1.4.0
	 * @param    array|string $atts    Atributos del shortcode.
	 * @return   string
	 */
	public function render_controles( $atts ) {
		return $this->render_viewer( $atts, 'fablab_controles', '&vista=controles', 380 );
	}

	/**
	 * Shortcode [fablab_selector]: botones de las zonas del espacio.
	 *
	 * @since    1.4.0
	 * @param    array|string $atts    Atributos del shortcode.
	 * @return   string
	 */
	public function render_selector( $atts ) {
		return $this->render_viewer( $atts, 'fablab_selector', '&vista=selector', 170 );
	}

	/**
	 * Arma el iframe del visor.
	 *
	 * @since    1.3.0
	 * @param    array|string $atts         Atributos del shortcode.
	 * @param    string       $shortcode    Nombre del shortcode.
	 * @param    string       $query        Parámetros extra para el visor.
	 * @param    int          $fit          Altura inicial de un bloque que se ajusta a su contenido; 0 si no se ajusta.
	 * @return   string
	 */
	private function render_viewer( $atts, $shortcode, $query = '', $fit = 0 ) {
		$options = (array) get_option( 'fablab_3d_map_options', array() );
		$default = isset( $options['altura'] ) ? $options['altura'] : 640;
		$default = $fit ? $fit : $default;
		$adjust  = $fit && ! isset( $atts['altura'] );
		$corners = isset( $options['esquinas'] ) && ! $options['esquinas'] ? 'border-radius:0;' : '';
		$tema    = isset( $options['tema'] ) ? $options['tema'] : 'oscuro';
		$atts    = shortcode_atts(
			array(
				'altura' => $default,
				'tema'   => $tema,
			),
			$atts,
			$shortcode
		);
		$tema    = self::sanitize_tema( $atts['tema'] );
		$height  = max( $fit ? 120 : 320, absint( $atts['altura'] ) );

		wp_enqueue_style( $this->plugin_name );
		wp_enqueue_script( $this->plugin_name );

		return sprintf(
			'<iframe%6$s class="fablab-3d-map fablab-3d-map--%5$s" src="%1$s" title="%2$s" loading="lazy" allowfullscreen style="height:%3$dpx;%4$s"></iframe>',
			esc_url( plugin_dir_url( __FILE__ ) . 'viewer/mapa.html?ver=' . $this->version . '&tema=' . $tema . $query ),
			esc_attr__( 'Mapa 3D del laboratorio', 'fablab-3d-map' ),
			$height,
			$corners,
			$tema,
			$adjust ? ' data-ajustar' : ''
		);
	}
}
