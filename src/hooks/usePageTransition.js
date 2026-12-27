import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation } from 'react-router-dom';

const onScreen = (el) => {
  const { top, bottom } = el.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

/* Passage d'une page à l'autre (API View Transitions, styles dans index.css).
   Renvoie l'adresse de la page à afficher : elle suit la vraie adresse, le temps de photographier l'ancienne page.
   La photo du lien touché devient la grande photo (`photo-key`) de la page suivante. */
export function usePageTransition() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const [first] = useState(location.pathname);
  const touched = useRef(null);

  useEffect(() => {
    const remember = (e) => { touched.current = e.target.closest?.('a[href]') ?? null; };
    document.addEventListener('click', remember, true);
    return () => document.removeEventListener('click', remember, true);
  }, []);

  useLayoutEffect(() => {
    if (location === shown) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (location.pathname === shown.pathname || still || !document.startViewTransition) {
      setShown(location);
      return;
    }

    const big = document.querySelector('.photo-key');
    const plate = document.querySelector('.photo-key + .plate');
    const small = touched.current?.isConnected ? touched.current.querySelector('.img-zoom') : null;
    touched.current = null;
    // Deux éléments ne peuvent pas porter le même nom ; une photo hors de l'écran ne doit pas traverser la page.
    if (big && (small || !onScreen(big))) big.style.viewTransitionName = 'none';
    if (plate && !onScreen(plate)) plate.style.viewTransitionName = 'none';
    if (small) small.style.viewTransitionName = 'photo';

    const transition = document.startViewTransition(() => {
      flushSync(() => setShown(location));
      [big, plate, small].forEach((el) => el?.style.removeProperty('view-transition-name'));
    });
    transition.ready.catch(() => {}); // passage interrompu par un autre : la page change quand même
    transition.finished.catch(() => {});
  }, [location]);

  const native = typeof document !== 'undefined' && 'startViewTransition' in document;
  return { location: shown, className: native || shown.pathname === first ? '' : 'page-in' };
}
