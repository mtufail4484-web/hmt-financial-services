/* Keeps Gas Khata for iPhone working without internet. Looks after this folder only. */
const VERSION = 'ff92a5b8d9';
const CACHE = 'gas-khata-iphone-' + VERSION;
const FILES = ['index.html','ios.js','app.js','fonts/JameelNoori.woff2','fonts/JameelUI.woff2','fonts/NotoNastaliqUrdu.ttf','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
const at = f => new URL(f, self.registration.scope).href;
const fill = async () => { const c = await caches.open(CACHE); await Promise.all(FILES.map(async f => { if(!(await c.match(at(f)))) await c.add(new Request(at(f), {cache:'reload'})); })); };
self.addEventListener('install', e => e.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for(const k of await caches.keys()) if(k.startsWith('gas-khata-iphone-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
// another page of the site may have cleared the saved files: put back what is missing
self.addEventListener('message', e => { if(e.data === 'keep') e.waitUntil(fill().catch(() => {})); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if(e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? at('index.html') : u.origin + u.pathname;
  e.respondWith((async () => (await (await caches.open(CACHE)).match(key)) || fetch(e.request))());
});
