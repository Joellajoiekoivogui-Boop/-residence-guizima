import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';

export default function LoungePage() {
  useScrollAnimation();

  return (
    <main>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/nabele/salon-vip.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/50" />
        <div className="relative z-10 text-center px-4">
          <p className="text-brand-400 uppercase tracking-[0.3em] text-sm mb-3">Ambiance & Détente</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Lounge & Bar</h1>
          <div className="branden-line mt-4" />
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16 animate-on-scroll">
            <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Vos Soirées</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
              Des Salons aux Lumières du Soir
            </h2>
            <div className="branden-line" />
            <p className="text-dark-600 dark:text-dark-300 leading-relaxed mt-6">
              Bar éclairé, salons climatisés et terrasse couverte : choisissez votre coin pour partager un verre
              ou un repas entre amis.
            </p>
          </div>

          {/* Feature sections */}
          <div className="space-y-20">
            {[
              {
                title: "Le Bar", desc: "Un comptoir au cœur du salon, ses étagères lumineuses et une carte de bières, de jus, de vins et de liqueurs.",
                img: "/images/nabele/bar.jpg", reverse: false
              },
              {
                title: "Les Salons", desc: "Banquettes confortables, murs capitonnés et climatisation, avec vue sur la piscine depuis les baies vitrées.",
                img: "/images/nabele/salon-lounge.jpg", reverse: true
              },
              {
                title: "La Terrasse Couverte", desc: "Un grand espace ouvert et abrité, idéal pour se retrouver en groupe.",
                img: "/images/nabele/terrasse-lounge.jpg", reverse: false
              },
            ].map((item, i) => (
              <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${item.reverse ? 'lg:grid-flow-dense' : ''}`}>
                <div className={`animate-on-scroll ${item.reverse ? 'from-right lg:col-start-2' : 'from-left'}`}>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-4">{item.title}</h3>
                  <div className="branden-line-left" />
                  <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">{item.desc}</p>
                  <Link to="/contact" className="btn-outline-brand gap-2">En savoir plus <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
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
