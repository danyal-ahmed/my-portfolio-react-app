// Type definitions for lightbox2 2.x
// Project: https://github.com/lokesh/lightbox2
// Definitions by: Your Name <https://github.com/yourusername>

declare module 'lightbox2' {
    interface LightboxOptions {
        albumLabel ?: string;
        alwaysShowOnTouchDevices ?: boolean;
        showImageNumberLabel ?: boolean;
        wrapAround ?: boolean;
        disableScrolling ?: boolean;
        positionFromTop ?: number;
        resizeDuration ?: number;
        fadeDuration ?: number;
        maxWidth ?: number;
        maxHeight ?: number;
        fitImagesInViewport ?: boolean;
    }

    interface Lightbox {
        init()    : void;
        enable()  : void;
        disable() : void;
        options   : LightboxOptions;
    }

    const lightbox = lightbox;
    export default lightbox;
}