import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { rooms, formatPrice } from '../data/rooms';

export default function RoomsPage() {
  useScrollAnimation();
  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/nabele/chambre-turquoise.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-brand-400 uppercase tracking-[0.3em] text-sm mb-3">Hébergement</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Nos Chambres</h1>
          <div className="branden-line mt-4" />
        </div>
      </section>

      {/* Rooms */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, i) => (
              <Link
                key={room.id}
                to={`/chambres/${room.slug}`}
                className="animate-on-scroll group rounded-2xl overflow-hidden bg-dark-50 dark:bg-dark-900 hover-lift"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute top-4 right-4 bg-brand-500 text-dark-950 px-3 py-1 rounded-full text-sm font-semibold">
                    {formatPrice(room)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white mb-2 group-hover:text-brand-500 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-dark-500 dark:text-dark-400 text-sm mb-4 line-clamp-2">{room.description}</p>
                  <div className="flex items-center gap-3 text-xs text-dark-400 mb-4">
                    <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5" strokeWidth={1.75} /> {room.capacity} pers.</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {room.amenities.slice(0, 3).map(a => (
                      <span key={a} className="text-xs px-2 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400">{a}</span>
                    ))}
                    {room.amenities.length > 3 && (
                      <span className="text-xs px-2 py-1 rounded-full bg-dark-200 dark:bg-dark-700 text-dark-500 dark:text-dark-400">+{room.amenities.length - 3}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}
