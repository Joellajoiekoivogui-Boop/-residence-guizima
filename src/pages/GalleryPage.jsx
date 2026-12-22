import Photo from '../components/Photo';
import { smallSizes } from '../lib/photo';
import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages, galleryCategories } from '../data/gallery';
import PageHero from '../components/PageHero';

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);

  const images = filter === 'all' ? galleryImages : galleryImages.filter((img) => img.category === filter);
  const open = index !== null;
  const count = images.length;
  const move = useCallback((step) => setIndex((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, move]);

  const navBtn = 'absolute z-10 w-12 h-12 rounded-full bg-white text-dark-900 shadow-lg flex items-center justify-center hover:bg-brand-50 transition-colors';

  return (
    <main>
      <PageHero image="/images/nabele/salon-lounge.jpg" title="La" accent="galerie" text="Le complexe en photos. Touchez une image pour l'agrandir." />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="tab-row mb-8 md:justify-center">
            {galleryCategories.map((cat) => (
              <button key={cat.id} onClick={() => setFilter(cat.id)} aria-pressed={filter === cat.id}
                className={`menu-tab ${filter === cat.id ? 'active' : ''}`}>
                {cat.label}
              </button>
            ))}
          </div>

          <div key={filter} className="gallery-in columns-2 lg:columns-3 gap-3 md:gap-4">
            {images.map((img, i) => (
              <button key={img.id} onClick={() => setIndex(i)} aria-label={`Agrandir : ${img.alt}`}
                className="block w-full mb-3 md:mb-4 frame img-zoom break-inside-avoid">
                <Photo sizes={smallSizes} src={img.src} alt={img.alt} className="w-full h-auto" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {open && (
        <div className="lightbox-overlay flex-col gap-4" role="dialog" aria-modal="true" aria-label={images[index].alt} onClick={() => setIndex(null)}>
          <button autoFocus className={`${navBtn} top-4 right-4`} onClick={() => setIndex(null)} aria-label="Fermer"><X className="w-6 h-6" /></button>
          <button className={`${navBtn} left-3 md:left-6 top-1/2 -translate-y-1/2`} onClick={(e) => { e.stopPropagation(); move(-1); }} aria-label="Photo précédente"><ChevronLeft className="w-6 h-6" /></button>
          <button className={`${navBtn} right-3 md:right-6 top-1/2 -translate-y-1/2`} onClick={(e) => { e.stopPropagation(); move(1); }} aria-label="Photo suivante"><ChevronRight className="w-6 h-6" /></button>
          <img src={images[index].src} alt={images[index].alt} onClick={(e) => e.stopPropagation()} />
          <p className="text-dark-700 px-4 text-center">{images[index].alt}</p>
        </div>
      )}
    </main>
  );
}
