// Takılan eski sürüm olursa bu değeri artır.
const V = 'antrenman-v19';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const OK_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com'];
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // Firebase giriş ve veritabanı isteklerine dokunma
  if (u.origin !== location.origin && !OK_HOSTS.includes(u.hostname)) return;
  if (u.pathname.startsWith('/__/')) return;
  // Sayfanın kendisi: önce ağdan (güncelleme hemen gelsin), internet yoksa önbellekten.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => {
      if (r.ok) caches.open(V).then(c => c.put('./', r.clone()));
      return r;
    }).catch(() => caches.match('./')));
    return;
  }
  // Diğer dosyalar: önce önbellek, arkada güncelle.
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => {
      if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone());
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
