/* Notifications — Résidence Guizima */

/* Clé publique VAPID (générée et stockée dans Netlify env) */
export const VAPID_PUBLIC_KEY =
  'BFF0lSvnxj5fdL5YW1QCn2JjIbwE6t7F9VLZq0GMQ2M7CoVE_aHRZNgleCF9jJHbTqILt577KNLrp9tYTf9vXLg';

const INTERVAL_MS = 60 * 1000; // 1 minute

const MESSAGES = [
  { title: '🏨 Résidence Guizima',  body: 'Suite Présidentielle disponible ce weekend. Réservez maintenant !' },
  { title: '🍽️ Restaurant Guizima', body: 'Ce soir : soirée gastronomique africaine. Réservez votre table !' },
  { title: '🏊 Piscine Guizima',    body: 'Piscine ouverte 7h–22h. Venez vous détendre au soleil !' },
  { title: '⭐ Offre Exclusive',    body: '-20 % sur votre prochain séjour — offre valable 48h !' },
  { title: '🌿 Plein Air Guizima',  body: 'Découvrez nos jardins tropicaux et terrasse panoramique.' },
  { title: '💆 Bien-être & Luxe',   body: 'Jacuzzi et espace détente disponibles. Réservez en ligne.' },
];

let intervalId  = null;
let msgIndex    = 0;

/* Affiche une notification via le Service Worker */
export function showNotification(title, body, url = '/') {
  if (Notification.permission !== 'granted') return;

  const payload = { type: 'SHOW_NOTIFICATION', title, body, icon: '/favicon.ico', url };

  if (navigator.serviceWorker?.controller) {
    navigator.serviceWorker.controller.postMessage(payload);
  } else {
    new Notification(title, { body, icon: '/favicon.ico' });
  }
}

/* Boucle toutes les 1 minute (quand la page est ouverte) */
export function startNotificationService() {
  if (intervalId) return;
  intervalId = setInterval(() => {
    const msg = MESSAGES[msgIndex % MESSAGES.length];
    msgIndex++;
    showNotification(msg.title, msg.body);
  }, INTERVAL_MS);
}

export function stopNotificationService() {
  clearInterval(intervalId);
  intervalId = null;
}

/* Enregistrement Service Worker */
export async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('/sw.js');
    await navigator.serviceWorker.ready;
    return reg;
  } catch {
    return null;
  }
}

/* Abonnement VAPID push (notifications même navigateur fermé) */
export async function subscribeToPush() {
  try {
    const reg = await navigator.serviceWorker.ready;
    if (!reg.pushManager) return null;

    const existing = await reg.pushManager.getSubscription();
    if (existing) return existing;

    const sub = await reg.pushManager.subscribe({
      userVisibleOnly:      true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
    });
    return sub;
  } catch {
    return null;
  }
}

/* Enregistre l'abonné côté serveur (Netlify Function + Blobs) */
export async function registerSubscriber(email, phone, pushSubscription) {
  try {
    await fetch('/api/subscribe', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        email,
        phone,
        pushSubscription: pushSubscription?.toJSON() ?? null,
      }),
    });
  } catch (err) {
    console.warn('registerSubscriber error:', err);
  }
}

/* Sauvegarde locale */
export function saveSubscription(email, phone) {
  localStorage.setItem('guizima-sub', JSON.stringify({
    email, phone, subscribedAt: new Date().toISOString(),
  }));
}

export function getSubscription() {
  try {
    const raw = localStorage.getItem('guizima-sub');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSubscription() {
  localStorage.removeItem('guizima-sub');
  stopNotificationService();
}

/* Utilitaire : convertir base64url → Uint8Array pour VAPID */
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64  = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw     = window.atob(base64);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}
