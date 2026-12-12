// js/pengingat-manager.js - Pengelola Pengingat Ucapan Bandara (Bahasa Madura)

let pengingatTerakhirDiputar = '';

// 1. Daftar Konfigurasi Bawaan (8 Waktu Harian + 4 Skor Jam) dalam Bahasa Madura
const DAFTAR_ITEM_PENGINGAT = [
    // Grup Waktu Sholat & Harian
    { id: 'imsak',   grup: 'sholat', label: '🌙 Imsak',   defaultAktif: true,  defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ bâkto Imsak, ngèrèng asiyap.' },
    { id: 'subuh',   grup: 'sholat', label: '🕌 Sobbu',   defaultAktif: true,  defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ sholawat Sobbu, ngèrèng asiyap ka masjid.' },
    { id: 'thuluk',  grup: 'sholat', label: '🌅 Thuluk',  defaultAktif: true, defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ bâkto Thuluk otabâ arè moncar.' },
    { id: 'dhuha',   grup: 'sholat', label: '☀️ Dhuha',   defaultAktif: true,  defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ maso’ bâkto sholat Dhuha.' },
    { id: 'dzuhur',  grup: 'sholat', label: '☀️ Dhuhur',  defaultAktif: true,  defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ sholawat Dhuhur, ngèrèng asiyap.' },
    { id: 'ashar',   grup: 'sholat', label: '🌤️ Ashar',   defaultAktif: true,  defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ sholawat Ashar, ngèrèng asiyap.' },
    { id: 'maghrib', grup: 'sholat', label: '🌇 Maghrib', defaultAktif: true,  defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ sholawat Maghrib, ngèrèng asèram sareng asiyap.' },
    { id: 'isya',    grup: 'sholat', label: '🌃 Isya',    defaultAktif: true,  defaultTeks: 'Èpaènga’aghi jhâ’ sakejjhâ’ aggi’ sholawat Isya, ngèrèng asiyap.' },

    // Grup 4 Skor Blok Waktu
    { id: 'skor_sangat_becce', grup: 'skor', label: '🟢 Skor Sangat Beccè’ (≥85%)',  defaultAktif: false,  defaultTeks: 'Parhatèyan, samangkèn maso’ bâkto Sangat Beccè’ ka’angghuy molaè hajhât rajâ.' },
    { id: 'skor_becce',        grup: 'skor', label: '🔵 Skor Beccè’ (75–84%)',       defaultAktif: false, defaultTeks: 'Parhatèyan, samangkèn maso’ bâkto Beccè’.' },
    { id: 'skor_aman',         grup: 'skor', label: '🟡 Skor Aman (50–74%)',         defaultAktif: false, defaultTeks: 'Parhatèyan, samangkèn maso’ bâkto Aman otabâ seddhâng.' },
    { id: 'skor_jhube',        grup: 'skor', label: '🔴 Skor Jhubâ’ (<50%)',         defaultAktif: false,  defaultTeks: 'Pèngèt, samangkèn maso’ bâkto korang saè, ngèrèng ngastètè.' }
];

// 2. State Pengaturan Aktif
let setelanPengingat = {
    menitSebelum: 5,
    volume: 21,
    sertakanTigaUnsur: false, // Bawaan disetel TIDAK (false)
    items: {}
};

DAFTAR_ITEM_PENGINGAT.forEach(item => {
    setelanPengingat.items[item.id] = {
        aktif: item.defaultAktif,
        teks: item.defaultTeks
    };
});

// 3. Normalisasi Fonetik Madura agar Pelafalan TTS Indonesia Natural
function normalisasiFonetikMadura(teks) {
    let s = String(teks || "");

    const kamusFonetik = [
        [/\bèpaènga’aghi\b/gi, "epaengak agi"],
        [/\bsakejjhâ’\b/gi, "sakej jak"],
        [/\baggi’\b/gi, "ag gik"],
        [/\bngèrèng\b/gi, "ngereng"],
        [/\bsholawat\b/gi, "solawat"],
        [/\bsholat\b/gi, "solat"],
        [/\bsobbu\b/gi, "subuh"],
        [/\bdhuhur\b/gi, "zuhur"],
        [/\bashar\b/gi, "asar"],
        [/\bmaghrib\b/gi, "magrib"],
        [/\bisya\b/gi, "isya"],
        [/\bthuluk\b/gi, "tuluk"],
        [/\bparhatèyan\b/gi, "perhatian"],
        [/\bsamangkèn\b/gi, "samangken"],
        [/\bbeccè’\b/gi, "bec cek"],
        [/\bka’angghuy\b/gi, "ka ang guy"],
        [/\bhajhât\b/gi, "hajat"],
        [/\brajâ\b/gi, "raja"],
        [/\bseddhâng\b/gi, "sed deng"],
        [/\bpèngèt\b/gi, "penget"],
        [/\bjhubâ’\b/gi, "jubek"],
        [/\bngastètè\b/gi, "ngastete"],
        [/\bjhâuwi\b/gi, "jauwi"],
        [/\bbhârna\b/gi, "barna"],
        [/\bkalambhi\b/gi, "kalambi"],
        [/\botabâ\b/gi, "otaba"],
        [/\baèng\b/gi, "aeng"],
        [/\bapoy\b/gi, "apoi"],
        [/\bangèn\b/gi, "angen"],
        [/\btana\b/gi, "tana"],
        [/\blao’\b/gi, "laok"],
        [/\bdâjâ\b/gi, "daja"],
        [/\bbârâ’\b/gi, "barak"],
        [/\btèmor\b/gi, "temor"],
        [/\bpotè\b/gi, "pote"],
        [/\bkonèng\b/gi, "koneng"],
        [/\bmèra\b/gi, "mera"],
        [/\bbhiru\b/gi, "biru"],
        [/\bcelleng\b/gi, "cel leng"]
    ];

    kamusFonetik.forEach(([pola, ganti]) => {
        s = s.replace(pola, ganti);
    });

    return s
        .replace(/[èéê]/g, "e")
        .replace(/[ÈÉÊ]/g, "E")
        .replace(/[â]/g, "a")
        .replace(/[Â]/g, "A")
        .replace(/bh/gi, "b")
        .replace(/jh/gi, "j")
        .replace(/dh/gi, "d")
        .replace(/gh/gi, "g")
        .replace(/th/gi, "t")
        .replace(/[’']/g, "k")
        .replace(/\s+/g, " ")
        .trim();
}

// 4. Susun Kalimat Lengkap 3 Unsur (Arah, Semua Bhârna, & Semua Unsur Alam)
function susunKalimatTigaUnsurAktif() {
    let now     = new Date();
    let lat     = parseFloat(document.getElementById("input-lat")?.value) || -7.01;
    let lon     = parseFloat(document.getElementById("input-lon")?.value) || 113.86;
    let hajat   = document.getElementById("input-hajat")?.value || "umum";
    let koreksi = (typeof getKoreksiAktif === "function") ? getKoreksiAktif() : 1;
    let jamStr  = `${hisab.pad2(now.getHours())}:${hisab.pad2(now.getMinutes())}`;

    let analisa = hisab.analisisWaktu(now.getFullYear(), now.getMonth() + 1, now.getDate(), jamStr, lat, lon, 7, hajat, koreksi);
    let tglStr  = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;
    let info    = bangunInfoSingkatBlok(analisa, tglStr);

    let bagian = [];

    if (info.arahSae) {
        let teksArah = `Arah sè saè ka ${info.arahSae}`;
        if (info.arahJauwi) teksArah += `, sareng jhâuwi arah ${info.arahJauwi}`;
        bagian.push(teksArah);
    }

    if (info.warnaUtama) {
        let daftarWarna = [info.warnaUtama];
        if (info.warnaTambahan) {
            let warnaEkstra = info.warnaTambahan.replace(/\s*\/\s*/g, " otabâ ");
            daftarWarna.push(warnaEkstra);
        }
        bagian.push(`Bhârna kalambhi sè saè ${daftarWarna.join(", ")}`);
    }

    if (info.unsurAlam && info.unsurAlam !== "-") {
        let unsurLengkap = String(info.unsurAlam)
            .replace(/[()]/g, " ")
            .replace(/[—•]/g, ",")
            .replace(/\s+/g, " ")
            .trim();
        bagian.push(`Unsur alam samangkèn ${unsurLengkap}`);
    }

    return bagian.length > 0 ? ` ${bagian.join(". ")}.` : "";
}

// 5. Sinkronisasi ke Android Native
function syncPengingatKeAndroid() {
    if (window.Android9Naga && typeof window.Android9Naga.syncPengingatNative === "function") {
        try {
            const daftarStr = DAFTAR_ITEM_PENGINGAT.map(item => {
                const st = setelanPengingat.items[item.id];
                const teksFonetik = normalisasiFonetikMadura(st.teks).replace(/[~|]/g, " ");
                return `${item.id}~${st.aktif ? "1" : "0"}~${teksFonetik}`;
            }).join("||");

            window.Android9Naga.syncPengingatNative(
                setelanPengingat.menitSebelum,
                setelanPengingat.volume,
                daftarStr,
                setelanPengingat.sertakanTigaUnsur
            );
        } catch (e) {}
    }
}

// 6. Muat & Simpan Pengaturan ke localStorage
function muatSetelanPengingat() {
    try {
        const raw = localStorage.getItem('9naga_setelan_pengingat_mdr');
        if (raw) {
            const data = JSON.parse(raw);
            if (typeof data.menitSebelum === 'number') setelanPengingat.menitSebelum = data.menitSebelum;
            if (typeof data.volume === 'number') setelanPengingat.volume = data.volume;
            if (typeof data.sertakanTigaUnsur === 'boolean') setelanPengingat.sertakanTigaUnsur = data.sertakanTigaUnsur;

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
    const chkUnsur = document.getElementById('chk-pengingat-tiga-unsur');

    setelanPengingat.menitSebelum = isNaN(mnt) ? 5 : Math.max(1, Math.min(60, mnt));
    setelanPengingat.volume       = isNaN(vol) ? 21 : Math.max(0, Math.min(100, vol));
    if (chkUnsur) {
        setelanPengingat.sertakanTigaUnsur = chkUnsur.checked;
    }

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
        localStorage.setItem('9naga_setelan_pengingat_mdr', JSON.stringify(setelanPengingat));
    } catch (e) {}

    syncPengingatKeAndroid();
}

function updateLabelPengingat() {
    const vol = document.getElementById('input-vol-pengingat')?.value ?? setelanPengingat.volume;
    const lbl = document.getElementById('label-vol-pengingat');
    if (lbl) lbl.textContent = `${vol}%`;
}
// 7. Render Tampilan Daftar Switch & Input Ucapan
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
            <input type="text" id="txt-pengingat-${item.id}" class="form-control form-control-sm" value="${teksAman}" placeholder="Teks oca’an pèngèt..." onchange="simpanSetelanPengingat()">
        </div>`;
    };

    wadah.innerHTML = `
        <div class="fw-bold text-secondary small mt-1">🕌 Bâkto Sholat & Arèyan</div>
        ${grupSholat.map(buatKartuItem).join('')}

        <div class="fw-bold text-secondary small mt-2 pt-2 border-top">⏱️ Obâ’na 4 Skor Jhâm</div>
        ${grupSkor.map(buatKartuItem).join('')}

        <div class="p-2 rounded-2 border bg-white small mt-1">
            <div class="form-check form-switch mb-0">
                <input class="form-check-input cursor-pointer" type="checkbox" id="chk-pengingat-tiga-unsur" ${setelanPengingat.sertakanTigaUnsur ? 'checked' : ''} onchange="simpanSetelanPengingat()">
                <label class="form-check-label fw-semibold text-dark cursor-pointer" for="chk-pengingat-tiga-unsur">
                    Serta’aghi oca’an Arah, Bhârna & Unsur Alam
                </label>
            </div>
        </div>
    `;
}

// 8. Tombol Tes Ucapan Per Baris
function tesUcapanItem(id) {
    simpanSetelanPengingat();

    const inputEl   = document.getElementById(`txt-pengingat-${id}`);
    let teksInput   = inputEl ? inputEl.value.trim() : (setelanPengingat.items[id]?.teks || '');
    const volSlider = parseInt(document.getElementById('input-vol-pengingat')?.value, 10);
    const volume    = isNaN(volSlider) ? setelanPengingat.volume : volSlider;

    if (id.startsWith('skor_') && setelanPengingat.sertakanTigaUnsur) {
        teksInput += susunKalimatTigaUnsurAktif();
    }

    const teksSiapBaca = normalisasiFonetikMadura(teksInput);
    if (teksSiapBaca && typeof putarPengumuman9Naga === 'function') {
        putarPengumuman9Naga(teksSiapBaca, volume);
    }
}

// 9. Pemicu Otomatis Real-Time
function cekPemicuPengingatAudio(now, menitSekarang, daftarSholat, skorSekarang, isBlokBaru) {
    if (typeof putarPengumuman9Naga !== 'function') return;
   
    if ((typeof audioSholawat !== 'undefined' && !audioSholawat.paused) ||
        (typeof audioAdzan !== 'undefined' && !audioAdzan.paused)) {
        return;
    }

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
                putarPengumuman9Naga(normalisasiFonetikMadura(cfg.teks), setelanPengingat.volume);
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
                const tambahanUnsur = setelanPengingat.sertakanTigaUnsur ? susunKalimatTigaUnsurAktif() : "";
                const teksLengkap   = cfgSkor.teks + tambahanUnsur;
                putarPengumuman9Naga(normalisasiFonetikMadura(teksLengkap), setelanPengingat.volume);
            }
        }
    }
}

// 10. Reset Pengaturan & Teks Pengingat ke Bawaan Madura
function resetTeksPengingatMadura() {
    if (!confirm("Pabâli sadhâjâ setèlan sareng oca’an pèngèt ka bâwâ’ân Madhurâ?")) return;

    setelanPengingat.menitSebelum = 5;
    setelanPengingat.volume = 21;
    setelanPengingat.sertakanTigaUnsur = false;

    DAFTAR_ITEM_PENGINGAT.forEach(item => {
        setelanPengingat.items[item.id] = {
            aktif: item.defaultAktif,
            teks: item.defaultTeks
        };
    });

    const elMnt = document.getElementById('input-menit-pengingat');
    const elVol = document.getElementById('input-vol-pengingat');
    if (elMnt) elMnt.value = setelanPengingat.menitSebelum;
    if (elVol) elVol.value = setelanPengingat.volume;

    try {
        localStorage.setItem('9naga_setelan_pengingat_mdr', JSON.stringify(setelanPengingat));
    } catch (e) {}

    updateLabelPengingat();
    renderDaftarPengingatUI();
    syncPengingatKeAndroid();
}

