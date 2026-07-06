self.addEventListener('install', (event) => {
  self.skipWaiting(); // Langsung aktif
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', function(event) {
  const title = 'Notifikasi Web';
  const options = {
    body: event.data ? event.data.text() : 'Pesan berhasil dikirim!',
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
