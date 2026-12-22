import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, MapPin, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { rooms } from '../data/rooms';
import { menuItems } from '../data/menuItems';
import { site, whatsappLink } from '../data/site';
import DayTimeline from '../components/DayTimeline';
import RoomCard from '../components/RoomCard';

const dir = '/images/nabele';

const places = [
  { to: '/lounge', title: 'La boîte américaine', text: 'Piste, bar et salons privés', img: 'club-salle', cls: 'md:col-span-7 md:row-span-2 min-h-[300px] md:min-h-[560px]' },
  { to: '/piscine', title: 'La piscine', text: 'De jour comme de nuit', img: 'piscine-vue-ensemble', cls: 'md:col-span-5 min-h-[240px]', pos: 'center 65%' },
  { to: '/restaurant', title: 'Le restaurant', text: 'Poisson braisé, poulet, shawarma', img: 'poisson-braise', cls: 'md:col-span-5 min-h-[240px]' },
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
      <section id="hero" className="relative isolate flex items-end min-h-[640px] h-[100svh] max-h-[980px] bg-dark-950 overflow-hidden">
        <img src={`${dir}/piscine-nuit.jpg`} alt="" fetchPriority="high" className="absolute inset-0 -z-10 w-full h-full object-cover object-[center_68%] hero-drift" />
        <div className="absolute inset-0 -z-10 hero-shade" />
        <div className="container-custom w-full px-4 md:px-8 pb-12 md:pb-16">
          <h1 className="font-display text-white">
            <span className="block text-2xl md:text-3xl font-medium text-white/90">Complexe</span>
            <span className="block hero-name">Nabélé&nbsp;Plus</span>
          </h1>
          <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
            <p className="text-lg md:text-xl text-white/90 max-w-xl">
              Un hôtel, un restaurant, une piscine et une boîte américaine réunis en un seul lieu.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/reservation" className="btn-brand gap-2">Réserver <ArrowRight className="w-5 h-5" strokeWidth={2} /></Link>
              <a href={whatsappLink('Bonjour ! Je souhaite avoir des informations sur le Complexe Nabélé Plus.')} target="_blank" rel="noopener noreferrer" className="btn-light gap-2">
                <MessageCircle className="w-5 h-5" strokeWidth={2} /> Écrire sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Les lieux */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <h2 className="section-title animate-on-scroll">Choisissez votre moment</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 mt-8 md:mt-12">
            {places.map((p) => (
              <Link key={p.to} to={p.to} className={`photo-tile group ${p.cls}`}>
                <img src={`${dir}/${p.img}.jpg`} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: p.pos }} loading="lazy" />
                <span className="photo-tile-shade" />
                <span className="relative">
                  <span className="block font-display text-2xl md:text-3xl text-white">{p.title}</span>
                  <span className="block text-white/85">{p.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* La journée */}
      <section className="section-padding bg-dark-900 text-white">
        <div className="container-custom grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-4">
            <h2 className="section-title !text-white">De 10h du matin à 4h du matin</h2>
            <p className="mt-4 text-dark-200">
              Baignade l'après-midi, dîner au restaurant, puis bain de nuit sous les lumières.
            </p>
            <Link to="/piscine" className="link-arrow !text-brand-300 mt-6">Voir les tarifs de la piscine <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
          <div className="lg:col-span-8"><DayTimeline /></div>
        </div>
      </section>

      {/* Chambres */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 md:mb-12">
            <h2 className="section-title">Trois chambres, trois couleurs</h2>
            <Link to="/chambres" className="link-arrow">Voir les chambres <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
          </div>
        </div>
      </section>

      {/* Salons */}
      <section className="py-16 md:py-24 bg-dark-950 overflow-hidden">
        <div className="container-custom px-4 md:px-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title !text-white">Un salon pour chaque soirée</h2>
            <p className="mt-3 text-dark-200 max-w-lg">Des espaces capitonnés, chacun avec sa couleur et ses lumières.</p>
          </div>
          <Link to="/lounge" className="link-arrow !text-brand-300">Voir la boîte et les salons <ArrowRight className="w-4 h-4" strokeWidth={2} /></Link>
        </div>
        <ul className="snap-row mt-8 md:mt-12" tabIndex={0} aria-label="Photos des salons">
          {salons.map(([file, label]) => (
            <li key={file} className="snap-start shrink-0 w-[78vw] sm:w-[420px]">
              <img src={`${dir}/${file}.jpg`} alt={label} className="w-full aspect-[4/3] object-cover rounded-xl" loading="lazy" />
              <p className="mt-3 text-white font-medium">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Restaurant */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="animate-on-scroll grid grid-cols-2 gap-3 md:gap-4">
            <img src={`${dir}/poulet.jpg`} alt="Poulet et attiéké" className="col-span-2 w-full aspect-[2/1] object-cover rounded-xl" loading="lazy" />
            <img src={`${dir}/poisson-braise.jpg`} alt="Poisson braisé et frites" className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
            <img src={`${dir}/shawarma.jpg`} alt="Shawarma" className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
          </div>
          <div>
            <h2 className="section-title">À table jusqu'à 4h du matin</h2>
            <ul className="mt-8 divide-y divide-dark-200 dark:divide-dark-700">
              {dishes.map((d) => (
                <li key={d.id} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-xl text-dark-900 dark:text-white">{d.name}</span>
                  <span className="shrink-0 tabular-nums text-dark-700 dark:text-dark-200">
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
      <section className="relative isolate overflow-hidden bg-dark-950">
        <img src={`${dir}/entree.jpg`} alt="Entrée du Complexe Nabélé Plus avec son enseigne lumineuse" className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 w-full h-80 lg:h-full object-cover object-[center_35%]" loading="lazy" />
        <div className="container-custom px-4 md:px-8 py-16 lg:py-32">
          <div className="lg:w-1/2 lg:pr-16">
            <h2 className="section-title !text-white">On vous attend à l'entrée</h2>
            <div className="mt-6 space-y-3 text-lg text-dark-100">
              <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-sun-400 shrink-0" strokeWidth={1.75} /> {site.address}</p>
              <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-sun-400 shrink-0" strokeWidth={1.75} /> <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:underline">{site.phone}</a></p>
            </div>
            <Link to="/reservation" className="btn-brand mt-8 gap-2">Réserver <ArrowRight className="w-5 h-5" strokeWidth={2} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
