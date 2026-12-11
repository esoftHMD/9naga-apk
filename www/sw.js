const CACHE_NAME = '9Naga-BarokaAllah-v9.9.55';
const ASSETS_OFFLINE = [
    './',
    './index.html',
    './hisab-madura.js',
    './referensi-kitab.js',
    './app.js',
    './kalender-hijriah.js',
    './config-state.js',
    './hisab-render.js',
    './panduan-sholat.js',
    './audio-manager.js',
    './notif-audio.js',
    './notifikasi-live.js',
    './pwa-init.js',
    './style.css',
    './bootstrap.min.css',
    './bootstrap.bundle.min.js',
    './manifest.json',
    './Amiri-Bold.ttf',
    './badge.png',
    './logo.png',
    './adzan.mp3',
    './sholawat.mp3',
    './logo-192.png',
    './logo-512.png',
    './logo-maskable.png',
    './screenshot-1.png',
    './screenshot-2.png'
];

// 1. Simpan semua file ke dalam Cache HP saat instalasi
// Catatan: self.skipWaiting() dihapus dari sini agar status 'waiting' terdeteksi oleh index.html
self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(ASSETS_OFFLINE);
        })
    );
});

// 2. Tangkap sinyal klik tombol "Muat Ulang" dari index.html untuk mengaktifkan versi baru
self.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

// 3. Hapus cache versi lama setelah versi baru aktif
self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(
                keys.filter(function(key) {
                    return key !== CACHE_NAME;
                }).map(function(key) {
                    return caches.delete(key);
                })
            );
        }).then(function() {
            return self.clients.claim();
        })
    );
});

// 4. Strategi Cache-First: Ambil dari memori HP agar instan & tetap jalan saat offline

self.addEventListener('fetch', function(event) {
    // Abaikan request selain GET (misalnya POST atau ekstensi browser)
    if (event.request.method !== 'GET') return;

    // Bypass cache untuk file koreksi-hijriah.json dari server pusat
    if (event.request.url.includes('koreksi-hijriah.json')) {
        event.respondWith(
            fetch(event.request, { cache: 'no-store' }).catch(() => new Response('{}'))
        );
        return;
    }

    event.respondWith(
        caches.match(event.request, { ignoreSearch: true }).then(function(cachedResponse) {
            if (cachedResponse) {
                return cachedResponse;
            }
            return fetch(event.request).catch(function() {
                return caches.match('./index.html');
            });
        })
    );
});


// 5. Buka atau fokuskan aplikasi saat notifikasi perubahan waktu diklik pengguna
self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
            for (let client of clientList) {
                if ('focus' in client) return client.focus();
            }
            if (clients.openWindow) return clients.openWindow('./index.html');
        })
    );
});


// 6. Munculkan kembali notifikasi jika tidak sengaja tergeser
self.addEventListener('notificationclose', function(event) {
    const notif = event.notification;
    event.waitUntil(
        self.registration.showNotification(notif.title, {
            body: notif.body,
            icon: notif.icon,
            badge: notif.badge,
            tag: notif.tag,
            requireInteraction: true,
            silent: true
        })
    );
});
