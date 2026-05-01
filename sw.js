const CACHE_NAME = 'xerox-pos-cache-v1';
const urlsToCache = [
  './index.html',
  './style.css',
  './script.js',
  './logo.jpg',
  './assets/js/tailwindcss.js',
  './assets/js/html2pdf.bundle.min.js',
  './assets/js/html2canvas.min.js',
  './assets/js/chart.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).then(
          function(response) {
            if(!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            var responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then(function(cache) {
                cache.put(event.request, responseToCache);
              });
            return response;
          }
        );
      })
  );
});
