const CACHE_NAME = "vaishnava-panjika-offline-v1433.3.3";
const OFFLINE_URLS = [
  "./",
  "./index.html",
  "./panjika.html",
  "./manifest-panjika.json",
  "./panjika-data.json",
  "./Tample_logo_192.png",
  "./Tample_logo_512.png",
  "./profile.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(OFFLINE_URLS.map((url) => cache.add(url)));
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isDataJson =
    url.pathname.endsWith("/panjika-data.json") ||
    url.pathname.endsWith("panjika-data.json");

  const fetchReq = isDataJson
    ? new Request(event.request, { cache: "no-store" })
    : event.request;

  event.respondWith(
    fetch(fetchReq)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone);
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        const cached = await caches.match(event.request, { ignoreSearch: true });
        if (cached) return cached;

        if (event.request.mode === "navigate") {
          return (
            (await caches.match("./panjika.html")) ||
            (await caches.match("./index.html")) ||
            (await caches.match("./"))
          );
        }

        return new Response("অফলাইন কন্টেন্ট পাওয়া যায়নি।", {
          status: 503,
          statusText: "Service Unavailable",
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      })
  );
});
