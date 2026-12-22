import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { site, whatsappLink } from '../data/site';
import { useScrollAnimation } from '../hooks/useScroll';

export default function ContactPage() {
  useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const link = whatsappLink(
    `✉️ *Nouveau message — Complexe Nabele Plus*\n\n` +
    `👤 *Nom :* ${form.name}\n` +
    `📧 *Email :* ${form.email}\n` +
    `📌 *Sujet :* ${form.subject}\n\n` +
    form.message
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open(link, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <main>
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/nabele/piscine-reflets.jpg')" }} />
        <div className="absolute inset-0 bg-dark-950/60" />
        <div className="relative z-10 text-center px-4">
          <p className="text-brand-400 uppercase tracking-[0.3em] text-sm mb-3">Parlons ensemble</p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white">Contactez-nous</h1>
          <div className="branden-line mt-4" />
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="animate-on-scroll from-left">
              <p className="text-brand-500 uppercase tracking-[0.2em] text-sm font-medium mb-3">Informations</p>
              <h2 className="font-display text-3xl font-bold text-dark-900 dark:text-white mb-4">Restons en Contact</h2>
              <div className="branden-line-left" />
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed mb-8">
                Une question, une réservation, un événement ? Notre équipe vous répond.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { icon: MapPin, title: "Adresse", detail: site.address },
                  { icon: Phone, title: "Téléphone", detail: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
                  { icon: Mail, title: "Email", detail: site.email, href: `mailto:${site.email}` },
                  { icon: Clock, title: "Horaires", detail: `Restaurant ouvert tous les jours, ${site.hours}` },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-brand-500" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-semibold text-dark-900 dark:text-white text-sm">{item.title}</p>
                      {item.href ? (
                        <a href={item.href} className="text-dark-500 dark:text-dark-400 text-sm hover:text-brand-500 transition-colors">{item.detail}</a>
                      ) : (
                        <p className="text-dark-500 dark:text-dark-400 text-sm">{item.detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Maps */}
              {site.mapEmbed && <div className="rounded-2xl overflow-hidden h-64 shadow-lg">
                <iframe
                  title="Complexe Nabele Plus — Localisation"
                  src={site.mapEmbed}
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>}
            </div>

            {/* Contact Form */}
            <div className="animate-on-scroll from-right">
              {sent ? (
                <div className="text-center py-20">
                  <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-forest-500/15 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-forest-500" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-dark-900 dark:text-white mb-4">Dernière étape dans WhatsApp</h3>
                  <p className="text-dark-500 dark:text-dark-400 mb-6">Votre message est prêt : appuyez sur « Envoyer » dans WhatsApp pour nous le transmettre.</p>
                  <a href={link} target="_blank" rel="noopener noreferrer" className="btn-brand gap-2 mb-4">
                    Ouvrir WhatsApp <Send className="w-4 h-4" strokeWidth={2} />
                  </a>
                  <br />
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="btn-outline-brand">
                    Écrire un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-dark-50 dark:bg-dark-900 space-y-5">
                  <h3 className="font-display text-xl font-semibold text-dark-900 dark:text-white mb-2">Envoyez-nous un message</h3>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Nom complet *</label>
                    <input type="text" required value={form.name} onChange={e => update('name', e.target.value)} className="input-luxury" placeholder="Votre nom" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Email *</label>
                    <input type="email" required value={form.email} onChange={e => update('email', e.target.value)} className="input-luxury" placeholder="email@exemple.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Sujet *</label>
                    <input type="text" required value={form.subject} onChange={e => update('subject', e.target.value)} className="input-luxury" placeholder="Objet de votre message" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Message *</label>
                    <textarea rows="5" required value={form.message} onChange={e => update('message', e.target.value)} className="input-luxury resize-none" placeholder="Votre message..." />
                  </div>
                  <button type="submit" className="btn-brand w-full gap-2 text-lg">
                    Envoyer sur WhatsApp
                    <Send className="w-4 h-4" strokeWidth={2} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
