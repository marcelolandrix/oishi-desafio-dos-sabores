const prefix = 'oishi-desafio-dos-sabores:';
const cacheName = prefix + 'v2';
const artworkCatalog = './assets/artwork.json';
const files = [
  './', './index.html', './css/style.css', './manifest.webmanifest',
  './js/app.js', './js/questions.js', './js/achievements.js', './js/audio.js',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png',
  './assets/backgrounds/menu.webp', './assets/backgrounds/quiz.webp',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const catalog = await fetch(artworkCatalog, { cache: 'reload' });
    if (!catalog.ok) throw new Error('Catálogo de imagens indisponível');
    const official = await catalog.clone().json();
    const cache = await caches.open(cacheName);
    await cache.addAll(files.map(path => new Request(path, { cache: 'reload' })));
    await cache.put(artworkCatalog, catalog);
    // Um arquivo oficial ausente não impede o jogo de funcionar offline.
    await Promise.allSettled(official.map(path => cache.add(new Request('./assets/' + path, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') return (await cache.match('./index.html')) || fetch(request);
    return (await cache.match(request)) || fetch(request);
  })());
});
