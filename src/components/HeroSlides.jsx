import Photo from './Photo';
import { wideSizes } from '../lib/photo';
import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const dir = '/images/nabele';
const slides = [
  { img: 'piscine-nuit', label: 'La piscine', cls: 'object-[center_72%] md:object-[center_58%]' },
  { img: 'club-salle', label: 'La boîte américaine', cls: 'object-center' },
  { img: 'bar-comptoir', label: 'Le bar', cls: 'object-[center_45%]' },
  { img: 'chambre-turquoise', label: 'Les chambres', cls: 'object-[center_60%]' },
  { img: 'entree', label: "L'entrée", cls: 'object-[center_35%]' },
];
const DURATION = 5000;
const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Diaporama d'accueil : glissement en profondeur, lent mouvement de caméra et lumières de boîte qui balaient la photo. */
export default function HeroSlides({ priority = true }) {
  const [{ active, prev }, setView] = useState({ active: 0, prev: null });
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState([0]); // seules la photo affichée et la suivante sont téléchargées

  const show = (i) => setView((v) => (v.active === i ? v : { active: i, prev: v.active }));

  useEffect(() => {
    if (prefersStill()) setPlaying(false);
  }, []);

  useEffect(() => {
    const load = (i) => setSeen((s) => (s.includes(i) ? s : [...s, i]));
    load(active);
    if (!playing) return undefined;
    const t = setTimeout(() => load((active + 1) % slides.length), 2000);
    return () => clearTimeout(t);
  }, [active, playing]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => show((active + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [playing, active]);

  return (
    <div className={`photo-key hero-stage ${playing ? '' : 'is-paused'}`}>
      {slides.map((s, i) => seen.includes(i) && (
        <Photo key={s.img} src={`${dir}/${s.img}.jpg`} alt={i === active ? s.label : ''} aria-hidden={i !== active}
          sizes={wideSizes} fetchPriority={i === 0 && priority ? 'high' : 'low'}
          className={`hero-slide ${s.cls} ${i === active ? `is-active ${prev === null ? '' : 'wipe'}` : ''} ${i === prev ? 'is-prev' : ''}`} />
      ))}
      <span className="hero-light hero-light-a" aria-hidden="true" />
      <span className="hero-light hero-light-b" aria-hidden="true" />

      <div className="absolute z-[3] inset-x-3 top-3 md:inset-x-4 md:top-4 flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-1 rounded-full bg-white/95 p-1 pr-3 shadow-sm">
          <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Mettre le diaporama en pause' : 'Lancer le diaporama'}
            className="w-9 h-9 rounded-full flex items-center justify-center text-dark-900 hover:bg-dark-100">
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          {slides.map((s, i) => (
            <button key={s.img} onClick={() => show(i)} aria-label={`Voir : ${s.label}`} aria-current={i === active}
              className="h-9 px-1 shrink-0 flex items-center">
              <span className={`relative block h-1.5 rounded-full bg-dark-200 overflow-hidden transition-[width] duration-500 ${i === active ? 'w-10' : 'w-3'}`}>
                {i === active && <span key={`${active}-${playing}`} className="hero-progress" style={{ animationDuration: `${DURATION}ms` }} />}
              </span>
            </button>
          ))}
        </div>
        <span key={active} className="hero-caption ml-auto whitespace-nowrap rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-dark-900 shadow-sm">{slides[active].label}</span>
      </div>
    </div>
  );
}
