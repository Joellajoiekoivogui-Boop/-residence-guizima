import Photo from '../components/Photo';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, Check } from 'lucide-react';
import PageHero from '../components/PageHero';
import { useScrollAnimation } from '../hooks/useScroll';
import { whatsappLink } from '../data/site';
import { rooms, stays, gnf } from '../data/rooms';

/* Une nuitée se termine au plus tôt le lendemain de l'arrivée. */
const nextDay = (date) => {
  const d = date ? new Date(date) : new Date();
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().split('T')[0];
};

export default function BookingPage() {
  useScrollAnimation();
  const [params] = useSearchParams();
  const askedRoom = rooms.find(r => r.slug === params.get('chambre'));
  const preselected = askedRoom?.id ?? '';
  const firstStay = stays.find(s => s.id === params.get('formule'))?.id ?? askedRoom?.stayId ?? '';
  const today = new Date().toISOString().split('T')[0];
  const dateParam = params.get('date') ?? '';
  const firstDate = /^\d{4}-\d{2}-\d{2}$/.test(dateParam) && dateParam >= today ? dateParam : '';
  const [form, setForm] = useState({
    name: '', email: '', phone: '', stayId: firstStay, roomId: preselected, checkIn: firstDate, checkOut: '', guests: 1, notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedRoom = rooms.find(r => r.id === Number(form.roomId));

  const stay = stays.find(s => s.id === form.stayId);

  const calcNights = () => {
    if (!form.checkIn || !form.checkOut) return 0;
    const d1 = new Date(form.checkIn);
    const d2 = new Date(form.checkOut);
    const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nights = stay?.perNight ? calcNights() : 0;
  const total = stay ? stay.price * (stay.perNight ? nights : 1) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    const roomName = selectedRoom ? selectedRoom.name : 'Sans préférence';
    const totalStr = gnf(total);

    const message =
      `🏨 *Nouvelle Réservation — Complexe Nabélé Plus*\n\n` +
      `👤 *Nom :* ${form.name}\n` +
      `📧 *E-mail :* ${form.email}\n` +
      `📞 *Téléphone :* ${form.phone}\n` +
      `🏷️ *Formule :* ${stay.name} (${gnf(stay.price)}${stay.perNight ? ' par nuit' : ''})\n` +
      `🛏️ *Chambre souhaitée :* ${roomName}\n` +
      (stay.perNight
        ? `📅 *Arrivée :* ${form.checkIn}\n📅 *Départ :* ${form.checkOut}\n🌙 *Nuits :* ${nights}\n`
        : `📅 *Date :* ${form.checkIn}\n`) +
      `👥 *Voyageurs :* ${form.guests}\n` +
      `💰 *Total estimé :* ${totalStr}\n` +
      (form.notes ? `📝 *Notes :* ${form.notes}\n` : '');

    const url = whatsappLink(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(url);
  };

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  /* Une chambre qui a sa propre nuitée ne peut pas être demandée au prix d'une autre nuitée. */
  const pickRoom = (roomId) => setForm(prev => {
    const own = rooms.find(r => r.id === Number(roomId))?.stayId;
    const current = stays.find(s => s.id === prev.stayId);
    return { ...prev, roomId, stayId: own && (!current || current.perNight) ? own : prev.stayId };
  });
  const pickStay = (next) => setForm(prev => {
    const own = rooms.find(r => r.id === Number(prev.roomId))?.stayId;
    return { ...prev, stayId: next.id, roomId: own && next.perNight && next.id !== own ? '' : prev.roomId };
  });

  if (submitted) {
    return (
      <main className="pt-28 pb-16 min-h-screen flex items-center justify-center bg-white">
        <div className="text-center px-4">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-brand-500/15 flex items-center justify-center">
            <MessageCircle className="w-10 h-10 text-brand-600" strokeWidth={1.5} />
          </div>
          <h1 className="section-title mb-4">
            Dernière étape dans WhatsApp
          </h1>
          <p className="text-dark-600 max-w-md mx-auto mb-4">
            Merci {form.name}. Votre demande est prête : appuyez sur « Envoyer » dans WhatsApp pour nous la transmettre.
          </p>
          {stay && (
            <div className="panel p-6 max-w-sm mx-auto mb-8 text-left">
              <p className="text-dark-900 font-semibold">{stay.name}</p>
              <p className="text-sm text-dark-600">{stay.perNight ? `${form.checkIn} → ${form.checkOut} (${nights} nuit${nights > 1 ? 's' : ''})` : form.checkIn}</p>
              <p className="text-brand-700 font-display text-xl mt-2">{gnf(total)}</p>
            </div>
          )}
          <p className="text-dark-500 text-sm mb-6">
            La réservation est confirmée quand nous vous répondons.
          </p>
          <a href={submitted} target="_blank" rel="noopener noreferrer" className="btn-brand gap-2 mb-4">Ouvrir WhatsApp</a>
          <br />
          <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', stayId: '', roomId: '', checkIn: '', checkOut: '', guests: 1, notes: '' }); }}
            className="btn-outline-brand">Nouvelle réservation</button>
        </div>
      </main>
    );
  }

  return (
    <main>
      {/* Hero */}
      <PageHero image="/images/nabele/chambre-orange.jpg" title="Votre" accent="réservation" text="Remplissez le formulaire : votre demande part sur notre WhatsApp." />

      {/* Form */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-6xl">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left — Form fields */}
            <div className="lg:col-span-2 space-y-6 animate-on-scroll">
              <h2 className="font-display text-2xl font-bold text-dark-900">Informations</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">Nom complet *</label>
                  <input type="text" required value={form.name} onChange={e => update('name', e.target.value)} className="input-luxury" placeholder="Votre nom" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">E-mail *</label>
                  <input type="email" required value={form.email} onChange={e => update('email', e.target.value)} className="input-luxury" placeholder="email@exemple.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">Téléphone *</label>
                  <input type="tel" required value={form.phone} onChange={e => update('phone', e.target.value)} className="input-luxury" placeholder="+224 6XX XX XX XX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">Nombre de voyageurs</label>
                  <input type="number" min="1" max="10" value={form.guests} onChange={e => update('guests', e.target.value)} className="input-luxury" />
                </div>
              </div>

              <fieldset>
                <legend className="block text-sm font-medium text-dark-700 mb-2">Formule *</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stays.map(st => (
                    <label key={st.id} className="stay-option">
                      <input type="radio" name="formule" required value={st.id} checked={form.stayId === st.id} onChange={() => pickStay(st)} className="mt-1.5 accent-brand-600" />
                      <span className="flex-1">
                        <span className="block font-semibold text-dark-900">{st.name}</span>
                        <span className="block text-sm text-dark-600">{st.detail}</span>
                        <span className="block mt-1 font-semibold text-brand-700">{gnf(st.price)}{st.perNight && ' par nuit'}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">Chambre souhaitée</label>
                <select value={form.roomId} onChange={e => pickRoom(e.target.value)} className="input-luxury">
                  <option value="">Sans préférence</option>
                  {rooms.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">{stay && !stay.perNight ? 'Date *' : "Date d'arrivée *"}</label>
                  <input type="date" required value={form.checkIn} onChange={e => update('checkIn', e.target.value)} className="input-luxury" min={new Date().toISOString().split('T')[0]} />
                </div>
                {(!stay || stay.perNight) && <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">Date de départ *</label>
                  <input type="date" required value={form.checkOut} onChange={e => update('checkOut', e.target.value)} className="input-luxury" min={nextDay(form.checkIn)} />
                </div>}
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1.5">Notes / Demandes spéciales</label>
                <textarea rows="3" value={form.notes} onChange={e => update('notes', e.target.value)} className="input-luxury resize-none" placeholder="Demandes particulières..." />
              </div>

              <button type="submit" className="btn-brand w-full gap-2 text-lg py-4">
                <Check className="w-5 h-5" strokeWidth={2.25} />
                Envoyer sur WhatsApp
              </button>
            </div>

            {/* Right — Summary */}
            <div className="animate-on-scroll from-right">
              <div className="sticky top-28 p-6 panel">
                <h3 className="font-display text-lg font-semibold text-dark-900 mb-4">Récapitulatif</h3>
                {selectedRoom && <Photo src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-40 object-cover frame mb-4" />}
                {stay ? (
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between gap-4"><dt className="text-dark-600">Formule</dt><dd className="text-right font-medium text-dark-900">{stay.name}</dd></div>
                    {selectedRoom && <div className="flex justify-between gap-4"><dt className="text-dark-600">Chambre</dt><dd className="font-medium text-dark-900">{selectedRoom.name}</dd></div>}
                    {stay.perNight && <div className="flex justify-between gap-4"><dt className="text-dark-600">Nuits</dt><dd className="font-medium text-dark-900">{nights || 'Choisissez vos dates'}</dd></div>}
                    <div className="flex justify-between items-baseline gap-4 border-t-[3px] border-dotted border-brand-300 pt-3">
                      <dt className="font-semibold text-dark-900">Total</dt>
                      <dd key={total} className="total-pop font-display text-2xl text-brand-700">{total ? gnf(total) : `${gnf(stay.price)} / nuit`}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="text-dark-600 text-sm">Choisissez une formule pour voir le total.</p>
                )}
                <p className="mt-4 text-xs text-dark-600">Aucun remboursement n'est possible après versement.</p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
