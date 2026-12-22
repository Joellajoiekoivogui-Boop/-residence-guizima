import { site } from '../data/site';
import PageHero from '../components/PageHero';
import { useScrollAnimation } from '../hooks/useScroll';

export default function AboutPage() {
  useScrollAnimation();

  return (
    <main>
      {/* Hero */}
      <PageHero image="/images/nabele/piscine-vue-ensemble.jpg" title="À propos" text="Une maison Massagui et Fils." position="center 65%" />

      {/* Story */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll from-left">
              <h2 className="section-title mb-4">
                Quatre envies, une seule adresse
              </h2>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-4">
                Le Complexe Nabélé Plus, de Massagui et Fils, réunit au même endroit un hôtel, un restaurant,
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
                <div className="rounded-xl overflow-hidden h-64 img-zoom">
                  <img src="/images/nabele/piscine-nuit.jpg" alt="Piscine de nuit" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-xl overflow-hidden h-64 mt-8 img-zoom">
                  <img src="/images/nabele/salon-vip.jpg" alt="Salon capitonné" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-xl overflow-hidden h-64 img-zoom">
                  <img src="/images/nabele/club-piste.jpg" alt="Boîte américaine" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
                <div className="rounded-xl overflow-hidden h-64 mt-8 img-zoom">
                  <img src="/images/nabele/terrasse-lounge.jpg" alt="Terrasse couverte" className="w-full h-full object-cover object-center" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Repères */}
      <section className="bg-dark-900 text-white px-4 md:px-8 py-14 md:py-20">
        <dl className="container-custom grid grid-cols-1 sm:grid-cols-3 gap-8 sm:divide-x divide-white/15">
          {[
            ["Restaurant", "12h à 4h, 7j/7"],
            ["Téléphone", site.phone],
            ["Code marchand Mobile Money", site.merchantCode],
          ].map(([label, value], i) => (
            <div key={label} className={i ? 'sm:pl-8' : ''}>
              <dt className="text-dark-200">{label}</dt>
              <dd className="font-display text-2xl md:text-3xl mt-1">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Values */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom mx-auto">
          <div className="mb-8 md:mb-12 animate-on-scroll">
            <h2 className="section-title">Ce qui nous définit</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Qualité", desc: "Fraîcheur, saveur et qualité, de la cuisine au service." },
              { title: "Hospitalité", desc: "Une équipe qui vous accueille et vous répond." },
              { title: "Authenticité", desc: "Une carte aux saveurs d'ici : poisson braisé, attiéké, foufou banane." },
            ].map((value, i) => (
              <div key={i} className="animate-on-scroll" style={{ animationDelay: `${i * 150}ms` }}>
                <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-dark-600 dark:text-dark-300 ">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
