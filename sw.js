const CACHE_NAME = "alp-cache-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./config.js",
  "./studio.css",
  "./studio.js",
  "./placement.html",
  "./challenge.html",
  "./interview.html",
  "./certificate.html",
  "./vault.html",
  "./accent.html",
  "./grammar.html",
  "./reading.html",
  "./a1.html",
  "./a2.html",
  "./b1.html",
  "./b2.html",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch(() => {});
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== location.origin || url.pathname.includes("/audio/") || url.pathname.includes("admin.html")) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkRes;
      })
      .catch(() => caches.match(event.request))
  );
});
