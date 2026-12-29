// La demo no guarda archivos en caché: siempre se ve la última versión subida.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.registration.unregister()));
