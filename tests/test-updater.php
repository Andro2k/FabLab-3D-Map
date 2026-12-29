<?php
/**
 * Prueba del actualizador sin cargar WordPress.
 *
 * @package Fablab_3d_Map
 */

// phpcs:disable

define( 'MINUTE_IN_SECONDS', 60 );
define( 'HOUR_IN_SECONDS', 3600 );
function get_site_transient( $key ) { return false; }
function set_site_transient( $key, $value, $ttl ) {}
function is_wp_error( $thing ) { return false; }
function wp_remote_get( $url, $args ) { return $GLOBALS['body']; }
function wp_remote_retrieve_response_code( $response ) { return 200; }
function wp_remote_retrieve_body( $response ) { return $response; }

require dirname( __DIR__ ) . '/includes/class-fablab-3d-map-updater.php';

function release( $url ) {
	return json_encode( array( 'tag_name' => 'v2.0.0', 'assets' => array( array( 'name' => 'fablab-3d-map.zip', 'browser_download_url' => $url ) ) ) );
}

$updater = new Fablab_3d_Map_Updater( 'fablab-3d-map/fablab-3d-map.php', '1.1.0' );
$good    = 'https://github.com/Andro2k/FabLab-3D-Map/releases/download/v2.0.0/fablab-3d-map.zip';
$failed  = 0;

$GLOBALS['body'] = release( $good );
$result          = $updater->check_update( false, array(), 'fablab-3d-map/fablab-3d-map.php' );
$failed         += ( '2.0.0' === $result['version'] && $good === $result['package'] ) ? 0 : 1;
$failed         += false === $updater->check_update( false, array(), 'otro/otro.php' ) ? 0 : 1;

$GLOBALS['body'] = release( 'https://example.com/fablab-3d-map.zip' );
$failed         += false === $updater->check_update( false, array(), 'fablab-3d-map/fablab-3d-map.php' ) ? 0 : 1;

echo ( $failed ? 'FALLA ' : 'OK    ' ) . 'actualizador' . PHP_EOL;
exit( $failed ? 1 : 0 );
