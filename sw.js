// ====== SERVICE WORKER PARA PET MEDIC ======
const CACHE_NAME = 'petmedic-v1.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/bootstrap.bundle.min.js',
  '/js/counters.js',
  '/img/logo.png',
  '/img/petmedic.ico',
  '/img/wsp.png',
  '/img/face.png',
  '/img/insta.png',
  '/img/tikitiki.png',
  '/img/equipo.jpg',
  '/img/consulta.jpg',
  '/img/vacuna.jpg',
  '/img/spa.jpg',
  '/img/mujer1.jpg',
  '/img/hombre1.jpg',
  '/img/mujer2.jpg',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
  'https://unpkg.com/aos@2.3.4/dist/aos.css',
  'https://unpkg.com/aos@2.3.4/dist/aos.js'
];

// Instalación del Service Worker
self.addEventListener('install', event => {
  console.log('🐾 Pet Medic Service Worker: Instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('✅ Cache abierto');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('✅ Recursos cacheados exitosamente');
        return self.skipWaiting();
      })
      .catch(error => {
        console.error('❌ Error al cachear recursos:', error);
      })
  );
});

// Activación del Service Worker
self.addEventListener('activate', event => {
  console.log('🐾 Pet Medic Service Worker: Activando...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Eliminando cache antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('✅ Service Worker activado');
      return self.clients.claim();
    })
  );
});

// Interceptación de requests
self.addEventListener('fetch', event => {
  // Estrategia: Cache First para recursos estáticos, Network First para HTML
  if (event.request.method === 'GET') {
    if (event.request.url.includes('.html') || event.request.url.endsWith('/')) {
      // Network First para páginas HTML
      event.respondWith(
        fetch(event.request)
          .then(response => {
            if (response.status === 200) {
              const responseClone = response.clone();
              caches.open(CACHE_NAME).then(cache => {
                cache.put(event.request, responseClone);
              });
            }
            return response;
          })
          .catch(() => {
            return caches.match(event.request);
          })
      );
    } else {
      // Cache First para recursos estáticos
      event.respondWith(
        caches.match(event.request)
          .then(response => {
            if (response) {
              return response;
            }
            return fetch(event.request)
              .then(response => {
                if (response.status === 200) {
                  const responseClone = response.clone();
                  caches.open(CACHE_NAME).then(cache => {
                    cache.put(event.request, responseClone);
                  });
                }
                return response;
              });
          })
      );
    }
  }
});

// Manejo de mensajes
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Manejo de errores
self.addEventListener('error', event => {
  console.error('❌ Service Worker Error:', event.error);
});

// Manejo de rechazos de promesas
self.addEventListener('unhandledrejection', event => {
  console.error('❌ Service Worker Unhandled Rejection:', event.reason);
});

console.log('🐾 Pet Medic Service Worker: Cargado correctamente'); 