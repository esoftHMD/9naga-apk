// js/pwa-init.js

window.addEventListener("DOMContentLoaded", function() {
    muatSetelanAudio();
    if (typeof muatSetelanPengingat === "function") muatSetelanPengingat();
    muatKoreksiBulanIni();
    setWaktuSekarang();
    updateLiveClock();
    setInterval(updateLiveClock, 1000);
    cekPerubahanWaktuNotif(false);
    ambilGPS();
    sinkronKoreksiDariServer();

    function jalankanSinkronMenit() {
        let sekarang = new Date();
        let sisaMs = ((60 - sekarang.getSeconds()) * 1000) - sekarang.getMilliseconds() + 50;

        setTimeout(function() {
            cekPerubahanWaktuNotif(false);
            jalankanSinkronMenit();
        }, sisaMs);
    }

    jalankanSinkronMenit();

    document.addEventListener("visibilitychange", function() {
        if (!document.hidden) {
            updateLiveClock();
            cekPerubahanWaktuNotif(false);
            sinkronKoreksiDariServer();
        }
    });

    window.addEventListener("focus", function() {
        updateLiveClock();
        cekPerubahanWaktuNotif(false);
    });

    if (window.Android9Naga) {
        const btnNotif = document.getElementById("btn-notif-waktu");
        btnNotif.classList.remove("text-white-50");
        btnNotif.classList.add("text-warning");
        document.getElementById("status-notif-titik").className = "position-absolute top-0 start-100 translate-middle p-1 bg-success border border-light rounded-circle";
        setTimeout(function() { cekPerubahanWaktuNotif(false); }, 1500);
        setInterval(function() { cekPerubahanWaktuNotif(false); }, 5000);
    } else if (localStorage.getItem("9naga_notif_aktif") === "1" && "Notification" in window && Notification.permission === "granted") {
        notifAktif = true;
        const btnNotif = document.getElementById("btn-notif-waktu");
        btnNotif.classList.remove("text-white-50");
        btnNotif.classList.add("text-warning");
        btnNotif.title = "Notifikasi Obâna Bâkto (Aktif)";
        document.getElementById("status-notif-titik").className = "position-absolute top-0 start-100 translate-middle p-1 bg-success border border-light rounded-circle";
        cekPerubahanWaktuNotif(true);
    }
});

let swBaruMenunggu = null;

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./sw.js").then(function(reg) {
            if (reg.waiting) {
                swBaruMenunggu = reg.waiting;
                tampilkanBannerUpdate();
            }

            reg.addEventListener("updatefound", function() {
                const swInstall = reg.installing;
                if (!swInstall) return;

                swInstall.addEventListener("statechange", function() {
                    if (swInstall.state === "installed" && navigator.serviceWorker.controller) {
                        swBaruMenunggu = swInstall;
                        tampilkanBannerUpdate();
                    }
                });
            });
        });

        let sedangReload = false;
        navigator.serviceWorker.addEventListener("controllerchange", function() {
            if (!sedangReload) {
                sedangReload = true;
                window.location.reload();
            }
        });
    });
}

function tampilkanBannerUpdate() {
    const btnUpdate = document.getElementById("btn-update-pwa");
    if (!btnUpdate) return;
    btnUpdate.classList.remove("d-none");
}

document.addEventListener("click", function(e) {
    const btn = e.target.closest("#btn-update-pwa");
    if (!btn) return;

    btn.disabled = true;
    btn.title = "Nganyarraghi...";
    btn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>`;

    if (swBaruMenunggu) {
        swBaruMenunggu.postMessage({ type: "SKIP_WAITING" });
    }

    setTimeout(function() {
        window.location.reload();
    }, 600);
});

let deferredPrompt;
const btnInstall = document.getElementById("btn-install-pwa");

function tampilkanBannerInstall() {
    if (!btnInstall) return;
    btnInstall.classList.remove("d-none");
}

function tutupBannerInstall() {
    if (!btnInstall) return;
    btnInstall.classList.add("d-none");
}

window.addEventListener("beforeinstallprompt", function(e) {
    e.preventDefault();
    deferredPrompt = e;
    tampilkanBannerInstall();
});

if (btnInstall) {
    btnInstall.addEventListener("click", function() {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function(res) {
            if (res.outcome === "accepted") {
                tutupBannerInstall();
            }
            deferredPrompt = null;
        });
    });
}

window.addEventListener("appinstalled", function() {
    tutupBannerInstall();
});
