import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { openReceipt } from '../lib/receipt';
import { gnf } from '../data/rooms';
import { site } from '../data/site';

const messages = {
  loading: ['Ouverture du reçu…', ''],
  missing: ['Reçu introuvable', 'Scannez à nouveau le code QR imprimé sur le reçu.'],
  offline: ['Pas de connexion', 'Vérifiez votre connexion internet, puis rechargez la page.'],
};

/* Page sans lien dans le site : on y arrive seulement par le code QR d'un reçu. */
export default function ReceiptPage() {
  const code = useLocation().hash.slice(1);
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    let current = true;
    openReceipt(code)
      .then((receipt) => (receipt ? { status: 'ready', receipt } : { status: 'missing' }), () => ({ status: 'offline' }))
      .then((next) => current && setState(next));
    return () => { current = false; };
  }, [code]);

  if (state.status !== 'ready') {
    const [title, text] = messages[state.status];
    return (
      <main className="px-4 pt-32 pb-24 text-center">
        <h1 className="section-title">{title}</h1>
        <p className="mt-4 text-dark-600">{text}</p>
      </main>
    );
  }

  const r = state.receipt;
  const total = r.price * r.days.length;
  const rows = [
    ['Date', r.date],
    ['Téléphone', r.phone],
    ['Chambre', r.room],
    ['Désignation', r.label],
    ['Jours', r.days.map((d) => <span key={d} className="block">{d}</span>)],
    ['Prix par jour', gnf(r.price)],
    ['Nombre de jours', r.days.length],
    ['Paiement', r.payment],
    ['Caissier', r.cashier],
  ];

  return (
    <main className="px-4 pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="panel mx-auto max-w-xl overflow-hidden">
        <h1 className="card-label !py-4 uppercase !text-2xl md:!text-3xl">Reçu n° {r.number}</h1>
        <div className="p-5 md:p-8">
          <p className="mx-auto flex w-fit items-center gap-2 rounded-full bg-green-700 px-5 py-2 font-semibold text-white">
            <Check className="h-5 w-5" strokeWidth={2.5} /> Payé
          </p>
          <dl className="mt-5">
            {rows.map(([name, value]) => (
              <div key={name} className="flex justify-between gap-5 border-b-2 border-dotted border-brand-300 py-3">
                <dt className="shrink-0 text-dark-600">{name}</dt>
                <dd className="text-right font-semibold text-dark-900">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 flex items-baseline justify-between gap-4 rounded-[20px] bg-sun-400 px-5 py-3 font-display text-dark-900">
            <span className="text-lg">Total payé</span>
            <span className="whitespace-nowrap text-2xl md:text-3xl">{gnf(total)}</span>
          </p>
          <p className="mt-5 text-center text-dark-600">{site.name}, {site.address}<br />Téléphone : {site.phone}</p>
        </div>
      </div>
    </main>
  );
}
