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
?>
<div class="wrap">
	<h1><?php echo esc_html( get_admin_page_title() ); ?></h1>
	<?php settings_errors(); ?>

	<p><label for="fablab-shortcode">Pega este shortcode en cualquier página:</label></p>
	<p>
		<input type="text" id="fablab-shortcode" class="code" value="[fablab_mapa]" readonly>
		<button type="button" id="fablab-copiar" class="button"><span class="dashicons dashicons-admin-page" aria-hidden="true"></span> Copiar</button>
		<span id="fablab-copiado" role="status"></span>
	</p>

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

	<h2>Vista previa</h2>
	<iframe id="fablab-preview" class="fablab-3d-map-preview" title="Vista previa del mapa" loading="lazy" src="<?php echo esc_url( plugins_url( 'public/viewer/mapa.html?ver=' . $this->version . '&tema=' . $fablab_3d_map_theme, dirname( __DIR__ ) . '/fablab-3d-map.php' ) ); ?>"></iframe>
</div>
