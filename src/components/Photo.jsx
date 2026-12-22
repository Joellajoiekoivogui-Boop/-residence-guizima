import { photoSizes, photoWidths, variant } from '../lib/photo';

/* Photo du site : le téléphone reçoit une version légère (WebP), l'ordinateur une plus grande.
   Ces versions sont créées automatiquement à la construction du site (vite.config.js) ;
   il suffit de déposer un .jpg dans public/images. `sizes` : largeur occupée à l'écran. */
export default function Photo({ src, alt = '', sizes = photoSizes, ...props }) {
  const light = import.meta.env.PROD && /^\/images\/.+\.jpg$/.test(src);
  return (
    <img {...props} alt={alt} decoding="async" sizes={light ? sizes : undefined}
      srcSet={light ? photoWidths.map((w) => `${variant(src, w)} ${w}w`).join(', ') : undefined} src={src} />
  );
}
