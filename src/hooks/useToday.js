import { useSyncExternalStore } from 'react';

/* La Guinée est à l'heure UTC toute l'année. */
export const today = () => new Date().toISOString().split('T')[0];

const everyMinute = (update) => {
  const t = setInterval(update, 60000);
  return () => clearInterval(t);
};

/* Date du jour, tenue à jour si la page reste ouverte.
   Vide dans les pages préparées à la construction du site : elles seront lues un autre jour. */
export const useToday = () => useSyncExternalStore(everyMinute, today, () => '');
