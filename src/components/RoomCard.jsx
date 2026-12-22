import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice } from '../data/rooms';

export default function RoomCard({ room }) {
  return (
    <Link to={`/chambres/${room.slug}`} className="animate-on-scroll group block">
      <div className="overflow-hidden rounded-xl aspect-[4/3] img-zoom">
        <img src={room.image} alt={room.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="flex items-start justify-between gap-4 mt-4">
        <h3 className="font-display text-2xl text-dark-900">{room.name}</h3>
        <ArrowUpRight className="w-6 h-6 mt-1 shrink-0 text-brand-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.75} />
      </div>
      <p className="mt-1 text-sm text-dark-600">{room.amenities.map((a, i) => (i ? a.toLowerCase() : a)).join(', ')}</p>
      <p className="mt-2 font-semibold text-brand-600">{formatPrice(room)}</p>
    </Link>
  );
}
