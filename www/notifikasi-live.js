// js/notifikasi-live.js

function togglePreviewNotif() {
    const box = document.getElementById('preview-notif-box');
    if (!box) return;

    const sedangTutup = box.classList.contains('d-none');
    if (sedangTutup) {
        box.classList.remove('d-none');
        cekPerubahanWaktuNotif(false);
        updateLiveClock();
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        box.classList.add('d-none');
    }
}

function updateLiveClock() {
    let now = new Date();
    let tglHariIni = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;

    if (tglSholatAktif !== tglHariIni) {
        tglSholatAktif = tglHariIni;
        let lat = parseFloat(document.getElementById("input-lat").value) || -7.01;
        let lon = parseFloat(document.getElementById("input-lon").value) || 113.86;
        jadwalSholatLive = hisab.hitungJadwalSholat(now.getFullYear(), now.getMonth() + 1, now.getDate(), lat, lon, 7);

        const wadahGridHeader = document.getElementById("live-grid-sholat");
        if (wadahGridHeader) {
            wadahGridHeader.innerHTML = jadwalSholatLive.map(s => `
                <div class="col-3">
                    <div id="box-sholat-${s.id}" class="px-1 py-1 rounded-2 border border-white border-opacity-10" style="background: rgba(0,0,0,0.18);">
                        <span class="d-block text-white-50" style="font-size: 10px;">${s.nama}</span>
                        <strong class="font-mono text-white" style="font-size: 11px;">${s.jam}</strong>
                    </div>
                </div>
            `).join('');
        }
    }

    document.getElementById("live-lokal").textContent = `${hisab.pad2(now.getHours())}:${hisab.pad2(now.getMinutes())}:${hisab.pad2(now.getSeconds())}`;

    let totalDetikLokal   = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds();
    let totalDetikIstiwak = ((totalDetikLokal + koreksiIstiwakDetik - 43200) % 86400 + 86400) % 86400;

    let jamIst24 = Math.floor(totalDetikIstiwak / 3600);
    let jamIst12 = jamIst24 % 12 || 12;
    let teksIstiwakLive = `${hisab.pad2(jamIst12)}:${hisab.pad2(Math.floor((totalDetikIstiwak % 3600) / 60))}:${hisab.pad2(totalDetikIstiwak % 60)}`;
    document.getElementById("live-istiwak").textContent = teksIstiwakLive;

    const elNama = document.getElementById("sholat-berikut-nama");
    const elSisa = document.getElementById("sholat-berikut-sisa");
    let teksSisaLive = "--:--:--";

    if (elNama && elSisa && jadwalSholatLive.length > 0) {
        let target = jadwalSholatLive.find(s => (s.menit * 60) > totalDetikLokal);
        let selisihDetik = 0;

        if (target) {
            selisihDetik = (target.menit * 60) - totalDetikLokal;
        } else {
            target = jadwalSholatLive[0];
            selisihDetik = (86400 - totalDetikLokal) + (target.menit * 60);
        }

        let sJam = Math.floor(selisihDetik / 3600);
        let sMnt = Math.floor((selisihDetik % 3600) / 60);
        let sDtk = selisihDetik % 60;
        teksSisaLive = `${hisab.pad2(sJam)}:${hisab.pad2(sMnt)}:${hisab.pad2(sDtk)}`;

        elNama.textContent = `➔ ${target.nama} (${target.jam})`;
        elSisa.textContent = `-${teksSisaLive}`;

        jadwalSholatLive.forEach(s => {
            const box = document.getElementById(`box-sholat-${s.id}`);
            if (!box) return;
            if (s.id === target.id) {
                box.classList.remove("border-white", "border-opacity-10");
                box.classList.add("border-warning");
                box.style.background = "rgba(250, 204, 21, 0.22)";
            } else {
                box.classList.remove("border-warning");
                box.classList.add("border-white", "border-opacity-10");
                box.style.background = "rgba(0,0,0,0.18)";
            }
        });
    }

    const elSisaBlok = document.getElementById("live-sisa-blok");
    let teksSisaBlokLive = "--:--:--";
    if (typeof window.targetDetikBlokAktif === "number") {
        let selisihBlok = (window.targetDetikBlokAktif - totalDetikLokal + 86400) % 86400;
        let bJam = Math.floor(selisihBlok / 3600);
        let bMnt = Math.floor((selisihBlok % 3600) / 60);
        let bDtk = selisihBlok % 60;
        teksSisaBlokLive = `${hisab.pad2(bJam)}:${hisab.pad2(bMnt)}:${hisab.pad2(bDtk)}`;

        if (elSisaBlok) elSisaBlok.textContent = teksSisaBlokLive;
        if (selisihBlok === 0) setWaktuSekarang();
    }

    const elPrevJudul = document.getElementById("preview-notif-judul");
    const elPrevIsi   = document.getElementById("preview-notif-isi");
    if (elPrevJudul && elPrevIsi && window.templateJudulPreview && window.templateIsiPreview) {
        elPrevJudul.textContent = window.templateJudulPreview.replace("{{COUNTDOWN}}", teksSisaLive);
        elPrevIsi.textContent   = window.templateIsiPreview
            .replace("{{SISA_BLOK}}", teksSisaBlokLive)
            .replace("{{ISTIWAK}}", teksIstiwakLive);
    }
}

function formatNotifTerpadu(opt) {
    let judul = `🕋 ${opt.namaSholat} ${opt.jamSholat} WIB | -${opt.sisaSholat}`;

    // Ambil daftar sholat aktif sesuai waktu sholat berikutnya (dari panduan-sholat.js)
    let barisSholatAktif = "";
    if (typeof ambilDaftarSholatSesuaiWaktu === "function") {
        const daftarAktif = ambilDaftarSholatSesuaiWaktu(opt.namaSholat);
        if (daftarAktif && daftarAktif.length > 0) {
            const namaRingkas = daftarAktif.map(s =>
                typeof ringkasNamaSholat === "function" ? ringkasNamaSholat(s.label) : s.label
            );
            barisSholatAktif = `${namaRingkas.join(" • ")}\n`;
        }
    }

    let barisPeringatan = opt.barisAkhirBulan ? `${opt.barisAkhirBulan}\n` : "";
    let isi   = barisSholatAktif +
                `📅${opt.infoWaktu}, ${opt.tglHijriah} 🕑${opt.jamIstiwak} WIS\n` +
                `${opt.ikonStatus} ${opt.skor}% ${opt.status} ⏱️Karè ${opt.infoDurasi}\n` +
                barisPeringatan +
                `🧭Saè: ${opt.arahSae} • Jhâuwi: ${opt.arahJauwi}\n` +
                `👕Bhârna: ${opt.warnaUtama} (${opt.warnaHariPasaran})\n` +
                `🌿Unsur Alam: ${opt.unsurAlam}\n` +
                `${opt.ringkasanKaya}`;
    return { judul, isi };
}


function cekPerubahanWaktuNotif(kirimLangsung = false) {
    const isNativeAndroid  = (typeof window.Android9Naga !== "undefined" && typeof layananNativeAktif !== "undefined" && layananNativeAktif);
    const isPreviewTerbuka = !document.getElementById("preview-notif-box")?.classList.contains("d-none");
    if (!isNativeAndroid && !isPreviewTerbuka && (!notifAktif || Notification.permission !== "granted")) return;

    let now     = new Date();
    let lat     = parseFloat(document.getElementById("input-lat").value) || -7.01;
    let lon     = parseFloat(document.getElementById("input-lon").value) || 113.86;
    let hajat   = document.getElementById("input-hajat").value || "umum";
    let koreksi = getKoreksiAktif();
    let jamStr  = `${hisab.pad2(now.getHours())}:${hisab.pad2(now.getMinutes())}`;

    let analisa    = hisab.analisisWaktu(now.getFullYear(), now.getMonth() + 1, now.getDate(), jamStr, lat, lon, 7, hajat, koreksi);
    let daftarBlok = hisab.daftarPerJamIstiwak(now.getFullYear(), now.getMonth() + 1, now.getDate(), lat, lon, 7, hajat, koreksi, jamStr);

    let menitSekarang = (now.getHours() * 60) + now.getMinutes();
    let blokAktif = daftarBlok.find(function(row) {
        return (row.mulai_lokal_menit <= row.selesai_lokal_menit)
            ? (menitSekarang >= row.mulai_lokal_menit && menitSekarang < row.selesai_lokal_menit)
            : (menitSekarang >= row.mulai_lokal_menit || menitSekarang < row.selesai_lokal_menit);
    });

    let infoDurasiLive = "";
    if (blokAktif) {
        let sisaMenit  = (blokAktif.selesai_lokal_menit - menitSekarang + 1440) % 1440;
        let sisaTeks   = sisaMenit >= 60 ? `${Math.floor(sisaMenit / 60)} jhâm ${sisaMenit % 60} mnt` : `${sisaMenit} mnt`;
        infoDurasiLive = ` -${sisaTeks}`;
    }

    let daftarSholatNotif = hisab.hitungJadwalSholat(now.getFullYear(), now.getMonth() + 1, now.getDate(), lat, lon, 7);
    let targetSholat      = daftarSholatNotif.find(s => s.menit > menitSekarang) || daftarSholatNotif[0];
    let selisihMntSholat  = (targetSholat.menit > menitSekarang)
        ? (targetSholat.menit - menitSekarang)
        : ((1440 - menitSekarang) + targetSholat.menit);

    // 1. PRIORITAS UTAMA: CEK WAKTU SHOLAWAT & ADZAN (BATALKAN PENGUMUMAN LAIN JIKA MASUK WAKTUNYA)
    let sedangSholawatAtauAdzan = (!audioSholawat.paused || !audioAdzan.paused);

    if (!window.Android9Naga) {
        const daftarTargetSholawat = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
        let tglHariIniKey = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;

        for (let s of daftarSholatNotif) {
            if (!daftarTargetSholawat.includes(s.id)) continue;
            let selisihKeWaktu = (s.id === 'subuh' && menitSekarang > s.menit)
                ? ((1440 - menitSekarang) + s.menit)
                : (s.menit - menitSekarang);

            // Waktu Sholawat
            if (setelanAudio.menitSholawat > 0 && selisihKeWaktu === setelanAudio.menitSholawat) {
                let kunciSholawat = `${tglHariIniKey}|sholawat|${s.id}`;
                if (sholawatTerakhirDiputar !== kunciSholawat) {
                    sholawatTerakhirDiputar = kunciSholawat;
                    if (typeof stopPengumuman9Naga === 'function') stopPengumuman9Naga();
                    audioAdzan.pause();
                    audioSholawat.currentTime = 0;
                    audioSholawat.play().catch(() => {});
                    sedangSholawatAtauAdzan = true;
                }
            }
            // Waktu Adzan
            else if (selisihKeWaktu === 0) {
                let kunciAdzan = `${tglHariIniKey}|adzan|${s.id}`;
                if (sholawatTerakhirDiputar !== kunciAdzan) {
                    sholawatTerakhirDiputar = kunciAdzan;
                    if (typeof stopPengumuman9Naga === 'function') stopPengumuman9Naga();
                    audioSholawat.pause();
                    audioAdzan.currentTime = 0;
                    audioAdzan.play().catch(() => {});
                    sedangSholawatAtauAdzan = true;
                }
            }
        }
    }

    let kunciBlok  = `${analisa.verdict.skor}|${analisa.verdict.status}|${targetSholat.id}`;
    let kunciMenit = `${kunciBlok}|${menitSekarang}`;
    let isBlokBaru = (blokTerakhirNotif !== "" && !blokTerakhirNotif.startsWith(kunciBlok));

    // 2. PRIORITAS KEDUA: PENGINGAT UCAPAN BANDARA (Hanya di Browser Web & Tidak Sedang Sholawat/Adzan)
    if (!window.Android9Naga && !sedangSholawatAtauAdzan && typeof cekPemicuPengingatAudio === 'function') {
        cekPemicuPengingatAudio(now, menitSekarang, daftarSholatNotif, analisa.verdict.skor, isBlokBaru);
    }

    // 3. PEMBARUAN TEKS NOTIFIKASI & SINKRONISASI ANDROID NATIVE
    if (kirimLangsung || blokTerakhirNotif !== kunciMenit) {
        blokTerakhirNotif = kunciMenit;

        let sisaSholatTeks = selisihMntSholat >= 60
            ? (selisihMntSholat % 60 > 0 ? `${Math.floor(selisihMntSholat / 60)} jhâm ${selisihMntSholat % 60} mnt` : `${Math.floor(selisihMntSholat / 60)} jhâm`)
            : `${selisihMntSholat} mnt`;

        let tglSekarangStr = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;
        let info = bangunInfoSingkatBlok(analisa, tglSekarangStr);

        let dataNotif = {
            namaSholat:       targetSholat.nama,
            jamSholat:        targetSholat.jam,
            sisaSholat:       sisaSholatTeks,
            ikonStatus:       analisa.verdict.skor >= 85 ? "🟢" : (analisa.verdict.skor >= 75 ? "🔵" : (analisa.verdict.skor >= 50 ? "🟡" : "🔴")),
            skor:             analisa.verdict.skor,
            status:           analisa.verdict.status,
            infoDurasi:       infoDurasiLive,
            jamIstiwak:       analisa.verdict.jam_istiwak,
            infoWaktu:        analisa.verdict.info_waktu,
            tglHijriah:       info.tglHijriahSingkat,
            barisAkhirBulan:  info.barisAkhirBulan,
            arahSae:          info.arahSae,
            arahJauwi:        info.arahJauwi,
            warnaUtama:       info.warnaUtama,
            warnaHariPasaran: info.warnaTambahan,
            unsurAlam:        info.unsurAlam,
            ringkasanKaya:    info.ringkasanPolos
        };

        let hasilFmt = formatNotifTerpadu(dataNotif);
        let judul    = hasilFmt.judul;
        let isi      = hasilFmt.isi;

        window.templateJudulPreview = formatNotifTerpadu({ ...dataNotif, sisaSholat: "{{COUNTDOWN}}" }).judul;
        window.templateIsiPreview   = formatNotifTerpadu({ ...dataNotif, infoDurasi: " -{{SISA_BLOK}}", jamIstiwak: "{{ISTIWAK}}" }).isi;

        if (isNativeAndroid) {
            let judulNative = formatNotifTerpadu({
                ...dataNotif,
                namaSholat: "{{SHOLAT}}",
                jamSholat:  "{{JAM_SHOLAT}}",
                sisaSholat: "{{COUNTDOWN}}"
            }).judul;

            let jadwalStr = (typeof jadwalSholatLive !== 'undefined' && jadwalSholatLive.length > 0)
                ? jadwalSholatLive.map(s => `${s.nama}:${s.menit}`).join(",")
                : "";

            let blokLengkapStr = (typeof daftarBlok !== 'undefined' && daftarBlok.length > 0)
                ? daftarBlok.map(b => {
                    let inf = bangunInfoSingkatBlok(b.analisa, tglSekarangStr);
                    let vB  = b.analisa.verdict;
                    let bersih = (txt) => String(txt || "").replace(/[|;]/g, " ");
                    return [
                        b.mulai_lokal_menit,
                        b.selesai_lokal_menit,
                        vB.skor,
                        bersih(vB.status),
                        bersih(vB.info_waktu),
                        bersih(inf.tglHijriahSingkat),
                        bersih(inf.arahSae),
                        bersih(inf.arahJauwi),
                        bersih(inf.warnaUtama),
                        bersih(inf.warnaTambahan),
                        bersih(inf.ringkasanPolos),
                        bersih(inf.barisAkhirBulan),
                        bersih(inf.unsurAlam)
                    ].join("|");
                }).join(";;")
                : "";

            window.Android9Naga.syncData(
                koreksiIstiwakDetik,
                jadwalStr,
                judulNative,
                window.templateIsiPreview,
                blokLengkapStr,
                setelanAudio.menitSholawat,
                setelanAudio.volAdzan,
                0
            );
            return;
        }

        if (notifAktif && Notification.permission === "granted") {
            const opsiNotif = {
                body: isi,
                icon: "logo.png",
                badge: "badge.png",
                tag: "9naga-status-aktif",
                renotify: (kirimLangsung || isBlokBaru),
                silent: !(kirimLangsung || isBlokBaru),
                requireInteraction: true
            };

            if ("serviceWorker" in navigator) {
                navigator.serviceWorker.ready.then(function(reg) {
                    if (kirimLangsung || isBlokBaru) {
                        reg.getNotifications({ tag: "9naga-status-aktif" }).then(function(list) {
                            list.forEach(n => n.close());
                            reg.showNotification(judul, opsiNotif);
                        });
                    } else {
                        reg.showNotification(judul, opsiNotif);
                    }
                }).catch(() => new Notification(judul, opsiNotif));
            } else {
                new Notification(judul, opsiNotif);
            }
        }
    }
}



function aktifkanNotifWaktu() {
    if (window.Android9Naga) {
        const btnNotif = document.getElementById("btn-notif-waktu");
        if (layananNativeAktif) {
            window.Android9Naga.stopService();
            layananNativeAktif = false;
            btnNotif.classList.remove("text-warning");
            btnNotif.classList.add("text-white-50");
            document.getElementById("status-notif-titik").className = "position-absolute top-0 end-0 translate-middle p-1 bg-secondary border border-dark rounded-circle";
        } else {
            window.Android9Naga.mulaiService();
            layananNativeAktif = true;
            btnNotif.classList.remove("text-white-50");
            btnNotif.classList.add("text-warning");
            document.getElementById("status-notif-titik").className = "position-absolute top-0 start-100 translate-middle p-1 bg-success border border-light rounded-circle";
            cekPerubahanWaktuNotif(false);
        }
        return;
    }

    if (!("Notification" in window)) {
        alert("Browser ta’ nolongè fitur notifikasi.");
        return;
    }

    [audioSholawat, audioAdzan].forEach(aud => {
        aud.play().then(() => {
            aud.pause();
            aud.currentTime = 0;
        }).catch(() => {});
    });

    Notification.requestPermission().then(function(izin) {
        if (izin === "granted") {
            notifAktif = true;
            localStorage.setItem("9naga_notif_aktif", "1");
            const btnNotif = document.getElementById("btn-notif-waktu");
            btnNotif.classList.remove("text-white-50");
            btnNotif.classList.add("text-warning");
            btnNotif.title = "Notifikasi Obâna Bâkto (Aktif)";
            document.getElementById("status-notif-titik").className = "position-absolute top-0 start-100 translate-middle p-1 bg-success border border-light rounded-circle";
            cekPerubahanWaktuNotif(true);
        }
    });
}
