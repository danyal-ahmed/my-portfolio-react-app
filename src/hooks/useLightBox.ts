import { useEffect } from "react"
import 'lightbox2/dist/css/lightbox.min.css';
import 'lightbox2/dist/js/lightbox.min.js';

declare const lightbox: any;

export const useLightbox = () => {
    useEffect(()=> {
        if(typeof lightbox !== 'undefined') {
            lightbox.init();

            lightbox.optins({
                resizeDuration: 200,
                wrapAround: true,
                showImageNumberLabel: true,
                albumLabel: 'Image %1 of %2'
            });
        
            return () => {
            // Lightbox doesn't typically need cleanup, but you can add if needed
            };
        }
    },[]);
};