import { useState, useEffect } from 'react';
import { Info, Leaf, Flame, MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { menuCategories, menuItems } from '../data/menuItems';

export default function RestaurantPage() {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('grillades');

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
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-gold-400 uppercase tracking-[0.3em] text-sm mb-3">Gastronomie</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Notre Restaurant</h1>
          <div className="golden-line mt-4" />
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto text-center max-w-3xl animate-on-scroll">
          <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Saveurs d'Afrique & du Monde</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
            Une Cuisine d'Exception
          </h2>
          <div className="golden-line" />
          <p className="text-dark-600 dark:text-dark-300 leading-relaxed mt-6">
            Notre chef vous invite à un voyage culinaire unique, mêlant les saveurs authentiques de la cuisine guinéenne 
            aux techniques modernes de la gastronomie internationale. Chaque plat est préparé avec des ingrédients frais et locaux.
          </p>
        </div>
      </section>

      {/* Photos */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900 !pb-0">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: "/images/FB_IMG_1777385212744.jpg", alt: "Notre restaurant" },
              { src: "/images/FB_IMG_1777385214812.jpg", alt: "Plats du chef" },
              { src: "/images/FB_IMG_1777385227471.jpg", alt: "Cuisine gastronomique" },
              { src: "/images/FB_IMG_1777385230074.jpg", alt: "Ambiance restaurant" },
            ].map((img, i) => (
              <div key={i} className="animate-on-scroll rounded-2xl overflow-hidden h-52 group" style={{ animationDelay: `${i * 80}ms` }}>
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
          <div className="animate-on-scroll mb-10 p-5 rounded-2xl border border-gold-500/40 bg-gold-500/5 text-center">
            <p className="inline-flex items-center gap-2 text-gold-600 dark:text-gold-400 font-semibold text-sm uppercase tracking-widest">
              <Info className="w-4 h-4" strokeWidth={2} /> Information importante
            </p>
            <p className="text-dark-700 dark:text-dark-200 text-sm mt-1">Consommation obligatoire &nbsp;·&nbsp; Pas de remboursement après réservation</p>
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
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg font-semibold text-dark-900 dark:text-white group-hover:text-gold-500 transition-colors">
                      {item.name}
                    </h3>
                    {item.isPopular && (
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-500 font-semibold uppercase">
                        <Flame className="w-3 h-3" strokeWidth={2} /> Populaire
                      </span>
                    )}
                    {item.isVegetarian && (
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-forest-500/10 text-forest-500 font-semibold">
                        <Leaf className="w-3 h-3" strokeWidth={2} /> Végé
                      </span>
                    )}
                  </div>
                  <p className="text-dark-500 dark:text-dark-400 text-sm">{item.description}</p>
                </div>
                <div className="ml-4 text-right shrink-0">
                  <span className="font-display text-xl font-bold text-gold-500">{item.price.toLocaleString()}</span>
                  <span className="text-dark-400 text-xs block">GNF</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-20 bg-gradient-to-r from-gold-500 to-gold-600">
        <div className="container-custom mx-auto px-4 text-center animate-on-scroll">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-950 mb-4">Réservez Votre Table</h2>
          <p className="text-dark-800 mb-8 max-w-lg mx-auto">
            Pour une expérience gastronomique inoubliable, réservez votre table dès maintenant par WhatsApp ou téléphone.
          </p>
          <a href="https://wa.me/224621997257?text=Bonjour%2C%20je%20souhaite%20r%C3%A9server%20une%20table." target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-dark-950 text-white rounded-lg font-semibold hover:bg-dark-800 transition-colors text-lg">
            <MessageCircle className="w-5 h-5" strokeWidth={2} /> Réserver sur WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
