import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Ruler, Tag, Star, Search } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { rooms, roomTypes } from '../data/rooms';

export default function RoomsPage() {
  useScrollAnimation();
  const [filter, setFilter] = useState('all');
  const [maxPrice, setMaxPrice] = useState(700000);
  const [minCapacity, setMinCapacity] = useState(1);

  const filtered = rooms.filter(r => {
    if (filter !== 'all' && r.type !== filter) return false;
    if (r.price > maxPrice) return false;
    if (r.capacity < minCapacity) return false;
    return true;
  });

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/FB_IMG_1777385305453.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-brand-400 uppercase tracking-[0.3em] text-sm mb-3">Hébergement</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Nos Chambres</h1>
          <div className="branden-line mt-4" />
        </div>
      </section>

      {/* Filters + Rooms */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          {/* Filters */}
          <div className="animate-on-scroll mb-12 p-6 rounded-2xl bg-dark-50 dark:bg-dark-900">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-end">
              {/* Type filter */}
              <div className="flex-1">
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Type de chambre</label>
                <div className="flex flex-wrap gap-2">
                  {roomTypes.map(t => (
                    <button
                      key={t.value}
                      onClick={() => setFilter(t.value)}
                      className={`menu-tab ${filter === t.value ? 'active' : ''}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              {/* Price filter */}
              <div className="w-full lg:w-48">
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                  Prix max : {maxPrice.toLocaleString('fr-FR')} GNF
                </label>
                <input
                  type="range"
                  min="20000"
                  max="700000"
                  step="50000"
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-500"
                />
              </div>
              {/* Capacity filter */}
              <div className="w-full lg:w-40">
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                  Capacité min : {minCapacity}
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={minCapacity}
                  onChange={e => setMinCapacity(Number(e.target.value))}
                  className="w-full accent-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <p className="text-dark-500 dark:text-dark-400 text-sm mb-8">{filtered.length} chambre(s) trouvée(s)</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((room, i) => (
              <Link
                key={room.id}
                to={`/chambres/${room.slug}`}
                className="animate-on-scroll group rounded-2xl overflow-hidden bg-dark-50 dark:bg-dark-900 hover-lift"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute top-4 right-4 bg-brand-500 text-dark-950 px-3 py-1 rounded-full text-sm font-semibold">
                    {room.price.toLocaleString('fr-FR')} GNF / nuit
                  </div>
                  {room.featured && (
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1 bg-forest-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      <Star className="w-3 h-3 fill-current" strokeWidth={0} /> Populaire
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white mb-2 group-hover:text-brand-500 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-dark-500 dark:text-dark-400 text-sm mb-4 line-clamp-2">{room.description}</p>
                  <div className="flex items-center gap-3 text-xs text-dark-400 mb-4">
                    <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5" strokeWidth={1.75} /> {room.capacity} pers.</span>
                    <span className="inline-flex items-center gap-1.5"><Ruler className="w-3.5 h-3.5" strokeWidth={1.75} /> {room.size} m²</span>
                    <span className="inline-flex items-center gap-1.5 capitalize"><Tag className="w-3.5 h-3.5" strokeWidth={1.75} /> {room.type}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {room.amenities.slice(0, 3).map(a => (
                      <span key={a} className="text-xs px-2 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400">{a.replace(/^[^\p{L}]+/u, '')}</span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="text-xs px-2 py-1 rounded-full bg-dark-200 dark:bg-dark-700 text-dark-500 dark:text-dark-400">+{room.amenities.length - 3}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-12 h-12 mx-auto mb-4 text-dark-300" strokeWidth={1.5} />
              <p className="text-dark-500 dark:text-dark-400">Aucune chambre ne correspond à vos critères. Essayez d'ajuster les filtres.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
