/* ==========================================
   LAS PIZZAS DE ELI - Service Worker (PWA)
   Red primero para tener siempre la última versión,
   caché como respaldo para abrir sin conexión
   ========================================== */
const CACHE_NAME = 'pizzas-de-eli-v3';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './img/favicon.ico',
  './img/favicon-16x16.png',
  './img/favicon-32x32.png',
  './img/apple-touch-icon.png',
  './img/icon-192.png',
  './img/icon-512.png',
  './img/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch((err) => console.error('No se pudo cachear el shell:', err))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req.mode === 'navigate' ? './index.html' : req, copy);
          });
        }
        return res;
      })
      .catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req)
        .then((cached) => cached || (req.mode === 'navigate' ? caches.match('./') : null)))
  );
});
