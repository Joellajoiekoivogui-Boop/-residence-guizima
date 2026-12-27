import Photo from '../components/Photo';
import { smallSizes } from '../lib/photo';
import { useState } from 'react';
import { Info, MessageCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import { useScrollAnimation } from '../hooks/useScroll';
import { site, whatsappLink } from '../data/site';
import { gnf } from '../data/rooms';
import { drinkImages, menuCategories, menuItems } from '../data/menuItems';

export default function RestaurantPage() {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('poissons');

  const filtered = menuItems.filter(item => item.category === activeCategory);

  const drink = drinkImages[activeCategory];

  return (
    <main>
      {/* Hero */}
      <PageHero image="/images/nabele/terrasse-lounge.jpg" title="Le" accent="restaurant" text="Ouvert tous les jours, de 12h à 4h du matin." />

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl text-center animate-on-scroll">
          <h2 className="section-title mb-4">
            Poissons, poulets <span>et grignotages</span>
          </h2>
          <p className="text-dark-600 text-lg">
            Poisson braisé, poulet, shawarma ou foufou banane : retrouvez toute notre carte ci-dessous,
            avec salade, frites ou attiéké au choix pour les poissons et les poulets.
          </p>
        </div>
      </section>

      {/* Photos */}
      <section className="section-padding bg-white !pt-0 !pb-10">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            {[
              { src: "/images/nabele/poisson-braise.jpg", alt: "Poisson braisé, frites et salade" },
              { src: "/images/nabele/poulet.jpg", alt: "Poulet et attiéké" },
              { src: "/images/nabele/shawarma.jpg", alt: "Shawarma" },
            ].map((img, i) => (
              <div key={i} className="animate-on-scroll frame h-32 sm:h-60 group" style={{ animationDelay: `${i * 80}ms` }}>
                <Photo sizes={smallSizes} src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="section-padding bg-white !pt-0">
        <div className="container-custom mx-auto">

          <p className="mb-8 max-w-3xl mx-auto flex items-start gap-3 text-dark-700">
            <Info className="w-5 h-5 mt-0.5 shrink-0 text-brand-600" strokeWidth={2} />
            <span>
              Consommation obligatoire, pas de remboursement après réservation.
              Mobile Money accepté, code marchand <strong>{site.merchantCode}</strong>.
            </span>
          </p>

          {/* Category tabs */}
          <div className="tab-row mb-6 md:justify-center">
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
          <div key={activeCategory} className={drink ? 'grid md:grid-cols-[200px_1fr] gap-6 md:gap-10 items-start' : ''}>
          {drink && <Photo sizes={smallSizes} src={drink.src} alt={drink.alt} className="mx-auto h-52 md:h-[23.75rem] w-auto object-contain md:sticky md:top-28" />}
          <div className="list-in board">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 md:py-5"
              >
                <div className="flex-[1_1_7rem]">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-xl md:text-2xl text-dark-900">
                      {item.name}
                    </h3>
                  </div>
                  {item.description && <p className="text-dark-600 text-sm">{item.description}</p>}
                  {item.prices && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.prices.map(p => (
                        <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 font-semibold">{gnf(p)}</span>
                      ))}
                    </div>
                  )}
                </div>
                <span className="price-pill">{item.prices && 'Dès '}{gnf(item.price)}</span>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="px-4 md:px-8 pb-16 md:pb-24 bg-white">
        <div className="plate container-custom px-4 sm:px-6 py-9 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:text-left">
          <div><h2 className="font-display uppercase text-3xl md:text-4xl mb-3">Réservez <span className="text-glow">votre table</span></h2>
          <p className="max-w-lg text-lg">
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
