<?php
/**
 * Prueba del shortcode sin cargar WordPress.
 *
 * @package Fablab_3d_Map
 */

// phpcs:disable

function shortcode_atts( $pairs, $atts ) {
	return array_merge( $pairs, (array) $atts );
}
function get_option( $name, $fallback = false ) {
	return $fallback;
}
function absint( $value ) {
	return abs( (int) $value );
}
function wp_enqueue_style( $handle ) {}
function plugin_dir_url( $file ) {
	return 'https://example.test/plugin/public/';
}
function esc_url( $url ) {
	return $url;
}
function esc_attr__( $text ) {
	return $text;
}

require dirname( __DIR__ ) . '/public/class-fablab-3d-map-public.php';

$plugin = new Fablab_3d_Map_Public( 'fablab-3d-map', '1.0.0' );

$checks = array(
	'usa el visor'       => array( '', 'viewer/mapa.html?ver=1.0.0' ),
	'altura por defecto' => array( '', 'height:640px' ),
	'altura indicada'    => array( array( 'altura' => '800' ), 'height:800px' ),
	'altura mínima'      => array( array( 'altura' => 'abc' ), 'height:320px' ),
	'tema por defecto'   => array( '', 'tema=oscuro' ),
	'tema claro'         => array( array( 'tema' => 'claro' ), 'tema=claro' ),
	'tema automático'    => array( array( 'tema' => 'auto' ), 'tema=auto' ),
	'tema no válido'     => array( array( 'tema' => '"><x' ), 'tema=oscuro' ),
);

$failed = 0;
foreach ( $checks as $name => $check ) {
	$ok      = false !== strpos( $plugin->render_shortcode( $check[0] ), $check[1] );
	$failed += $ok ? 0 : 1;
	echo ( $ok ? 'OK    ' : 'FALLA ' ) . $name . PHP_EOL;
}

if ( ! file_exists( dirname( __DIR__ ) . '/public/viewer/mapa.html' ) ) {
	echo 'FALLA falta public/viewer/mapa.html' . PHP_EOL;
	++$failed;
}

exit( $failed ? 1 : 0 );
