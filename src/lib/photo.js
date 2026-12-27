export const photoWidths = [480, 800, 1200];
export const variant = (src, width, format) => src.replace(/\.jpg$/, `-${width}.${format}`);
export const srcSet = (src, format) => photoWidths.map((w) => `${variant(src, w, format)} ${w}w`).join(', ');

/* Sur téléphone, 60 % de la largeur suffit : ces écrans sont très denses. */
export const photoSizes = '(max-width: 767px) 60vw, 50vw';
export const posterSizes = '(max-width: 767px) 60vw, (max-width: 1440px) 576px, 40vw';
export const wideSizes = '(max-width: 767px) 60vw, (max-width: 1440px) 1152px, 80vw';
export const smallSizes = '(max-width: 767px) 33vw, (max-width: 1440px) 384px, 27vw';
