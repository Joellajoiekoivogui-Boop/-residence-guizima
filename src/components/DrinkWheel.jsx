import Photo from './Photo';
import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { gnf } from '../data/rooms';
import { drinkImages, menuCategories, menuItems } from '../data/menuItems';

const drinks = menuCategories.filter((c) => drinkImages[c.id]).map((c) => {
  const items = menuItems.filter((i) => i.category === c.id);
  return { ...c, ...drinkImages[c.id], items, from: Math.min(...items.map((i) => i.price)) };
});
const count = drinks.length;
const angle = 360 / count;

/* Roue des boissons : elle avance d'un cran par seconde.
   Toucher une rubrique l'arrête et ouvre sa carte ; les prix ne défilent donc jamais tout seuls. */
export default function DrinkWheel() {
  const [step, setStep] = useState(0);
  const [turning, setTurning] = useState(true);
  const [open, setOpen] = useState(false);
  const active = ((step % count) + count) % count;
  const current = drinks[active];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setTurning(false);
  }, []);

  useEffect(() => {
    if (!turning) return undefined;
    const t = setInterval(() => setStep((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [turning]);

  const choose = (index) => {
    setTurning(false);
    setOpen(true);
    // Par le chemin le plus court.
    setStep((s) => {
      const move = (((index - s) % count) + count) % count;
      return s + (move > count / 2 ? move - count : move);
    });
  };

  const toggle = () => {
    setOpen(false);
    setTurning((t) => !t);
  };

  return (
    <div>
      <div className="relative mx-auto mt-10 md:mt-14 w-full max-w-[21.25rem] md:max-w-[32.5rem] aspect-square">
        <div aria-hidden="true" className="absolute inset-[14%] rounded-full border-4 border-dotted border-brand-300" />
        <div className="drink-turn absolute inset-0" style={{ transform: `rotate(${-step * angle}deg)` }}>
          {drinks.map((d, i) => (
            <div key={d.id} className="absolute left-[36%] top-[36%] w-[28%] h-[28%]" style={{ transform: `rotate(${i * angle}deg) translateY(-128%)` }}>
              <button type="button" onClick={() => choose(i)} aria-label={`Voir la carte : ${d.label}`}
                className={`drink-turn flex w-full h-full items-center justify-center rounded-full border-4 bg-white ${i === active ? 'border-sun-400' : 'border-brand-700'}`}
                style={{ transform: `rotate(${step * angle - i * angle}deg) scale(${i === active ? 1.2 : 1})` }}>
                <Photo src={d.src} sizes="80px" alt="" className="h-[74%] w-auto object-contain" />
              </button>
            </div>
          ))}
        </div>
        <div className="absolute inset-[31%] flex flex-col items-center justify-center rounded-full bg-gradient-to-b from-brand-800 to-brand-900 px-2 text-center text-white">
          <p className="font-display uppercase leading-none text-lg md:text-3xl">{current.label}</p>
          <p className="mt-1.5 text-xs md:text-lg leading-tight">dès <strong className="whitespace-nowrap text-glow">{gnf(current.from)}</strong></p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {drinks.map((d, i) => (
          <button key={d.id} type="button" onClick={() => choose(i)} aria-pressed={open && i === active} className={`menu-tab ${open && i === active ? 'active' : ''}`}>{d.label}</button>
        ))}
      </div>
      <div className="mt-4 text-center">
        <button type="button" onClick={toggle} className="inline-flex min-h-[44px] items-center gap-2 px-4 font-semibold text-brand-700 hover:text-brand-900">
          {turning ? <><Pause className="w-5 h-5" /> Arrêter la roue</> : <><Play className="w-5 h-5" /> Faire tourner la roue</>}
        </button>
      </div>

      {open && (
        <div key={current.id} className="hero-rise panel mt-6 px-5 py-4 md:px-10 md:py-6">
          <h3 className="sr-only">{current.label}</h3>
          <ul className="sm:columns-2 sm:gap-12">
            {current.items.map((item) => (
              <li key={item.id} className="flex break-inside-avoid items-baseline gap-3 py-2 text-lg">
                <span className="font-semibold text-dark-900">{item.name}</span>
                <span aria-hidden="true" className="min-w-4 flex-1 border-b-[3px] border-dotted border-brand-200" />
                <span className="whitespace-nowrap font-display text-brand-700">{gnf(item.price)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
