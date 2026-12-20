// js/pwa-init.js - Inisialisasi Aplikasi, Sinkronisasi Resume, Service Worker & Update APK

let waktuTerakhirSync = 0;

function segarkanSaatAplikasiAktif() {
    const sekarangMs = Date.now();
    if (sekarangMs - waktuTerakhirSync < 2000) return;
    waktuTerakhirSync = sekarangMs;

    if (typeof setWaktuSekarang === "function") setWaktuSekarang();
    if (typeof updateLiveClock === "function") updateLiveClock();
    if (typeof cekPerubahanWaktuNotif === "function") cekPerubahanWaktuNotif(false);
}

window.addEventListener("DOMContentLoaded", function() {
    // 1. Muat seluruh setelan tersimpan
    if (typeof muatSetelanAudio === "function") muatSetelanAudio();
    if (typeof muatSetelanPengingat === "function") muatSetelanPengingat();
    if (typeof muatKoreksiBulanIni === "function") muatKoreksiBulanIni();

    // 2. Hitung & tampilkan waktu saat ini
    waktuTerakhirSync = Date.now();
    if (typeof setWaktuSekarang === "function") setWaktuSekarang();
    if (typeof updateLiveClock === "function") {
        updateLiveClock();
        setInterval(updateLiveClock, 1000);
    }
    if (typeof cekPerubahanWaktuNotif === "function") cekPerubahanWaktuNotif(false);

    // 3. Ambil koordinat GPS & sinkronisasi koreksi server
    if (typeof ambilGPS === "function") ambilGPS();
    if (typeof sinkronKoreksiDariServer === "function") sinkronKoreksiDariServer();

    // 4. Sinkronisasi pergantian menit presisi (detik ke-00)
    function jalankanSinkronMenit() {
        const sekarang = new Date();
        const sisaMs = ((60 - sekarang.getSeconds()) * 1000) - sekarang.getMilliseconds() + 50;

        setTimeout(function() {
            if (typeof cekPerubahanWaktuNotif === "function") cekPerubahanWaktuNotif(false);
            jalankanSinkronMenit();
        }, sisaMs);
    }
    jalankanSinkronMenit();

    // 5. Segarkan tampilan otomatis saat aplikasi dibuka kembali dari latar belakang
    document.addEventListener("visibilitychange", function() {
        if (!document.hidden) {
            segarkanSaatAplikasiAktif();
            if (typeof sinkronKoreksiDariServer === "function") sinkronKoreksiDariServer();
        }
    });

    window.addEventListener("focus", segarkanSaatAplikasiAktif);

    document.addEventListener("resume", function() {
        segarkanSaatAplikasiAktif();
        if (typeof sinkronKoreksiDariServer === "function") sinkronKoreksiDariServer();
    });

    // 6. Status aktifasi notifikasi (Android Native vs Browser PWA)
    if (window.Android9Naga) {
        const btnNotif = document.getElementById("btn-notif-waktu");
        if (btnNotif) {
            btnNotif.classList.remove("text-white-50");
            btnNotif.classList.add("text-warning");
        }
        const titikNotif = document.getElementById("status-notif-titik");
        if (titikNotif) {
            titikNotif.className = "position-absolute top-0 start-100 translate-middle p-1 bg-success border border-light rounded-circle";
        }
        setTimeout(function() { if (typeof cekPerubahanWaktuNotif === "function") cekPerubahanWaktuNotif(false); }, 1500);
        setInterval(function() { if (typeof cekPerubahanWaktuNotif === "function") cekPerubahanWaktuNotif(false); }, 5000);
    } else if (localStorage.getItem("9naga_notif_aktif") === "1" && "Notification" in window && Notification.permission === "granted") {
        notifAktif = true;
        const btnNotif = document.getElementById("btn-notif-waktu");
        if (btnNotif) {
            btnNotif.classList.remove("text-white-50");
            btnNotif.classList.add("text-warning");
            btnNotif.title = "Notifikasi Obâna Bâkto (Aktif)";
        }
        const titikNotif = document.getElementById("status-notif-titik");
        if (titikNotif) {
            titikNotif.className = "position-absolute top-0 start-100 translate-middle p-1 bg-success border border-light rounded-circle";
        }
        if (typeof cekPerubahanWaktuNotif === "function") cekPerubahanWaktuNotif(true);
    }

    // 7. Atur tampilan tombol menu unduh/update APK
    aturTampilanTombolMenu();
});

// ==========================================
// MANAJEMEN SERVICE WORKER (AUTO-UPDATE CACHE WEB)
// ==========================================
if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./sw.js").then(function(reg) {
            if (reg.waiting) {
                reg.waiting.postMessage({ type: "SKIP_WAITING" });
            }
            reg.addEventListener("updatefound", function() {
                const swInstall = reg.installing;
                if (!swInstall) return;
                swInstall.addEventListener("statechange", function() {
                    if (swInstall.state === "installed" && navigator.serviceWorker.controller) {
                        swInstall.postMessage({ type: "SKIP_WAITING" });
                    }
                });
            });
        }).catch(function() {});

        let sedangReload = false;
        navigator.serviceWorker.addEventListener("controllerchange", function() {
            if (!sedangReload) {
                sedangReload = true;
                window.location.reload();
            }
        });
    });
}

// ==========================================
// SISTEM UNDUH & CEK UPDATE OTOMATIS VIA GITHUB RELEASES
// ==========================================
const VERSI_APLIKASI_SAAT_INI = {
    versionCode: 9138,
    versionName: "9.138"
};

const GITHUB_USER = "esoftHMD";
const GITHUB_REPO = "9naga-apk";
const HOST_API    = "api" + "." + "github" + "." + "com";
const HOST_WEB    = "github" + "." + "com";

const URL_HALAMAN_DOWNLOAD = `https://${HOST_WEB}/${GITHUB_USER}/${GITHUB_REPO}/releases/latest`;
const URL_CEK_UPDATE       = `https://${HOST_API}/repos/${GITHUB_USER}/${GITHUB_REPO}/releases/latest`;



let dataUpdateTersedia = null;
let modalUpdateBS = null;

function apakahSudahDalamAplikasi() {
    const isWebViewAndroid = Boolean(window.Android9Naga) || /wv\)/.test(navigator.userAgent);
    const isStandalone     = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    return isWebViewAndroid || isStandalone;
}

function aturTampilanTombolMenu() {
    const btnUnduhApk = document.getElementById('btn-unduh-apk-menu');
    if (btnUnduhApk && apakahSudahDalamAplikasi()) {
        btnUnduhApk.closest('li').classList.add('d-none');
    }
}

function bukaHalamanDownloadAPK() {
    const urlTarget = (dataUpdateTersedia && dataUpdateTersedia.urlDownload)
        ? dataUpdateTersedia.urlDownload
        : `https://github.com{GITHUB_USER}/${GITHUB_REPO}/releases/latest`;
    const versiTarget = (dataUpdateTersedia && dataUpdateTersedia.versionName)
        ? dataUpdateTersedia.versionName
        : "terbaru";
    bukaTautanDownloadEksternal(urlTarget, versiTarget);
}

function bukaTautanDownloadEksternal(urlTarget, namaVersi = "terbaru") {
    if (!urlTarget || urlTarget === '#') return;

    if (window.Android9Naga && typeof window.Android9Naga.downloadDanInstallAPK === 'function') {
        window.Android9Naga.downloadDanInstallAPK(urlTarget, namaVersi);
        return;
    }

    if (window.Android9Naga && typeof window.Android9Naga.bukaBrowser === 'function') {
        window.Android9Naga.bukaBrowser(urlTarget);
        return;
    }

    const a = document.createElement('a');
    a.href = urlTarget;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function pastikanModalUpdateAda() {
    if (document.getElementById('modalUpdateAplikasi')) return;

    const keteranganProses = apakahSudahDalamAplikasi()
        ? "File APK bhâkal èunduh otomatis dâri GitHub, lajhu layar instalasi muncul dhibi'."
        : "File APK bhâkal èunduh lèbât browser HP panjhennengngan.";

    const htmlModal = `
    <div class="modal fade" id="modalUpdateAplikasi" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content rounded-4 border-0 shadow">
                <div class="modal-header bg-toska text-white py-2">
                    <h5 class="modal-title fs-6 fw-bold mb-0">🔄 Versi Anyar 9Naghâh Tersedia!</h5>
                    <button type="button" id="btn-close-update" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Totop"></button>
                </div>
                <div class="modal-body small">
                    <div class="d-flex justify-content-between align-items-center bg-light p-2 rounded border mb-2">
                        <span>Versi Samangkèn: <strong>v${VERSI_APLIKASI_SAAT_INI.versionName}</strong></span>
                        <span class="badge bg-success" id="badge-versi-baru">v-</span>
                    </div>
                    <strong class="d-block text-toska mb-1">📋 Pembaruan è Versi Anyar:</strong>
                    <div id="isi-catatan-update" class="p-2 rounded bg-light border text-dark mb-3" style="white-space: pre-line; font-size: 11.5px; line-height: 1.55;"></div>
                    <button type="button" id="btn-eksekusi-download-apk" class="btn btn-toska w-100 fw-bold py-2">
                        📲 Unduh &amp; Pasang Update (APK)
                    </button>
                    <small class="text-muted d-block text-center mt-2" style="font-size: 10.5px;">
                        ${keteranganProses}
                    </small>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', htmlModal);
}

function tampilkanPopupUpdate(data) {
    pastikanModalUpdateAda();

    document.getElementById('badge-versi-baru').textContent = `v${data.versionName}`;
    document.getElementById('isi-catatan-update').textContent = data.catatan || "Perbaikan performa & fitur anyar.";

    const urlTujuan = data.urlDownload || data.urlWebsite || URL_HALAMAN_DOWNLOAD;
    const btnDownload = document.getElementById('btn-eksekusi-download-apk');
    if (btnDownload) {
        btnDownload.onclick = () => bukaTautanDownloadEksternal(urlTujuan, data.versionName);
    }

    const btnClose = document.getElementById('btn-close-update');
    if (btnClose) {
        btnClose.style.display = data.wajibUpdate ? 'none' : 'block';
    }

    const modalEl = document.getElementById('modalUpdateAplikasi');
    if (modalEl) {
        if (modalUpdateBS) modalUpdateBS.dispose();
        modalUpdateBS = new bootstrap.Modal(modalEl, {
            backdrop: data.wajibUpdate ? 'static' : true,
            keyboard: !data.wajibUpdate
        });
        modalUpdateBS.show();
    }
}

async function cekUpdateDariWebsite(modeManual = false) {
    try {
        let teksJson = "";

        // 1. Ambil via HTTP Native Android (bebas blokir CORS)
        if (window.Android9Naga && typeof window.Android9Naga.ambilJsonPusat === 'function') {
            teksJson = window.Android9Naga.ambilJsonPusat(URL_CEK_UPDATE);
        }

        let rilis = null;
        if (teksJson && teksJson.trim().startsWith('{')) {
            rilis = JSON.parse(teksJson);
        } else {
            // 2. Fallback ke fetch standar browser (GitHub API mendukung CORS secara bawaan)
            const respon = await fetch(URL_CEK_UPDATE, {
                headers: { "Accept": "application/vnd.github+json" },
                cache: "no-store"
            });
            if (!respon.ok) throw new Error(`HTTP ${respon.status} dari GitHub`);
            rilis = await respon.json();
        }

        // Cari aset file .apk terbaru di dalam GitHub Release
        const asetApk = (rilis.assets || []).find(a => a.name && a.name.toLowerCase().endsWith(".apk"));
        if (!asetApk) {
            if (modeManual) alert("File APK ghi' ta' tersedia è rilis palèng anyar.");
            return;
        }

        // Ekstrak angka versi dari tag atau nama file (contoh: "v9.281" -> "9.281" -> 9281)
        const sumberVersi = rilis.tag_name || asetApk.name;
        const cocokVersi = sumberVersi.match(/(\d+\.\d+(?:\.\d+)?)/);
        const versionNameBaru = cocokVersi ? cocokVersi[1] : sumberVersi.replace(/^v/i, "");
        const kodeVersiServer = parseInt(versionNameBaru.replace(/\D/g, ""), 10) || 0;

        if (kodeVersiServer > VERSI_APLIKASI_SAAT_INI.versionCode) {
            const dataServer = {
                versionCode: kodeVersiServer,
                versionName: versionNameBaru,
                wajibUpdate: false,
                urlDownload: asetApk.browser_download_url,
                urlWebsite: rilis.html_url,
                catatan: rilis.body || `Pembaruan versi ${versionNameBaru} ampon tersedia.`
            };
            dataUpdateTersedia = dataServer;

            const btnMenuUpdate = document.getElementById('btn-cek-update-apk') || document.getElementById('btn-update-pwa');
            if (btnMenuUpdate) {
                btnMenuUpdate.classList.remove('d-none');
                btnMenuUpdate.classList.add('text-primary', 'fw-bold');
                btnMenuUpdate.innerHTML = `🔄 Update v${dataServer.versionName}`;
                btnMenuUpdate.onclick = () => tampilkanPopupUpdate(dataServer);
            }

            const kunciSesi = `skip_update_v${kodeVersiServer}`;
            if (!sessionStorage.getItem(kunciSesi) || modeManual) {
                tampilkanPopupUpdate(dataServer);
                sessionStorage.setItem(kunciSesi, '1');
            }
        } else if (modeManual) {
            alert(`Aplikasi 9Naghâh ampon versi palèng anyar (v${VERSI_APLIKASI_SAAT_INI.versionName}).`);
        }
    } catch (err) {
        if (modeManual) {
            alert("Gagal marèksa update dâri GitHub: " + (err.message || "Cek koneksi internet."));
        }
    }
}


window.addEventListener('load', () => {
    setTimeout(() => cekUpdateDariWebsite(false), 3000);
});
