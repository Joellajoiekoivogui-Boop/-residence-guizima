import Photo from '../components/Photo';
import { smallSizes } from '../lib/photo';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, MapPin, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { rooms, gnf } from '../data/rooms';
import { menuItems } from '../data/menuItems';
import { site, whatsappLink } from '../data/site';
import HeroSlides from '../components/HeroSlides';
import DayTimeline from '../components/DayTimeline';
import QuickBooking from '../components/QuickBooking';
import StayPrices from '../components/StayPrices';
import EventCard from '../components/EventCard';
import { upcomingEvents } from '../data/events';
import { useToday } from '../hooks/useToday';
import RoomCard from '../components/RoomCard';

const dir = '/images/nabele';

const services = [
  { to: '/chambres', title: 'Hôtel', img: 'chambre-orange' },
  { to: '/restaurant', title: 'Restaurant', img: 'poisson-braise' },
  { to: '/piscine', title: 'Piscine', img: 'piscine-vue-ensemble', pos: 'center 65%' },
  { to: '/lounge', title: 'Boîte', img: 'club-salle' },
];

const pool = [
  ['piscine-nuit', 'De nuit', '83%'],
  ['piscine-vue-ensemble', "Vue d'ensemble", '76%'],
  ['piscine-facade', 'Côté façade', '66%'],
  ['piscine-reflets', 'Les reflets', '78%'],
];

const salons = [
  ['salon-vip', 'Salon en U'],
  ['salon-lounge', 'Salon vue piscine'],
  ['bar', 'Le bar du salon'],
  ['salon-labe', 'Salon Labé (Fouta)'],
  ['salon-dore', 'Salon vert et doré'],
  ['salon-bordeaux', 'Salon bordeaux'],
  ['salon-home', 'Salon bleu'],
];

const dishes = ['Poisson braisé', 'Poulet entier', 'Shawarma viande', 'Foufou banane']
  .map((name) => menuItems.find((m) => m.name === name));

export default function HomePage() {
  useScrollAnimation();
  const events = upcomingEvents(useToday());
  const nextEvents = events.slice(0, 2);
  useEffect(() => {
    document.title = `${site.name} — Hôtel, restaurant, piscine et boîte américaine`;
  }, []);

  return (
    <main>
      {/* Accueil */}
      <section id="hero" className="bg-white px-4 md:px-8 pt-24">
        <div className="container-custom">
          <HeroSlides priority />
          <div className="plate w-[94%] max-w-4xl -mt-14 md:-mt-24 px-4 pt-5 pb-7 md:pb-9">
            <h1 className="font-display uppercase">
              <span className="block mb-1 md:mb-4 text-xl md:text-3xl">Complexe</span>
              <span className="block hero-name" aria-label="Nabélé Plus">
                {['Nabélé', 'Plus'].map((word, w) => (
                  <span key={word} className={`inline-block whitespace-nowrap ${w ? 'text-glow' : 'mr-[0.22em]'}`} aria-hidden="true">
                    {[...word].map((c, i) => (
                      <span key={i} className="hero-letter"><span style={{ animationDelay: `${100 + (w * 6 + i) * 35}ms` }}>{c}</span></span>
                    ))}
                  </span>
                ))}
              </span>
            </h1>
            <p className="mt-2 mb-6 text-lg md:text-xl">Hôtel, restaurant, piscine et boîte américaine</p>
            <a href={whatsappLink('Bonjour ! Je souhaite avoir des informations sur le Complexe Nabélé Plus.')} target="_blank" rel="noopener noreferrer" className="btn-brand gap-2">
              <MessageCircle className="w-5 h-5" strokeWidth={2.5} /> Écrire sur WhatsApp
            </a>
          </div>
          <QuickBooking />
        </div>
      </section>

      {/* Grands mots liés au défilement */}
      <div className="drift pt-14 md:pt-20" aria-hidden="true">
        <p className="text-dark-900">Hôtel <span className="text-brand-500">Restaurant</span> Piscine <span className="text-brand-500">Boîte américaine</span> Hôtel <span className="text-brand-500">Restaurant</span></p>
        <p>Dormir Manger Nager Danser Dormir Manger Nager Danser Dormir Manger</p>
      </div>

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="section-title text-center animate-on-scroll">Nos <span>services</span></h2>
          <div className="stagger grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mt-8 md:mt-10">
            {services.map((p) => (
              <Link key={p.to} to={p.to} className="card animate-on-scroll group">
                <span className="img-zoom block overflow-hidden aspect-[5/4]">
                  <Photo sizes={smallSizes} src={`${dir}/${p.img}.jpg`} alt="" className="w-full h-full object-cover" style={{ objectPosition: p.pos }} loading="lazy" />
                </span>
                <span className="card-label">{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Piscine */}
      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <h2 className="section-title text-center animate-on-scroll">Notre <span>piscine</span></h2>
          <div className="stagger grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mt-8 md:mt-10">
            {pool.map(([file, label, y]) => (
              <figure key={file} className="card animate-on-scroll">
                <div className="img-zoom overflow-hidden aspect-[5/4]">
                  <Photo sizes={smallSizes} src={`${dir}/${file}.jpg`} alt={`La piscine : ${label}`} className="w-full h-full object-cover" style={{ objectPosition: `center ${y}` }} loading="lazy" />
                </div>
                <figcaption className="card-label">{label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 md:mt-8 text-center"><Link to="/piscine" className="btn-outline-brand">Tarifs et règlement</Link></p>
        </div>
      </section>

      {/* Les deux prochains événements */}
      {nextEvents.length > 0 && (
        <section className="section-padding bg-white !pt-0">
          <div className="container-custom">
            <h2 className="section-title text-center animate-on-scroll">{nextEvents.length > 1 ? 'Prochains' : 'Prochain'} <span>{nextEvents.length > 1 ? 'événements' : 'événement'}</span></h2>
            <div className="mt-8 md:mt-10 space-y-8 md:space-y-12">
              {nextEvents.map((e) => <EventCard key={e.id} event={e} compact />)}
            </div>
            {events.length > nextEvents.length && (
              <p className="mt-4 text-center">
                <Link to="/evenements" className="link-arrow">Voir tous les événements</Link>
              </p>
            )}
          </div>
        </section>
      )}

      {/* Demander un événement */}
      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <div className="plate px-4 sm:px-6 py-10 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:text-left">
            <div>
              <h2 className="font-display uppercase text-3xl md:text-4xl">Votre événement <span className="text-glow">chez nous</span></h2>
              <p className="mt-3 max-w-xl text-lg">Mariage, anniversaire, cérémonie ou concert&nbsp;: réservez sur WhatsApp, nous préparons et publions votre affiche.</p>
            </div>
            <Link to="/evenements" className="btn-brand shrink-0">Voir et réserver</Link>
          </div>
        </div>
      </section>

      {/* Chambres */}
      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <h2 className="section-title text-center animate-on-scroll">Nos <span>chambres</span></h2>
          <div className="rows-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8 md:mt-10">
            {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
          </div>
          <div className="mt-8 md:mt-10"><StayPrices /></div>
        </div>
      </section>

      {/* La journée */}
      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <h2 className="section-title text-center animate-on-scroll">De 10h du matin <span>à 4h du matin</span></h2>
          <div className="panel mt-8 md:mt-10 p-5 md:p-10"><DayTimeline /></div>
        </div>
      </section>

      {/* Salons */}
      <section className="pb-12 md:pb-24 bg-white overflow-hidden">
        <h2 className="section-title text-center px-4 animate-on-scroll">Nos <span>salons</span></h2>
        <ul className="snap-row animate-on-scroll mt-8 md:mt-10" tabIndex={0} aria-label="Photos des salons">
          {salons.map(([file, label]) => (
            <li key={file} className="card snap-start shrink-0 w-[78vw] sm:w-[25rem]">
              <Photo src={`${dir}/${file}.jpg`} alt="" className="w-full aspect-[4/3] object-cover" loading="lazy" />
              <p className="card-label">{label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center"><Link to="/lounge" className="link-arrow">Voir la boîte et les salons <ArrowRight className="w-4 h-4" strokeWidth={2.5} /></Link></p>
      </section>

      {/* Restaurant */}
      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <h2 className="section-title text-center animate-on-scroll">Notre <span>restaurant</span></h2>
          <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 items-center">
            <div className="animate-on-scroll grid grid-cols-2 gap-3 md:gap-4">
              <Photo src={`${dir}/poulet.jpg`} alt="Poulet et attiéké" className="col-span-2 w-full aspect-[2/1] object-cover frame" loading="lazy" />
              <Photo sizes={smallSizes} src={`${dir}/poisson-braise.jpg`} alt="Poisson braisé et frites" className="w-full aspect-square object-cover frame" loading="lazy" />
              <Photo sizes={smallSizes} src={`${dir}/shawarma.jpg`} alt="Shawarma" className="w-full aspect-square object-cover frame" loading="lazy" />
            </div>
            <div className="text-center">
              <ul className="board stagger text-left">
                {dishes.map((d) => (
                  <li key={d.id} className="animate-on-scroll flex items-center justify-between gap-4 py-4 md:py-5">
                    <span className="font-display text-xl md:text-2xl text-dark-900">{d.name}</span>
                    <span className="price-pill">{d.prices && "Dès "}{gnf(d.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-dark-600">Ouvert tous les jours, de 12h à 4h du matin.</p>
              <Link to="/restaurant" className="btn-outline-brand mt-4">Voir toute la carte</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Venir */}
      <section className="section-padding bg-white !pt-0">
        <div className="container-custom">
          <h2 className="section-title text-center animate-on-scroll">Venez <span>nous voir</span></h2>
          <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 items-stretch">
            <div className="frame overflow-hidden aspect-[5/4]"><Photo src={`${dir}/entree.jpg`} alt="Entrée du Complexe Nabélé Plus avec son enseigne lumineuse" className="w-full h-full object-cover object-[center_35%]" loading="lazy" /></div>
            <div className="plate w-full flex flex-col items-center justify-center gap-5 px-5 py-10 text-lg md:text-xl">
              <p className="flex items-center gap-3"><MapPin className="w-6 h-6 text-glow shrink-0" strokeWidth={2} /> {site.address}</p>
              <p className="flex items-center gap-3"><Phone className="w-6 h-6 text-glow shrink-0" strokeWidth={2} /> <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:underline">{site.phone}</a></p>
              <p className="flex items-center gap-3"><MessageCircle className="w-6 h-6 text-glow shrink-0" strokeWidth={2} /> <a href={whatsappLink('Bonjour !')} target="_blank" rel="noopener noreferrer" className="hover:underline">{site.whatsappDisplay}</a></p>
              <Link to="/reservation" className="btn-brand mt-3">Réserver</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
