const CACHE_NAME = '9Naga-BarokaAllah-v9.9.58';
const ASSETS_OFFLINE = [
    './',
    './index.html',
    './hisab-madura.js',
    './referensi-kitab.js',
    './app.js',
    './kalender-hijriah.js',
    './config-state.js',
    './hisab-render.js',
    './kompas.js',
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
    './screenshot-2.png',
    './audio/1-sobbu-munfarid.mp3',
    './audio/1-sobbu-makmum.mp3',
    './audio/1-sobbu-imam.mp3',
    './audio/2-dhuhur-munfarid.mp3',
    './audio/2-dhuhur-makmum.mp3',
    './audio/2-dhuhur-imam.mp3',
    './audio/3-asar-munfarid.mp3',
    './audio/3-asar-makmum.mp3',
    './audio/3-asar-imam.mp3',
    './audio/4-maghrib-munfarid.mp3',
    './audio/4-maghrib-makmum.mp3',
    './audio/4-maghrib-imam.mp3',
    './audio/5-isya-munfarid.mp3',
    './audio/5-isya-makmum.mp3',
    './audio/5-isya-imam.mp3',
    './audio/6-jumat-makmum.mp3',
    './audio/6-jumat-imam.mp3',
    './audio/7-idul-fitri-munfarid.mp3',
    './audio/7-idul-fitri-makmum.mp3',
    './audio/7-idul-fitri-imam.mp3',
    './audio/8-idul-adha-munfarid.mp3',
    './audio/8-idul-adha-makmum.mp3',
    './audio/8-idul-adha-imam.mp3',
    './audio/9-kusuf-munfarid.mp3',
    './audio/9-kusuf-makmum.mp3',
    './audio/9-kusuf-imam.mp3',
    './audio/10-khusuf-munfarid.mp3',
    './audio/10-khusuf-makmum.mp3',
    './audio/10-khusuf-imam.mp3',
    './audio/11-istisqa-munfarid.mp3',
    './audio/11-istisqa-makmum.mp3',
    './audio/11-istisqa-imam.mp3',
    './audio/12-witir2-munfarid.mp3',
    './audio/12-witir2-makmum.mp3',
    './audio/12-witir2-imam.mp3',
    './audio/13-witir1-munfarid.mp3',
    './audio/13-witir1-makmum.mp3',
    './audio/13-witir1-imam.mp3',
    './audio/14-qabliyah-sobbu.mp3',
    './audio/15-qabliyah-dhuhur.mp3',
    './audio/16-badiyah-dhuhur.mp3',
    './audio/17-qabliyah-asar.mp3',
    './audio/18-qabliyah-maghrib.mp3',
    './audio/19-badiyah-maghrib.mp3',
    './audio/20-qabliyah-isya.mp3',
    './audio/21-badiyah-isya.mp3',
    './audio/22-tahajud.mp3',
    './audio/23-tarawih-munfarid.mp3',
    './audio/23-tarawih-makmum.mp3',
    './audio/23-tarawih-imam.mp3',
    './audio/24-dhuha.mp3',
    './audio/25-tahiyyatul-masjid.mp3',
    './audio/26-sunnah-wudhu.mp3',
    './audio/27-awwabin.mp3',
    './audio/28-tasbih.mp3',
    './audio/29-istikharah.mp3',
    './audio/30-hajat.mp3',
    './audio/31-taubat.mp3',
    './audio/32-safar.mp3',
    './audio/33-thawaf.mp3',
    './audio/34-mutlak.mp3'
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
