import { useState, useEffect, useCallback } from 'react';

export function useScrollAnimation() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('attend');
            observer.unobserve(entry.target);
          }
        });
      },
      // Marge haute immense : ce qu'un défilement rapide a sauté s'affiche aussi.
      // Marge basse : le mouvement part quand l'élément est vraiment à l'écran.
      { rootMargin: '100000px 0px -7% 0px' }
    );

    // Seul ce qui est sous l'écran attend son tour.
    const below = [...document.querySelectorAll('.animate-on-scroll')].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    below.forEach((el) => {
      el.classList.add('attend');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { scrollY, isScrolled };
}
