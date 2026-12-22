import { Link } from 'react-router-dom';
import { stays, gnf } from '../data/rooms';

/* Tarifs des chambres, tels qu'affichés au complexe. */
export default function StayPrices() {
  return (
    <ul className="board stagger">
      {stays.map((s) => (
        <li key={s.id} className="animate-on-scroll">
          <Link to={`/reservation?formule=${s.id}`} className="group flex items-center justify-between gap-4 py-4 md:py-5">
            <span>
              <span className="block font-display text-xl md:text-2xl text-dark-900 group-hover:text-brand-600 transition-colors">{s.name}</span>
              <span className="text-dark-600">{s.detail}</span>
            </span>
            <span className="price-pill group-hover:bg-sun-300">{gnf(s.price)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
