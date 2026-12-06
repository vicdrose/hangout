self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first passthrough. Keeps PWA installable without breaking live assets.
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
