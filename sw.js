const CACHE_NAME = 'heritage-ai-v1.1.0';
const APP_SHELL = [
  './',
  './index.html',
  './translator.html',
  './fairprice.html',
  './audio.html',
  './assets/common.js',
  './assets/database.json',
  './assets/icon.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        // Revalidate same-origin assets in the background
        if (event.request.url.startsWith(self.location.origin)) {
          fetch(event.request)
            .then((networkRes) => {
              if (networkRes && networkRes.ok) {
                caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkRes.clone()));
              }
            })
            .catch(() => {});
        }
        return cached;
      }

      return fetch(event.request)
        .then((networkRes) => {
          if (networkRes && (networkRes.ok || networkRes.type === 'opaque')) {
            const copy = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return networkRes;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        });
    })
  );
});
