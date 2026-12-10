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

function getKoreksiAktif() {
    let val = parseInt(document.getElementById('input-koreksi')?.value, 10);
    return isNaN(val) ? 1 : val;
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

    localStorage.setItem('9naga_koreksi_bulanan', JSON.stringify({
        siklus: siklus,
        koreksi: nilai,
        manual: true
    }));

    if (elInfo) {
        let lbl = nilai > 0 ? `+${nilai}` : `${nilai}`;
        elInfo.textContent = `✅ Èsèmpen manual (${lbl} arè) bulân mangkèn • Siklus: ${siklus}`;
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
    let raw = localStorage.getItem('9naga_koreksi_bulanan');

    if (raw) {
        try {
            let data = JSON.parse(raw);
            if (data.siklus === siklusSekarang) {
                elKoreksi.value = String(data.koreksi);
                if (elInfo) {
                    let lbl = data.koreksi > 0 ? `+${data.koreksi}` : `${data.koreksi}`;
                    elInfo.textContent = `📌 Setèlan tersèmpen: ${lbl} arè • Siklus: ${siklusSekarang}`;
                }
                return;
            } else {
                localStorage.removeItem('9naga_koreksi_bulanan');
            }
        } catch (e) {}
    }

    elKoreksi.value = "1";
    if (elInfo) {
        elInfo.textContent = `Standar Rukyat (+1 arè) • Siklus: ${siklusSekarang}`;
    }
}

async function sinkronKoreksiDariServer() {
    const elInfo = document.getElementById('info-simpan-koreksi');
    const siklusSekarang = ambilKunciSiklusSekarang();

    const rawLokal = localStorage.getItem('9naga_koreksi_bulanan');
    if (rawLokal) {
        try {
            const dataLokal = JSON.parse(rawLokal);
            if (dataLokal.siklus === siklusSekarang && dataLokal.manual === true) {
                if (elInfo) {
                    let lbl = dataLokal.koreksi > 0 ? `+${dataLokal.koreksi}` : `${dataLokal.koreksi}`;
                    elInfo.textContent = `📌 Prioritas setèlan lokal (${lbl} arè) • Siklus: ${siklusSekarang}`;
                }
                return;
            }
        } catch (e) {}
    }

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

        if (!dataServer || dataServer.siklus !== siklusSekarang) return;

        const koreksiBaru = parseInt(dataServer.koreksi, 10);
        const koreksiAktifSekarang = getKoreksiAktif();

        if (!isNaN(koreksiBaru)) {
            localStorage.setItem('9naga_koreksi_bulanan', JSON.stringify({
                siklus: siklusSekarang,
                koreksi: koreksiBaru,
                manual: false
            }));

            const elKoreksi = document.getElementById('input-koreksi');
            if (elKoreksi) elKoreksi.value = String(koreksiBaru);
            if (elInfo) {
                let lbl = koreksiBaru > 0 ? `+${koreksiBaru}` : `${koreksiBaru}`;
                elInfo.textContent = `🌐 Sinkron pusat (${lbl} arè) • Siklus: ${siklusSekarang}`;
            }

            if (koreksiBaru !== koreksiAktifSekarang) {
                prosesHitung();
                cekPerubahanWaktuNotif(true);
            }
        }
    } catch (e) {}
}
