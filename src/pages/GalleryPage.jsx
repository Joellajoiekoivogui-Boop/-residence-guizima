import { useState } from 'react';
import { X } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { galleryImages, galleryCategories } from '../data/testimonials';

export default function GalleryPage() {
  useScrollAnimation();
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'all' ? galleryImages : galleryImages.filter(img => img.category === filter);

  return (
    <main>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-gold-400 uppercase tracking-[0.3em] text-sm mb-3">Découvrez</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Notre Galerie</h1>
          <div className="golden-line mt-4" />
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll">
            {galleryCategories.map(cat => (
              <button key={cat.id} onClick={() => setFilter(cat.id)}
                className={`menu-tab ${filter === cat.id ? 'active' : ''}`}>
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((img, i) => (
              <div key={img.id}
                className="animate-on-scroll cursor-pointer rounded-2xl overflow-hidden group relative h-72"
                style={{ animationDelay: `${i * 80}ms` }}
                onClick={() => setLightbox(img)}>
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-dark-950/0 group-hover:bg-dark-950/40 transition-all duration-300 flex items-end p-6">
                  <p className="text-white font-medium text-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {img.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-white hover:text-gold-400 transition-colors z-10" onClick={() => setLightbox(null)} aria-label="Fermer">
            <X className="w-8 h-8" strokeWidth={1.75} />
          </button>
          <img src={lightbox.src} alt={lightbox.alt} onClick={e => e.stopPropagation()} />
        </div>
      )}
    </main>
  );
}
