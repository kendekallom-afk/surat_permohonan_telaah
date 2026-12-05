/**
 * Service Worker - mGPS Point
 * Strategi adaptif: jaringan kuat memakai Network First, jaringan lemah Cache First.
 */
const CACHE_NAME = 'mgps-point-v27';
const MAP_TILE_CACHE_NAME = 'mgps-point-map-tiles-v1';
const STRONG_NETWORK_THRESHOLD_MBPS = 1;
let reportedDownlinkMbps = null;
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './js/i18n.js',
  './assets/M.png',
  './assets/Mlogo.png',
  './lib/jspdf.umd.min.js',
  './lib/jspdf.plugin.autotable.min.js',
  './font/Roboto/roboto.css'
];

function hasStrongNetwork() {
  const connection = self.navigator && self.navigator.connection;
  const downlink = reportedDownlinkMbps !== null
    ? reportedDownlinkMbps
    : connection && connection.downlink;
  return Number.isFinite(downlink) && downlink > STRONG_NETWORK_THRESHOLD_MBPS;
}

// Install: precache core assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Precaching assets...');
        // Cache core files (ignore failures for optional assets like images)
        return Promise.allSettled(
          ASSETS_TO_CACHE.map((url) =>
            cache.add(url).catch((err) => {
              console.warn('[SW] Failed to cache:', url, err.message);
            })
          )
        );
      })
      .then(() => self.skipWaiting())
  );
});

// Chrome reports estimated downlink in Mbps through the controlled page.
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'CONNECTION_QUALITY') return;
  reportedDownlinkMbps = Number.isFinite(event.data.downlinkMbps)
    ? event.data.downlinkMbps
    : null;
});

// Activate: hapus cache lama
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => ![CACHE_NAME, MAP_TILE_CACHE_NAME].includes(key))
          .map((key) => {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: adaptif berdasarkan estimasi downlink Chrome, dengan fallback cache/network.
self.addEventListener('fetch', (event) => {
  // Hanya handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Skip non-http(s) schemes
  if (!url.protocol.startsWith('http')) return;

  const isMapTile = url.hostname === 'mt1.google.com' && event.request.destination === 'image';

  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(event.request);
      if (!hasStrongNetwork() && cachedResponse) {
        return cachedResponse;
      }

      try {
        // Jaringan kuat: revalidasi ke hosting/CDN sebelum memperbarui cache.
        const networkResponse = await fetch(
          event.request,
          hasStrongNetwork() ? { cache: 'no-cache' } : undefined
        );

        // Respons tile Google biasanya opaque, tetapi tetap dapat disimpan di Cache API.
        if (networkResponse && (networkResponse.ok || (isMapTile && networkResponse.type === 'opaque'))) {
          try {
            const cacheName = isMapTile ? MAP_TILE_CACHE_NAME : CACHE_NAME;
            const cache = await caches.open(cacheName);
            await cache.put(event.request, networkResponse.clone());

            if (isMapTile) {
              const tileRequests = (await cache.keys()).filter((request) => {
                const tileUrl = new URL(request.url);
                return tileUrl.hostname === 'mt1.google.com';
              });
              await Promise.all(tileRequests.slice(0, Math.max(0, tileRequests.length - 300)).map((request) => cache.delete(request)));
            }
          } catch (cacheError) {
            console.warn('[SW] Failed to update cache:', event.request.url, cacheError);
          }
        }

        return networkResponse;
      } catch (err) {
        // Offline, jaringan lemah tanpa cache, atau fetch gagal → gunakan cache bila ada.
        if (cachedResponse) {
          return cachedResponse;
        }

        // Fallback untuk navigasi (HTML)
        if (event.request.mode === 'navigate') {
          const fallback = await caches.match('./index.html') || await caches.match('./');
          if (fallback) return fallback;
        }

        // Jika tidak ada di cache sama sekali
        return new Response('Offline - Konten tidak tersedia di cache.', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })()
  );
});