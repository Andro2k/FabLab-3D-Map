/* Botón para copiar el shortcode. */
( function () {
	'use strict';

	const boton = document.getElementById( 'fablab-copiar' );
	const campo = document.getElementById( 'fablab-shortcode' );
	const aviso = document.getElementById( 'fablab-copiado' );
	if ( ! boton || ! campo || ! aviso ) {
		return;
	}

	function avisar( copiado ) {
		aviso.textContent = copiado ? '¡Copiado!' : 'Presiona Ctrl+C para copiar.';
	}

	// navigator.clipboard solo existe en HTTPS o localhost.
	function copiarSinPortapapeles() {
		campo.select();
		avisar( document.execCommand( 'copy' ) );
	}

	boton.addEventListener( 'click', function () {
		if ( navigator.clipboard && window.isSecureContext ) {
			navigator.clipboard.writeText( campo.value ).then( () => avisar( true ), copiarSinPortapapeles );
		} else {
			copiarSinPortapapeles();
		}
	} );
}() );
