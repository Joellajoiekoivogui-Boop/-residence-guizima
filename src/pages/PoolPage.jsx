import { Link } from 'react-router-dom';
import { Sun, Moon, Cake, PartyPopper, Check, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { useScrollAnimation } from '../hooks/useScroll';

export default function PoolPage() {
  useScrollAnimation();

  const tarifs = [
    { label: "Piscine en journée",        hours: "10h – 18h",  price: "50 000 FG",  icon: Sun },
    { label: "Bain de nuit",           hours: "19h – 01h",  price: "75 000 FG",  icon: Moon },
    { label: "Anniversaire", hours: "Sur réservation", price: "500 000 FG", icon: Cake },
    { label: "Cérémonie ou événement",  hours: "6h – 19h",   price: "700 000 FG", icon: PartyPopper },
  ];

  const regles = [
    "Être logé(e) au Complexe Nabélé Plus",
    "Paiement avant l'accès à la piscine",
    "Tenue de bain obligatoire (maillot de bain)",
    "Les enfants doivent être accompagnés par un adulte",
    "Consommation obligatoire · Pas de remboursement après réservation",
  ];

  return (
    <main>
      <PageHero image="/images/nabele/piscine-facade.jpg" title="La piscine" text="Baignade en journée de 10h à 18h, bain de nuit de 19h à 1h." />

      {/* Intro + images */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-on-scroll from-left">
              <h2 className="section-title mb-4">
                Plongez, de jour comme de nuit
              </h2>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">
                Au cœur du Complexe Nabélé Plus, la piscine s'illumine à la tombée de la nuit : bassin bleu profond,
                banquettes et jeux de lumière pour se détendre, de jour comme de nuit.
              </p>
              <Link to="/reservation" className="btn-brand gap-2">Réserver un séjour <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
            </div>
            <div className="animate-on-scroll from-right grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden h-80 img-zoom col-span-2">
                <img src="/images/nabele/piscine-vue-ensemble.jpg" alt="Vue d'ensemble de la piscine" className="w-full h-full object-cover object-[center_65%]" loading="lazy" />
              </div>
              <div className="rounded-xl overflow-hidden h-48 img-zoom">
                <img src="/images/nabele/piscine-nuit.jpg" alt="Piscine de nuit" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="rounded-xl overflow-hidden h-48 img-zoom">
                <img src="/images/nabele/piscine-reflets.jpg" alt="Détente piscine" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-14 lg:gap-20">
            <div className="lg:col-span-7">
              <h2 className="section-title">Tarifs</h2>
              <ul className="mt-6 divide-y divide-dark-200 dark:divide-dark-700 border-y border-dark-200 dark:border-dark-700">
                {tarifs.map((t) => (
                  <li key={t.label} className="flex items-center gap-4 py-5">
                    <t.icon className="w-6 h-6 shrink-0 text-brand-600 dark:text-brand-400" strokeWidth={1.75} />
                    <span className="flex-1">
                      <span className="block font-display text-xl text-dark-900 dark:text-white">{t.label}</span>
                      <span className="text-dark-600 dark:text-dark-300">{t.hours}</span>
                    </span>
                    <span className="shrink-0 font-display text-xl md:text-2xl tabular-nums text-dark-900 dark:text-white">{t.price}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <h2 className="section-title">Règlement</h2>
              <ul className="mt-6 space-y-4 text-dark-700 dark:text-dark-200">
                {regles.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" strokeWidth={2.25} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
