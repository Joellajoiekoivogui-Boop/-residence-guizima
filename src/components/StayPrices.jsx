import { Link } from 'react-router-dom';
import { stays, gnf } from '../data/rooms';

/* Tarifs des chambres, tels qu'affichés au complexe. */
export default function StayPrices() {
  return (
    <ul className="board stagger">
      {stays.map((s) => (
        <li key={s.id} className="animate-on-scroll">
          <Link to={`/reservation?formule=${s.id}`} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-4 md:py-5">
            <span className="font-display text-xl md:text-2xl text-dark-900 group-hover:text-brand-600 transition-colors">{s.name}</span>
            <span className="price-pill group-hover:bg-sun-300 sm:row-span-2">{gnf(s.price)}</span>
            <span className="max-sm:col-span-2 max-sm:mt-1 text-dark-600">{s.detail}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
