<?php
/**
 * Pantalla "FabLab Mapa".
 *
 * @link       https://github.com/Andro2k
 * @since      1.1.0
 *
 * @package    Fablab_3d_Map
 */

defined( 'WPINC' ) || die;

$fablab_3d_map_options = (array) get_option( 'fablab_3d_map_options', array() );
$fablab_3d_map_height  = isset( $fablab_3d_map_options['altura'] ) ? $fablab_3d_map_options['altura'] : 640;
$fablab_3d_map_corners = isset( $fablab_3d_map_options['esquinas'] ) ? $fablab_3d_map_options['esquinas'] : 1;
$fablab_3d_map_theme   = Fablab_3d_Map_Public::sanitize_tema( isset( $fablab_3d_map_options['tema'] ) ? $fablab_3d_map_options['tema'] : '' );
$fablab_3d_map_codes   = array(
	'fablab_mapa'      => array( __( 'Mapa completo', 'fablab-3d-map' ), ' altura="560"' ),
	'fablab_plano'     => array( __( 'Solo el espacio 3D', 'fablab-3d-map' ), ' altura="420"' ),
	'fablab_controles' => array( __( 'Controles e información de la zona', 'fablab-3d-map' ), '' ),
	'fablab_selector'  => array( __( 'Zonas del espacio', 'fablab-3d-map' ), '' ),
	'fablab_zonas'     => array( __( 'Tarjetas de las zonas', 'fablab-3d-map' ), '' ),
);
?>
<div class="wrap">
	<h1><?php echo esc_html( get_admin_page_title() ); ?></h1>
	<?php settings_errors(); ?>

	<h2>Shortcodes</h2>
	<p>Pega en cada página solo la parte que necesites. Los bloques de una misma página se mueven juntos. <span id="fablab-copiado" role="status"></span></p>
	<?php foreach ( $fablab_3d_map_codes as $fablab_3d_map_tag => $fablab_3d_map_item ) : ?>
		<div class="card fablab-3d-map-card">
			<h3><?php echo esc_html( $fablab_3d_map_item[0] ); ?></h3>
			<p class="fablab-3d-map-code">
				<input type="text" class="code regular-text" value="<?php echo esc_attr( '[' . $fablab_3d_map_tag . ']' ); ?>" aria-label="<?php echo esc_attr( $fablab_3d_map_item[0] ); ?>" readonly>
				<button type="button" class="button fablab-copiar"><span class="dashicons dashicons-admin-page" aria-hidden="true"></span> Copiar</button>
			</p>
			<?php echo do_shortcode( '[' . $fablab_3d_map_tag . $fablab_3d_map_item[1] . ']' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- El shortcode ya escapa su salida. ?>
		</div>
	<?php endforeach; ?>

	<h2>Ajustes</h2>
	<form method="post" action="options.php">
		<?php settings_fields( 'fablab_3d_map' ); ?>
		<table class="form-table" role="presentation">
			<tr>
				<th scope="row"><label for="fablab-altura">Altura (px)</label></th>
				<td><input type="number" id="fablab-altura" name="fablab_3d_map_options[altura]" min="320" max="2000" value="<?php echo esc_attr( $fablab_3d_map_height ); ?>"></td>
			</tr>
			<tr>
				<th scope="row">Apariencia</th>
				<td><label><input type="checkbox" name="fablab_3d_map_options[esquinas]" value="1" <?php checked( $fablab_3d_map_corners, 1 ); ?>> Esquinas redondeadas</label></td>
			</tr>
			<tr>
				<th scope="row"><label for="fablab-tema">Tema del mapa</label></th>
				<td>
					<select id="fablab-tema" name="fablab_3d_map_options[tema]">
						<option value="oscuro" <?php selected( $fablab_3d_map_theme, 'oscuro' ); ?>>Oscuro</option>
						<option value="claro" <?php selected( $fablab_3d_map_theme, 'claro' ); ?>>Claro</option>
						<option value="auto" <?php selected( $fablab_3d_map_theme, 'auto' ); ?>>Automático (según el dispositivo)</option>
					</select>
				</td>
			</tr>
		</table>
		<p class="submit"><button type="submit" class="button button-primary"><span class="dashicons dashicons-saved" aria-hidden="true"></span> Guardar cambios</button></p>
	</form>

	<?php do_action( 'fablab_3d_map_admin_updates' ); ?>
</div>
