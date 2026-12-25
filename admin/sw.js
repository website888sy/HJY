const CACHE_NAME = 'hjy-admin-cache-v51';
const urlsToCache = [
  './',
  './index.html',
  './site.html',
  './manifest.json',
  './css/admin.css',
  './css/admin-pro.css',
  './js/admin-photo-utils.js',
  './js/admin.js',
  './js/admin-pro.js',
  './js/vendor/tailwind-play.min.js',
  './js/vendor/papaparse.min.js',
  './logo.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(urlsToCache.map(url => cache.add(url))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch { return; }

  // Network-first for the app's own code (html/js/css) so fixes reach the browser
  // without having to clear the service worker cache. Everything else (data CSV,
  // images, CDN libs) falls back to cache-first as before.
  const isAppCode = url.origin === location.origin && /\.(html|js|css)$/.test(url.pathname);
  if (isAppCode) {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(response => response || fetch(req))
  );
});
