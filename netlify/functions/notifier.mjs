/**
 * Netlify Scheduled Function — envoie les notifications push toutes les 1 minute
 * Cron : * * * * *
 */
import webpush from 'web-push';
import { getStore } from '@netlify/blobs';

const VAPID_EMAIL  = 'mailto:joellajoiekoivogui@gmail.com';
const SITE_URL     = 'https://heroic-alfajores-b15b67.netlify.app';

const MESSAGES = [
  { title: '🏨 Résidence Guizima',   body: 'Suite Présidentielle disponible ce weekend. Réservez maintenant !' },
  { title: '🍽️ Restaurant Guizima',  body: 'Ce soir : soirée gastronomique africaine. Réservez votre table !' },
  { title: '🏊 Piscine Guizima',     body: 'Piscine ouverte 7h–22h. Venez vous détendre au soleil !' },
  { title: '⭐ Offre Exclusive',     body: '-20 % sur votre prochain séjour — offre valable 48h !' },
  { title: '🌿 Plein Air Guizima',   body: 'Découvrez nos jardins tropicaux et terrasse panoramique.' },
  { title: '💆 Bien-être & Luxe',    body: 'Jacuzzi et espace détente disponibles. Réservez en ligne.' },
  { title: '🎉 Résidence Guizima',   body: 'Petit-déjeuner buffet inclus ce weekend. Profitez-en !' },
];

let msgIndex = 0;

export const handler = async () => {
  const publicKey  = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;

  if (!publicKey || !privateKey) {
    console.warn('VAPID keys manquantes');
    return { statusCode: 500, body: 'VAPID keys missing' };
  }

  webpush.setVapidDetails(VAPID_EMAIL, publicKey, privateKey);

  try {
    const store = getStore('subscribers');
    const { blobs } = await store.list();

    if (!blobs.length) {
      console.log('Aucun abonné');
      return { statusCode: 200, body: 'no subscribers' };
    }

    const msg = MESSAGES[msgIndex % MESSAGES.length];
    msgIndex++;

    const payload = JSON.stringify({
      title: msg.title,
      body:  msg.body,
      icon:  '/favicon.ico',
      url:   SITE_URL,
    });

    const results = await Promise.allSettled(
      blobs.map(async (blob) => {
        const sub = await store.get(blob.key, { type: 'json' });
        if (!sub?.pushSubscription) return;

        await webpush.sendNotification(sub.pushSubscription, payload);
      })
    );

    const sent   = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.filter(r => r.status === 'rejected').length;

    console.log(`Notifications: ${sent} envoyées, ${failed} échouées`);
    return { statusCode: 200, body: `sent:${sent} failed:${failed}` };

  } catch (err) {
    console.error('notifier error:', err);
    return { statusCode: 500, body: err.message };
  }
};
