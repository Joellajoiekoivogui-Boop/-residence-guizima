import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';

export default function OutdoorPage() {
  useScrollAnimation();

  return (
    <main>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/lounge-area.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/50" />
        <div className="relative z-10 text-center px-4">
          <p className="text-gold-400 uppercase tracking-[0.3em] text-sm mb-3">Nature & Sérénité</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Espace Plein Air</h1>
          <div className="golden-line mt-4" />
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll">
            <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Évasion Naturelle</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
              Reconnectez-vous avec la Nature
            </h2>
            <div className="golden-line" />
            <p className="text-dark-600 dark:text-dark-300 leading-relaxed mt-6">
              Nos espaces extérieurs sont conçus pour vous offrir une immersion totale dans un environnement 
              tropical luxuriant. Jardins paysagers, terrasses ombragées et espaces de détente en plein air 
              vous attendent pour des moments de pure sérénité.
            </p>
          </div>

          {/* Feature sections */}
          <div className="space-y-20">
            {[
              {
                title: "Jardins Tropicaux", desc: "Promenez-vous dans nos jardins luxuriants, parsemés de plantes tropicales et de fleurs exotiques. Un véritable écrin de verdure pour des promenades ressourçantes.",
                img: "/images/garden-patio.jpg", reverse: false
              },
              {
                title: "Terrasse Panoramique", desc: "Notre terrasse offre une vue imprenable sur les environs. Idéale pour un petit-déjeuner en plein air ou un cocktail au coucher du soleil.",
                img: "/images/outdoor-seating.jpg", reverse: true
              },
              {
                title: "Espace Événementiel", desc: "Un cadre enchanteur pour vos événements en plein air : mariages, séminaires, fêtes privées. Notre équipe vous accompagne dans l'organisation.",
                img: "/images/lounge-area.jpg", reverse: false
              },
            ].map((item, i) => (
              <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${item.reverse ? 'lg:grid-flow-dense' : ''}`}>
                <div className={`animate-on-scroll ${item.reverse ? 'from-right lg:col-start-2' : 'from-left'}`}>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-4">{item.title}</h3>
                  <div className="golden-line-left" />
                  <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">{item.desc}</p>
                  <Link to="/contact" className="btn-outline-gold gap-2">En savoir plus <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
                </div>
                <div className={`animate-on-scroll ${item.reverse ? 'from-left lg:col-start-1' : 'from-right'}`}>
                  <div className="rounded-2xl overflow-hidden shadow-2xl img-zoom">
                    <img src={item.img} alt={item.title} className="w-full h-[240px] sm:h-[340px] md:h-[400px] object-cover" loading="lazy" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
