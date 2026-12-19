/* Offline support: keeps the app working with no signal in the gym. */
const CACHE = 'lift-coach-v18';
const FILES = ['./', 'index.html', 'guide.js', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Network first, so updates you upload show up; fall back to the saved copy offline.
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); if (r.ok || r.type === 'opaque') caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
