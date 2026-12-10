// js/pengingat-manager.js

let pengingatTerakhirDiputar = '';

const DAFTAR_ITEM_PENGINGAT = [
    { id: 'imsak',   grup: 'sholat', label: '🌙 Imsak',   defaultAktif: true,  defaultTeks: 'Diinformasikan bahwa sebentar lagi waktu Imsak, segera bersiap.' },
    { id: 'subuh',   grup: 'sholat', label: '🕌 Subuh',   defaultAktif: true,  defaultTeks: 'Diinformasikan bahwa sebentar lagi sholawat Subuh, segera bersiap ke masjid.' },
    { id: 'thuluk',  grup: 'sholat', label: '🌅 Thuluk',  defaultAktif: false, defaultTeks: 'Diinformasikan bahwa sebentar lagi waktu Thuluk atau matahari terbit.' },
    { id: 'dhuha',   grup: 'sholat', label: '☀️ Dhuha',   defaultAktif: true,  defaultTeks: 'Diinformasikan bahwa sebentar lagi masuk waktu sholat Dhuha.' },
    { id: 'dzuhur',  grup: 'sholat', label: '☀️ Dzuhur',  defaultAktif: true,  defaultTeks: 'Diinformasikan bahwa sebentar lagi sholawat Dzuhur, segera bersiap.' },
    { id: 'ashar',   grup: 'sholat', label: '🌤️ Ashar',   defaultAktif: true,  defaultTeks: 'Diinformasikan bahwa sebentar lagi sholawat Ashar, segera bersiap.' },
    { id: 'maghrib', grup: 'sholat', label: '🌇 Maghrib', defaultAktif: true,  defaultTeks: 'Diinformasikan bahwa sebentar lagi sholawat Maghrib, segera mandi dan bersiap.' },
    { id: 'isya',    grup: 'sholat', label: '🌃 Isya',    defaultAktif: true,  defaultTeks: 'Diinformasikan bahwa sebentar lagi sholawat Isya, segera bersiap.' },

    { id: 'skor_sangat_becce', grup: 'skor', label: '🟢 Skor Sangat Beccè’ (≥85%)', defaultAktif: true,  defaultTeks: 'Perhatian, saat ini memasuki waktu Sangat Baik untuk memulai hajat penting.' },
    { id: 'skor_becce',        grup: 'skor', label: '🔵 Skor Beccè’ (75–84%)',       defaultAktif: false, defaultTeks: 'Perhatian, saat ini memasuki waktu Baik.' },
    { id: 'skor_aman',         grup: 'skor', label: '🟡 Skor Aman (50–74%)',         defaultAktif: false, defaultTeks: 'Perhatian, saat ini memasuki waktu Aman atau sedang.' },
    { id: 'skor_jhube',        grup: 'skor', label: '🔴 Skor Jhubâ’ (<50%)',         defaultAktif: true,  defaultTeks: 'Peringatan, saat ini memasuki waktu kurang baik, harap berhati-hati.' }
];

let setelanPengingat = {
    menitSebelum: 5,
    volume: 80,
    items: {}
};

DAFTAR_ITEM_PENGINGAT.forEach(item => {
    setelanPengingat.items[item.id] = {
        aktif: item.defaultAktif,
        teks: item.defaultTeks
    };
});

function syncPengingatKeAndroid() {
    if (window.Android9Naga && typeof window.Android9Naga.syncPengingatNative === "function") {
        try {
            const daftarStr = DAFTAR_ITEM_PENGINGAT.map(item => {
                const st = setelanPengingat.items[item.id];
                const teksBersih = String(st.teks || "").replace(/[~|]/g, " ");
                return `${item.id}~${st.aktif ? "1" : "0"}~${teksBersih}`;
            }).join("||");

            window.Android9Naga.syncPengingatNative(
                setelanPengingat.menitSebelum,
                setelanPengingat.volume,
                daftarStr
            );
        } catch (e) {}
    }
}

function muatSetelanPengingat() {
    try {
        const raw = localStorage.getItem('9naga_setelan_pengingat');
        if (raw) {
            const data = JSON.parse(raw);
            if (typeof data.menitSebelum === 'number') setelanPengingat.menitSebelum = data.menitSebelum;
            if (typeof data.volume === 'number') setelanPengingat.volume = data.volume;

            if (data.items) {
                DAFTAR_ITEM_PENGINGAT.forEach(item => {
                    if (data.items[item.id]) {
                        setelanPengingat.items[item.id] = {
                            aktif: Boolean(data.items[item.id].aktif),
                            teks: String(data.items[item.id].teks || item.defaultTeks).trim()
                        };
                    }
                });
            }
        }
    } catch (e) {}

    const elMnt = document.getElementById('input-menit-pengingat');
    const elVol = document.getElementById('input-vol-pengingat');
    if (elMnt) elMnt.value = setelanPengingat.menitSebelum;
    if (elVol) elVol.value = setelanPengingat.volume;

    updateLabelPengingat();
    renderDaftarPengingatUI();
    syncPengingatKeAndroid();
}

function simpanSetelanPengingat() {
    const mnt = parseInt(document.getElementById('input-menit-pengingat')?.value, 10);
    const vol = parseInt(document.getElementById('input-vol-pengingat')?.value, 10);

    setelanPengingat.menitSebelum = isNaN(mnt) ? 5 : Math.max(1, Math.min(60, mnt));
    setelanPengingat.volume       = isNaN(vol) ? 80 : Math.max(0, Math.min(100, vol));

    DAFTAR_ITEM_PENGINGAT.forEach(item => {
        const chk = document.getElementById(`chk-pengingat-${item.id}`);
        const txt = document.getElementById(`txt-pengingat-${item.id}`);
        if (chk && txt) {
            setelanPengingat.items[item.id] = {
                aktif: chk.checked,
                teks: txt.value.trim() || item.defaultTeks
            };
        }
    });

    try {
        localStorage.setItem('9naga_setelan_pengingat', JSON.stringify(setelanPengingat));
    } catch (e) {}

    syncPengingatKeAndroid();
}

function updateLabelPengingat() {
    const vol = document.getElementById('input-vol-pengingat')?.value ?? setelanPengingat.volume;
    const lbl = document.getElementById('label-vol-pengingat');
    if (lbl) lbl.textContent = `${vol}%`;
}

function renderDaftarPengingatUI() {
    const wadah = document.getElementById('wadah-list-pengingat');
    if (!wadah) return;

    const grupSholat = DAFTAR_ITEM_PENGINGAT.filter(i => i.grup === 'sholat');
    const grupSkor   = DAFTAR_ITEM_PENGINGAT.filter(i => i.grup === 'skor');

    const buatKartuItem = (item) => {
        const st = setelanPengingat.items[item.id];
        const teksAman = st.teks.replace(/"/g, '&quot;');
        return `
        <div class="p-2 rounded-2 border bg-light small">
            <div class="d-flex justify-content-between align-items-center mb-1">
                <div class="form-check form-switch mb-0">
                    <input class="form-check-input cursor-pointer" type="checkbox" id="chk-pengingat-${item.id}" ${st.aktif ? 'checked' : ''} onchange="simpanSetelanPengingat()">
                    <label class="form-check-label fw-bold text-dark cursor-pointer" for="chk-pengingat-${item.id}">${item.label}</label>
                </div>
                <button type="button" onclick="tesUcapanItem('${item.id}')" class="btn btn-outline-primary btn-sm py-0 px-2" style="font-size: 11px;">
                    🔊 Tes
                </button>
            </div>
            <input type="text" id="txt-pengingat-${item.id}" class="form-control form-control-sm" value="${teksAman}" placeholder="Teks ucapan pengingat..." onchange="simpanSetelanPengingat()">
        </div>`;
    };

    wadah.innerHTML = `
        <div class="fw-bold text-secondary small mt-1">🕌 Waktu Sholat & Harian</div>
        ${grupSholat.map(buatKartuItem).join('')}
        <div class="fw-bold text-secondary small mt-2 pt-2 border-top">⏱️ Obâ’na 4 Skor Jhâm</div>
        ${grupSkor.map(buatKartuItem).join('')}
    `;
}

function tesUcapanItem(id) {
    simpanSetelanPengingat();

    const inputEl   = document.getElementById(`txt-pengingat-${id}`);
    const teksInput = inputEl ? inputEl.value.trim() : (setelanPengingat.items[id]?.teks || '');
    const volSlider = parseInt(document.getElementById('input-vol-pengingat')?.value, 10);
    const volume    = isNaN(volSlider) ? setelanPengingat.volume : volSlider;

    if (teksInput && typeof putarPengumuman9Naga === 'function') {
        putarPengumuman9Naga(teksInput, volume);
    }
}

function cekPemicuPengingatAudio(now, menitSekarang, daftarSholat, skorSekarang, isBlokBaru) {
    if (typeof putarPengumuman9Naga !== 'function') return;

    const tglKey = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;
    const waktuPunyaSholawat = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
    const menitSholawatAktif = (typeof setelanAudio !== 'undefined' && typeof setelanAudio.menitSholawat === 'number')
        ? setelanAudio.menitSholawat
        : 21;

    for (let s of daftarSholat) {
        const cfg = setelanPengingat.items[s.id];
        if (!cfg || !cfg.aktif) continue;

        const offsetMenit = waktuPunyaSholawat.includes(s.id)
            ? (menitSholawatAktif + setelanPengingat.menitSebelum)
            : setelanPengingat.menitSebelum;

        const selisih = (s.menit - menitSekarang + 1440) % 1440;
        if (selisih === offsetMenit) {
            const kunci = `${tglKey}|sholat|${s.id}`;
            if (pengingatTerakhirDiputar !== kunci) {
                pengingatTerakhirDiputar = kunci;
                putarPengumuman9Naga(cfg.teks, setelanPengingat.volume);
                return;
            }
        }
    }

    if (isBlokBaru) {
        let idSkor = 'skor_jhube';
        if (skorSekarang >= 85)      idSkor = 'skor_sangat_becce';
        else if (skorSekarang >= 75) idSkor = 'skor_becce';
        else if (skorSekarang >= 50) idSkor = 'skor_aman';

        const cfgSkor = setelanPengingat.items[idSkor];
        if (cfgSkor && cfgSkor.aktif) {
            const kunciSkor = `${tglKey}|blok|${idSkor}|${menitSekarang}`;
            if (pengingatTerakhirDiputar !== kunciSkor) {
                pengingatTerakhirDiputar = kunciSkor;
                putarPengumuman9Naga(cfgSkor.teks, setelanPengingat.volume);
            }
        }
    }
}
