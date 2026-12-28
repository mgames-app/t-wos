// Minimal service worker: makes the app installable. It keeps no copy, and at every open it asks the server whether
// the page has changed: GitHub Pages lets browsers reuse a page for 10 minutes, so a plain fetch could show the old one.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' }));
});
