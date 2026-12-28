import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Download, Loader2, MessageCircle, Plus, Send, Smartphone, Trash2 } from 'lucide-react';
import { gnf, stays } from '../data/rooms';
import { poolPrices } from '../data/pool';
import { today } from '../hooks/useToday';
import { keepOffline } from '../lib/cashOffline';
import { drawReceipt, openCash, receiptLink, toPdf, validKey } from '../lib/cash';

/* Caisse : crée les reçus. Page sans lien dans le site ; il faut le lien privé (outils/cle-caisse.mjs). */

// Chaque personne a sa série de numéros : deux téléphones ne donnent jamais le même.
const signers = [
  { id: 'joel', name: 'Joël', prefix: '', first: 3 },
  { id: 'marceline', name: 'Marceline', prefix: 'MA-', first: 1 },
  { id: 'massa', name: 'Massa', prefix: 'MS-', first: 1 },
];
const price = (id) => stays.find((s) => s.id === id).price;
// Prix de départ. Chacun les change ensuite dans « Mes prix » ; ils restent sur le téléphone.
const sitePrices = [
  ['Chambre avec accès à la piscine', price('nuitee-piscine')],
  ['Chambre, nuitée', price('nuitee')],
  ['Chambre, journée', price('journee')],
  ['Chambre simple, 1 heure', price('simple-1h')],
  ['Chambre VIP, 1 heure', price('vip-1h')],
  ...poolPrices.map((p) => [p.label, p.price]),
  ["Accès à la piscine et découpage du gâteau d'anniversaire", 250000],
].map(([label, unit]) => ({ label, unit }));
const payments = ['Orange Money', 'Mobile Money', 'Espèces'];

const load = (name, fallback) => { try { return JSON.parse(localStorage.getItem(`caisse-${name}`)) ?? fallback; } catch { return fallback; } };
const save = (name, value) => { try { localStorage.setItem(`caisse-${name}`, JSON.stringify(value)); } catch { /* stockage refusé */ } };

const nextNumber = ({ id, prefix, first }) => prefix + String(load(`numero-${id}`, first)).padStart(3, '0');
const line = (label = '', unit = '') => ({ id: crypto.randomUUID(), label, from: '', to: '', count: 1, unit });
const totalOf = (items) => items.reduce((sum, i) => sum + (Number(i.count) || 0) * (Number(i.unit) || 0), 0);
const grouped = (n) => (n === '' ? '' : Number(n).toLocaleString('fr-FR').replace(/\s/g, '\u00a0'));
const digits = (s) => s.replace(/\D/g, '');
const spaced = (phone) => {
  const d = digits(phone).replace(/^(00)?224(?=\d{9}$)/, '');
  return d.length === 9 ? d.replace(/(\d{3})(\d\d)(\d\d)(\d\d)/, '$1 $2 $3 $4') : phone.trim();
};

const blank = (signer) => ({
  signer: signer.id, cashier: load(`nom-${signer.id}`, signer.name), number: nextNumber(signer),
  date: today(), client: '', phone: '', room: '', payment: payments[0], items: [line()],
});

export default function CashPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [key, setKey] = useState(undefined); // undefined : vérification, null : refusé

  const [link, setLink] = useState('');

  useEffect(() => {
    document.title = 'Caisse Nabélé';
    keepOffline();
    const fresh = hash.slice(1);
    const code = validKey(fresh) ? fresh : load('cle', '');
    openCash(code).then((opened) => {
      setKey((current) => opened ?? current ?? null);
      if (opened) save('cle', code);
      if (opened && hash) navigate('/caisse', { replace: true }); // le lien privé ne reste pas affiché
    });
  }, [hash, navigate]);

  if (key) return <Cash signingKey={key} />;
  return (
    <main className="mx-auto max-w-md px-4 pt-16 pb-24 text-center">
      <h1 className="section-title">{key === null ? 'Accès réservé' : 'Ouverture…'}</h1>
      {key === null && (
        <form className="mt-6 grid gap-4" onSubmit={(e) => { e.preventDefault(); navigate(`/caisse#${link.trim().split('#').at(-1)}`, { replace: true }); }}>
          <Field label="Collez ici le lien privé de la caisse"><input required autoComplete="off" value={link} onChange={(e) => setLink(e.target.value)} className="input-luxury" /></Field>
          {hash && <p role="alert" className="font-semibold text-red-700">Ce lien ne fonctionne pas. Demandez-le au responsable.</p>}
          <button type="submit" className="btn-brand">Ouvrir la caisse</button>
        </form>
      )}
    </main>
  );
}

function Cash({ signingKey }) {
  const [form, setForm] = useState(() => blank(signers.find((s) => s.id === load('signataire', '')) ?? signers[0]));
  const [editing, setEditing] = useState(null); // numéro du reçu rouvert
  const [history, setHistory] = useState(() => load('recus', []));
  const [prices, setPrices] = useState(() => load('prix', sitePrices));
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const output = useRef(null);

  const set = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }));
  const setItem = (id, name) => (e) => setForm((f) => ({ ...f, items: f.items.map((i) => (i.id === id ? { ...i, [name]: e.target.value } : i)) }));
  const total = totalOf(form.items);

  useEffect(() => { if (result) output.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, [result]);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.preview); }, [result]);

  const chooseSigner = (signer) => {
    save('signataire', signer.id);
    setForm((f) => ({ ...f, signer: signer.id, cashier: load(`nom-${signer.id}`, signer.name), number: editing ?? nextNumber(signer) }));
  };

  const addPreset = (e) => {
    const preset = prices[e.target.value];
    e.target.value = '';
    setForm((f) => {
      const filled = f.items.filter((i) => i.label.trim() || i.unit !== '');
      return { ...f, items: [...filled, preset ? { ...line(preset.label, preset.unit), from: filled.at(-1)?.from ?? '' } : line()] };
    });
  };

  const changePrices = (next) => { setPrices(next); save('prix', next); };

  const restart = () => {
    setForm(blank(signers.find((s) => s.id === form.signer)));
    setEditing(null);
    setResult(null);
    setError('');
    window.scrollTo({ top: 0 });
  };

  const reopen = (saved) => {
    setForm({ ...saved, items: saved.items.map((i) => ({ ...i, id: crypto.randomUUID() })) });
    setEditing(saved.number);
    setResult(null);
    setError('');
    window.scrollTo({ top: 0 });
  };

  const submit = async (e) => {
    e.preventDefault();
    const number = form.number.trim();
    if (total <= 0) return setError('Indiquez le prix de la prestation.');
    if (form.items.some((i) => i.to && (!i.from || i.to <= i.from))) return setError('La date de fin doit venir après la date de début.');
    if (number !== editing && history.some((h) => h.number === number)) {
      return setError(`Le reçu n° ${number} existe déjà. Rouvrez-le dans la liste pour le corriger, ou changez le numéro.`);
    }
    setBusy(true);
    setError('');
    try {
      const signer = signers.find((s) => s.id === form.signer);
      const cashier = form.cashier.trim();
      const room = form.room.trim();
      const fields = [number, form.date, form.client.trim(), spaced(form.phone), /^\d+$/.test(room) ? `N° ${room}` : room, form.payment, cashier, signer.name,
        form.items.map((i) => [i.label.trim(), i.from, i.to, Number(i.count), Number(i.unit)])];
      const link = await receiptLink(signingKey, fields);
      const page = await drawReceipt(fields, link);
      const pdf = await toPdf(page, link);
      const preview = URL.createObjectURL(await new Promise((done) => { page.canvas.toBlob(done, 'image/jpeg', 0.85); }));
      const file = new File([pdf], `recu-${number.toLowerCase().replace(/[^\w-]+/g, '-')}-nabele-plus.pdf`, { type: 'application/pdf' });

      const saved = { ...form, number };
      const list = [saved, ...history.filter((h) => h.number !== number && h.number !== editing)].slice(0, 200);
      setHistory(list);
      save('recus', list);
      save(`nom-${signer.id}`, cashier);
      const rank = Number(number.slice(signer.prefix.length));
      if (number.startsWith(signer.prefix) && rank >= load(`numero-${signer.id}`, signer.first)) save(`numero-${signer.id}`, rank + 1);
      setEditing(number);
      setResult({ file, preview, link, number, phone: digits(spaced(form.phone)), total });
    } catch {
      setError("Le reçu n'a pas pu être créé. Vérifiez votre connexion, puis réessayez.");
    } finally {
      setBusy(false);
    }
    return undefined;
  };

  return (
    <main className="px-4 pt-5 pb-16 md:pb-24">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-center gap-3 font-display text-lg text-brand-700">
          <img src="/images/nabele/logo.png" alt="Complexe Nabélé Plus" width="520" height="407" className="h-20 w-auto" />
        </div>
        <h1 className="section-title text-center">{editing && !result ? <>Corriger <span>n° {editing}</span></> : <>Nouveau <span>reçu</span></>}</h1>

        <form onSubmit={submit} className="panel mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 p-4 sm:p-7">
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 font-semibold text-dark-700">Signature</legend>
            <div className="grid grid-cols-3 gap-2">
              {signers.map((s) => (
                <button key={s.id} type="button" aria-pressed={form.signer === s.id} onClick={() => chooseSigner(s)}
                  className={`min-h-[64px] rounded-2xl border-[3px] px-1 text-[clamp(1.05rem,5.6vw,2.1rem)] leading-tight whitespace-nowrap transition-colors ${form.signer === s.id ? 'border-brand-700 bg-brand-100 text-brand-700' : 'border-brand-200 text-dark-600 hover:border-brand-500'}`}
                  style={{ fontFamily: "'Mr Dafoe', cursive" }}>{s.name}</button>
              ))}
            </div>
          </fieldset>
          <Field label="Nom du caissier"><input required maxLength={60} value={form.cashier} onChange={set('cashier')} className="input-luxury" /></Field>
          <Field label="Reçu n°"><input required maxLength={12} value={form.number} onChange={set('number')} className="input-luxury" /></Field>
          <Field label="Nom du client"><input required maxLength={60} autoComplete="off" value={form.client} onChange={set('client')} className="input-luxury" /></Field>
          <Field label="Téléphone du client"><input type="tel" maxLength={20} autoComplete="off" placeholder="6XX XX XX XX" value={form.phone} onChange={set('phone')} className="input-luxury" /></Field>
          <Field label="Chambre (facultatif)"><input maxLength={24} autoComplete="off" placeholder="3" value={form.room} onChange={set('room')} className="input-luxury" /></Field>
          <Field label="Date du reçu"><input type="date" required value={form.date} onChange={set('date')} className="input-luxury" /></Field>

          <div className="sm:col-span-2 space-y-4">
            <p className="font-semibold text-dark-700">Prestations</p>
            {form.items.map((i, n) => (
              <div key={i.id} role="group" aria-label={`Prestation ${n + 1}`} className="grid grid-cols-2 gap-3 rounded-2xl border-[3px] border-brand-200 p-3 sm:p-4">
                <Field label="Désignation" className="col-span-2"><input required maxLength={90} value={i.label} onChange={setItem(i.id, 'label')} className="input-luxury" /></Field>
                <Field label="Le / du" className="max-[359px]:col-span-2"><input type="date" value={i.from} onChange={setItem(i.id, 'from')} className="input-luxury !px-3" /></Field>
                <Field label="Au (facultatif)" className="max-[359px]:col-span-2"><input type="date" min={i.from} value={i.to} onChange={setItem(i.id, 'to')} className="input-luxury !px-3" /></Field>
                <Field label="Nombre"><input type="number" inputMode="numeric" required min="1" max="999" value={i.count} onChange={setItem(i.id, 'count')} className="input-luxury !px-3" /></Field>
                <Field label="Prix (GNF)"><PriceInput required value={i.unit} onChange={setItem(i.id, 'unit')} /></Field>
                {form.items.length > 1 && (
                  <button type="button" onClick={() => setForm((f) => ({ ...f, items: f.items.filter((x) => x.id !== i.id) }))}
                    className="col-span-2 inline-flex min-h-[44px] items-center gap-2 justify-self-start font-semibold text-red-700"><Trash2 className="h-5 w-5" /> Retirer</button>
                )}
              </div>
            ))}
            {form.items.length < 8 && (
              <label className="relative flex min-h-[54px] items-center justify-center gap-2 rounded-full border-[3px] border-brand-700 px-4 font-display text-brand-700 focus-within:ring-2">
                <Plus className="h-5 w-5" strokeWidth={2.5} /> Ajouter une prestation
                <select defaultValue="" onChange={addPreset} aria-label="Ajouter une prestation" className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
                  <option value="" disabled>Choisir…</option>
                  {prices.map((p, n) => p.label.trim() && <option key={n} value={n}>{p.label}{p.unit !== '' && ` (${gnf(Number(p.unit))})`}</option>)}
                  <option value="autre">Autre…</option>
                </select>
              </label>
            )}
          </div>

          <Field label="Mode de paiement" className="sm:col-span-2">
            <select value={form.payment} onChange={set('payment')} className="input-luxury">{payments.map((p) => <option key={p}>{p}</option>)}</select>
          </Field>
          <p className="sm:col-span-2 flex flex-wrap items-baseline justify-between gap-x-4 rounded-[20px] bg-sun-400 px-5 py-3 font-display text-dark-900">
            <span className="text-lg">Total payé</span><span className="whitespace-nowrap text-2xl md:text-3xl">{gnf(total)}</span>
          </p>
          {error && <p role="alert" className="sm:col-span-2 font-semibold text-red-700">{error}</p>}
          <button type="submit" disabled={busy} className="btn-brand gap-2 sm:col-span-2 disabled:opacity-60">
            {busy && <Loader2 className="h-5 w-5 animate-spin" />} {editing ? 'Refaire le reçu' : 'Créer le reçu'}
          </button>
        </form>

        {result && <Result ref={output} result={result} onRestart={restart} />}
        {!result && editing && <p className="mt-4 text-center"><button type="button" onClick={restart} className="link-arrow min-h-[44px]">Annuler et faire un nouveau reçu</button></p>}

        <PriceList prices={prices} onChange={changePrices} />
        <InstallApp />

        {history.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl text-dark-900">Reçus faits sur ce téléphone</h2>
            <ul className="board mt-4">
              {history.map((h) => (
                <li key={h.number} className="flex items-center justify-between gap-4 py-4">
                  <span className="min-w-0"><b className="font-semibold">N° {h.number}</b> <span className="break-words">{h.client}</span><span className="block text-dark-600">{gnf(totalOf(h.items))}</span></span>
                  <button type="button" onClick={() => reopen(h)} className="min-h-[44px] shrink-0 font-semibold text-brand-700 underline underline-offset-4">Rouvrir</button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}

/* Prix tapé avec ses espaces : 350 000. */
function PriceInput({ value, onChange, ...props }) {
  return (
    <input inputMode="numeric" autoComplete="off" value={grouped(value)} className="input-luxury !px-3"
      onChange={(e) => onChange({ target: { value: digits(e.target.value).slice(0, 8) } })} {...props} />
  );
}

function PriceList({ prices, onChange }) {
  const set = (n, name) => (e) => onChange(prices.map((p, i) => (i === n ? { ...p, [name]: e.target.value } : p)));
  return (
    <details className="group panel mt-10 p-4 sm:p-6">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 font-display text-2xl text-dark-900 [&::-webkit-details-marker]:hidden">
        Mes prix <ChevronDown className="h-6 w-6 text-brand-700 transition-transform group-open:rotate-180" strokeWidth={2.5} aria-hidden="true" />
      </summary>
      <p className="mt-2 text-dark-600">Changez, ajoutez ou retirez vos prix. Ils sont enregistrés tout de suite sur ce téléphone, sans changer les prix affichés sur le site.</p>
      <ul className="mt-5 space-y-4">
        {prices.map((p, n) => (
          <li key={n} className="grid grid-cols-[minmax(0,1fr)_44px] items-end gap-x-3 gap-y-2 border-b-2 border-dotted border-brand-300 pb-4 sm:grid-cols-[minmax(0,1fr)_10rem_44px]">
            <input aria-label={`Nom de la prestation ${n + 1}`} placeholder="Nom de la prestation" maxLength={90} value={p.label} onChange={set(n, 'label')} className="input-luxury !px-3 max-sm:col-span-2" />
            <PriceInput aria-label={`Prix de la prestation ${n + 1}`} placeholder="Prix (GNF)" value={p.unit} onChange={set(n, 'unit')} />
            <button type="button" aria-label={`Retirer ${p.label || 'cette prestation'}`} onClick={() => onChange(prices.filter((_, i) => i !== n))}
              className="flex h-[54px] items-center justify-center text-red-700"><Trash2 className="h-5 w-5" /></button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => onChange([...prices, { label: '', unit: '' }])} className="btn-outline-brand mt-5 w-full gap-2"><Plus className="h-5 w-5" strokeWidth={2.5} /> Ajouter un prix</button>
    </details>
  );
}

function InstallApp() {
  const [prompt, setPrompt] = useState(() => window.installPrompt ?? null);
  const [installed, setInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true);

  useEffect(() => {
    const ready = () => setPrompt(window.installPrompt);
    const done = () => setInstalled(true);
    window.addEventListener('installable', ready);
    window.addEventListener('appinstalled', done);
    return () => { window.removeEventListener('installable', ready); window.removeEventListener('appinstalled', done); };
  }, []);

  if (installed) return null;
  const apple = /iPhone|iPad/.test(navigator.userAgent);
  const install = async () => {
    await prompt.prompt();
    window.installPrompt = null; // le navigateur n'accepte la demande qu'une fois
    setPrompt(null);
  };
  return (
    <section className="panel mt-6 p-4 sm:p-6">
      <h2 className="flex items-center gap-3 font-display text-2xl text-dark-900"><Smartphone className="h-6 w-6 text-brand-700" strokeWidth={2.5} aria-hidden="true" /> Installer la caisse</h2>
      {prompt
        ? <button type="button" onClick={install} className="btn-brand mt-4 w-full">Installer l'application</button>
        : (
          <p className="mt-2 text-dark-600">
            {apple
              ? "Copiez d'abord le lien privé. Dans Safari, touchez Partager, puis « Sur l'écran d'accueil ». À la première ouverture, collez le lien privé."
              : "Ouvrez cette page dans Chrome, touchez le menu ⋮ en haut à droite, puis « Installer l'application » ou « Ajouter à l'écran d'accueil »."}
          </p>
        )}
    </section>
  );
}

function Result({ ref, result: { file, preview, link, number, phone, total }, onRestart }) {
  const [message, setMessage] = useState('');
  const canShare = navigator.canShare?.({ files: [file] });

  const download = () => {
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  const share = () => navigator.share({ files: [file] })
    .catch((err) => { if (err.name !== 'AbortError') setMessage("Le partage n'a pas fonctionné. Téléchargez le PDF."); });
  const text = `Bonjour, voici votre reçu n° ${number} du Complexe Nabélé Plus, d'un montant de ${gnf(total)} : ${link}`;

  return (
    <section ref={ref} className="mt-10 scroll-mt-24" aria-label={`Reçu n° ${number}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
        {canShare && <button type="button" onClick={share} className="btn-brand gap-2"><Send className="h-5 w-5" /> Envoyer le PDF</button>}
        <button type="button" onClick={download} className={`${canShare ? 'btn-outline-brand' : 'btn-brand'} gap-2`}><Download className="h-5 w-5" /> Télécharger le PDF</button>
        {/^6\d{8}$/.test(phone) && (
          <a href={`https://wa.me/224${phone}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className="btn-outline-brand gap-2">
            <MessageCircle className="h-5 w-5" /> Lien au client sur WhatsApp
          </a>
        )}
      </div>
      {message && <p role="alert" className="mt-3 text-center text-red-700">{message}</p>}
      <img src={preview} alt={`Reçu n° ${number}`} className="mt-6 w-full rounded-xl border-2 border-brand-200" />
      <p className="mt-6 text-center"><button type="button" onClick={onRestart} className="btn-brand">Nouveau reçu</button></p>
    </section>
  );
}

function Field({ label, className = '', children }) {
  return <label className={`block min-w-0 ${className}`}><span className="mb-1.5 block font-semibold text-dark-700">{label}</span>{children}</label>;
}
