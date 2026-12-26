/* Resonance service worker: offline after the first visit.
   Pages: network first (so updates arrive right away), cached copy when offline.
   Art, fonts and the drawing library: cached after first use, then served instantly. */
const V='rs-v29';
const SHELL = ['./', 'index.html', 'privacy.html', 'manifest.webmanifest', 'lib/peerjs.min.js', 'lessons/lib.js', 'lessons/i1.js', 'lessons/i2.js', 'lessons/i3.js', 'lessons/i4.js', 'lessons/i5.js', 'lessons/i6.js', 'lessons/i7.js', 'lessons/i8.js', 'lessons/i9.js', 'lessons/o1.js','lessons/o2.js','lessons/o3.js','lessons/o4.js','lessons/o5.js','lessons/o6.js','lessons/o7.js','lessons/o8.js','lessons/o9.js','lessons/a1.js','lessons/a2.js','lessons/a3.js','lessons/a4.js','lessons/a5.js','lessons/a6.js', 'icons/icon-192.png', 'icons/icon-512.png'];
const CDN = ['cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'precache') {
    e.waitUntil(caches.open(V).then(c => Promise.all((e.data.urls || []).map(u => c.match(u).then(h => h || c.add(u).catch(() => {}))))));
  }
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  if (!same && !CDN.includes(u.hostname)) return;
  if (r.mode === 'navigate' || (same && (u.pathname.endsWith('.html') || u.pathname.endsWith('/')))) {
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); }
      return res;
    }).catch(() => caches.match(r).then(h => h || caches.match('index.html'))));
    return;
  }
  if (same && (u.pathname.endsWith('.js') || u.pathname.endsWith('.webmanifest'))) {
    e.respondWith(caches.match(r).then(h => {
      const net = fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; }).catch(() => h);
      return h || net;
    }));
    return;
  }
  e.respondWith(caches.match(r).then(h => h || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); }
    return res;
  })));
});
