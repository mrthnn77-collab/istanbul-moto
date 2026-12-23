// Uygulama olarak eklenince hizli ve internetsiz acilis. Sayfa once agdan, dosyalar once depodan.
const AD = 'im-a124020c', L = ["./","oyun-a124020c.js","stil-0d31cc25.css","manifest.json","ikon-192.png","ikon-512.png"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(L))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('im-') && x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put('./', k)); } return r; }).catch(() => caches.match('./'))); return; } e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
