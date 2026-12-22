import { useState } from 'react';
import { Info, MessageCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import { useScrollAnimation } from '../hooks/useScroll';
import { site, whatsappLink } from '../data/site';
import { menuCategories, menuItems } from '../data/menuItems';

export default function RestaurantPage() {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('poissons');

  const filtered = menuItems.filter(item => item.category === activeCategory);

  return (
    <main>
      {/* Hero */}
      <PageHero image="/images/nabele/terrasse-lounge.jpg" title="Le restaurant" text="Ouvert tous les jours, de 12h à 4h du matin." />

      {/* Intro */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom grid lg:grid-cols-2 gap-4 lg:gap-20 items-start animate-on-scroll">
          <h2 className="section-title mb-4">
            Poissons, poulets et grignotages
          </h2>
          <p className="text-dark-600 dark:text-dark-300 text-lg">
            Poisson braisé, poulet, shawarma ou foufou banane : retrouvez toute notre carte ci-dessous,
            avec salade, frites ou attiéké au choix pour les poissons et les poulets.
          </p>
        </div>
      </section>

      {/* Photos */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900 !pb-10">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            {[
              { src: "/images/nabele/poisson-braise.jpg", alt: "Poisson braisé, frites et salade" },
              { src: "/images/nabele/poulet.jpg", alt: "Poulet et attiéké" },
              { src: "/images/nabele/shawarma.jpg", alt: "Shawarma" },
            ].map((img, i) => (
              <div key={i} className="animate-on-scroll rounded-xl overflow-hidden h-32 sm:h-60 group" style={{ animationDelay: `${i * 80}ms` }}>
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900 !pt-0">
        <div className="container-custom mx-auto">

          <p className="mb-8 flex items-start gap-3 text-dark-700 dark:text-dark-200">
            <Info className="w-5 h-5 mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" strokeWidth={2} />
            <span>
              Consommation obligatoire, pas de remboursement après réservation.
              Mobile Money accepté, code marchand <strong>{site.merchantCode}</strong>.
            </span>
          </p>

          {/* Category tabs */}
          <div className="tab-row mb-6">
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`menu-tab ${activeCategory === cat.id ? 'active' : ''}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu items */}
          <div className="max-w-4xl divide-y divide-dark-200 dark:divide-dark-700 border-t border-dark-200 dark:border-dark-700">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between py-5"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg font-semibold text-dark-900 dark:text-white group-hover:text-brand-500 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  {item.description && <p className="text-dark-600 dark:text-dark-300 text-sm">{item.description}</p>}
                  {item.prices && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.prices.map(p => (
                        <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold">{p.toLocaleString('fr-FR')} GNF</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="ml-4 text-right shrink-0">
                  {item.prices && <span className="text-dark-500 dark:text-dark-300 text-xs block">à partir de</span>}
                  <span className="font-display text-xl font-bold text-brand-600 dark:text-brand-400">{item.price.toLocaleString('fr-FR')}</span>
                  <span className="text-dark-500 dark:text-dark-300 text-xs block">GNF</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-dark-900">
        <div className="container-custom flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div><h2 className="section-title !text-white mb-3">Réservez votre table</h2>
          <p className="text-dark-200 max-w-lg">
            Réservez votre table dès maintenant par WhatsApp ou par téléphone.
          </p></div>
          <a href={whatsappLink('Bonjour, je souhaite réserver une table au Complexe Nabélé Plus.')} target="_blank" rel="noopener noreferrer"
            className="btn-brand gap-2 shrink-0">
            <MessageCircle className="w-5 h-5" strokeWidth={2} /> Réserver sur WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
