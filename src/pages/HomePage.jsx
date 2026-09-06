import { Link } from 'react-router-dom';
import {
  BedDouble, UtensilsCrossed, Waves, Trees, Star, Users, Ruler,
  Sun, Moon, Cake, PartyPopper, Wind, ArrowRight,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { rooms } from '../data/rooms';
import { testimonials } from '../data/testimonials';

export default function HomePage() {
  useScrollAnimation();

  const featuredRooms = rooms.filter(r => r.featured);

  return (
    <main>
      {/* ========== HERO ========== */}
      <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-[center_35%] bg-no-repeat"
          style={{ backgroundImage: "url('/images/FB_IMG_1777395358825.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-gold-400 font-body text-sm md:text-base uppercase tracking-[0.3em] mb-4 animate-fade-in">
            Bienvenue à la
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Résidence <span className="text-gradient-gold">Guizima</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Votre Residence de luxe et de sérénité au cœur de la Guinée.
            Vivez une expérience inoubliable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/reservation" className="btn-gold gap-2 text-base sm:text-lg px-7 sm:px-10 py-3.5 sm:py-4">
              Réserver maintenant
              <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </Link>
            <Link to="/chambres" className="btn-outline-gold text-base sm:text-lg px-7 sm:px-10 py-3.5 sm:py-4">
              Découvrir nos chambres
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-gold-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* ========== SERVICES HIGHLIGHTS ========== */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Nos Services</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4">
              Une Expérience d'Exception
            </h2>
            <div className="golden-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BedDouble, title: "Chambres Luxe", desc: "Des suites élégantes avec tout le confort moderne", link: "/chambres" },
              { icon: UtensilsCrossed, title: "Restaurant", desc: "Cuisine gastronomique africaine et internationale", link: "/restaurant" },
              { icon: Waves, title: "Piscine", desc: "Détendez-vous au bord de notre piscine cristalline", link: "/piscine" },
              { icon: Trees, title: "Espace Plein Air", desc: "Jardins tropicaux et espaces de détente naturels", link: "/espace-plein-air" },
            ].map((service, i) => (
              <Link
                key={service.title}
                to={service.link}
                className="animate-on-scroll group p-8 rounded-2xl bg-dark-50 dark:bg-dark-900 hover:bg-gradient-to-br hover:from-gold-500 hover:to-gold-600 transition-all duration-500 hover-lift"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 mb-4 rounded-xl bg-gold-500/10 group-hover:bg-dark-950/10 flex items-center justify-center transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-gold-500 group-hover:text-dark-950 transition-colors duration-300" strokeWidth={1.75} />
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
            <p className="text-gold-400 uppercase tracking-[0.2em] text-sm font-medium mb-3">Piscine</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Tarifs Piscine</h2>
            <div className="golden-line" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto mb-10">
            {[
              { icon: Sun, label: "Piscine Journée", hours: "10h – 18h",  price: "50 000 FG" },
              { icon: Moon, label: "Bain de Nuit",    hours: "19h – 01h",  price: "75 000 FG" },
              { icon: Cake, label: "Anniversaire",    hours: "Sur réservation", price: "500 000 FG" },
              { icon: PartyPopper, label: "Cérémonie",       hours: "6h – 19h",   price: "700 000 FG" },
              { icon: Wind, label: "Chicha",          hours: "Disponible", price: "60 000 FG" },
            ].map((t, i) => (
              <div key={i} className="animate-on-scroll text-center p-5 rounded-2xl bg-dark-900 border border-dark-700 hover:border-gold-500/50 transition-colors" style={{ animationDelay: `${i * 80}ms` }}>
                <t.icon className="w-7 h-7 mx-auto mb-2 text-gold-500" strokeWidth={1.75} />
                <p className="font-display font-semibold text-white text-sm mb-1">{t.label}</p>
                <p className="text-dark-400 text-[11px] mb-2">{t.hours}</p>
                <p className="font-display text-lg font-bold text-gold-500">{t.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center animate-on-scroll">
            <Link to="/piscine" className="btn-outline-gold gap-2">Voir la piscine <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
        </div>
      </section>

      {/* ========== ABOUT PREVIEW ========== */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll from-left">
              <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">À propos</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
                Un Refuge de Luxe au Cœur de la Guinée
              </h2>
              <div className="golden-line-left" />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">
                La Résidence Guizima est bien plus qu'un hôtel — c'est une destination. Nichée dans un cadre tropical enchanteur,
                notre résidence offre une fusion parfaite entre le luxe moderne et l'hospitalité chaleureuse africaine.
              </p>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-8">
                Chaque détail a été pensé pour créer des moments mémorables : de nos chambres raffinées à notre cuisine
                gastronomique, en passant par notre piscine scintillante et nos jardins luxuriants.
              </p>
              <Link to="/a-propos" className="btn-outline-gold gap-2">
                En savoir plus <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </div>
            <div className="animate-on-scroll from-right">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl img-zoom">
                  <img
                    src="/images/garden-patio.jpg"
                    alt="Hall de la Résidence Guizima"
                    className="w-full h-[500px] object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-4 left-4 sm:-bottom-6 sm:-left-6 bg-gold-500 text-dark-950 p-4 sm:p-6 rounded-2xl shadow-xl">
                  <p className="font-display text-2xl sm:text-3xl font-bold">10+</p>
                  <p className="text-xs sm:text-sm font-medium">Années d'excellence</p>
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
            <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Hébergement</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4">
              Nos Chambres d'Exception
            </h2>
            <div className="golden-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, i) => (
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
                  <div className="absolute top-4 right-4 bg-gold-500 text-dark-950 px-3 py-1 rounded-full text-sm font-semibold">
                    {room.price.toLocaleString()} GNF
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white mb-2 group-hover:text-gold-500 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-dark-500 dark:text-dark-400 text-sm mb-4 line-clamp-2">{room.description}</p>
                  <div className="flex items-center gap-4 text-xs text-dark-400">
                    <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5" strokeWidth={1.75} /> {room.capacity} pers.</span>
                    <span className="inline-flex items-center gap-1.5"><Ruler className="w-3.5 h-3.5" strokeWidth={1.75} /> {room.size} m²</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12 animate-on-scroll">
            <Link to="/chambres" className="btn-outline-gold gap-2">
              Voir toutes les chambres <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Témoignages</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4">
              Ce Que Disent Nos Clients
            </h2>
            <div className="golden-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((t, i) => (
              <div
                key={t.id}
                className="animate-on-scroll p-8 rounded-2xl bg-white dark:bg-dark-800 shadow-sm hover-lift"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-4 h-4 ${j < t.rating ? 'text-gold-400 fill-gold-400' : 'text-dark-300 fill-dark-300'}`} strokeWidth={1.5} />
                  ))}
                </div>
                <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-950 font-semibold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-dark-900 dark:text-white text-sm">{t.name}</p>
                    <p className="text-dark-400 text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/pool-view.jpg')" }}
        />
        <div className="absolute inset-0 bg-dark-950/80" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-on-scroll">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6">
            Prêt pour un Séjour <span className="text-gradient-gold">Inoubliable</span> ?
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Réservez dès maintenant et profitez de nos offres exclusives. Votre oasis de luxe vous attend.
          </p>
          <Link to="/reservation" className="btn-gold gap-2 text-lg px-12 py-4">
            Réserver maintenant
            <ArrowRight className="w-5 h-5" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </main>
  );
}
