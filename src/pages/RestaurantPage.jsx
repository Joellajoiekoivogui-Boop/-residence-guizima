import { useState, useEffect } from 'react';
import { Info, MessageCircle, Smartphone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { site, whatsappLink } from '../data/site';
import { menuCategories, menuItems } from '../data/menuItems';

export default function RestaurantPage() {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('poissons');

  /* Re-déclencher les animations quand la catégorie change */
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.animate-on-scroll:not(.visible)').forEach(el => {
        el.classList.add('visible');
      });
    }, 50);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const filtered = menuItems.filter(item => item.category === activeCategory);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/nabele/terrasse-lounge.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-brand-400 uppercase tracking-[0.3em] text-sm mb-3">Fraîcheur · Saveur · Qualité</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Notre Restaurant</h1>
          <div className="branden-line mt-4" />
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto text-center max-w-3xl animate-on-scroll">
          <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Ouvert tous les jours, {site.hours}</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
            Poissons, Poulets & Grignotages
          </h2>
          <div className="branden-line" />
          <p className="text-dark-600 dark:text-dark-300 leading-relaxed mt-6">
            Poisson braisé, poulet, shawarma ou foufou banane : retrouvez toute notre carte ci-dessous,
            avec salade, frites ou attiéké au choix pour les poissons et les poulets.
          </p>
        </div>
      </section>

      {/* Photos */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900 !pb-0">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
            {[
              { src: "/images/nabele/poisson-braise.jpg", alt: "Poisson braisé, frites et salade" },
              { src: "/images/nabele/poulet.jpg", alt: "Poulet et attiéké" },
              { src: "/images/nabele/shawarma.jpg", alt: "Shawarma" },
            ].map((img, i) => (
              <div key={i} className="animate-on-scroll rounded-2xl overflow-hidden h-60 group" style={{ animationDelay: `${i * 80}ms` }}>
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900 !pt-0">
        <div className="container-custom mx-auto">

          {/* Avis important */}
          <div className="animate-on-scroll mb-10 p-5 rounded-2xl border border-brand-500/40 bg-brand-500/5 text-center">
            <p className="inline-flex items-center gap-2 text-brand-600 dark:text-brand-400 font-semibold text-sm uppercase tracking-widest">
              <Info className="w-4 h-4" strokeWidth={2} /> Information importante
            </p>
            <p className="text-dark-700 dark:text-dark-200 text-sm mt-1">Consommation obligatoire &nbsp;·&nbsp; Pas de remboursement après réservation</p>
            <p className="text-dark-700 dark:text-dark-200 text-sm mt-2">
              <Smartphone className="inline w-4 h-4 text-brand-500" strokeWidth={2} /> Mobile Money accepté — code marchand <strong>{site.merchantCode}</strong>
            </p>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll">
            {menuCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`menu-tab ${activeCategory === cat.id ? 'active' : ''}`}
              >
                <span className="mr-1.5">{cat.icon}</span> {cat.label}
              </button>
            ))}
          </div>

          {/* Menu items */}
          <div className="max-w-3xl mx-auto space-y-4">
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className="animate-on-scroll flex items-start justify-between p-6 rounded-2xl bg-white dark:bg-dark-800 hover-lift group"
                style={{ animationDelay: `${Math.min(i, 6) * 80}ms` }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg font-semibold text-dark-900 dark:text-white group-hover:text-brand-500 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  {item.description && <p className="text-dark-500 dark:text-dark-400 text-sm">{item.description}</p>}
                  {item.prices && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.prices.map(p => (
                        <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold">{p.toLocaleString('fr-FR')} GNF</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="ml-4 text-right shrink-0">
                  {item.prices && <span className="text-dark-400 text-xs block">à partir de</span>}
                  <span className="font-display text-xl font-bold text-brand-500">{item.price.toLocaleString('fr-FR')}</span>
                  <span className="text-dark-400 text-xs block">GNF</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-500 to-brand-600">
        <div className="container-custom mx-auto px-4 text-center animate-on-scroll">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-950 mb-4">Réservez Votre Table</h2>
          <p className="text-dark-950 mb-8 max-w-lg mx-auto">
            Réservez votre table dès maintenant par WhatsApp ou par téléphone.
          </p>
          <a href={whatsappLink('Bonjour, je souhaite réserver une table au Complexe Nabele Plus.')} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-dark-950 text-white rounded-lg font-semibold hover:bg-dark-800 transition-colors text-lg">
            <MessageCircle className="w-5 h-5" strokeWidth={2} /> Réserver sur WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
