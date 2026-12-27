import { useEffect } from 'react';

/* Dès que le premier écran est affiché, toutes les autres photos de la page se chargent d'avance :
   elles sont déjà là quand on descend. Sauf si le téléphone est en mode économie de données. */
export function usePhotosAhead(pathname) {
  useEffect(() => {
    if (navigator.connection?.saveData) return undefined;
    const stop = new AbortController();
    const once = { once: true, signal: stop.signal };
    const loadAll = () => document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
    if (document.readyState !== 'complete') {
      window.addEventListener('load', loadAll, once);
    } else {
      const first = document.querySelector('main img[fetchpriority="high"]');
      if (!first || first.complete) loadAll();
      else ['load', 'error'].forEach((type) => first.addEventListener(type, loadAll, once));
    }
    return () => stop.abort();
  }, [pathname]);
}
