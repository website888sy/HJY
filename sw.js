/* HJY site service worker - fast cached shell on slow networks, fresh app code */
const VERSION = "hjy-site-v27";
const STATIC_CACHE = VERSION + "-static";
const PHOTO_CACHE = VERSION + "-photo";

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((c) =>
        c.addAll(["./", "./index.html", "./css/main.css", "./js/main.js", "./logo.webp", "./sham-cash.webp", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"]).catch(() => {})
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (url.origin !== location.origin) return;

  // Navigation -> network-first, but on slow networks fall back to the cached
  // page after a short wait while the fresh HTML keeps loading in background.
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const cache = await caches.open(STATIC_CACHE);
      const cached = (await cache.match("./index.html")) || (await cache.match("./"));
      const network = fetch(req)
        .then(async (res) => {
          if (res && res.ok) {
            try { await cache.put("./index.html", res.clone()); } catch {}
          }
          return res;
        })
        .catch(() => null);
      if (!cached) return (await network) || Response.error();
      e.waitUntil(network);
      const fresh = await Promise.race([
        network,
        new Promise((resolve) => setTimeout(() => resolve(null), 1800)),
      ]);
      return fresh || cached;
    })());
    return;
  }

  const path = url.pathname;

  // Versioned app code (CSS/JS): serve cached immediately and refresh in the
  // background. New versions have new ?v= URLs from the fresh HTML, so old
  // cached assets are never mixed with a new page.
  const isAppCode = /\.(js|css)$/i.test(path);
  if (isAppCode) {
    e.respondWith((async () => {
      const cache = await caches.open(STATIC_CACHE);
      const cached = await cache.match(req);
      const network = fetch(req)
        .then(async (res) => {
          if (res && res.ok) {
            try { await cache.put(req, res.clone()); } catch {}
          }
          return res;
        })
        .catch(() => null);
      if (cached) {
        e.waitUntil(network);
        return cached;
      }
      return (await network) || Response.error();
    })());
    return;
  }

  // Photos and static images: cache-first so returning visitors on slow
  // connections do not re-download them in the background on every page load.
  const isPhoto = /^\/(photo|customer_photo|photo-stouk|gallery)\//.test(path);
  const isStatic = /\.(webp|png|jpg|jpeg|gif|svg|ico|avif)$/i.test(path);
  if (isPhoto || isStatic) {
    e.respondWith((async () => {
      const cache = await caches.open(isPhoto ? PHOTO_CACHE : STATIC_CACHE);
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const copy = res.clone();
          e.waitUntil(cache.put(req, copy).catch(() => {}));
        }
        return res;
      } catch {
        return Response.error();
      }
    })());
  }
});
