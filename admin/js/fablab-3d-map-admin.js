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

	const aviso = document.getElementById( 'fablab-copiado' );

	function avisar( boton, copiado ) {
		aviso.textContent = copiado ? '¡Copiado!' : 'Presiona Ctrl+C para copiar.';
		if ( copiado ) {
			const icono = boton.querySelector( '.dashicons' );
			icono.classList.replace( 'dashicons-admin-page', 'dashicons-yes' );
			setTimeout( () => icono.classList.replace( 'dashicons-yes', 'dashicons-admin-page' ), 2000 );
		}
	}

	// navigator.clipboard solo existe en HTTPS o localhost.
	function copiarSinPortapapeles( boton, campo ) {
		campo.select();
		avisar( boton, document.execCommand( 'copy' ) );
	}

	document.querySelectorAll( '.fablab-copiar' ).forEach( ( boton ) => {
		const campo = boton.closest( 'tr' ).querySelector( 'input' );
		boton.addEventListener( 'click', () => {
			if ( navigator.clipboard && window.isSecureContext ) {
				navigator.clipboard.writeText( campo.value ).then(
					() => avisar( boton, true ),
					() => copiarSinPortapapeles( boton, campo )
				);
			} else {
				copiarSinPortapapeles( boton, campo );
			}
		} );
	} );
}() );
