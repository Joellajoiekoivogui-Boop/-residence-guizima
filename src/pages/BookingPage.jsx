import { useState } from 'react';
import { PartyPopper, Check } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScroll';
import { whatsappLink } from '../data/site';
import { rooms, formatPrice } from '../data/rooms';

export default function BookingPage() {
  useScrollAnimation();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', roomId: '', checkIn: '', checkOut: '', guests: 1, notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedRoom = rooms.find(r => r.id === Number(form.roomId));

  const calcNights = () => {
    if (!form.checkIn || !form.checkOut) return 0;
    const d1 = new Date(form.checkIn);
    const d2 = new Date(form.checkOut);
    const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nights = calcNights();
  const total = selectedRoom ? selectedRoom.price * nights : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    const roomName = selectedRoom ? selectedRoom.name : form.roomId;
    const totalStr = selectedRoom?.price ? `${total.toLocaleString('fr-FR')} GNF` : 'À confirmer';

    const message =
      `🏨 *Nouvelle Réservation — Complexe Nabele Plus*\n\n` +
      `👤 *Nom :* ${form.name}\n` +
      `📧 *Email :* ${form.email}\n` +
      `📞 *Téléphone :* ${form.phone}\n` +
      `🛏️ *Chambre :* ${roomName}\n` +
      `📅 *Arrivée :* ${form.checkIn}\n` +
      `📅 *Départ :* ${form.checkOut}\n` +
      `🌙 *Nuits :* ${nights}\n` +
      `👥 *Voyageurs :* ${form.guests}\n` +
      `💰 *Total estimé :* ${totalStr}\n` +
      (form.notes ? `📝 *Notes :* ${form.notes}\n` : '');

    window.open(
      whatsappLink(message),
      '_blank'
    );

    setSubmitted(true);
  };

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  if (submitted) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center bg-white dark:bg-dark-950">
        <div className="text-center px-4 animate-on-scroll">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-brand-500/15 flex items-center justify-center">
            <PartyPopper className="w-10 h-10 text-brand-500" strokeWidth={1.5} />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
            Réservation Envoyée !
          </h1>
          <p className="text-dark-500 dark:text-dark-400 max-w-md mx-auto mb-4">
            Merci <strong className="text-brand-500">{form.name}</strong> ! Votre demande de réservation a été envoyée avec succès.
          </p>
          {selectedRoom && (
            <div className="bg-dark-50 dark:bg-dark-900 rounded-2xl p-6 max-w-sm mx-auto mb-8 text-left">
              <p className="text-sm text-dark-400 mb-2">Récapitulatif :</p>
              <p className="text-dark-900 dark:text-white font-semibold">{selectedRoom.name}</p>
              <p className="text-sm text-dark-500">{form.checkIn} → {form.checkOut} ({nights} nuit{nights > 1 ? 's' : ''})</p>
              <p className="text-brand-500 font-display text-xl font-bold mt-2">{selectedRoom.price ? `${total.toLocaleString('fr-FR')} GNF` : 'À confirmer'}</p>
            </div>
          )}
          <p className="text-dark-400 text-sm mb-6">
            Nous vous contacterons par email ou téléphone pour confirmer votre réservation.
          </p>
          <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', roomId: '', checkIn: '', checkOut: '', guests: 1, notes: '' }); }}
            className="btn-outline-brand">Nouvelle réservation</button>
        </div>
      </main>
    );
  }

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/nabele/piscine-facade.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-brand-400 uppercase tracking-[0.3em] text-sm mb-3">Votre Séjour</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Réservation</h1>
          <div className="branden-line mt-4" />
        </div>
      </section>

      {/* Form */}
      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto max-w-4xl">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left — Form fields */}
            <div className="lg:col-span-2 space-y-6 animate-on-scroll">
              <h2 className="font-display text-2xl font-bold text-dark-900 dark:text-white">Informations</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Nom complet *</label>
                  <input type="text" required value={form.name} onChange={e => update('name', e.target.value)} className="input-luxury" placeholder="Votre nom" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Email *</label>
                  <input type="email" required value={form.email} onChange={e => update('email', e.target.value)} className="input-luxury" placeholder="email@exemple.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Téléphone *</label>
                  <input type="tel" required value={form.phone} onChange={e => update('phone', e.target.value)} className="input-luxury" placeholder="+224 6XX XX XX XX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Nombre de voyageurs</label>
                  <input type="number" min="1" max="10" value={form.guests} onChange={e => update('guests', e.target.value)} className="input-luxury" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Chambre souhaitée *</label>
                <select required value={form.roomId} onChange={e => update('roomId', e.target.value)} className="input-luxury">
                  <option value="">Choisir une chambre</option>
                  {rooms.map(r => (
                    <option key={r.id} value={r.id}>{r.name} — {formatPrice(r)}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Date d'arrivée *</label>
                  <input type="date" required value={form.checkIn} onChange={e => update('checkIn', e.target.value)} className="input-luxury" min={new Date().toISOString().split('T')[0]} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Date de départ *</label>
                  <input type="date" required value={form.checkOut} onChange={e => update('checkOut', e.target.value)} className="input-luxury" min={form.checkIn || new Date().toISOString().split('T')[0]} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Notes / Demandes spéciales</label>
                <textarea rows="3" value={form.notes} onChange={e => update('notes', e.target.value)} className="input-luxury resize-none" placeholder="Demandes particulières..." />
              </div>

              <button type="submit" className="btn-brand w-full gap-2 text-lg py-4">
                <Check className="w-5 h-5" strokeWidth={2.25} />
                Confirmer la réservation
              </button>
            </div>

            {/* Right — Summary */}
            <div className="animate-on-scroll from-right">
              <div className="sticky top-28 p-6 rounded-2xl bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700">
                <h3 className="font-display text-lg font-semibold text-dark-900 dark:text-white mb-4">Récapitulatif</h3>
                {selectedRoom ? (
                  <>
                    <img src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-40 object-cover rounded-xl mb-4" />
                    <p className="font-semibold text-dark-900 dark:text-white">{selectedRoom.name}</p>
                    <p className="text-sm text-dark-400 mb-4">{formatPrice(selectedRoom)}</p>
                    <div className="border-t border-dark-200 dark:border-dark-700 pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-dark-500">Nuits</span>
                        <span className="text-dark-900 dark:text-white font-medium">{nights}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-dark-500">Voyageurs</span>
                        <span className="text-dark-900 dark:text-white font-medium">{form.guests}</span>
                      </div>
                      <div className="border-t border-dark-200 dark:border-dark-700 pt-3 flex justify-between">
                        <span className="font-semibold text-dark-900 dark:text-white">Total</span>
                        <span className="font-display text-xl font-bold text-brand-500">{selectedRoom.price ? `${total.toLocaleString('fr-FR')} GNF` : 'À confirmer'}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-dark-400 text-sm">Sélectionnez une chambre pour voir le récapitulatif.</p>
                )}
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
