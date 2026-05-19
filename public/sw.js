// Simple cache-first service worker for the Spanish Phrasebook PWA
const CACHE_NAME = 'spphrasebook-v1';
const SCOPE = '/spphrasebook/';

// On install, prefetch the app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll([
        SCOPE,
        SCOPE + 'manifest.json',
        SCOPE + 'logo.svg',
        SCOPE + 'icon-maskable-192.png',
        SCOPE + 'icon-maskable-512.png',
      ])
    )
  );
  self.skipWaiting();
});

// Clear old caches on activation
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Cache-first: serve from cache, fall back to network, cache new responses
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          // Only cache successful, same-origin responses
          if (
            response &&
            response.status === 200 &&
            response.type === 'basic'
          ) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
