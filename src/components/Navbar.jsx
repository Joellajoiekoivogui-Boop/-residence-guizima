import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, Menu, X, ArrowRight } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScroll';

const navLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/a-propos', label: 'À propos' },
  { path: '/chambres', label: 'Chambres' },
  { path: '/restaurant', label: 'Restaurant' },
  { path: '/lounge', label: 'Boîte & Lounge' },
  { path: '/piscine', label: 'Piscine' },
  { path: '/evenements', label: 'Événements' },
  { path: '/galerie', label: 'Galerie' },
  { path: '/contact', label: 'Contact' },
];

const isCurrentPath = (pathname, path) => pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));

export default function Navbar({ onSubscribe }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isScrolled } = useScrollPosition();
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const iconBtn = 'inline-flex items-center justify-center w-10 h-10 rounded-full text-dark-700 hover:bg-dark-100 transition-colors duration-300';

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-md shadow-dark-900/10' : ''}`}
      >
        <nav className="container-custom mx-auto px-4 md:px-8">
          <div className="flex items-center h-20 gap-3">

            {/* Logo — zone gauche */}
            <div className="flex-1 flex justify-start min-w-0">
              <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink min-w-0">
                <span className="shrink-0 flex items-center">
                  <img src="/images/nabele/logo-mk.webp" alt="" className="h-9 sm:h-12 w-auto" />
                </span>
                <span className="flex flex-col justify-center gap-[3px] min-w-0">
                  <span className={`font-display text-[17px] sm:text-[20px] leading-none transition-colors truncate text-dark-900`}>
                    Nabélé Plus
                  </span>
                  <span className={`order-first text-xs font-semibold leading-none transition-colors text-brand-600`}>
                    Complexe
                  </span>
                </span>
              </Link>
            </div>

            {/* Liens — zone centrale (centrée) */}
            <div className="hidden xl:flex items-center gap-0.5 shrink-0">
              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-full text-[15px] font-semibold leading-none transition-colors duration-300 ${
                    isCurrentPath(location.pathname, link.path)
                      ? 'text-brand-700 bg-brand-100'
                      : 'text-dark-700 hover:text-brand-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions — zone droite */}
            <div className="flex-1 flex items-center justify-end gap-1 sm:gap-2 shrink-0">
              <button onClick={onSubscribe} className={iconBtn} aria-label="S'abonner aux notifications" title="Notifications">
                <Bell className="w-[19px] h-[19px]" strokeWidth={1.75} />
              </button>

              <Link
                to="/reservation"
                className="hidden md:inline-flex items-center gap-1.5 btn-brand !text-base !px-5 !py-2.5 ml-1"
              >
                Réserver
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>

              {/* Bouton menu mobile */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors text-dark-900`}
                aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen
                  ? <X key="x" className="tick-in w-6 h-6" strokeWidth={2} />
                  : <Menu key="menu" className="tick-in w-6 h-6" strokeWidth={2} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Menu mobile — hors du header pour éviter le containing-block du backdrop-filter */}
      <div
        className={`xl:hidden fixed left-0 right-0 z-40 bg-white transition-all duration-300 overflow-y-auto ${
          isMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
        style={{ top: '80px', maxHeight: 'calc(100dvh - 80px)' }}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex flex-col p-6 gap-1 pb-safe">
          {navLinks.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-3 rounded-full font-display text-2xl transition-colors duration-200 ${
                isCurrentPath(location.pathname, link.path)
                  ? 'text-brand-500 bg-brand-500/10'
                  : 'text-dark-700 hover:text-brand-500 hover:bg-brand-500/5 active:bg-brand-500/10'
              }`}
              style={{
                transitionDelay: isMenuOpen ? `${i * 40}ms` : '0ms',
                transform: isMenuOpen ? 'translateX(0)' : 'translateX(-16px)',
                opacity: isMenuOpen ? 1 : 0,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/reservation"
            className="btn-brand mt-4 gap-1.5 text-center text-base"
            style={{ transitionDelay: isMenuOpen ? `${navLinks.length * 40}ms` : '0ms' }}
          >
            Réserver maintenant
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
      </div>

      {/* Fond du menu mobile */}
      <div
        className={`xl:hidden fixed inset-0 z-30 bg-dark-950/50 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '80px' }}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}
