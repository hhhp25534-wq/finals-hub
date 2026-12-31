// Finals Hub v6.0 Network-First Service Worker (always fresh online, seamless offline fallback)
const CACHE_NAME = "finals-hub-v60";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=60",
  "./app.js?v=60",
  "./manifest.json",
  "./docs/icon.svg",
  "./data/c_lang.js?v=60",
  "./data/calculus.js?v=60",
  "./data/digital_logic.js?v=60",
  "./data/ai_intro.js?v=60",
  "./data/xigai.js?v=60",
  "./data/intercultural.js?v=60",
  "./data/biology.js?v=60"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then(hit => hit || caches.match("./index.html")))
  );
});
