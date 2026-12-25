/* Service worker : l'interface se met à jour, les données restent dans ton dossier. */
const V = '2026-12-25.106';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'manifest-phone.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open('enc-' + V).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== 'enc-' + V && k !== 'enc-birdnet').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf('/birdnet/') >= 0) return;   // météo / iNaturalist : jamais interceptés
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open('enc-' + V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
