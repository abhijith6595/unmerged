/* global mw, $ */
( function () {
  'use strict';
  $( function () {
    var revision = mw.config.get( 'wgRevisionId' );
    var dest = mw.config.get( 'wgUnmergedBridgeUrl' );
    if ( !revision || !dest || mw.config.get( 'wgAction' ) !== 'view' ) {
      return;
    }
    var source = new URL( mw.util.getUrl( mw.config.get( 'wgPageName' ), { oldid: revision } ), location.origin );
    var target = new URL( dest );
    if ( source.protocol !== 'https:' || target.protocol !== 'https:' ) {
      return;
    }
    target.hash = new URLSearchParams( { wiki: source.href } ).toString();
    var item = mw.util.addPortletLink( 'p-tb', target.href, 'Unmerged', 't-unmerged' );
    if ( item ) {
      $( item ).find( 'a' ).attr( { rel: 'noreferrer noopener', target: '_blank' } );
    }
  } );
}() );
