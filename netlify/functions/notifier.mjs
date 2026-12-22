/**
 * Netlify Scheduled Function — envoie les notifications push toutes les 1 minute
 * Cron : * * * * *
 */
import webpush from 'web-push';
import { getStore } from '@netlify/blobs';

const VAPID_EMAIL  = 'mailto:joellajoiekoivogui@gmail.com';
const SITE_URL     = process.env.URL || 'https://complexe-residence-guizima.netlify.app';

const MESSAGES = [
  { title: 'Complexe Nabele Plus', body: 'Hôtel, restaurant, piscine et lounge réunis en un seul lieu.' },
  { title: 'Restaurant Nabele Plus', body: 'Ouvert tous les jours de 12h à 4h. Découvrez notre carte !' },
  { title: 'Poisson braisé', body: 'À partir de 80 000 GNF, avec salade, frites ou attiéké.' },
  { title: 'Piscine Nabele Plus', body: 'Venez profiter de notre piscine, de jour comme de nuit.' },
  { title: 'Lounge & Bar', body: 'Nos salons vous accueillent en soirée.' },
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
      icon:  '/favicon.png',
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
