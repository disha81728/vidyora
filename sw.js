// RGPV Study App — Service Worker for Offline / PWA support
const CACHE_NAME = 'rgpv-study-v6';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './data/content.js',
  './data/notes/toc.js',
  './data/notes/dbms.js',
  './data/notes/cyber.js',
  './data/notes/iwt.js',
  './data/notes/linux.js',
  './data/pyq_answers.js',
  './js/mindmaps.js',
  './js/verifiers.js',
  './js/playground.js',
  './js/app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(resp => {
        if (!resp || resp.status !== 200 || resp.type !== 'basic') return resp;
        const clone = resp.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        return resp;
      }).catch(() => {
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
