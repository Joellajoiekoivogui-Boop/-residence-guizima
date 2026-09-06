import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScroll';

const navLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/a-propos', label: 'À propos' },
  { path: '/chambres', label: 'Chambres' },
  { path: '/restaurant', label: 'Restaurant' },
  { path: '/espace-plein-air', label: 'Plein Air' },
  { path: '/piscine', label: 'Piscine' },
  { path: '/galerie', label: 'Galerie' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar({ isDark, toggleTheme, onSubscribe }) {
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

  const iconBtn = `inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ${
    isScrolled
      ? 'text-dark-600 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800'
      : 'text-white/90 hover:bg-white/10'
  }`;

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 dark:bg-dark-950/95 backdrop-blur-xl shadow-lg shadow-black/5'
            : 'bg-gradient-to-b from-black/45 via-black/20 to-transparent'
        }`}
      >
        <nav className="container-custom mx-auto px-4 md:px-8">
          <div className="flex items-center h-20 gap-3">

            {/* Logo — zone gauche */}
            <div className="flex-1 flex justify-start min-w-0">
              <Link to="/" className="flex items-center gap-3 group shrink min-w-0">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/20 group-hover:shadow-gold-500/40 transition-shadow">
                  <span className="font-display font-semibold text-[22px] leading-none text-dark-950">G</span>
                </span>
                <span className="flex flex-col justify-center gap-[3px] min-w-0">
                  <span className={`font-display font-semibold text-[17px] leading-none tracking-tight transition-colors truncate ${
                    isScrolled ? 'text-dark-900 dark:text-white' : 'text-white'
                  }`}>
                    Guizima
                  </span>
                  <span className={`text-[9px] font-semibold uppercase tracking-[0.24em] leading-none transition-colors ${
                    isScrolled ? 'text-gold-600 dark:text-gold-400' : 'text-gold-300'
                  }`}>
                    Résidence
                  </span>
                </span>
              </Link>
            </div>

            {/* Liens — zone centrale (centrée) */}
            <div className="hidden lg:flex items-center gap-1 shrink-0">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-full text-sm font-medium leading-none transition-colors duration-300 ${
                    location.pathname === link.path
                      ? 'text-gold-500 bg-gold-500/10'
                      : isScrolled
                      ? 'text-dark-600 dark:text-dark-300 hover:text-gold-500 dark:hover:text-gold-400'
                      : 'text-white/85 hover:text-white'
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

              <button id="theme-toggle" onClick={toggleTheme} className={iconBtn} aria-label="Changer de thème">
                {isDark
                  ? <Sun className="w-[19px] h-[19px]" strokeWidth={1.75} />
                  : <Moon className="w-[19px] h-[19px]" strokeWidth={1.75} />}
              </button>

              <Link
                to="/reservation"
                className="hidden md:inline-flex items-center gap-1.5 btn-gold text-sm !px-5 !py-2.5 ml-1"
              >
                Réserver
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>

              {/* Bouton menu mobile */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                  isScrolled ? 'text-dark-900 dark:text-white' : 'text-white'
                }`}
                aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen
                  ? <X className="w-6 h-6" strokeWidth={2} />
                  : <Menu className="w-6 h-6" strokeWidth={2} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Menu mobile — hors du header pour éviter le containing-block du backdrop-filter */}
      <div
        className={`lg:hidden fixed left-0 right-0 z-40 bg-white dark:bg-dark-950 transition-all duration-300 overflow-y-auto ${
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
              className={`px-4 py-3.5 rounded-xl text-lg font-medium transition-colors duration-200 ${
                location.pathname === link.path
                  ? 'text-gold-500 bg-gold-500/10'
                  : 'text-dark-700 dark:text-dark-200 hover:text-gold-500 hover:bg-gold-500/5 active:bg-gold-500/10'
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
            className="btn-gold mt-4 gap-1.5 text-center text-base"
            style={{ transitionDelay: isMenuOpen ? `${navLinks.length * 40}ms` : '0ms' }}
          >
            Réserver maintenant
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
      </div>

      {/* Fond du menu mobile */}
      <div
        className={`lg:hidden fixed inset-0 z-30 bg-dark-950/50 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '80px' }}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}
