import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { Users, Ruler, Sparkles, Check, DoorOpen, ArrowRight } from 'lucide-react';
import { rooms } from '../data/rooms';
import { useScrollAnimation } from '../hooks/useScroll';

export default function RoomDetailPage() {
  useScrollAnimation();
  const { slug } = useParams();
  const room = rooms.find(r => r.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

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
          <div className="flex items-center gap-2 text-sm text-dark-400 mb-8 animate-on-scroll">
            <Link to="/" className="hover:text-brand-500 transition-colors">Accueil</Link>
            <span>/</span>
            <Link to="/chambres" className="hover:text-brand-500 transition-colors">Chambres</Link>
            <span>/</span>
            <span className="text-brand-500">{room.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div className="animate-on-scroll from-left">
              <div className="rounded-2xl overflow-hidden mb-4 img-zoom">
                <img src={room.images[activeImg]} alt={room.name} className="w-full h-[400px] object-cover" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {room.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`rounded-xl overflow-hidden h-24 border-2 transition-all ${i === activeImg ? 'border-brand-500 shadow-lg shadow-brand-500/20' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="animate-on-scroll from-right">
              <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-2">{room.type}</p>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">{room.name}</h1>
              <div className="branden-line-left" />

              <div className="flex items-baseline gap-2 mb-6">
                <span className="font-display text-3xl font-bold text-brand-500">{room.price.toLocaleString('fr-FR')}</span>
                <span className="text-dark-400">GNF / nuit</span>
              </div>

              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-8">{room.description}</p>

              <div className="flex gap-8 mb-8">
                <div className="flex flex-col items-center gap-1.5">
                  <Users className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                  <p className="text-xs text-dark-400">{room.capacity} pers.</p>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <Ruler className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                  <p className="text-xs text-dark-400">{room.size} m²</p>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <Sparkles className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                  <p className="text-xs text-dark-400">Premium</p>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-8">
                <h3 className="font-display text-lg font-semibold text-dark-900 dark:text-white mb-4">Équipements</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map(a => (
                    <div key={a} className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-300">
                      <Check className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={2.25} />
                      <span>{a.replace(/^[^\p{L}]+/u, '')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/reservation" className="btn-brand w-full gap-2 text-center text-lg">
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
