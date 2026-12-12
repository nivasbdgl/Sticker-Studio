const CACHE_NAME = 'presskit-studio-v36';
const CORE_ASSETS = [
  './',
  './index.html',
  './menu.html',
  './styles.css?v=29',
  './menu.css?v=3',
  './brand-kit.js?v=1',
  './app.js?v=29',
  './menu.js?v=5',
  './manifest.json',
  './assets/presskit-logo.jpg?v=1',
  './assets/fssai-logo.png?v=2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
