import photos from 'virtual:photos';
import { photoSizes, srcSet } from '../lib/photo';

/* Photo du site : le téléphone reçoit une version légère (AVIF, ou WebP s'il est ancien), l'ordinateur une plus grande.
   En attendant, une miniature floue occupe sa place exacte, visible tout de suite.
   Tout est créé automatiquement à la construction du site (vite.config.js) ;
   il suffit de déposer un .jpg dans public/images. `sizes` : largeur occupée à l'écran. */
export default function Photo({ src, alt = '', sizes = photoSizes, style, ...props }) {
  const photo = photos[src];
  if (!photo) return <img {...props} alt={alt} style={style} decoding="async" src={src} />;

  const [width, height, mini] = photo;
  const light = import.meta.env.PROD;
  return (
    <picture className="contents">
      {light && <source type="image/avif" srcSet={srcSet(src, 'avif')} sizes={sizes} />}
      <img {...props} alt={alt} width={width} height={height} decoding="async"
        style={{ background: `url(data:image/webp;base64,${mini}) ${style?.objectPosition ?? 'center'} / cover`, ...style }}
        sizes={light ? sizes : undefined} srcSet={light ? srcSet(src, 'webp') : undefined} src={src} />
    </picture>
  );
}
