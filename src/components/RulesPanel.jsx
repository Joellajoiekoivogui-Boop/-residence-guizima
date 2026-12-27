import { Backpack, Search } from 'lucide-react';

// Interdictions de la boîte. Pour corriger un mot, changez seulement le texte de droite.
const forbidden = [
  ['cigarette', 'Cigarette'],
  ['couteau', 'Couteau'],
  ['seringue', 'Seringue'],
  ['tranchant', 'Objet tranchant'],
  ['ciseaux', 'Ciseaux'],
  ['arme', 'Arme à feu'],
  ['survetement', 'Survêtement'],
  ['sandales', 'Sandales'],
  ['nourriture', 'Nourriture'],
  ['ballon', 'Ballon'],
];

const item = 'flex flex-col items-center gap-2 w-[29%] md:w-[13%]';
const label = 'font-display text-base md:text-lg leading-tight text-dark-900';

export default function RulesPanel() {
  return (
    <div className="mt-14 md:mt-20 text-center">
      <h2 className="section-title animate-on-scroll">Ce qui est <span className="!text-red-600">interdit</span></h2>
      <ul className="mt-8 mx-auto max-w-4xl flex flex-wrap justify-center gap-x-[4%] md:gap-x-[3%] gap-y-6 rounded-[24px] border-4 border-red-600 bg-white px-3 py-7 md:px-6 md:py-9">
        <li className={item}>
          <span aria-hidden="true" className="flex aspect-square w-full max-w-[7.5rem] items-center justify-center rounded-full border-[9px] md:border-[11px] border-[#e80000] font-display text-4xl md:text-5xl !not-italic text-dark-900">-18</span>
          <span className={label}>Moins de 18&nbsp;ans</span>
        </li>
        {forbidden.map(([file, text]) => (
          <li key={file} className={item}>
            <img src={`/images/interdits/${file}.webp`} alt="" width="240" height="240" loading="lazy" decoding="async" className="w-full max-w-[7.5rem] h-auto" />
            <span className={label}>{text}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 mx-auto max-w-4xl flex items-center justify-center gap-4 rounded-[24px] border-4 border-brand-700 bg-white px-5 py-5 text-left">
        <span aria-hidden="true" className="relative shrink-0 flex h-16 w-16 items-center justify-center rounded-full bg-brand-700 text-white">
          <Backpack className="h-8 w-8" strokeWidth={2} />
          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-sun-400 text-dark-900"><Search className="h-4 w-4" strokeWidth={3} /></span>
        </span>
        <p>
          <span className="block font-display text-xl md:text-2xl text-dark-900">Sacs fouillés à l'entrée</span>
          <span className="text-dark-600">Vous pouvez venir avec votre sac.</span>
        </p>
      </div>
    </div>
  );
}
