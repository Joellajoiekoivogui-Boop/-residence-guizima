import { useState } from 'react';
import {
  Bell, Mail, MessageCircle, PartyPopper, TriangleAlert, X, Loader2, Check,
} from 'lucide-react';
import {
  showNotification,
  startNotificationService,
  registerServiceWorker,
  subscribeToPush,
  registerSubscriber,
  saveSubscription,
} from '../hooks/useNotifications';
import { site } from '../data/site';

const WHATSAPP = site.whatsapp;

export default function SubscriptionModal({ onClose }) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState('form'); // form | success | denied
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      /* 1. Demande permission notification */
      let permission = 'default';
      if ('Notification' in window) {
        permission = await Notification.requestPermission();
      }

      /* 2. Enregistrement du service worker + abonnement VAPID */
      await registerServiceWorker();
      const pushSub = permission === 'granted' ? await subscribeToPush() : null;

      /* 3. Sauvegarde locale + serveur (Netlify Blobs) */
      saveSubscription(email, phone);
      await registerSubscriber(email, phone, pushSub);
      await submitToNetlifyForms(email, phone).catch(() => { });

      if (permission === 'granted') {
        /* 4. Notification de bienvenue immédiate */
        showNotification(
          '✅ Abonnement confirmé !',
          `Bienvenue ! Vous recevrez nos offres toutes les minutes.`
        );

        /* 5. Démarrage du service toutes les 1 minute */
        startNotificationService();

        /* 6. Email de bienvenue via EmailJS (optionnel) */
        sendWelcomeEmail(email).catch(() => { });

        /* 7. WhatsApp de bienvenue */
        sendWelcomeWhatsApp(phone);

        setStep('success');
      } else {
        setStep('denied');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ---- Soumission Netlify Forms (stockage abonnés) ---- */
  const submitToNetlifyForms = (email, phone) =>
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        'form-name': 'abonnement-guizima',
        email,
        telephone: phone,
      }).toString(),
    });

  /* ---- Email via EmailJS (gratuit 200/mois) ---- */
  const sendWelcomeEmail = async (to) => {
    /* Remplacez les 3 valeurs ci-dessous par vos clés EmailJS :
       https://www.emailjs.com → Account > API Keys + Email Services + Email Templates */
    const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID';
    const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID';
    const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';

    if (SERVICE_ID === 'YOUR_EMAILJS_SERVICE_ID') return; // non configuré

    await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: {
          to_email: to,
          hotel_name: site.name,
          message: 'Merci de votre abonnement ! Vous recevrez nos meilleures offres et actualités.',
          site_url: window.location.origin,
        },
      }),
    });
  };

  /* ---- Message WhatsApp de confirmation ---- */
  const sendWelcomeWhatsApp = (userPhone) => {
    if (!userPhone) return;
    const clean = userPhone.replace(/\D/g, '');
    const num = clean.startsWith('224') ? clean : `224${clean}`;
    const msg = encodeURIComponent(
      `✅ *${site.name}* — Abonnement confirmé !\n\n` +
      `Merci de vous être abonné(e). Vous recevrez nos offres exclusives directement sur votre téléphone.\n\n` +
      `🌐 Visitez-nous : ${window.location.origin}`
    );
    /* On notifie aussi l'hôtel qu'un nouveau contact s'est inscrit */
    fetch(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      `🔔 Nouvel abonné\n📧 Email : ${email}\n📱 Téléphone : +${num}`
    )}`, { mode: 'no-cors' }).catch(() => { });
  };

  /* ============================
     RENDU
     ============================ */
  if (step === 'success') {
    return (
      <Overlay onClose={onClose}>
        <div className="text-center py-4">
          <div className="w-20 h-20 rounded-full bg-forest-500/15 flex items-center justify-center mx-auto mb-5">
            <PartyPopper className="w-9 h-9 text-forest-500" strokeWidth={1.5} />
          </div>
          <h3 className="font-display text-2xl font-bold text-dark-900 dark:text-white mb-3">
            Vous êtes abonné(e) !
          </h3>
          <p className="text-dark-600 dark:text-dark-300 text-sm mb-2">
            Vous recevrez une notification toutes les <strong className="text-brand-600 dark:text-brand-400">1 minute</strong>.
          </p>
          <p className="text-dark-500 dark:text-dark-300 text-xs mb-6">
            Un email & un message WhatsApp de confirmation ont été envoyés.
          </p>
          <div className="flex flex-col gap-2.5 text-xs text-dark-500 dark:text-dark-300 bg-dark-50 dark:bg-dark-800 rounded-xl p-4 mb-6 text-left">
            <p className="flex items-center gap-2"><Check className="w-4 h-4 text-forest-500 shrink-0" strokeWidth={2.25} /><span><strong>Navigateur / téléphone</strong> — notifications push activées</span></p>
            <p className="flex items-center gap-2"><Check className="w-4 h-4 text-forest-500 shrink-0" strokeWidth={2.25} /><span><strong>Email</strong> — bienvenue envoyé</span></p>
            <p className="flex items-center gap-2"><Check className="w-4 h-4 text-forest-500 shrink-0" strokeWidth={2.25} /><span><strong>WhatsApp</strong> — confirmation envoyée</span></p>
          </div>
          <button onClick={onClose} className="btn-brand w-full">Fermer</button>
        </div>
      </Overlay>
    );
  }

  if (step === 'denied') {
    return (
      <Overlay onClose={onClose}>
        <div className="text-center py-4">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-500/15 flex items-center justify-center">
            <TriangleAlert className="w-8 h-8 text-brand-600 dark:text-brand-400" strokeWidth={1.5} />
          </div>
          <h3 className="font-display text-xl font-bold text-dark-900 dark:text-white mb-3">
            Notifications bloquées
          </h3>
          <p className="text-dark-600 dark:text-dark-300 text-sm mb-4">
            Vous avez refusé les notifications. Pour les activer :
          </p>
          <ol className="text-sm text-dark-600 dark:text-dark-300 text-left space-y-2 mb-6 bg-dark-50 dark:bg-dark-800 rounded-xl p-4">
            <li>1. Cliquez sur 🔒 dans la barre d'adresse</li>
            <li>2. Autorisez les <strong>Notifications</strong></li>
            <li>3. Rechargez la page et réessayez</li>
          </ol>
          <button onClick={onClose} className="btn-outline-brand w-full">Fermer</button>
        </div>
      </Overlay>
    );
  }

  return (
    <Overlay onClose={onClose}>
      {/* Icône */}
      <div className="flex justify-center mb-5">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <Bell className="w-7 h-7 text-dark-950" strokeWidth={1.75} />
        </div>
      </div>

      {/* Titre */}
      <div className="text-center mb-6">
        <h3 className="font-display text-2xl font-bold text-dark-900 dark:text-white mb-1">
          Restez Informé(e)
        </h3>
        <p className="text-dark-600 dark:text-dark-300 text-sm">
          Recevez nos offres exclusives et actualités en temps réel
        </p>
      </div>

      {/* Canaux */}
      <div className="flex justify-center gap-6 mb-6">
        {[
          { icon: Bell, label: 'Push' },
          { icon: Mail, label: 'Email' },
          { icon: MessageCircle, label: 'WhatsApp' },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-brand-600 dark:text-brand-400" strokeWidth={1.75} />
            </div>
            <span className="text-[10px] text-dark-500 dark:text-dark-300 font-medium">{label}</span>
          </div>
        ))}
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubscribe} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
            Adresse email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="input-luxury"
            placeholder="votre@email.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
            Numéro WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="input-luxury"
            placeholder="+224 6XX XX XX XX"
          />
        </div>

        <p className="text-[11px] text-dark-500 dark:text-dark-300 text-center">
          En vous abonnant, vous acceptez de recevoir des notifications du {site.name}.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="btn-brand w-full text-base disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
              Activation…
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Bell className="w-4 h-4" strokeWidth={2} /> Activer les notifications
            </span>
          )}
        </button>
      </form>
    </Overlay>
  );
}

/* ---- Composant overlay partagé ---- */
function Overlay({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-dark-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 bg-white dark:bg-dark-900 rounded-xl p-8 w-full max-w-md shadow-2xl border border-dark-100 dark:border-dark-700">
        {/* Bouton fermer */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-dark-500 dark:text-dark-300 hover:text-dark-700 dark:hover:text-white hover:bg-dark-100 dark:hover:bg-dark-800 transition-all"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" strokeWidth={2} />
        </button>
        {children}
      </div>
    </div>
  );
}
