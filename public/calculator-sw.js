/* Keeps /calculator working without internet. It only looks after that page; /sw.js looks after the student portal. */
const CACHE = "hmt-calculator-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("message", (event) => {
  const keep = event.data && event.data.keep;
  if (!Array.isArray(keep)) return;
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      const urls = keep.map((u) => new URL(u, self.location.origin)).filter((u) => u.origin === self.location.origin);
      const wanted = new Set(urls.map((u) => u.href));
      await Promise.all(urls.map((u) => cache.add(u.href).catch(() => undefined)));
      // Drop files from older versions of the site.
      for (const req of await cache.keys()) {
        if (req.url.includes("/_next/static/") && !wanted.has(req.url)) await cache.delete(req);
      }
    })
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const isPage = request.mode === "navigate" && url.pathname === "/calculator";
  if (!isPage && !url.pathname.startsWith("/_next/static/") && url.pathname !== "/logo.webp") return;
  const key = isPage ? "/calculator" : request;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(key, copy)));
        }
        return response;
      })
      .catch(async () => (await caches.match(key)) || Response.error())
  );
});
