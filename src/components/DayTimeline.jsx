import { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';

/* La journée du complexe, de 10h à 4h du matin (28 = 4h le lendemain). */
const START = 10;
const END = 28;
const TICKS = [10, 13, 16, 19, 22, 25, 28];
const slots = [
  { label: 'Piscine', from: 10, to: 18, hours: '10h à 18h', to_: '/piscine', bar: 'bg-brand-500' },
  { label: 'Restaurant', from: 12, to: 28, hours: '12h à 4h', to_: '/restaurant', bar: 'bg-sun-400' },
  { label: 'Bain de nuit', from: 19, to: 25, hours: '19h à 1h', to_: '/piscine', bar: 'bg-gradient-to-r from-violet-400 to-fuchsia-500' },
];
const pct = (h) => ((h - START) / (END - START)) * 100;

/* La Guinée est à l'heure UTC toute l'année. L'heure est arrondie à la minute. */
const everyMinute = (update) => {
  const t = setInterval(update, 60000);
  return () => clearInterval(t);
};
const conakryHour = () => {
  const d = new Date();
  const h = d.getUTCHours() + d.getUTCMinutes() / 60;
  return h < START ? h + 24 : h;
};

export default function DayTimeline() {
  const now = useSyncExternalStore(everyMinute, conakryHour, () => null); // inconnue dans la page écrite d'avance
  const inRange = now !== null && now <= END;
  const clock = `${Math.floor(now) % 24}h${String(Math.floor((now % 1) * 60)).padStart(2, '0')}`;

  return (
    <div className="day-timeline animate-on-scroll relative pt-10">
      {inRange && (
        <div className="day-now absolute top-0 bottom-9 w-px bg-dark-900 pointer-events-none" style={{ left: `${pct(now)}%` }}>
          <span className={`absolute top-0 whitespace-nowrap rounded-full bg-brand-700 px-3 py-1 text-xs font-semibold text-white ${now > 23 ? 'right-0' : now < 14 ? 'left-0' : '-translate-x-1/2'}`}>
            {clock} en Guinée
          </span>
        </div>
      )}
      <ul className="space-y-5 pt-4">
        {slots.map((s) => (
          <li key={s.label}>
            <Link to={s.to_} className="group relative block">
              <span className="flex mb-2" style={{ paddingLeft: `min(${pct(s.from)}%, calc(100% - 13rem))` }}>
                <span className="flex items-baseline gap-x-3 pr-3 bg-white">
                  <span className="font-display text-xl text-dark-900">{s.label}</span>
                  <span className="text-sm text-dark-600">{s.hours}</span>
                </span>
              </span>
              <span className="block h-4 rounded-full bg-brand-100">
                <span className={`day-bar block h-full rounded-full ${s.bar} group-hover:brightness-95`} style={{ marginLeft: `${pct(s.from)}%`, width: `${pct(s.to) - pct(s.from)}%` }} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative h-5 mt-4 text-xs text-dark-600 tabular-nums" aria-hidden="true">
        {TICKS.map((t, i) => (
          <span key={t} className={`absolute ${i === 0 ? '' : i === TICKS.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`} style={{ left: `${pct(t)}%` }}>{t % 24}h</span>
        ))}
      </div>
    </div>
  );
}
