/* Conecta los bloques del mapa de una misma página: zona elegida y altura. */
( function () {
	'use strict';

	const bloques = () => Array.from( document.querySelectorAll( 'iframe.fablab-3d-map' ) );
	const enviar = ( bloque, mensaje ) => bloque.contentWindow.postMessage( mensaje, new URL( bloque.src ).origin );
	let ultima = null;

	window.addEventListener( 'message', ( evento ) => {
		const origen = bloques().find( ( b ) => b.contentWindow === evento.source );
		const m = evento.data;
		if ( ! origen || ! m || evento.origin !== new URL( origen.src ).origin ) {
			return;
		}
		if ( m.fablab === 'zona' ) {
			ultima = m;
			bloques().filter( ( b ) => b !== origen ).forEach( ( b ) => enviar( b, m ) );
		} else if ( m.fablab === 'listo' && ultima ) {
			enviar( origen, ultima );
		} else if ( m.fablab === 'alto' && origen.hasAttribute( 'data-ajustar' ) && m.alto > 0 ) {
			origen.style.height = Math.min( m.alto, 1200 ) + 'px';
		}
	} );

	// Un bloque pudo cargar antes que este script: se le pide que avise su altura.
	bloques().forEach( ( b ) => enviar( b, { fablab: 'pedir' } ) );
}() );
