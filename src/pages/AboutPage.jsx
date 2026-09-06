import { Sparkles, Handshake, Globe2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';

export default function AboutPage() {
  useScrollAnimation();

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/pool-aerial.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-gold-400 uppercase tracking-[0.3em] text-sm mb-3">Notre Histoire</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">À Propos</h1>
          <div className="golden-line mt-4" />
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll from-left">
              <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Notre Vision</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
                L'Excellence au Service de Votre Confort
              </h2>
              <div className="golden-line-left" />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-4">
                Fondée avec la passion de l'hospitalité africaine, la Résidence Guizima incarne l'alliance parfaite entre 
                tradition et modernité. Notre mission est de créer un espace où chaque client se sent chez lui, 
                dans un cadre qui dépasse ses attentes.
              </p>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-4">
                Située au cœur de la Guinée, notre résidence bénéficie d'un emplacement privilégié, entourée de 
                jardins tropicaux et d'espaces naturels préservés. Chaque chambre, chaque espace commun a été 
                conçu avec une attention méticuleuse aux détails.
              </p>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                Notre équipe dévouée travaille chaque jour pour garantir que votre séjour soit une expérience 
                mémorable, de l'accueil chaleureux à votre départ.
              </p>
            </div>
            <div className="animate-on-scroll from-right">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden h-64 img-zoom">
                  <img src="/images/pool-aerial.jpg" alt="Extérieur" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 mt-8 img-zoom">
                  <img src="/images/lounge-area.jpg" alt="Espace détente" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 img-zoom">
                  <img src="/images/pool-view.jpg" alt="Piscine" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 mt-8 img-zoom">
                  <img src="/images/outdoor-seating.jpg" alt="Restaurant" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-gold-500 to-gold-600">
        <div className="container-custom mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10+", label: "Années d'expérience" },
              { number: "5000+", label: "Clients satisfaits" },
              { number: "50+", label: "Chambres & Suites" },
              { number: "4.8", label: "Note moyenne ★" },
            ].map((stat, i) => (
              <div key={i} className="animate-on-scroll" style={{ animationDelay: `${i * 100}ms` }}>
                <p className="font-display text-4xl md:text-5xl font-bold text-dark-950 mb-2">{stat.number}</p>
                <p className="text-dark-800 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Nos Valeurs</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">Ce Qui Nous Définit</h2>
            <div className="golden-line" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: "Excellence", desc: "Nous visons la perfection dans chaque détail, du service à la décoration." },
              { icon: Handshake, title: "Hospitalité", desc: "L'accueil chaleureux et personnalisé est au cœur de notre ADN." },
              { icon: Globe2, title: "Authenticité", desc: "Nous célébrons la culture guinéenne tout en offrant des standards internationaux." },
            ].map((value, i) => (
              <div key={i} className="animate-on-scroll text-center p-8 rounded-2xl bg-white dark:bg-dark-800" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gold-500/10 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-gold-500" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-dark-500 dark:text-dark-400 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
