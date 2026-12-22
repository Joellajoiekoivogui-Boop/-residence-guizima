import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, MapPin, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { rooms } from '../data/rooms';
import { menuItems } from '../data/menuItems';
import { site, whatsappLink } from '../data/site';
import HeroSlides from '../components/HeroSlides';
import DayTimeline from '../components/DayTimeline';
import RoomCard from '../components/RoomCard';

const dir = '/images/nabele';

const places = [
  { to: '/lounge', title: 'La boîte américaine', text: 'Piste, bar et salons privés', img: 'club-salle', cls: 'md:col-span-7 md:row-span-2 min-h-[350px] md:min-h-[620px]' },
  { to: '/piscine', title: 'La piscine', text: 'De jour comme de nuit', img: 'piscine-vue-ensemble', cls: 'md:col-span-5 min-h-[290px]', pos: 'center 65%' },
  { to: '/restaurant', title: 'Le restaurant', text: 'Poisson braisé, poulet, shawarma', img: 'poisson-braise', cls: 'md:col-span-5 min-h-[290px]' },
];

const salons = [
  ['salon-labe', 'Salon Labé (Fouta)'],
  ['salon-dore', 'Salon vert et doré'],
  ['salon-bordeaux', 'Salon bordeaux'],
  ['salon-home', 'Salon bleu'],
  ['salon-vip', 'Salon en U'],
];

const dishes = ['Poisson braisé', 'Poulet entier', 'Shawarma viande', 'Foufou banane']
  .map((name) => menuItems.find((m) => m.name === name));

export default function HomePage() {
  useScrollAnimation();
  useEffect(() => {
    document.title = `${site.name} — Hôtel, restaurant, piscine et boîte américaine`;
  }, []);

  return (
    <main>
      {/* Accueil */}
      <section id="hero" className="bg-white pt-20 px-4 md:px-8">
        <div className="container-custom">
          <HeroSlides />
          <h1 className="font-display text-dark-900 mt-6 md:mt-8">
            <span className="block text-xl md:text-2xl font-medium text-brand-600">Complexe</span>
            <span className="block hero-name" aria-label="Nabélé Plus">
              {[...'Nabélé\u00a0Plus'].map((c, i) => (
                <span key={i} className="hero-letter" aria-hidden="true"><span style={{ animationDelay: `${250 + i * 55}ms` }}>{c}</span></span>
              ))}
            </span>
          </h1>
          <div className="hero-rise mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
            <p className="text-lg md:text-xl text-dark-600 max-w-xl">
              Un hôtel, un restaurant, une piscine et une boîte américaine réunis en un seul lieu.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/reservation" className="btn-brand gap-2">Réserver <ArrowRight className="w-5 h-5" strokeWidth={2} /></Link>
              <a href={whatsappLink('Bonjour ! Je souhaite avoir des informations sur le Complexe Nabélé Plus.')} target="_blank" rel="noopener noreferrer" className="btn-outline-brand gap-2">
                <MessageCircle className="w-5 h-5" strokeWidth={2} /> Écrire sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Les lieux */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="section-title animate-on-scroll">Choisissez votre moment</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-8 mt-8 md:mt-12">
            {places.map((p) => (
              <Link key={p.to} to={p.to} className={`group flex flex-col ${p.cls}`}>
                <span className="curtain relative block flex-1 overflow-hidden rounded-xl img-zoom">
                  <img src={`${dir}/${p.img}.jpg`} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: p.pos }} loading="lazy" />
                </span>
                <span className="block mt-3 font-display text-2xl text-dark-900 group-hover:text-brand-600 transition-colors">{p.title}</span>
                <span className="block text-dark-600">{p.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* La journée */}
      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-4">
            <h2 className="section-title animate-on-scroll">De 10h du matin à 4h du matin</h2>
            <p className="mt-4 text-dark-600">
              Baignade l'après-midi, dîner au restaurant, puis bain de nuit sous les lumières.
            </p>
            <Link to="/piscine" className="link-arrow mt-6">Voir les tarifs de la piscine <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
          <div className="lg:col-span-8"><DayTimeline /></div>
        </div>
      </section>

      {/* Chambres */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-12">
            <h2 className="section-title animate-on-scroll">Des chambres hautes en couleur</h2>
            <Link to="/chambres" className="link-arrow">Voir les chambres <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
          </div>
        </div>
      </section>

      {/* Salons */}
      <section className="py-12 md:py-20 bg-white overflow-hidden">
        <div className="container-custom px-4 md:px-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title animate-on-scroll">Un salon pour chaque soirée</h2>
            <p className="mt-3 text-dark-600 max-w-lg">Des espaces capitonnés, chacun avec sa couleur et ses lumières.</p>
          </div>
          <Link to="/lounge" className="link-arrow">Voir la boîte et les salons <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
        </div>
        <ul className="snap-row animate-on-scroll mt-8 md:mt-12" tabIndex={0} aria-label="Photos des salons">
          {salons.map(([file, label]) => (
            <li key={file} className="snap-start shrink-0 w-[78vw] sm:w-[420px]">
              <img src={`${dir}/${file}.jpg`} alt={label} className="w-full aspect-[4/3] object-cover rounded-xl" loading="lazy" />
              <p className="mt-3 text-dark-900 font-medium">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Restaurant */}
      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="animate-on-scroll grid grid-cols-2 gap-3 md:gap-4">
            <img src={`${dir}/poulet.jpg`} alt="Poulet et attiéké" className="col-span-2 w-full aspect-[2/1] object-cover rounded-xl" loading="lazy" />
            <img src={`${dir}/poisson-braise.jpg`} alt="Poisson braisé et frites" className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
            <img src={`${dir}/shawarma.jpg`} alt="Shawarma" className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
          </div>
          <div>
            <h2 className="section-title animate-on-scroll">À table jusqu'à 4h du matin</h2>
            <ul className="stagger mt-8 divide-y divide-dark-200">
              {dishes.map((d) => (
                <li key={d.id} className="animate-on-scroll flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-xl text-dark-900">{d.name}</span>
                  <span className="shrink-0 tabular-nums text-dark-700">
                    {d.prices && <span className="text-sm">dès </span>}{d.price.toLocaleString('fr-FR')} GNF
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/restaurant" className="btn-outline-brand mt-8 gap-2">Voir toute la carte <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
        </div>
      </section>

      {/* Venir */}
      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="curtain lg:order-2 rounded-xl overflow-hidden aspect-[5/4]"><img src={`${dir}/entree.jpg`} alt="Entrée du Complexe Nabélé Plus avec son enseigne lumineuse" className="w-full h-full object-cover object-[center_35%]" loading="lazy" /></div>
          <div>
            <h2 className="section-title animate-on-scroll">On vous attend à l'entrée</h2>
            <div className="mt-6 space-y-3 text-lg text-dark-700">
              <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-brand-600 shrink-0" strokeWidth={1.75} /> {site.address}</p>
              <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-brand-600 shrink-0" strokeWidth={1.75} /> <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:underline">{site.phone}</a></p>
              <p className="flex items-center gap-3"><MessageCircle className="w-5 h-5 text-brand-600 shrink-0" strokeWidth={1.75} /> <a href={whatsappLink('Bonjour !')} target="_blank" rel="noopener noreferrer" className="hover:underline">{site.whatsappDisplay}</a></p>
            </div>
            <Link to="/reservation" className="btn-brand mt-8 gap-2">Réserver <ArrowRight className="w-5 h-5" strokeWidth={2} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
