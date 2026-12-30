import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CalendarPlus, MessageCircle, X } from 'lucide-react';
import PageHero from '../components/PageHero';
import EventCard from '../components/EventCard';
import { eventTypes, upcomingEvents } from '../data/events';
import { today, useToday } from '../hooks/useToday';
import { useScrollAnimation } from '../hooks/useScroll';
import { dateParts, formatTime } from '../lib/poster';
import { site, whatsappLink } from '../data/site';
import { poolPrices } from '../data/pool';
import { gnf } from '../data/rooms';

const empty = { type: 'Mariage', name: '', date: '', time: '', guests: '', description: '', contact: '', phone: '' };

export default function EventsPage() {
  useScrollAnimation();
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState('');
  const [asking, setAsking] = useState(false);
  const formRef = useRef(null);
  const { id } = useParams();
  // Arrivée par le lien partagé d'un événement : il passe en premier.
  const events = upcomingEvents(useToday()).sort((a, b) => (b.id === id) - (a.id === id));
  useEffect(() => {
    document.title = `Événements à venir — ${site.name}`;
  }, []);
  // Le formulaire s'ouvre sous le bouton : on l'amène à l'écran.
  useEffect(() => {
    if (asking) formRef.current?.scrollIntoView({ block: 'start' });
  }, [asking]);
  const price = poolPrices.find((p) => p.label === form.type)?.price;
  const field = (key) => ({ value: form[key], onChange: (e) => setForm((f) => ({ ...f, [key]: e.target.value })) });

  const submit = (e) => {
    e.preventDefault();
    const d = dateParts(form.date);
    const link = whatsappLink([
      '*RÉSERVATION D\'ÉVÉNEMENT — Complexe Nabélé Plus*',
      '',
      `*Type :* ${form.type}`,
      `*Événement :* ${form.name}`,
      `*Date :* ${d.weekday} ${d.day} ${d.month} ${d.year}${form.time ? ` à ${formatTime(form.time)}` : ''}`,
      form.guests ? `*Invités :* ${form.guests}` : null,
      form.description ? `*Description :* ${form.description}` : null,
      '',
      `*Nom :* ${form.contact}`,
      `*Téléphone :* ${form.phone}`,
    ].filter((l) => l !== null).join('\n'));
    window.open(link, '_blank', 'noopener,noreferrer');
    setSent(link);
  };

  return (
    <main>
      {events.length ? (
        <section className="bg-white px-4 md:px-8 pt-28 md:pt-32 pb-14 md:pb-20">
          <div className="container-custom">
            <h1 className="section-title text-center">Événements <span>à venir</span></h1>
            <div className="mt-6 md:mt-10 space-y-8 md:space-y-12">
              {events.map((e, i) => <EventCard key={e.id} event={e} priority={i === 0} />)}
            </div>
          </div>
        </section>
      ) : (
        <>
          <PageHero image="/images/nabele/terrasse-lounge.jpg" title="Nos" accent="événements" text="Les événements à venir, et le vôtre à réserver au complexe." />
          <p className="section-padding text-center text-lg text-dark-600">Aucun événement annoncé pour le moment. Le prochain peut être le vôtre&nbsp;!</p>
        </>
      )}

      <section id="reserver" className="section-padding bg-white !pt-0">
        <div className="container-custom max-w-4xl">
          <h2 className="section-title text-center animate-on-scroll">Réservez <span>votre événement</span></h2>
          <p className="mt-4 mx-auto max-w-2xl text-center text-lg text-dark-600">
            Envoyez-nous votre demande sur WhatsApp. Nous préparons l'affiche, puis nous la publions sur ce site et sur notre page Facebook.
          </p>

          {!asking && (
            <div className="mt-6 text-center">
              <button type="button" onClick={() => setAsking(true)} aria-expanded="false" className="btn-brand gap-2">
                <CalendarPlus className="w-5 h-5" strokeWidth={2.5} /> Demander un événement
              </button>
            </div>
          )}

          {asking && (sent ? (
            <div className="panel mt-8 p-6 md:p-10 text-center">
              <h3 className="font-display text-2xl md:text-3xl text-dark-900">Dernière étape dans WhatsApp</h3>
              <p className="mt-3 mb-6 text-lg text-dark-600">Appuyez sur « Envoyer » dans WhatsApp, puis joignez vos photos pour l'affiche.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <a href={sent} target="_blank" rel="noopener noreferrer" className="btn-brand gap-2"><MessageCircle className="w-5 h-5" strokeWidth={2.5} /> Ouvrir WhatsApp</a>
                <button type="button" onClick={() => { setSent(''); setForm(empty); }} className="btn-outline-brand">Nouvelle demande</button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} className="hero-rise panel mt-8 scroll-mt-28 p-5 md:p-10 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl md:text-3xl text-dark-900">Votre demande</h3>
                <button type="button" onClick={() => setAsking(false)} aria-label="Fermer le formulaire" className="flex w-11 h-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 hover:bg-brand-200">
                  <X className="w-6 h-6" strokeWidth={2.5} />
                </button>
              </div>
              <fieldset>
                <legend className="mb-2 font-semibold text-dark-900">Type d'événement</legend>
                <div className="flex flex-wrap gap-2">
                  {eventTypes.map((t) => (
                    <label key={t} className={`menu-tab inline-flex items-center cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-500 ${form.type === t ? 'active' : ''}`}>
                      <input type="radio" name="type" {...field('type')} value={t} checked={form.type === t} className="sr-only" />{t}
                    </label>
                  ))}
                </div>
                {price && <p className="mt-3 text-dark-600">Prix&nbsp;: <span className="price-pill">{gnf(price)}</span></p>}
              </fieldset>
              <Field label="Nom de l'événement *"><input type="text" required maxLength={60} {...field('name')} className="input-luxury" placeholder="Exemple : Mariage de Fatou et Ibrahima" /></Field>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <Field label="Date *"><input type="date" required min={today()} {...field('date')} className="input-luxury" /></Field>
                <Field label="Heure"><input type="time" {...field('time')} className="input-luxury" /></Field>
                <Field label="Nombre d'invités"><input type="number" min="1" inputMode="numeric" {...field('guests')} className="input-luxury" /></Field>
              </div>
              <Field label="Description"><textarea rows="3" maxLength={500} {...field('description')} className="input-luxury resize-none" placeholder="Programme, artistes, tenue, vos souhaits…" /></Field>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Votre nom *"><input type="text" required autoComplete="name" {...field('contact')} className="input-luxury" /></Field>
                <Field label="Votre téléphone *"><input type="tel" required autoComplete="tel" {...field('phone')} className="input-luxury" placeholder="+224 6XX XX XX XX" /></Field>
              </div>
              <button type="submit" className="btn-brand w-full gap-2"><MessageCircle className="w-5 h-5" strokeWidth={2.5} /> Réserver sur WhatsApp</button>
            </form>
          ))}
        </div>
      </section>
    </main>
  );
}

function Field({ label, children }) {
  return <label className="block"><span className="block mb-1.5 font-semibold text-dark-900">{label}</span>{children}</label>;
}
