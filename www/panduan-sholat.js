// panduan-sholat.js - Modul Kompas Digital Falak (Preview Live & Detail Modal)

let modalKompasBS = null;
let modalPanduanSholatBS = null;
let arahKiblatDerajat = 294.0;
let kompasSensorAktif = false;
let headingHalus = null;

// ==========================================
// 1. PERHITUNGAN SUDUT KIBLAT DARI GPS
// ==========================================
function hitungSudutKiblat(lat, lon) {
    // Koordinat Ka'bah Masjidil Haram (21.4225° LU, 39.8262° BT)
    const latK = 21.4225 * Math.PI / 180;
    const lonK = 39.8262 * Math.PI / 180;
    const latU = lat * Math.PI / 180;
    const lonU = lon * Math.PI / 180;

    const dLon = lonK - lonU;
    const y = Math.sin(dLon) * Math.cos(latK);
    const x = Math.cos(latU) * Math.sin(latK) - Math.sin(latU) * Math.cos(latK) * Math.cos(dLon);
    let brng = Math.atan2(y, x) * 180 / Math.PI;
    return (brng + 360) % 360;
}

function getNamaArahMadura(derajat) {
    const arah = ["Dâjâ", "Tèmor Dâjâ", "Tèmor", "Tèmor Lao'", "Lao'", "Bârâ' Lao'", "Bârâ'", "Bârâ' Dâjâ"];
    const idx = Math.round(derajat / 45) % 8;
    return arah[idx];
}

function perbaruiSudutKiblatDariGPS() {
    const lat = parseFloat(document.getElementById('input-lat')?.value) || -7.01;
    const lon = parseFloat(document.getElementById('input-lon')?.value) || 113.86;
    arahKiblatDerajat = hitungSudutKiblat(lat, lon);

    const penandaMini = document.getElementById('grup-penanda-kiblat-mini');
    if (penandaMini) {
        penandaMini.style.transform = `rotate(${arahKiblatDerajat}deg)`;
    }

    const elJarumKiblat = document.getElementById('jarum-kiblat-statis');
    if (elJarumKiblat) {
        elJarumKiblat.style.transform = `rotate(${arahKiblatDerajat}deg)`;
    }

    const elInfo = document.getElementById('info-derajat-kiblat');
    const elKoord = document.getElementById('info-koordinat-kiblat');
    const arahTeks = getNamaArahMadura(arahKiblatDerajat);
    if (elInfo) elInfo.textContent = `${arahKiblatDerajat.toFixed(1)}°`;
    if (elKoord) elKoord.textContent = `GPS: ${lat.toFixed(4)}, ${lon.toFixed(4)} • Arah ${arahTeks}`;
}

// ==========================================
// 2. AKTIVASI & PEMBACAAN SENSOR KOMPAS LIVE
// ==========================================
function aktifkanSensorKompasHP() {
    if (kompasSensorAktif) return;

    // Prioritaskan sensor absolut Android Chrome / WebView agar langsung jalan tanpa perlu klik
    if ('ondeviceorientationabsolute' in window) {
        window.addEventListener('deviceorientationabsolute', tanganiOrientasiKompas, true);
        kompasSensorAktif = true;
    }
    if ('ondeviceorientation' in window) {
        window.addEventListener('deviceorientation', tanganiOrientasiKompas, true);
        kompasSensorAktif = true;
    }

    // Khusus iOS Safari yang wajib meminta izin lewat interaksi sentuhan
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(res => {
            if (res === 'granted') {
                window.addEventListener('deviceorientation', tanganiOrientasiKompas, true);
                kompasSensorAktif = true;
            }
        }).catch(() => {});
    }
}

function tanganiOrientasiKompas(e) {
    // Abaikan event relatif jika event absolut sudah tersedia
    if (e.type === 'deviceorientation' && e.absolute === false && 'ondeviceorientationabsolute' in window) {
        return;
    }

    let headingMentah = null;

    if (typeof e.webkitCompassHeading === 'number') {
        headingMentah = e.webkitCompassHeading;
    } else if (e.alpha !== null && !isNaN(e.alpha)) {
        // Koreksi orientasi layar HP (portrait/landscape)
        const orientasiLayar = (screen.orientation && typeof screen.orientation.angle === 'number')
            ? screen.orientation.angle
            : (window.orientation || 0);
        headingMentah = (360 - e.alpha + orientasiLayar) % 360;
    }

    if (headingMentah === null || isNaN(headingMentah)) return;
    if (headingMentah < 0) headingMentah += 360;

    // Perhalus gerakan jarum (Low-pass filter melingkar 0-360°)
    if (headingHalus === null) {
        headingHalus = headingMentah;
    } else {
        let diff = ((headingMentah - headingHalus + 540) % 360) - 180;
        headingHalus = (headingHalus + diff * 0.25 + 360) % 360;
    }

    const derajatBulat = Math.round(headingHalus) % 360;
    const arahHadapTeks = getNamaArahMadura(derajatBulat);

    // Hitung selisih sudut antara arah hadap HP dengan arah Kiblat (-180° s/d +180°)
    let selisihBerarah = ((arahKiblatDerajat - headingHalus + 540) % 360) - 180;
    const selisihAbsolut = Math.abs(selisihBerarah);
    const pasKiblat = (selisihAbsolut <= 4);

    // ------------------------------------------
    // A. GERAKKAN KOMPAS MINI PREVIEW DI HEADER
    // ------------------------------------------
    const piringanMini = document.getElementById('svg-kompas-mini-piringan');
    const labelMini    = document.getElementById('label-kompas-mini');
    const btnMini      = document.getElementById('btn-kompas-mini');

    if (piringanMini) {
        piringanMini.style.transform = `rotate(${-headingHalus}deg)`;
    }
    if (labelMini) {
        labelMini.textContent = `${derajatBulat}°`;
        labelMini.className = pasKiblat
            ? "mt-1 fw-bold font-mono text-success"
            : "mt-1 fw-bold font-mono text-warning";
    }
    if (btnMini) {
        btnMini.style.borderColor = pasKiblat ? "#22c55e" : "rgba(255,255,255,0.25)";
        btnMini.style.background  = pasKiblat ? "rgba(34, 197, 94, 0.28)" : "rgba(255,255,255,0.08)";
    }

    // ------------------------------------------
    // B. GERAKKAN KOMPAS & DETAIL ANGKA DI MODAL
    // ------------------------------------------
    const piringanModal  = document.getElementById('piringan-kompas-dinamis');
    const elAzimutHP     = document.getElementById('detail-azimut-hp');
    const elSelisih      = document.getElementById('detail-selisih-kiblat');
    const statusSensor   = document.getElementById('status-sensor-kompas');

    if (piringanModal) {
        piringanModal.style.transform = `rotate(${-headingHalus}deg)`;
    }
    if (elAzimutHP) {
        elAzimutHP.textContent = `${derajatBulat}°`;
    }
    if (elSelisih) {
        const tanda = selisihBerarah > 0 ? "+" : "";
        elSelisih.textContent = `${tanda}${Math.round(selisihBerarah)}°`;
        elSelisih.className = pasKiblat ? "text-success fs-6" : "text-warning fs-6";
    }
    if (statusSensor) {
        if (pasKiblat) {
            statusSensor.innerHTML = `<span class="badge bg-success px-3 py-2">✅ Teppa' Ngadhep Kiblat (${arahHadapTeks})</span>`;
        } else {
            const petunjukPutar = selisihBerarah > 0 ? "Putar ka Kanan ↻" : "Putar ka Kacèr ↺";
            statusSensor.innerHTML = `<span class="badge bg-secondary px-3 py-2">Adhep: ${arahHadapTeks} • ${petunjukPutar}</span>`;
        }
    }
}

function bukaModalKompasKiblat() {
    perbaruiSudutKiblatDariGPS();
    aktifkanSensorKompasHP();

    if (!modalKompasBS) {
        modalKompasBS = new bootstrap.Modal(document.getElementById('modalKompasKiblat'));
    }
    modalKompasBS.show();
}

// ==========================================
// 3. KERANGKA TOMBOL PANDUAN SHOLAT
// ==========================================
function bukaModalPanduanSholat() {
    const wadah = document.getElementById('isi-panduan-sholat');
    if (wadah && !wadah.innerHTML.trim()) {
        wadah.innerHTML = `
            <div class="p-3 text-center text-muted">
                <p class="mb-0">Panduan Sholat Ahlus Sunnah wal Jama'ah (Madzhab Syafi'i) siap disusun di file terpisah.</p>
            </div>
        `;
    }

    if (!modalPanduanSholatBS) {
        modalPanduanSholatBS = new bootstrap.Modal(document.getElementById('modalPanduanSholat'));
    }
    modalPanduanSholatBS.show();
}

// Jalankan otomatis saat halaman dimuat
window.addEventListener('DOMContentLoaded', function() {
    perbaruiSudutKiblatDariGPS();
    aktifkanSensorKompasHP();
});
