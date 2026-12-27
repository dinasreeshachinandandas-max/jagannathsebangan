const CACHE_NAME = "jagannath-sebangan-v4";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./pad-voucher.html",
  "./booking.html",
  "./donation-system.html",
  "./committee-portal.html",
  "./accounts.html",
  "./panjika.html",
  "./calendar.html",
  "./bhakti-media-player.html",
  "./weather-news-alert.html",
  "./video-showcase.html",
  "./festival-live-studio.html",
  "./global-seva-hub.html",
  "./festivals-ekadashi.html",
  "./mandir-promo.html",
  "./receipt.html",
  "./category-receipt.html",
  "./upokoron.html",
  "./blog.html",
  "./bibidho.html",
  "./panjika-data.html",
  "./manifest.json",
  "./audio/seva-audio.mp3",
  "./Temple_logo_192.png",
  "./Temple_logo_512.png",
  "./Tample_logo_512.png",
  "./images/uploads/1790439362853.png",
  "./images/uploads/1797483118122.jpg",
  "./images/uploads/1000079822.jpg",
  "./images/uploads/1000082760.jpg",
  "./images/uploads/1000082759.png",
  "./images/uploads/IMG-20261219-WA0006.jpg",
  "./images/uploads/IMG_20261202_224850.jpg",
  "./images/uploads/1793811028536.jpg",
  "./images/uploads/donor_parimal_chandra_saha.jpg",
  "./images/uploads/donor_joydev_chandra_saha.jpg",
  "./images/uploads/1797480332317.jpg",
  "./images/uploads/IMG_20260929_022604.jpg"
];
const CORE_ASSETS = PRECACHE_URLS;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map(async (url) => {
          try {
            const response = await fetch(url, { cache: "no-cache" });
            if (response && response.ok) {
              await cache.put(url, response);
            }
          } catch (_) {
            // কোনো একটি ঐচ্ছিক ফাইল অনুপস্থিত থাকলেও বাকি ক্যাশ যেন না থামে
          }
        })
      );
    })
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
          caches.match(event.request, { ignoreSearch: true })
            .then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
