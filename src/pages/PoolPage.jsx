import Photo from '../components/Photo';
import { Link } from 'react-router-dom';
import { Sun, Moon, Cake, PartyPopper, Check, X, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { useScrollAnimation } from '../hooks/useScroll';

export default function PoolPage() {
  useScrollAnimation();

  const tarifs = [
    { label: "Piscine en journée",        hours: "10h – 18h",  price: "50 000 GNF",  icon: Sun },
    { label: "Bain de nuit",           hours: "19h – 1h",  price: "70 000 GNF",  icon: Moon },
    { label: "Anniversaire", hours: "Sur réservation", price: "500 000 GNF", icon: Cake },
    { label: "Cérémonie ou événement",  hours: "6h – 19h",   price: "700 000 GNF", icon: PartyPopper },
  ];

  const regles = [
    "Paiement avant l'accès à la piscine",
    "Maillot de bain obligatoire dans l'eau",
    "Sacs fouillés à l'entrée",
    "Les enfants doivent être accompagnés par un adulte",
    "Consommation obligatoire · Pas de remboursement après réservation",
  ];

  const allowed = [
    "Maillot de bain 1 pièce (pour femmes)",
    "Maillot de bain 2 pièces ou bikini (adapté à la piscine)",
    "Short de bain ou boxer de natation (pour hommes)",
    "Combinaison de bain (lycra)",
    "Tenue de bain couvrante (type burkini)",
  ];
  const forbidden = [
    "T-shirt, débardeur et autres vêtements de ville",
    "Jean, pantalon, leggings",
    "Robe, jupe, pagne",
    "Sous-vêtements",
    "Tout vêtement non adapté à la baignade",
  ];

  return (
    <main>
      <PageHero image="/images/nabele/piscine-facade.jpg" title="La" accent="piscine" text="Baignade en journée de 10h à 18h, bain de nuit de 19h à 1h." position="center 72%" />

      {/* Intro + images */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-on-scroll from-left">
              <h2 className="section-title mb-4">
                Plongez, <span>de jour comme de nuit</span>
              </h2>
              <p className="text-dark-600 leading-relaxed mb-6">
                Au cœur du Complexe Nabélé Plus, la piscine s'illumine à la tombée de la nuit : bassin bleu profond,
                banquettes et jeux de lumière pour se détendre, de jour comme de nuit.
              </p>
              <Link to="/reservation" className="btn-brand gap-2">Réserver un séjour <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
            </div>
            <div className="animate-on-scroll from-right grid grid-cols-2 gap-4">
              <div className="frame h-80 img-zoom col-span-2">
                <Photo src="/images/nabele/piscine-vue-ensemble.jpg" alt="Vue d'ensemble de la piscine" className="w-full h-full object-cover object-[center_65%]" loading="lazy" />
              </div>
              <div className="frame h-48 img-zoom">
                <Photo src="/images/nabele/piscine-nuit.jpg" alt="Piscine de nuit" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="frame h-48 img-zoom">
                <Photo src="/images/nabele/piscine-reflets.jpg" alt="Détente piscine" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
            <div className="lg:col-span-7">
              <h2 className="section-title animate-on-scroll">Tarifs</h2>
              <ul className="board stagger mt-6">
                {tarifs.map((t) => (
                  <li key={t.label} className="animate-on-scroll flex items-center gap-3 sm:gap-4 py-4 md:py-5">
                    <t.icon className="hidden sm:block w-7 h-7 shrink-0 text-brand-500" strokeWidth={2} />
                    <span className="flex-1">
                      <span className="block font-display text-xl text-dark-900">{t.label}</span>
                      <span className="text-dark-600">{t.hours}</span>
                    </span>
                    <span className="price-pill">{t.price}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <h2 className="section-title animate-on-scroll">Règlement</h2>
              <ul className="stagger mt-6 space-y-4 text-dark-700">
                {regles.map((r) => (
                  <li key={r} className="animate-on-scroll flex items-start gap-3">
                    <Check className="w-5 h-5 mt-0.5 shrink-0 text-brand-600" strokeWidth={2.25} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 md:mt-24">
            <h2 className="section-title text-center animate-on-scroll">Quelle tenue <span>pour la baignade&nbsp;?</span></h2>
            <p className="mt-4 text-lg text-dark-600 max-w-2xl mx-auto text-center">Venez dans vos vêtements habituels, avec votre maillot de bain dans votre sac. Dans l'eau, seules les tenues de bain sont autorisées, pour l'hygiène et la sécurité.</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { title: "Autorisé dans l'eau", img: 'tenues-autorisees', alt: 'Exemples autorisés : maillots une pièce et deux pièces, boxer et short de natation', list: allowed, Icon: Check, tone: 'bg-forest-600', head: 'bg-forest-600', edge: '!border-forest-600' },
                { title: "Interdit dans l'eau", img: 'tenues-interdites', alt: 'Exemples interdits : t-shirt, débardeur, jean, robe, leggings, short de ville', list: forbidden, Icon: X, tone: 'bg-red-600', head: 'bg-red-600', edge: '!border-red-600' },
              ].map(({ title, img, alt, list, Icon, tone, head, edge }) => (
                <div key={title} className={`card ${edge}`}>
                  <h3 className={`px-4 py-3 text-center font-display text-2xl text-white ${head}`}>{title}</h3>
                  <Photo src={`/images/nabele/${img}.jpg`} alt={alt} className="w-full aspect-square object-cover object-top" loading="lazy" />
                  <ul className="stagger space-y-4 p-5 md:p-7">
                    {list.map((item) => (
                      <li key={item} className="animate-on-scroll flex items-start gap-3 text-dark-700">
                        <span className={`pop w-6 h-6 shrink-0 rounded-full text-white flex items-center justify-center ${tone}`}><Icon className="w-4 h-4" strokeWidth={3} /></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
