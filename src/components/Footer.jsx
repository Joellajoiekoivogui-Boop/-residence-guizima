import { Link } from 'react-router-dom';
import {
  BedDouble, UtensilsCrossed, Waves, Trees, SquareParking,
  MapPin, Phone, MessageCircle, Mail, Clock,
} from 'lucide-react';

const services = [
  { icon: BedDouble, label: 'Chambres de luxe' },
  { icon: UtensilsCrossed, label: 'Restaurant gastronomique' },
  { icon: Waves, label: 'Piscine' },
  { icon: Trees, label: 'Espace plein air' },
  { icon: SquareParking, label: 'Parking sécurisé' },
];

export default function Footer() {
  return (
    <footer className="bg-dark-950 text-white pt-16 pb-8">
      <div className="container-custom mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <span className="font-display font-semibold text-xl leading-none text-dark-950 mt-0.5">G</span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display font-semibold text-lg tracking-tight">Guizima</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-400 mt-1">Résidence</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed mb-4">
              Votre oasis de luxe et de sérénité. Vivez une expérience inoubliable au cœur de la Guinée.
            </p>
            <div className="flex gap-3">
              {[
                { name: 'facebook', href: 'https://www.facebook.com/share/p/1E3Ji7NJ2s/' },
                { name: 'instagram', href: '#' },
                { name: 'twitter', href: '#' },
              ].map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target={href !== '#' ? '_blank' : undefined}
                  rel={href !== '#' ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-xl bg-dark-800 hover:bg-gold-500 text-dark-300 hover:text-dark-950 flex items-center justify-center transition-colors duration-300"
                  aria-label={name}
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display font-semibold text-gold-400 mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', l: 'Accueil' },
                { to: '/a-propos', l: 'À propos' },
                { to: '/chambres', l: 'Nos Chambres' },
                { to: '/restaurant', l: 'Restaurant' },
                { to: '/galerie', l: 'Galerie' },
                { to: '/contact', l: 'Contact' },
              ].map(({ to, l }) => (
                <li key={to}>
                  <Link to={to} className="text-dark-400 hover:text-gold-400 transition-colors text-sm">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-gold-400 mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-dark-400">
              {services.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={1.75} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-gold-400 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-dark-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" strokeWidth={1.75} />
                <span>Dapomba, Conakry, Guinée</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" strokeWidth={1.75} />
                <a href="tel:+224621997257" className="hover:text-gold-400 transition-colors">+224 621 997 257</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" strokeWidth={1.75} />
                <a href="https://wa.me/224621997257" target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 transition-colors">WhatsApp : +224 621 997 257</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" strokeWidth={1.75} />
                <a href="mailto:guizima2021@gmail.com" className="hover:text-gold-400 transition-colors">guizima2021@gmail.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" strokeWidth={1.75} />
                <span>24h/24 — 7j/7</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © {new Date().getFullYear()} Résidence Guizima. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-dark-500">
            <a href="#" className="hover:text-gold-400 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }) {
  const icons = {
    facebook: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
    instagram: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
    twitter: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  };
  return icons[name] || null;
}
