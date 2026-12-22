const CACHE = 'wiw-0.30.0';
const FILES = ['./', 'index.html', 'js/czytnik.js', 'css/style.css', 'js/data.js', 'js/recipes2.js', 'js/recipes3.js', 'js/recipes4.js', 'js/images.js', 'js/nutrition.js', 'js/recipes5.js', 'js/foods.js', 'js/micro.js', 'js/facts.js', 'js/gluten.js', 'js/symptoms.js', 'js/nutri.js', 'js/care.js', 'img/smak.svg', 'js/days.js', 'js/today.js', 'js/labels.js', 'js/plu.js', 'js/health.js', 'js/alerts.js', 'js/tracker.js', 'js/voice.js', 'js/shop.js', 'js/products.js', 'js/scan.js', 'js/barcode.js', 'js/plant.js', 'js/app.js', 'css/extra.css', 'manifest.webmanifest', 'icons/icon.svg', 'fonts/caveat-latin.woff2', 'fonts/caveat-latin-ext.woff2', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('wiw-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
