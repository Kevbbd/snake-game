/**
 * Service Worker - Rend l'app fonctionnelle offline
 * Cache la ressource et permet de jouer sans internet
 */

const CACHE_VERSION = 'snake-v1';
const CACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
];

/**
 * Installation du Service Worker
 */
self.addEventListener('install', (event) => {
  console.log('[SW] Installation...');
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      console.log('[SW] Cache créé:', CACHE_VERSION);
      return cache.addAll(CACHE_URLS);
    })
  );
  self.skipWaiting();
});

/**
 * Activation du Service Worker
 */
self.addEventListener('activate', (event) => {
  console.log('[SW] Activation...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_VERSION) {
            console.log('[SW] Suppression ancien cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

/**
 * Stratégie de fetch: Network First, fallback sur Cache
 */
self.addEventListener('fetch', (event) => {
  // Ignorer les requêtes non-GET
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Mettre en cache les réponses valides
        if (response.ok) {
          const cache = caches.open(CACHE_VERSION);
          cache.then((c) => c.put(event.request, response.clone()));
        }
        return response;
      })
      .catch(() => {
        // Fallback sur le cache si offline
        return caches.match(event.request).then((response) => {
          if (response) {
            return response;
          }
          // Retourner une page offline personnalisée si nécessaire
          return new Response('Offline - Impossible de charger cette ressource', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({
              'Content-Type': 'text/plain',
            }),
          });
        });
      })
  );
});
