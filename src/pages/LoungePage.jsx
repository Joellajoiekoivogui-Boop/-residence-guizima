import Photo from '../components/Photo';
import { MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { whatsappLink } from '../data/site';
import DrinkWheel from '../components/DrinkWheel';
import PageHero from '../components/PageHero';
import RulesPanel from '../components/RulesPanel';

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
  ['salon-lounge', 'Salon avec vue sur la piscine', 'md:col-span-6'],
  ['bar', 'Le bar du salon', 'md:col-span-6'],
  ['club-salon-blanc', 'Banquettes de la grande salle', 'md:col-span-12'],
];

export default function LoungePage() {
  useScrollAnimation();

  return (
    <main className="bg-white">
      <PageHero image={`${dir}/club-salle.jpg`} title="Boîte" accent="& Lounge" text="Une piste, un bar et des salons privés pour vos soirées entre amis." />

      <section className="section-padding">
        <div className="container-custom space-y-14 md:space-y-24">
          {spaces.map((s, i) => (
            <div key={s.title} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-center">
              <div className={`frame overflow-hidden aspect-[4/3] lg:aspect-[3/2] lg:col-span-8 ${i % 2 ? 'lg:order-2' : ''}`}>
                <Photo src={`${dir}/${s.img}.jpg`} alt={s.title} loading="lazy" className="parallax w-full h-full object-cover" />
              </div>
              <div className="animate-on-scroll lg:col-span-4">
                <h2 className="section-title animate-on-scroll">{s.title.split(' ')[0]} <span>{s.title.split(' ').slice(1).join(' ')}</span></h2>
                <p className="mt-4 text-lg text-dark-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="boissons" className="section-padding bg-white !pt-0">
        <div className="container-custom max-w-5xl">
          <h2 className="section-title text-center animate-on-scroll">Nos <span>boissons</span></h2>
          <p className="mt-3 text-center text-lg text-dark-600">Touchez une boisson pour voir les prix.</p>
          <DrinkWheel />
        </div>
      </section>

      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <h2 className="section-title text-center animate-on-scroll">Les salons <span>privés</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 mt-8 md:mt-12">
            {salons.map(([file, label, span]) => (
              <figure key={file} className={`animate-on-scroll card ${span}`}>
                <div className="img-zoom overflow-hidden h-64 md:h-80">
                  <Photo src={`${dir}/${file}.jpg`} alt={label} className={`w-full h-full object-cover ${file === 'salon-labe' ? 'object-top' : ''}`} loading="lazy" />
                </div>
                <figcaption className="card-label">{label}</figcaption>
              </figure>
            ))}
          </div>
          <RulesPanel />
          <div className="plate mt-14 md:mt-20 flex flex-col md:flex-row items-center justify-between gap-6 px-4 sm:px-6 py-9 md:px-12">
            <p className="font-display text-2xl md:text-3xl">Un salon vous plaît&nbsp;? Réservez-le.</p>
            <a href={whatsappLink('Bonjour, je souhaite réserver un salon au Complexe Nabélé Plus.')} target="_blank" rel="noopener noreferrer" className="btn-brand gap-2 shrink-0">
              <MessageCircle className="w-5 h-5" strokeWidth={2} /> Réserver sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
