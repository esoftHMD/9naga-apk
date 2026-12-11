const hisab = new HisabMaduraJS();
let koreksiIstiwakDetik = 0;
let notifAktif = false;
let layananNativeAktif = true;
let blokTerakhirNotif = '';
let jadwalSholatLive = [];
let tglSholatAktif = '';
let sholawatTerakhirDiputar = '';

const namaBulanMasehi = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const namaHariMasehi  = ['Ahad', 'Sennin', 'Salasa', 'Rebbhu', 'Kemmis', "Juma'at", 'Satto'];

const warnaDhinahMap = {
    "Ahad":    { nama: "Konèng / Potè",  hex: "#facc15" },
    "Sennin":  { nama: "Konèng / Potè",  hex: "#fde047" },
    "Salasa":  { nama: "Mèra / Konèng",  hex: "#ef4444" },
    "Rebbhu":  { nama: "Celleng / Potè", hex: "#1e293b" },
    "Kemmis":  { nama: "Bhiru / Mèra",   hex: "#16a34a" },
    "Juma'at": { nama: "Potè / Bhiru",   hex: "#f8fafc" },
    "Satto":   { nama: "Celleng / Mèra", hex: "#0f172a" }
};

const warnaPasaranMap = {
    "Manis":  "Potè",
    "Paèng":  "Mèra",
    "Pon":    "Konèng",
    "Bâgi":   "Celleng",
    "Klèbun": "Mancawarna"
};

function formatTanggalMasehi(tglStr) {
    let [y, m, d] = tglStr.split('-').map(Number);
    let dt = new Date(y, m - 1, d);
    return `${namaHariMasehi[dt.getDay()]}, ${String(d).padStart(2, '0')} ${namaBulanMasehi[m]} ${y} M`;
}

// --- PENGATURAN UKURAN FONT ---
let skalaFontPersen = parseInt(localStorage.getItem('9naga_font_persen'), 10) || 100;

function terapkanUkuranFont() {
    document.documentElement.style.fontSize = `${skalaFontPersen}%`;
    const lbl = document.getElementById('label-ukuran-font');
    if (lbl) lbl.textContent = `${skalaFontPersen}%`;
}

function ubahUkuranFont(langkah) {
    if (langkah === 0) {
        skalaFontPersen = 100;
    } else {
        skalaFontPersen = Math.min(130, Math.max(85, skalaFontPersen + (langkah * 5)));
    }
    localStorage.setItem('9naga_font_persen', skalaFontPersen);
    terapkanUkuranFont();
}
terapkanUkuranFont();

// --- KOREKSI HIJRIAH & SINKRONISASI SERVER ---
const URL_KOREKSI_PUSAT = "https://nagheh.barokaallah.net/koreksi-hijriah.php";
const KEY_STORAGE_KOREKSI_MAP = '9naga_koreksi_per_bulan_v2';

function bacaPetaKoreksiBulanan() {
    try {
        const raw = localStorage.getItem(KEY_STORAGE_KOREKSI_MAP);
        return raw ? JSON.parse(raw) : {};
    } catch (e) {
        return {};
    }
}

function tulisPetaKoreksiBulanan(peta) {
    try {
        // Batasi agar hanya menyimpan maksimal 24 siklus bulan terakhir supaya memori tetap ringan
        const kunci = Object.keys(peta).sort();
        while (kunci.length > 24) {
            const terlama = kunci.shift();
            delete peta[terlama];
        }
        localStorage.setItem(KEY_STORAGE_KOREKSI_MAP, JSON.stringify(peta));
    } catch (e) {}
}

function getKoreksiAktif() {
    let val = parseInt(document.getElementById('input-koreksi')?.value, 10);
    return isNaN(val) ? 0 : val;
}

// Ambil koreksi tersimpan untuk siklus bulan tertentu (digunakan juga saat geser kalender)
function getKoreksiUntukSiklus(siklusTarget) {
    const peta = bacaPetaKoreksiBulanan();
    if (peta[siklusTarget] && typeof peta[siklusTarget].koreksi === 'number') {
        return peta[siklusTarget].koreksi;
    }
    return 0; // Bawaan normal (0 arè) jika belum ada koreksi pusat/manual di bulan tersebut
}

function ambilKunciSiklusSekarang() {
    let now = new Date();
    let lat = parseFloat(document.getElementById('input-lat')?.value) || -7.01;
    let lon = parseFloat(document.getElementById('input-lon')?.value) || 113.86;
    let jamStr = `${hisab.pad2(now.getHours())}:${hisab.pad2(now.getMinutes())}`;
    return hisab.getSiklusBulanDasar(now.getFullYear(), now.getMonth() + 1, now.getDate(), jamStr, lat, lon, 7);
}

function simpanKoreksiBulanIni() {
    const elKoreksi = document.getElementById('input-koreksi');
    const elInfo    = document.getElementById('info-simpan-koreksi');
    if (!elKoreksi) return;

    let nilai  = parseInt(elKoreksi.value, 10);
    let siklus = ambilKunciSiklusSekarang();

    const peta = bacaPetaKoreksiBulanan();
    peta[siklus] = {
        koreksi: nilai,
        manual: true,
        updatedAt: Date.now()
    };
    tulisPetaKoreksiBulanan(peta);

    if (elInfo) {
        let lbl = nilai > 0 ? `+${nilai}` : `${nilai}`;
        elInfo.textContent = `✅ Èsèmpen manual (${lbl} arè) • Siklus: ${siklus}`;
    }

    prosesHitung();
    cekPerubahanWaktuNotif(true);
}

function setKoreksiCepat(nilai) {
    const elKoreksi = document.getElementById('input-koreksi');
    if (elKoreksi) {
        elKoreksi.value = String(nilai);
        simpanKoreksiBulanIni();
    }
}

function muatKoreksiBulanIni() {
    const elKoreksi = document.getElementById('input-koreksi');
    const elInfo    = document.getElementById('info-simpan-koreksi');
    if (!elKoreksi) return;

    let siklusSekarang = ambilKunciSiklusSekarang();
    const peta = bacaPetaKoreksiBulanan();
    const dataBulan = peta[siklusSekarang];

    if (dataBulan && typeof dataBulan.koreksi === 'number') {
        elKoreksi.value = String(dataBulan.koreksi);
        if (elInfo) {
            let lbl = dataBulan.koreksi > 0 ? `+${dataBulan.koreksi}` : `${dataBulan.koreksi}`;
            let sumber = dataBulan.manual ? 'Setèlan lokal' : 'Sinkron pusat';
            elInfo.textContent = `📌 ${sumber}: ${lbl} arè • Siklus: ${siklusSekarang}`;
        }
        return;
    }

    elKoreksi.value = "0";
    if (elInfo) {
        elInfo.textContent = `Standar Rukyat (0 arè) • Siklus: ${siklusSekarang}`;
    }
}

async function sinkronKoreksiDariServer() {
    const elInfo = document.getElementById('info-simpan-koreksi');
    const siklusSekarang = ambilKunciSiklusSekarang();
    const peta = bacaPetaKoreksiBulanan();

    try {
        let dataServer = null;
        const urlLengkap = `${URL_KOREKSI_PUSAT}?t=${Date.now()}`;

        if (window.Android9Naga && typeof window.Android9Naga.ambilJsonPusat === "function") {
            const rawJson = window.Android9Naga.ambilJsonPusat(urlLengkap);
            if (rawJson) dataServer = JSON.parse(rawJson);
        } else {
            const res = await fetch(urlLengkap, { cache: "no-store" });
            if (res.ok) dataServer = await res.json();
        }

        if (!dataServer) return;

        // Mendukung format JSON pusat: baik satuan { siklus, koreksi } maupun riwayat banyak bulan { riwayat: { "1448-6": 1, "1448-7": 0 } }
        let adaPerubahan = false;

        if (dataServer.riwayat && typeof dataServer.riwayat === "object") {
            for (const [siklusKey, valKoreksi] of Object.entries(dataServer.riwayat)) {
                const angka = parseInt(valKoreksi, 10);
                if (!isNaN(angka) && (!peta[siklusKey] || peta[siklusKey].manual !== true)) {
                    peta[siklusKey] = { koreksi: angka, manual: false, updatedAt: Date.now() };
                    adaPerubahan = true;
                }
            }
        }

        if (dataServer.siklus && dataServer.koreksi !== undefined) {
            const angkaUtama = parseInt(dataServer.koreksi, 10);
            if (!isNaN(angkaUtama) && (!peta[dataServer.siklus] || peta[dataServer.siklus].manual !== true)) {
                peta[dataServer.siklus] = { koreksi: angkaUtama, manual: false, updatedAt: Date.now() };
                adaPerubahan = true;
            }
        }

        if (adaPerubahan) {
            tulisPetaKoreksiBulanan(peta);
        }

        // Terapkan ke tampilan jika siklus bulan aktif saat ini diperbarui dari server (dan tidak dikunci manual)
        const dataAktif = peta[siklusSekarang];
        if (dataAktif && dataAktif.manual !== true) {
            const koreksiAktifSekarang = getKoreksiAktif();
            const elKoreksi = document.getElementById('input-koreksi');
            if (elKoreksi) elKoreksi.value = String(dataAktif.koreksi);
            if (elInfo) {
                let lbl = dataAktif.koreksi > 0 ? `+${dataAktif.koreksi}` : `${dataAktif.koreksi}`;
                elInfo.textContent = `🌐 Sinkron pusat (${lbl} arè) • Siklus: ${siklusSekarang}`;
            }

            if (dataAktif.koreksi !== koreksiAktifSekarang) {
                prosesHitung();
                cekPerubahanWaktuNotif(true);
            }
        } else if (dataAktif && dataAktif.manual === true && elInfo) {
            let lbl = dataAktif.koreksi > 0 ? `+${dataAktif.koreksi}` : `${dataAktif.koreksi}`;
            elInfo.textContent = `📌 Prioritas setèlan lokal (${lbl} arè) • Siklus: ${siklusSekarang}`;
        }
    } catch (e) {}
}
