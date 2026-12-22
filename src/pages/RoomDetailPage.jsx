import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Users, Check, DoorOpen, ArrowRight } from 'lucide-react';
import { rooms, formatPrice } from '../data/rooms';
import { useScrollAnimation } from '../hooks/useScroll';

export default function RoomDetailPage() {
  useScrollAnimation();
  const { slug } = useParams();
  const room = rooms.find(r => r.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (room) document.title = `${room.name} — Complexe Nabélé Plus`;
  }, [room]);

  if (!room) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
        <div className="text-center">
          <DoorOpen className="w-14 h-14 mx-auto mb-4 text-dark-300" strokeWidth={1.5} />
          <h1 className="font-display text-2xl font-bold text-dark-900 dark:text-white mb-4">Chambre introuvable</h1>
          <Link to="/chambres" className="btn-brand">Retour aux chambres</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20">
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-300 mb-8 animate-on-scroll">
            <Link to="/" className="hover:text-brand-500 transition-colors">Accueil</Link>
            <span>/</span>
            <Link to="/chambres" className="hover:text-brand-500 transition-colors">Chambres</Link>
            <span>/</span>
            <span className="text-brand-600 dark:text-brand-400">{room.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div className="animate-on-scroll from-left">
              <div className="rounded-xl overflow-hidden mb-4 img-zoom">
                <img src={room.images[activeImg]} alt={room.name} className="w-full aspect-[4/3] object-cover" />
              </div>
              {room.images.length > 1 && <div className="grid grid-cols-3 gap-3">
                {room.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`rounded-xl overflow-hidden h-24 border-2 transition-all ${i === activeImg ? 'border-brand-500 shadow-lg shadow-brand-500/20' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>}
            </div>

            {/* Details */}
            <div className="animate-on-scroll from-right">
              <h1 className="section-title mb-4">{room.name}</h1>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="font-display text-3xl font-bold text-brand-600 dark:text-brand-400">{formatPrice(room)}</span>
              </div>

              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-8">{room.description}</p>

              <p className="flex items-center gap-2 mb-8 text-dark-700 dark:text-dark-200">
                <Users className="w-5 h-5 text-brand-600 dark:text-brand-400" strokeWidth={1.75} /> {room.capacity} personnes
              </p>

              {/* Amenities */}
              <div className="mb-8">
                <h3 className="font-display text-lg font-semibold text-dark-900 dark:text-white mb-4">Équipements</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map(a => (
                    <div key={a} className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-300">
                      <Check className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" strokeWidth={2.25} />
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link to={`/reservation?chambre=${room.slug}`} className="btn-brand w-full gap-2 text-center text-lg">
                Réserver cette chambre
                <ArrowRight className="w-5 h-5" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
