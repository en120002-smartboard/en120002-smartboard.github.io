const CACHE_NAME = 'en120002-board-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './app.js',
  './manifest.webmanifest',
  './assets/cover_hero.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/u1_disasters.jpg',
  './assets/u1_places.jpg',
  './assets/u1_supplies.jpg',
  './assets/u1_earthquake.jpg',
  './assets/u2_help.jpg',
  './assets/u2_injury.jpg',
  './assets/u2_commands.jpg',
  './assets/u2_signs.jpg',
  './assets/u3_rescuers.jpg',
  './assets/u3_idcard.jpg',
  './assets/u3_family_rescue.jpg',
  './assets/u3_shelter_thanks.jpg',
  './assets/u4_planning.jpg',
  './assets/u4_gobag.jpg',
  './assets/u4_map.jpg',
  './assets/u4_roles.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrHtml = /\.(html|js|css|webmanifest)$/i.test(url.pathname) || url.pathname.endsWith('/');

  if (isCodeOrHtml) {
    // Network-first so teacher/curriculum updates show immediately when online, fallback to offline cache
    event.respondWith(
      fetch(event.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request).then(r => r || caches.match('./index.html')))
    );
  } else {
    // Cache-first for optimized illustrations & icons
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return res;
        });
      })
    );
  }
});
