import { MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { whatsappLink } from '../data/site';
import PageHero from '../components/PageHero';

const dir = '/images/nabele';

const spaces = [
  { title: 'La piste', desc: 'Jeux de lumière, lasers et grandes enceintes : la piste est entourée de banquettes pour profiter de la soirée.', img: 'club-piste' },
  { title: 'Le bar', desc: 'Un comptoir lumineux sous une voûte végétale, et une carte de bières, de jus, de vins et de liqueurs.', img: 'bar-comptoir' },
  { title: 'La terrasse couverte', desc: 'Un grand espace ouvert et abrité, idéal pour se retrouver en groupe.', img: 'terrasse-lounge' },
];

const salons = [
  ['salon-labe', 'Salon Labé (Fouta)', 'md:col-span-7'],
  ['salon-dore', 'Salon vert et doré', 'md:col-span-5'],
  ['salon-bordeaux', 'Salon bordeaux', 'md:col-span-4'],
  ['salon-home', 'Salon bleu capitonné', 'md:col-span-4'],
  ['salon-vip', 'Salon en U', 'md:col-span-4'],
  ['salon-lounge', 'Salon avec vue sur la piscine', 'md:col-span-5'],
  ['club-salon-blanc', 'Banquettes de la grande salle', 'md:col-span-7'],
];

export default function LoungePage() {
  useScrollAnimation();

  return (
    <main className="bg-white">
      <PageHero image={`${dir}/club-salle.jpg`} title="Boîte & Lounge" text="Une piste, un bar et des salons privés pour vos soirées entre amis." />

      <section className="section-padding">
        <div className="container-custom space-y-14 md:space-y-24">
          {spaces.map((s, i) => (
            <div key={s.title} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-center">
              <div className={`curtain rounded-xl overflow-hidden aspect-[4/3] lg:aspect-[3/2] lg:col-span-8 ${i % 2 ? 'lg:order-2 from-end' : ''}`}>
                <img src={`${dir}/${s.img}.jpg`} alt={s.title} loading="lazy" className="parallax w-full h-full object-cover" />
              </div>
              <div className="animate-on-scroll lg:col-span-4">
                <h2 className="section-title">{s.title}</h2>
                <p className="mt-4 text-lg text-dark-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <h2 className="section-title">Les salons privés</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-8 mt-8 md:mt-12">
            {salons.map(([file, label, span]) => (
              <figure key={file} className={span}>
                <div className="curtain img-zoom rounded-xl overflow-hidden h-64 md:h-80">
                  <img src={`${dir}/${file}.jpg`} alt={label} className={`w-full h-full object-cover ${file === 'salon-labe' ? 'object-top' : ''}`} loading="lazy" />
                </div>
                <figcaption className="mt-3 text-dark-700">{label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-dark-200 pt-10">
            <p className="font-display text-2xl md:text-3xl text-dark-900">Un salon vous plaît&nbsp;? Réservez-le.</p>
            <a href={whatsappLink('Bonjour, je souhaite réserver un salon au Complexe Nabélé Plus.')} target="_blank" rel="noopener noreferrer" className="btn-brand gap-2 shrink-0">
              <MessageCircle className="w-5 h-5" strokeWidth={2} /> Réserver sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
