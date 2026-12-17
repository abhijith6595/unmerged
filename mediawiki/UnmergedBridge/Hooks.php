<?php
class UnmergedBridgeHooks {
    public static function display( $out, $skin ) {
        $url = $out->getConfig()->get( 'UnmergedBridgeUrl' );
        if ( is_string( $url ) && strpos( $url, 'https://' ) === 0
            && $out->getUser()->isRegistered() && $out->getTitle()->isContentPage() ) {
            $out->addJsConfigVars( 'wgUnmergedBridgeUrl', $url );
            $out->addModules( 'ext.unmerged.bridge' );
        }
    }
}
