import { Link } from 'react-router-dom';
import {
  BedDouble, UtensilsCrossed, Waves, Martini, Disc3,
  MapPin, Phone, MessageCircle, Mail, Clock,
} from 'lucide-react';
import { site, whatsappLink } from '../data/site';

const services = [
  { icon: Disc3, label: 'Boîte américaine' },
  { icon: UtensilsCrossed, label: 'Restaurant' },
  { icon: BedDouble, label: 'Hôtel' },
  { icon: Waves, label: 'Piscine' },
  { icon: Martini, label: 'Lounge & Bar' },
];

export default function Footer() {
  return (
    <footer className="bg-dark-950 text-white pt-16 pb-8">
      <div className="container-custom mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block bg-white rounded-2xl p-3 mb-4">
              <img src="/images/nabele/logo.jpg" alt="Massagui et Fils — Nabele Plus / Nabele" className="w-48 h-auto" loading="lazy" />
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed mb-4">
              Hôtel, restaurant, piscine et boîte américaine réunis en un seul lieu, par Massagui et Fils.
            </p>
            {site.facebook && (
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-dark-800 hover:bg-brand-500 text-dark-300 hover:text-dark-950 flex items-center justify-center transition-colors duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display font-semibold text-brand-400 mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', l: 'Accueil' },
                { to: '/a-propos', l: 'À propos' },
                { to: '/chambres', l: 'Nos Chambres' },
                { to: '/restaurant', l: 'Restaurant' },
                { to: '/lounge', l: 'Boîte & Lounge' },
                { to: '/piscine', l: 'Piscine' },
                { to: '/galerie', l: 'Galerie' },
                { to: '/contact', l: 'Contact' },
              ].map(({ to, l }) => (
                <li key={to}>
                  <Link to={to} className="text-dark-400 hover:text-brand-400 transition-colors text-sm">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-brand-400 mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-dark-400">
              {services.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={1.75} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-brand-400 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-dark-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-500 shrink-0" strokeWidth={1.75} />
                <span>{site.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-brand-500 shrink-0" strokeWidth={1.75} />
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-brand-400 transition-colors">{site.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 mt-0.5 text-brand-500 shrink-0" strokeWidth={1.75} />
                <a href={whatsappLink('Bonjour !')} target="_blank" rel="noopener noreferrer" className="hover:text-brand-400 transition-colors">WhatsApp : {site.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-brand-500 shrink-0" strokeWidth={1.75} />
                <a href={`mailto:${site.email}`} className="hover:text-brand-400 transition-colors">{site.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-brand-500 shrink-0" strokeWidth={1.75} />
                <span>Restaurant : tous les jours, {site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-dark-500">
            <a href="#" className="hover:text-brand-400 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
  );
}
