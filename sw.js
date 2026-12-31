const CACHE_NAME = "alp-cache-v29";
const AUDIO_CACHE = "alp-audio-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./config.js",
  "./studio.css",
  "./studio.js",
  "./placement.html",
  "./challenge.html",
  "./interview.html",
  "./roleplay.html",
  "./shadowing.html",
  "./decoder.html",
  "./cinema.html",
  "./stories.html",
  "./stories-data.js",
  "./novellas-data.js",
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
          .filter((key) => key !== CACHE_NAME && key !== AUDIO_CACHE)
          .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (ev) => { if (ev.request.url.includes("/audio/")) { ev.respondWith(caches.open("alp-offline-audio-v1").then((c) => c.match(ev.request)).then((m) => m || fetch(ev.request))); return; } });
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== location.origin || url.pathname.includes("admin.html") || url.pathname.includes("key-generator.html")) {
    return;
  }

  // Smart Offline Audio Cache: Cache-First for played MP3 lessons
  if (url.pathname.includes("/audio/") && url.pathname.endsWith(".mp3")) {
    if (event.request.headers.get("range")) {
      // Let partial range requests stream smoothly, while warming cache in background
      event.waitUntil(
        caches.open(AUDIO_CACHE).then((cache) =>
          cache.match(url.href).then((hit) => {
            if (!hit) {
              return fetch(url.href).then((res) => {
                if (res && res.status === 200) cache.put(url.href, res.clone());
              }).catch(() => {});
            }
          })
        )
      );
      return;
    }
    event.respondWith(
      caches.open(AUDIO_CACHE).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((networkRes) => {
            if (networkRes && networkRes.status === 200) {
              cache.put(event.request, networkRes.clone());
            }
            return networkRes;
          });
        })
      )
    );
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
