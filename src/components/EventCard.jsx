import Photo from './Photo';
import { posterSizes } from '../lib/photo';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Link2, MapPin, Share2 } from 'lucide-react';
import { daysLeft } from '../data/events';
import { useToday } from '../hooks/useToday';
import { site } from '../data/site';
import { dateParts, dateText, drawPoster, eventUrl, formatTime, posterText } from '../lib/poster';

const defaultPhoto = { photo: '/images/nabele/piscine-nuit.jpg', focusY: 0.8 };

async function posterFile(event) {
  let blob;
  if (event.poster) {
    const res = await fetch(event.poster);
    blob = await res.blob();
    if (!res.ok || !blob.type.startsWith('image/')) throw new Error('Affiche introuvable');
  } else {
    const canvas = document.createElement('canvas');
    const paint = await drawPoster(canvas, { time: '', ...(event.photo ? {} : defaultPhoto), ...event });
    paint();
    blob = await new Promise((resolve) => { canvas.toBlob(resolve, 'image/jpeg', 0.92); });
  }
  const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg';
  return new File([blob], `${event.id}.${ext}`, { type: blob.type });
}

/* `compact` : sur téléphone, l'affiche et les boutons seulement. `priority` : affiche chargée avant tout le reste.
   Un événement publié : affiche, date en grand, description et partage en statut ou en story. */
export default function EventCard({ event, compact = false, priority = false }) {
  const [file, setFile] = useState(null);
  const [src, setSrc] = useState(event.poster ?? null);
  const [message, setMessage] = useState('');
  const [shown, setShown] = useState(false);

  const [near, setNear] = useState(false);
  const card = useRef(null);
  const image = useRef(null);

  // Une affiche fournie s'affiche d'abord ; le fichier à partager, plus lourd, se prépare quand la fiche approche de l'écran.
  const ready = (shown && near) || !event.poster;
  useEffect(() => {
    if (image.current?.complete) setShown(true); // affiche arrivée avant le programme du site
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true); }, { rootMargin: '100% 0px' });
    seen.observe(card.current);
    return () => seen.disconnect();
  }, []);

  // L'image est prête avant l'appui sur « Partager » : les téléphones refusent un partage trop tardif.
  useEffect(() => {
    if (!ready) return undefined;
    let current = true;
    let url;
    posterFile(event).then((f) => {
      if (!current) return;
      setFile(f);
      if (!event.poster) {
        url = URL.createObjectURL(f);
        setSrc(url);
      }
    }).catch(() => { if (current) setMessage("L'affiche ne s'est pas chargée. Vérifiez votre connexion."); });
    return () => { current = false; if (url) URL.revokeObjectURL(url); };
  }, [event, ready]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(eventUrl(event));
      setMessage('Lien copié. Collez-le où vous voulez.');
    } catch {
      setMessage(`Lien de l'événement : ${eventUrl(event)}`);
    }
  };

  const share = async () => {
    if (!navigator.canShare?.({ files: [file] })) {
      const url = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setMessage("L'affiche est téléchargée. Ajoutez-la à votre statut, puis collez le lien de l'événement.");
      return;
    }
    try {
      await navigator.share({ files: [file], text: posterText(event) });
    } catch (err) {
      if (err.name !== 'AbortError') setMessage("Le partage n'a pas fonctionné. Réessayez.");
    }
  };

  return (
    <article ref={card} className="panel overflow-hidden grid md:grid-cols-2">
      <Countdown event={event} />
      <div className="flex items-center bg-brand-50">
        {src
          ? <Photo ref={image} src={src} alt={`Affiche : ${event.name}`} sizes={posterSizes} onLoad={() => setShown(true)} onError={() => setShown(true)}
              loading={priority ? undefined : 'lazy'} fetchPriority={priority ? 'high' : undefined}
              className="w-full h-auto" />
          : <div className="w-full aspect-[9/16]" aria-hidden="true" />}
      </div>
      <div className="flex flex-col items-start justify-center gap-4 p-6 md:p-10">
        <div className={`flex flex-col items-start gap-4 ${compact ? 'max-md:hidden' : ''}`}>
        <span className="price-pill">{event.type}</span>
        <h3 className="font-display uppercase text-3xl md:text-5xl text-dark-900">{event.name}</h3>
        <EventDate event={event} />
        <p className="flex items-start gap-2 text-lg font-semibold text-dark-900">
          <MapPin className="w-6 h-6 shrink-0 text-brand-500" strokeWidth={2.5} aria-hidden="true" /> {event.place ?? site.address}
        </p>
        <Description event={event} />
        </div>
        <div className="flex flex-wrap gap-3">
        <button type="button" onClick={share} disabled={!file} className="btn-brand gap-2 disabled:opacity-60">
          <Share2 className="w-5 h-5" strokeWidth={2.5} /> Partager l'affiche
        </button>
        <button type="button" onClick={copyLink} className="btn-outline-brand gap-2">
          <Link2 className="w-5 h-5" strokeWidth={2.5} /> Copier le lien
        </button>
        </div>
        <p className="max-w-full break-words text-dark-600" role="status">{message || 'En statut WhatsApp ou en story Facebook.'}</p>
      </div>
    </article>
  );
}

/* En-tête de la fiche : nombre de jours restants. */
function Countdown({ event }) {
  const today = useToday();
  const days = today && daysLeft(event, today);

  const label = { 0: "C'est aujourd'hui\u00a0!", 1: "C'est demain\u00a0!" }[days] ?? (today && days < 0 && 'En ce moment');
  return (
    <header className="md:col-span-2 flex items-center justify-center gap-3 md:gap-5 bg-gradient-to-b from-brand-800 to-brand-900 px-4 py-4 font-display uppercase text-2xl md:text-4xl text-white">
      {label || (
        <>
          Plus que
          <span className="rounded-2xl bg-sun-400 px-4 md:px-6 text-5xl md:text-7xl leading-tight text-dark-900">{today ? days : '\u2007'}</span>
          jours
        </>
      )}
    </header>
  );
}

/* Début de la description, puis le texte complet avec « Voir plus ». */
function Description({ event }) {
  const [open, setOpen] = useState(false);
  const flat = event.description.replace(/\s*\n+\s*/g, ' ');
  // Une première phrase courte se suffit ; sinon on coupe entre deux mots.
  const sentence = flat.match(/^.{20,80}?[.!?](?=\s)/)?.[0];
  const short = flat.length > 80 ? sentence ?? `${flat.slice(0, 70).replace(/[\s,;:.]+\S*$/, '')}…` : flat;
  const hasMore = short !== flat || Boolean(event.organizer);

  return (
    <div className="text-lg text-dark-700">
      <p className="whitespace-pre-line">{open ? event.description : short}</p>
      {open && event.organizer && <p className="mt-3 text-base text-dark-600">Organisation : {event.organizer}</p>}
      {hasMore && (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
          className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900">
          {open ? 'Voir moins' : 'Voir plus'}
          <ChevronDown className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function EventDate({ event }) {
  const d = dateParts(event.date);
  const end = dateParts(event.endDate);

  if (end && end.month === d.month && end.year === d.year) {
    return (
      <p className="font-display text-brand-500">
        <span className="sr-only">{dateText(event)}</span>
        <span aria-hidden="true">
          <span className="flex items-baseline gap-2 md:gap-4 text-xl md:text-3xl uppercase">
            du <span className="text-[clamp(3.5rem,19vw,8rem)] leading-none">{d.day}</span>
            au <span className="text-[clamp(3.5rem,19vw,8rem)] leading-none">{end.day}</span>
          </span>
          <span className="block mt-1 uppercase text-3xl md:text-5xl text-dark-900">{d.month} {d.year}</span>
          {event.time && <span className="block text-xl md:text-2xl">à {formatTime(event.time)}</span>}
        </span>
      </p>
    );
  }

  return (
    <p className="flex items-center gap-4 font-display text-brand-500">
      <span className="text-[6rem] md:text-[8rem] leading-none">{d.day}</span>
      <span className="uppercase leading-tight">
        <span className="block text-xl md:text-2xl">{end ? 'du' : d.weekday}</span>
        <span className="block text-3xl md:text-5xl text-dark-900">{d.month}</span>
        <span className="block text-xl md:text-2xl normal-case">
          {end ? `au ${end.day} ${end.month} ${end.year}` : d.year}{event.time && ` à ${formatTime(event.time)}`}
        </span>
      </span>
    </p>
  );
}
