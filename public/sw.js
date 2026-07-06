self.addEventListener('install', (e) => {
  self.skipWaiting(); // lgsg aktif
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('push', function(e) {
  // console.log("dapet push notif");
  const title = 'Notifikasi Web';
  const options = {
    body: e.data ? e.data.text() : 'Pesan berhasil dikirim!',
  };
  e.waitUntil(self.registration.showNotification(title, options));
});
