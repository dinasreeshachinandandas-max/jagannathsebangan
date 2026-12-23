const CACHE_NAME = "jagannath-sebangan-v3";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./panjika.html",
  "./booking.html",
  "./donation-system.html",
  "./pad-voucher.html",
  "./committee-portal.html",
  "./accounts.html",
  "./manifest.json",
  "./Temple_logo_192.png",
  "./Temple_logo_512.png",
  "./images/uploads/1000079822.jpg",
  "./images/uploads/1000082760.jpg",
  "./images/uploads/1000082759.png",
  "./images/uploads/IMG-20261219-WA0006.jpg",
  "./images/uploads/1797480332317.jpg",
  "./images/uploads/IMG_20260929_022604.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  const isHtmlRequest =
    event.request.mode === "navigate" ||
    reqUrl.pathname === "/" ||
    reqUrl.pathname.endsWith(".html");

  if (isHtmlRequest) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
