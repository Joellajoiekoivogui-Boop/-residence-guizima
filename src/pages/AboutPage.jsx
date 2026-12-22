import { Sparkles, Handshake, Globe2 } from 'lucide-react';
import { site } from '../data/site';
import { useScrollAnimation } from '../hooks/useScroll';

export default function AboutPage() {
  useScrollAnimation();

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/nabele/entree.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-brand-400 uppercase tracking-[0.3em] text-sm mb-3">Notre Histoire</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">À Propos</h1>
          <div className="branden-line mt-4" />
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll from-left">
              <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Notre Vision</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
                Tout le Complexe, un Seul Lieu
              </h2>
              <div className="branden-line-left" />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-4">
                Le Complexe Nabele Plus, de Massagui et Fils, réunit au même endroit un hôtel, un restaurant,
                une boîte américaine et une piscine.</p>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-4">
                Le soir, les lumières prennent le relais : bassin illuminé, salons capitonnés, bar et terrasse couverte
                composent une ambiance lounge colorée, au bord de l'eau.</p>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-4">
                Pour un repas, une soirée entre amis, un anniversaire ou une nuit sur place, notre équipe vous accueille.
              </p>
            </div>
            <div className="animate-on-scroll from-right">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden h-64 img-zoom">
                  <img src="/images/nabele/piscine-nuit.jpg" alt="Piscine de nuit" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 mt-8 img-zoom">
                  <img src="/images/nabele/salon-vip.jpg" alt="Salon capitonné" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 img-zoom">
                  <img src="/images/nabele/club-piste.jpg" alt="Boîte américaine" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 mt-8 img-zoom">
                  <img src="/images/nabele/terrasse-lounge.jpg" alt="Terrasse couverte" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-brand-500 to-brand-600">
        <div className="container-custom mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "7j/7", label: "Restaurant ouvert" },
              { number: "12h–4h", label: "Horaires du restaurant" },
              { number: "4", label: "Univers : boîte américaine, restaurant, hôtel, piscine" },
              { number: site.merchantCode, label: "Code marchand Mobile Money" },
            ].map((stat, i) => (
              <div key={i} className="animate-on-scroll" style={{ animationDelay: `${i * 100}ms` }}>
                <p className="font-display text-4xl md:text-5xl font-bold text-dark-950 mb-2">{stat.number}</p>
                <p className="text-dark-950 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Nos Valeurs</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">Ce Qui Nous Définit</h2>
            <div className="branden-line" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: "Qualité", desc: "Fraîcheur, saveur et qualité, de la cuisine au service." },
              { icon: Handshake, title: "Hospitalité", desc: "L'accueil chaleureux et personnalisé est au cœur de notre ADN." },
              { icon: Globe2, title: "Authenticité", desc: "Une carte aux saveurs d'ici : poisson braisé, attiéké, foufou banane." },
            ].map((value, i) => (
              <div key={i} className="animate-on-scroll text-center p-8 rounded-2xl bg-white dark:bg-dark-800" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-500/10 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-brand-500" strokeWidth={1.5} />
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
