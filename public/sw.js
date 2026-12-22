/* Service Worker — Complexe Nabélé Plus */
const HOTEL_ORIGIN = self.location.origin;

self.addEventListener('install',  () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));

/* ── Push depuis le serveur (VAPID) ─────────────────────────── */
self.addEventListener('push', (event) => {
  let data = { title: 'Complexe Nabélé Plus', body: 'Hôtel, restaurant, piscine et lounge.', url: HOTEL_ORIGIN };
  try { data = { ...data, ...event.data.json() }; } catch {}

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body:     data.body,
      icon:     data.icon || '/favicon.png',
      badge:    '/favicon.png',
      tag:      'guizima-notif',
      renotify: true,
      vibrate:  [200, 100, 200, 100, 200],
      data:     { url: data.url || HOTEL_ORIGIN },
      actions: [
        { action: 'open',    title: '🏨 Voir le site' },
        { action: 'dismiss', title: '✕ Plus tard'     },
      ],
    })
  );
});

/* ── Message depuis le thread principal (setInterval) ────────── */
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SHOW_NOTIFICATION') {
    const { title, body, icon, url } = event.data;
    event.waitUntil(
      self.registration.showNotification(title, {
        body,
        icon:     icon || '/favicon.png',
        badge:    '/favicon.png',
        tag:      'guizima-notif',
        renotify: true,
        vibrate:  [200, 100, 200],
        data:     { url: url || HOTEL_ORIGIN },
        actions: [
          { action: 'open',    title: '🏨 Voir le site' },
          { action: 'dismiss', title: '✕ Plus tard'     },
        ],
      })
    );
  }
});

/* ── Clic sur la notification ─────────────────────────────────── */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'dismiss') return;

  const url = event.notification.data?.url || HOTEL_ORIGIN;
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if (w.url.startsWith(HOTEL_ORIGIN) && 'focus' in w) return w.focus();
      }
      return clients.openWindow(url);
    })
  );
});
