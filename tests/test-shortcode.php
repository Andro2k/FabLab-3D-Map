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
function wp_enqueue_script( $handle ) {}
function plugin_dir_url( $file ) {
	return 'https://example.test/plugin/public/';
}
function esc_url( $url ) {
	return $url;
}
function esc_attr( $text ) {
	return $text;
}
function esc_html( $text ) {
	return $text;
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

$parts = array(
	'plano'               => array( $plugin->render_plano( '' ), 'vista=plano' ),
	'una zona'            => array( $plugin->render_zona( array( 'id' => 'pcs' ) ), 'vista=zona&zona=pcs' ),
	'zona no válida'      => array( $plugin->render_zona( array( 'id' => 'x' ) ), 'id no válido' ),
	'siete zonas'         => array( (string) substr_count( $plugin->render_zonas( '' ), '<li ' ), '7' ),
	'controles'           => array( $plugin->render_controles( '' ), 'vista=controles' ),
	'selector'            => array( $plugin->render_selector( '' ), 'vista=selector' ),
	'selector se ajusta'  => array( $plugin->render_selector( '' ), 'data-ajustar' ),
	'altura fija'         => array( $plugin->render_selector( array( 'altura' => '200' ) ), 'height:200px' ),
);

$viewer = file_get_contents( dirname( __DIR__ ) . '/public/viewer/mapa.html' );
foreach ( array( 'mapa.css', 'zonas.js', 'escena.js', 'pintor.js', 'mapa.js' ) as $asset ) {
	$parts[ 'versión de ' . $asset ] = array( $viewer, $asset . '?ver=1.4.0' );
}

$failed = 0;
foreach ( $parts as $name => $part ) {
	$ok      = false !== strpos( $part[0], $part[1] );
	$failed += $ok ? 0 : 1;
	echo ( $ok ? 'OK    ' : 'FALLA ' ) . $name . PHP_EOL;
}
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
