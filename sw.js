const CACHE_NAME = 'simadin-pwa-v4';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];
const LUCIDE_CDN = 'https://unpkg.com/lucide@latest';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    // Cache the Lucide icon library so icons remain available without internet.
    try { await cache.add(LUCIDE_CDN); } catch (error) {
      console.warn('SIMADIN: Lucide CDN belum berhasil disimpan; akan dicoba saat online.', error);
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google services and application APIs must always use the live network.
  if (/script\.google\.com|googleapis\.com|gstatic\.com/i.test(url.hostname)) return;
  // Lucide is a static icon library: serve the cached copy offline, refresh it online.
  if (url.origin !== self.location.origin) {
    if (url.hostname === 'unpkg.com' && url.pathname.startsWith('/lucide@')) {
      event.respondWith(caches.open(CACHE_NAME).then(async cache => {
        const cached = await cache.match(req);
        const network = fetch(req).then(response => {
          if (response && response.ok) cache.put(req, response.clone());
          return response;
        });
        return cached || network.catch(() => Response.error());
      }));
    }
    return;
  }
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(response => {
      if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy)); }
      return response;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(req, copy)); }
    return response;
  })));
});
