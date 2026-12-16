/* Cönk service worker — keeps the app usable offline. Notes are never stored here (they live in IndexedDB + OneDrive). */
const VERSION = '13aa12d0d6';
const CORE = 'conk-core-' + VERSION, OCR = 'conk-ocr-1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CORE).then(c => c.addAll(ASSETS)).then(() => caches.open(CORE)).then(c => fetch('./config.js', { cache: 'no-store' }).then(r => r.ok && c.put('./config.js', r)).catch(() => { }))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('conk-core-') && k !== CORE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  const path = url.pathname;
  if (path.endsWith('/config.js')) {           // network first: so a newly entered client ID is picked up
    e.respondWith(fetch(req, { cache: 'no-store' }).then(r => { if (r.ok) caches.open(CORE).then(c => c.put('./config.js', r.clone())); return r; }).catch(() => caches.match('./config.js')));
    return;
  }
  if (path.includes('/ocr/')) {                // big, rarely changing: cache on first use
    e.respondWith(caches.open(OCR).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  if (req.mode === 'navigate') { e.respondWith(caches.match('./index.html').then(hit => hit || fetch(req))); return; }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
