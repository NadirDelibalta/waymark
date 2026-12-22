/* Waymark: çevrimdışı çalışma dosyası.
   Bir dosyayı değiştirirsen SURUM değerini de değiştir; yoksa telefonlar eski sürümde kalır. */
const SURUM = '16cc0b7348';
const DOSYALAR = [
  "./",
  "manifest.webmanifest",
  "fonts/hanken-latin-ext.woff2",
  "fonts/hanken-latin.woff2",
  "icons/apple-touch-icon.png",
  "icons/favicon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "img/hero-m.jpg",
  "img/hero.jpg",
  "img/kasa-saat-m.jpg",
  "img/kasa-saat.jpg",
  "img/leonida-poster.jpg",
  "img/mangrove-static.jpg",
  "img/midnight-regatta.jpg",
  "img/rockstar-jason-lucia.jpg"
];
/* github.io adresindeki başka projelerin kayıtlarına dokunmamak için yol da adın içinde */
const ON = 'waymark:' + new URL(self.registration.scope).pathname + ':';
const DEPO = ON + SURUM;
const tam = f => new URL(f, self.registration.scope).href;

self.addEventListener('install', e => e.waitUntil(
  caches.open(DEPO).then(c => c.addAll(DOSYALAR.map(f => new Request(tam(f), { cache: 'reload' }))))
));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(ON) && k !== DEPO) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('message', e => {
  if (e.data === 'gec') self.skipWaiting();
  if (e.data === 'durum') e.waitUntil((async () => {
    const c = await caches.open(DEPO);
    let eksik = 0;
    for (const f of DOSYALAR) if (!await c.match(tam(f))) {
      try { await c.add(new Request(tam(f), { cache: 'reload' })); } catch (_) { eksik++; }
    }
    e.source.postMessage({ t: 'durum', toplam: DOSYALAR.length, eksik });
  })());
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(DEPO);
    const sayfa = e.request.mode === 'navigate';
    const v = await c.match(sayfa ? tam('./') : e.request, { ignoreSearch: true });
    return v || fetch(e.request);
  })());
});
