import { Link } from 'react-router-dom';
import {
  Waves, Martini, Armchair, Baby, Sparkles, Wind,
  Sun, Moon, Cake, PartyPopper, Check, ArrowRight,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';

export default function PoolPage() {
  useScrollAnimation();

  const features = [
    { icon: Waves, title: "Piscine Principale", desc: "Piscine avec eau cristalline traitée et filtrée quotidiennement" },
    { icon: Martini, title: "Bar Piscine",        desc: "Savourez cocktails et rafraîchissements sans quitter la piscine" },
    { icon: Armchair, title: "Transats Premium",  desc: "Chaises longues confortables avec parasols et service en terrasse" },
    { icon: Baby, title: "Sécurité Enfants",  desc: "Les enfants doivent être accompagnés par leurs parents en permanence" },
    { icon: Sparkles, title: "Bain de Nuit",      desc: "Ambiance féerique avec éclairage nocturne de 19h à 01h du matin" },
    { icon: Wind, title: "Chicha",            desc: "Narguilé disponible au bord de la piscine — 60 000 FG" },
  ];

  const tarifs = [
    { label: "Piscine Journée",        hours: "10h – 18h",  price: "50 000 FG",  icon: Sun },
    { label: "Bain de Nuit",           hours: "19h – 01h",  price: "75 000 FG",  icon: Moon },
    { label: "Réservation Anniversaire", hours: "Sur réservation", price: "500 000 FG", icon: Cake },
    { label: "Cérémonie / Événement",  hours: "6h – 19h",   price: "700 000 FG", icon: PartyPopper },
    { label: "Chicha",                 hours: "Disponible", price: "60 000 FG",  icon: Wind },
  ];

  const regles = [
    "Être logé(e) à la Résidence Guizima",
    "Paiement avant l'accès à la piscine",
    "Tenue de bain obligatoire (maillot de bain)",
    "Les enfants doivent être accompagnés par un adulte",
    "Consommation obligatoire · Pas de remboursement après réservation",
  ];

  return (
    <main>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/pool-view.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/50" />
        <div className="relative z-10 text-center px-4">
          <p className="text-gold-400 uppercase tracking-[0.3em] text-sm mb-3">Détente & Loisirs</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Notre Piscine</h1>
          <div className="golden-line mt-4" />
        </div>
      </section>

      {/* Intro + images */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-on-scroll from-left">
              <p className="text-gold-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Paradis Aquatique</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
                Plongez dans le Luxe
              </h2>
              <div className="golden-line-left" />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-6">
                Notre piscine est le joyau de la Résidence Guizima. Entourée d'une végétation tropicale,
                elle offre un cadre idyllique pour la détente et la baignade, de jour comme de nuit.
              </p>
              <div className="flex gap-6 mb-8">
                <div className="text-center"><p className="font-display text-2xl font-bold text-gold-500">10h</p><p className="text-xs text-dark-400">Ouverture</p></div>
                <div className="text-center"><p className="font-display text-2xl font-bold text-gold-500">01h</p><p className="text-xs text-dark-400">Fermeture (nuit)</p></div>
                <div className="text-center"><p className="font-display text-2xl font-bold text-gold-500">7/7</p><p className="text-xs text-dark-400">Ouvert</p></div>
              </div>
              <Link to="/reservation" className="btn-gold gap-2">Réserver un séjour <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
            </div>
            <div className="animate-on-scroll from-right grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden h-72 img-zoom col-span-2">
                <img src="/images/FB_IMG_1777385217917.jpg" alt="Piscine Résidence Guizima" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 img-zoom">
                <img src="/images/FB_IMG_1777385221477.jpg" alt="Piscine de nuit" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 img-zoom">
                <img src="/images/FB_IMG_1777385224388.jpg" alt="Détente piscine" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </div>
          </div>

          {/* Tarifs */}
          <div className="animate-on-scroll mb-16">
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">Tarifs</h2>
              <div className="golden-line" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {tarifs.map((t, i) => (
                <div key={i} className="animate-on-scroll p-6 rounded-2xl bg-dark-50 dark:bg-dark-900 border border-dark-100 dark:border-dark-700 flex flex-col gap-2" style={{ animationDelay: `${i * 80}ms` }}>
                  <t.icon className="w-7 h-7 text-gold-500" strokeWidth={1.75} />
                  <p className="font-display font-semibold text-dark-900 dark:text-white">{t.label}</p>
                  <p className="text-dark-400 text-xs">{t.hours}</p>
                  <p className="font-display text-2xl font-bold text-gold-500 mt-auto">{t.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Règlement */}
          <div className="animate-on-scroll mb-16 max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-display text-2xl font-bold text-dark-900 dark:text-white">Règlement d'accès</h2>
              <div className="golden-line" />
            </div>
            <div className="p-6 rounded-2xl bg-dark-50 dark:bg-dark-900 border border-gold-500/20 space-y-3">
              {regles.map((r, i) => (
                <div key={i} className="flex items-start gap-3 text-dark-700 dark:text-dark-200 text-sm">
                  <Check className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" strokeWidth={2.25} />
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Installations */}
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">Nos Installations</h2>
            <div className="golden-line" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="animate-on-scroll p-6 rounded-2xl bg-dark-50 dark:bg-dark-900 hover-lift" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-11 h-11 mb-3 rounded-xl bg-gold-500/10 flex items-center justify-center">
                  <f.icon className="w-5 h-5 text-gold-500" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-semibold text-dark-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-dark-500 dark:text-dark-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
