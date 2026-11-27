/* Offline support: pages and assets are cached after the first visit. */
const CACHE = 'yasser-portfolio-v1';
const CORE = ['./', 'index.html', 'assets/css/site.css', 'assets/js/data.js', 'assets/js/app.js', 'assets/img/photo.webp', 'assets/img/icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Code and pages: network first so updates show at once. Images and fonts: cache first.
  const fresh = req.mode === 'navigate' || /\.(js|css|html)$/.test(new URL(req.url).pathname);
  e.respondWith(
    fresh
      ? fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; }).catch(() => caches.match(req).then((r) => r || caches.match('index.html')))
      : caches.match(req).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; }))
  );
});
