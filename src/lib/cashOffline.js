/* Garde sur le téléphone tout ce qu'il faut à la caisse : elle s'ouvre et fait des reçus même sans connexion.
   public/caisse-sw.js sert ces fichiers. */
export async function keepOffline() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  try {
    await navigator.serviceWorker.register('/caisse-sw.js', { scope: '/caisse' });
    const used = performance.getEntriesByType('resource').map((r) => new URL(r.name))
      .filter((u) => u.origin === window.location.origin && u.pathname.startsWith('/assets/')).map((u) => u.pathname);
    const fonts = ['kanit-400-normal', 'kanit-600-normal', 'kanit-800-italic', 'mr-dafoe-400-normal'].map((f) => `/fonts/${f}.woff2`);
    const wanted = [...new Set(['/caisse', '/images/nabele/logo.png', ...used, ...fonts])];
    const cache = await caches.open('caisse');
    await cache.addAll(wanted); // tout ou rien
    for (const request of await cache.keys()) {
      if (!wanted.includes(new URL(request.url).pathname)) await cache.delete(request); // ancienne version
    }
  } catch { /* hors connexion : la version déjà gardée reste en place */ }
}
