/* يحفظ واجهة التطبيق على الجوال، ويجيب أحدث نسخة كل ما فيه إنترنت */
const C = 'm16-v31';
const FILES = ['./', 'index.html', 'rc.html', 'config.js', 'manifest.json', 'moe.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
/* يحذف نسخه القديمة فقط (m16-) ولا يلمس ذاكرة أي تطبيق ثاني على نفس الموقع */
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.indexOf('m16-') === 0 && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.open(C).then(c => c.match(e.request))));
});
