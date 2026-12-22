import { Link } from 'react-router-dom';
import {
  BedDouble, UtensilsCrossed, Waves, Martini, Users,
  Sun, Moon, Cake, PartyPopper, Wind, ArrowRight,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { rooms, formatPrice } from '../data/rooms';

export default function HomePage() {
  useScrollAnimation();

  return (
    <main>
      {/* ========== HERO ========== */}
      <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-[center_68%] bg-no-repeat"
          style={{ backgroundImage: "url('/images/nabele/piscine-nuit.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-brand-400 font-body text-sm md:text-base uppercase tracking-[0.3em] mb-4 animate-fade-in">
            Bienvenue au
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Complexe <span className="text-gradient-brand whitespace-nowrap">Nabele Plus</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Hôtel, restaurant, piscine et boîte américaine réunis en un seul lieu.
            Restaurant ouvert tous les jours de 12h à 4h.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/reservation" className="btn-brand gap-2 text-base sm:text-lg px-7 sm:px-10 py-3.5 sm:py-4">
              Réserver maintenant
              <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </Link>
            <Link to="/chambres" className="btn-outline-brand !text-white text-base sm:text-lg px-7 sm:px-10 py-3.5 sm:py-4">
              Découvrir nos chambres
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-brand-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* ========== SERVICES HIGHLIGHTS ========== */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Nos Services</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4">
              Tout sur Place
            </h2>
            <div className="branden-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BedDouble, title: "Hôtel", desc: "Des chambres colorées avec lit double", link: "/chambres" },
              { icon: UtensilsCrossed, title: "Restaurant", desc: "Poisson braisé, poulet, shawarma et foufou banane", link: "/restaurant" },
              { icon: Waves, title: "Piscine", desc: "Un bassin illuminé, de jour comme de nuit", link: "/piscine" },
              { icon: Martini, title: "Boîte & Lounge", desc: "Piste, bar et salons privés", link: "/lounge" },
            ].map((service, i) => (
              <Link
                key={service.title}
                to={service.link}
                className="animate-on-scroll group p-8 rounded-2xl bg-dark-50 dark:bg-dark-900 hover:bg-gradient-to-br hover:from-brand-500 hover:to-brand-600 transition-all duration-500 hover-lift"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 mb-4 rounded-xl bg-brand-500/10 group-hover:bg-dark-950/10 flex items-center justify-center transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-brand-500 group-hover:text-dark-950 transition-colors duration-300" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white group-hover:text-dark-950 mb-2 transition-colors">
                  {service.title}
                </h3>
                <p className="text-dark-500 dark:text-dark-400 group-hover:text-dark-800 text-sm transition-colors">
                  {service.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TARIFS PISCINE ========== */}
      <section className="section-padding bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12 animate-on-scroll">
            <p className="text-brand-400 uppercase tracking-[0.2em] text-sm font-medium mb-3">Piscine</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Tarifs Piscine</h2>
            <div className="branden-line" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto mb-10">
            {[
              { icon: Sun, label: "Piscine Journée", hours: "10h – 18h",  price: "50 000 FG" },
              { icon: Moon, label: "Bain de Nuit",    hours: "19h – 01h",  price: "75 000 FG" },
              { icon: Cake, label: "Anniversaire",    hours: "Sur réservation", price: "500 000 FG" },
              { icon: PartyPopper, label: "Cérémonie",       hours: "6h – 19h",   price: "700 000 FG" },
              { icon: Wind, label: "Chicha",          hours: "Disponible", price: "60 000 FG" },
            ].map((t, i) => (
              <div key={i} className="animate-on-scroll text-center p-5 rounded-2xl bg-dark-900 border border-dark-700 hover:border-brand-500/50 transition-colors" style={{ animationDelay: `${i * 80}ms` }}>
                <t.icon className="w-7 h-7 mx-auto mb-2 text-brand-500" strokeWidth={1.75} />
                <p className="font-display font-semibold text-white text-sm mb-1">{t.label}</p>
                <p className="text-dark-400 text-[11px] mb-2">{t.hours}</p>
                <p className="font-display text-lg font-bold text-brand-500">{t.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center animate-on-scroll">
            <Link to="/piscine" className="btn-outline-brand gap-2">Voir la piscine <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
        </div>
      </section>

      {/* ========== ABOUT PREVIEW ========== */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll from-left">
              <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">À propos</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
                L'Adresse de Vos Journées et de Vos Soirées
              </h2>
              <div className="branden-line-left" />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">
                Le Complexe Nabele Plus, de Massagui et Fils, réunit un hôtel, un restaurant, une boîte américaine
                et une piscine.
              </p>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-8">
                Venez pour un repas, un après-midi au bord de l'eau ou une soirée dans nos salons aux lumières colorées.
              </p>
              <Link to="/a-propos" className="btn-outline-brand gap-2">
                En savoir plus <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </div>
            <div className="animate-on-scroll from-right">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl img-zoom">
                  <img
                    src="/images/nabele/entree.jpg"
                    alt="Entrée du Complexe Nabele Plus avec son enseigne lumineuse"
                    className="w-full h-[500px] object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-4 left-4 sm:-bottom-6 sm:-left-6 bg-brand-500 text-dark-950 p-4 sm:p-6 rounded-2xl shadow-xl">
                  <p className="font-display text-2xl sm:text-3xl font-bold">12h – 4h</p>
                  <p className="text-xs sm:text-sm font-medium">Restaurant, 7j/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURED ROOMS ========== */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Hébergement</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4">
              Nos Chambres
            </h2>
            <div className="branden-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, i) => (
              <Link
                key={room.id}
                to={`/chambres/${room.slug}`}
                className="animate-on-scroll group rounded-2xl overflow-hidden bg-dark-50 dark:bg-dark-900 hover-lift"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-brand-500 text-dark-950 px-3 py-1 rounded-full text-sm font-semibold">
                    {formatPrice(room)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white mb-2 group-hover:text-brand-500 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-dark-500 dark:text-dark-400 text-sm mb-4 line-clamp-2">{room.description}</p>
                  <div className="flex items-center gap-4 text-xs text-dark-400">
                    <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5" strokeWidth={1.75} /> {room.capacity} pers.</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12 animate-on-scroll">
            <Link to="/chambres" className="btn-outline-brand gap-2">
              Voir toutes les chambres <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== BOÎTE & LOUNGE ========== */}
      <section className="section-padding bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="text-center mb-12 animate-on-scroll">
            <p className="text-brand-400 uppercase tracking-[0.2em] text-sm font-medium mb-3">Vos soirées</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">Boîte Américaine & Lounge</h2>
            <div className="brand-line" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {[
              { src: '/images/nabele/club-salle.jpg', label: 'La salle' },
              { src: '/images/nabele/bar-comptoir.jpg', label: 'Le bar' },
              { src: '/images/nabele/salon-labe.jpg', label: 'Les salons privés' },
            ].map((p, i) => (
              <Link key={p.src} to="/lounge" className="animate-on-scroll group relative h-72 rounded-2xl overflow-hidden" style={{ animationDelay: `${i * 100}ms` }}>
                <img src={p.src} alt={p.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <p className="absolute bottom-4 left-5 font-display text-xl font-semibold text-white">{p.label}</p>
              </Link>
            ))}
          </div>
          <div className="text-center animate-on-scroll">
            <Link to="/lounge" className="btn-outline-brand gap-2">Découvrir l'ambiance <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/nabele/piscine-facade.jpg')" }}
        />
        <div className="absolute inset-0 bg-dark-950/80" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-on-scroll">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">
            Prêt pour un Moment <span className="text-gradient-brand">Inoubliable</span>&nbsp;?
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Réservez dès maintenant : notre équipe vous attend.
          </p>
          <Link to="/reservation" className="btn-brand gap-2 text-lg px-12 py-4">
            Réserver maintenant
            <ArrowRight className="w-5 h-5" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </main>
  );
}
