import Photo from './Photo';
import { Link } from 'react-router-dom';
import { nightPrice } from '../data/rooms';

export default function RoomCard({ room }) {
  return (
    <Link to={`/chambres/${room.slug}`} className="card animate-on-scroll group">
      <span className="img-zoom block aspect-[4/3] overflow-hidden">
        <Photo src={room.image} alt={room.name} className="w-full h-full object-cover" loading="lazy" />
      </span>
      <h3 className="card-label">{room.name}</h3>
      <span className="flex flex-1 flex-col items-center justify-between gap-4 p-5 text-center">
        <span className="text-dark-600">{room.amenities.map((a, i) => (i ? a.toLowerCase() : a)).join(', ')}</span>
        <span className="price-pill">{nightPrice(room)}</span>
      </span>
    </Link>
  );
}
