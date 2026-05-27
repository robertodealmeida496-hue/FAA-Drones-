// ═══════════════════════════════════════════════
// FAA DRONES PWA — Service Worker v3
// Soldado 101050392 · Roberto De Almeida Mateca Cala
// ═══════════════════════════════════════════════

const CACHE = 'faa-drones-v3';

const PRECACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/apple-touch-icon.png',
  '/icons/icon-72x72.png',
  '/icons/icon-96x96.png',
  '/icons/icon-128x128.png',
  '/icons/icon-144x144.png',
  '/icons/icon-152x152.png',
  '/icons/icon-192x192.png',
  '/icons/icon-384x384.png',
  '/icons/icon-512x512.png',
];

// ── INSTALL: precache all local assets
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

// ── ACTIVATE: purge old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// ── FETCH: cache-first for local, network-first for external
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const isLocal = url.origin === self.location.origin;
  const isCDN = url.hostname.includes('cloudflare') || url.hostname.includes('googleapis') || url.hostname.includes('gstatic');

  if (isLocal) {
    // Cache-first for local files
    e.respondWith(
      caches.match(e.request).then(cached => {
        if (cached) return cached;
        return fetch(e.request).then(res => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE).then(c => c.put(e.request, clone));
          }
          return res;
        }).catch(() => {
          // Offline fallback
          if (e.request.destination === 'document') {
            return caches.match('/index.html');
          }
        });
      })
    );
  } else if (isCDN) {
    // Stale-while-revalidate for CDN assets
    e.respondWith(
      caches.open(CACHE).then(cache =>
        cache.match(e.request).then(cached => {
          const fetchPromise = fetch(e.request).then(res => {
            if (res && res.status === 200 && res.type !== 'opaque') {
              cache.put(e.request, res.clone());
            }
            return res;
          });
          return cached || fetchPromise;
        })
      )
    );
  }
});

// ── BACKGROUND SYNC for offline builds
self.addEventListener('sync', e => {
  if (e.tag === 'sync-builds') {
    e.waitUntil(syncBuilds());
  }
});

async function syncBuilds() {
  const cache = await caches.open(CACHE);
  console.log('[FAA SW] Syncing builds...');
}
