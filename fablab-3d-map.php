<?php

/**
 * The plugin bootstrap file
 *
 * This file is read by WordPress to generate the plugin information in the plugin
 * admin area. This file also includes all of the dependencies used by the plugin,
 * registers the activation and deactivation functions, and defines a function
 * that starts the plugin.
 *
 * @link              https://github.com/Andro2k
 * @since             1.0.0
 * @package           Fablab_3d_Map
 *
 * @wordpress-plugin
 * Plugin Name:       FabLab 3D Map
 * Plugin URI:        https://github.com/Andro2k/FabLab-3D-Map
 * Description:       Un plugin para mostrar en 3D los laboratorios del Fablab EPN
 * Version:           1.3.0
 * Requires at least: 5.8
 * Requires PHP:      7.4
 * Update URI:        https://github.com/Andro2k/FabLab-3D-Map
 * Author:            Andro 2k
 * Author URI:        https://github.com/Andro2k/
 * License:           GPL-2.0+
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain:       fablab-3d-map
 * Domain Path:       /languages
 */

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
	die;
}

/**
 * Currently plugin version.
 * Start at version 1.0.0 and use SemVer - https://semver.org
 * Rename this for your plugin and update it as you release new versions.
 */
define( 'FABLAB_3D_MAP_VERSION', '1.3.0' );

/**
 * The code that runs during plugin activation.
 * This action is documented in includes/class-fablab-3d-map-activator.php
 */
function activate_fablab_3d_map() {
	require_once plugin_dir_path( __FILE__ ) . 'includes/class-fablab-3d-map-activator.php';
	Fablab_3d_Map_Activator::activate();
}

/**
 * The code that runs during plugin deactivation.
 * This action is documented in includes/class-fablab-3d-map-deactivator.php
 */
function deactivate_fablab_3d_map() {
	require_once plugin_dir_path( __FILE__ ) . 'includes/class-fablab-3d-map-deactivator.php';
	Fablab_3d_Map_Deactivator::deactivate();
}

register_activation_hook( __FILE__, 'activate_fablab_3d_map' );
register_deactivation_hook( __FILE__, 'deactivate_fablab_3d_map' );

/**
 * The core plugin class that is used to define internationalization,
 * admin-specific hooks, and public-facing site hooks.
 */
require plugin_dir_path( __FILE__ ) . 'includes/class-fablab-3d-map.php';

/**
 * Begins execution of the plugin.
 *
 * Since everything within the plugin is registered via hooks,
 * then kicking off the plugin from this point in the file does
 * not affect the page life cycle.
 *
 * @since    1.0.0
 */
function run_fablab_3d_map() {

	$plugin = new Fablab_3d_Map();
	$plugin->run();
}
run_fablab_3d_map();
