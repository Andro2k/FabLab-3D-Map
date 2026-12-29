/* Vista previa del tema y botón para copiar el shortcode. */
( function () {
	'use strict';

	const tema = document.getElementById( 'fablab-tema' );
	const vista = document.getElementById( 'fablab-preview' );
	if ( tema && vista ) {
		tema.addEventListener( 'change', function () {
			const url = new URL( vista.src );
			url.searchParams.set( 'tema', tema.value );
			vista.src = url.toString();
		} );
	}

	const boton = document.getElementById( 'fablab-copiar' );
	const campo = document.getElementById( 'fablab-shortcode' );
	const aviso = document.getElementById( 'fablab-copiado' );
	if ( ! boton || ! campo || ! aviso ) {
		return;
	}

	function avisar( copiado ) {
		aviso.textContent = copiado ? '¡Copiado!' : 'Presiona Ctrl+C para copiar.';
		if ( copiado ) {
			const icono = boton.querySelector( '.dashicons' );
			icono.classList.replace( 'dashicons-admin-page', 'dashicons-yes' );
			setTimeout( () => icono.classList.replace( 'dashicons-yes', 'dashicons-admin-page' ), 2000 );
		}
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
