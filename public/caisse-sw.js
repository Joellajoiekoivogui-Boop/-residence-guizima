/* Caisse sans connexion : fichiers gardés par src/lib/cashOffline.js. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

const kept = (request) => caches.open('caisse').then((c) => c.match(request, { ignoreSearch: true }));

// La page : la version en ligne d'abord ; celle du téléphone si le réseau manque ou tarde.
async function page(request) {
  const saved = await kept('/caisse');
  if (!saved) return fetch(request);
  const online = fetch(request).then((r) => (r.ok ? r : saved));
  const late = new Promise((done) => { setTimeout(done, 3000, saved); });
  return Promise.race([online, late]).catch(() => saved);
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    if (url.pathname.replace(/\/$/, '') === '/caisse') e.respondWith(page(e.request));
  } else if (/^\/(assets|fonts|images)\//.test(url.pathname)) {
    e.respondWith(kept(e.request).then((r) => r || fetch(e.request)));
  }
});
