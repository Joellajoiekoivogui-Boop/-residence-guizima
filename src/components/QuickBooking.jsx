import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { stays, night, gnf } from '../data/rooms';
import { useToday } from '../hooks/useToday';

/* Réservation rapide de l'accueil : la formule et la date sont reprises dans le formulaire. */
export default function QuickBooking() {
  const navigate = useNavigate();
  const [stayId, setStayId] = useState(night.id);
  const today = useToday();
  const [chosen, setChosen] = useState(null);
  const date = chosen ?? today;
  const stay = stays.find((s) => s.id === stayId);

  const submit = (e) => {
    e.preventDefault();
    navigate(`/reservation?formule=${stayId}&date=${date}`);
  };

  return (
    <form onSubmit={submit} className="panel hero-rise mt-8 grid grid-cols-1 gap-4 p-5 md:grid-cols-[1.4fr_1fr_auto_auto] md:items-end md:gap-5 md:p-6">
      <label className="block">
        <span className="block mb-1.5 font-semibold text-dark-900">Formule</span>
        <select value={stayId} onChange={(e) => setStayId(e.target.value)} className="input-luxury">
          {stays.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="block mb-1.5 font-semibold text-dark-900">Date</span>
        <input type="date" required min={today} value={date} onChange={(e) => setChosen(e.target.value)} className="input-luxury" />
      </label>
      <p className="flex items-baseline justify-between md:block md:min-w-[11rem]">
        <span className="text-dark-600">{stay.perNight ? 'Prix par nuit' : 'Prix'}</span>
        <span key={stayId} className="total-pop block font-display text-2xl text-dark-900">{gnf(stay.price)}</span>
      </p>
      <button type="submit" className="btn-brand">Réserver</button>
    </form>
  );
}
