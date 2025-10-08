// Nombre de la caché para nuestra aplicación
const CACHE_NAME = 'saldo-magico-cache-v1';

// Archivos y recursos que queremos guardar en la caché
const assetsToCache = [
  '/',
  'index.htm',
  'manifest.json',
  'favicon.ico',
  'icon-192x192.png',
  'icon-512x512.png',
  'https://cdn.tailwindcss.com' // Guardamos el estilo de Tailwind para que funcione sin conexión
];

// Evento 'install': se dispara cuando el Service Worker se instala
self.addEventListener('install', event => {
  // Esperamos hasta que la promesa dentro de waitUntil se resuelva
  event.waitUntil(
    // Abrimos la caché con el nombre que definimos
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caché abierta. Guardando recursos...');
        // Agregamos todos los archivos de nuestra lista a la caché
        return cache.addAll(assetsToCache);
      })
  );
});

// Evento 'fetch': se dispara cada vez que la página solicita un recurso (imágenes, scripts, etc.)
self.addEventListener('fetch', event => {
  // Respondemos a la solicitud con nuestra propia lógica
  event.respondWith(
    // Buscamos si el recurso solicitado ya está en nuestra caché
    caches.match(event.request)
      .then(response => {
        // Si encontramos el recurso en la caché, lo devolvemos desde ahí
        if (response) {
          return response;
        }
        // Si no está en la caché, lo solicitamos a la red (comportamiento normal del navegador)
        return fetch(event.request);
      }
    )
  );
});
