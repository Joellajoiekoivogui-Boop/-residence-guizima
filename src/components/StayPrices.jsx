import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { stays, gnf } from '../data/rooms';

/* Tarifs des chambres, tels qu'affichés au complexe. */
export default function StayPrices() {
  return (
    <ul className="stagger divide-y divide-dark-200 border-y border-dark-200">
      {stays.map((s) => (
        <li key={s.id} className="animate-on-scroll">
          <Link to={`/reservation?formule=${s.id}`} className="price-row group flex items-center gap-4 py-5">
            <span className="flex-1">
              <span className="block font-display text-xl text-dark-900">{s.name}</span>
              <span className="text-dark-600">{s.detail}</span>
            </span>
            <span className="shrink-0 font-display text-xl md:text-2xl tabular-nums text-dark-900">{gnf(s.price)}</span>
            <ArrowRight className="hidden sm:block w-5 h-5 shrink-0 text-brand-600 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
