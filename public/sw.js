// Service worker minimal (syarat PWA). Tidak melakukan cache agar konten selalu terbaru.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
