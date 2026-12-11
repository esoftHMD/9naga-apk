
const kalNamaBulan = [
    "",
    { arab: "مُحَرَّم", madura: "Sora" },
    { arab: "صَفَر", madura: "Sappar" },
    { arab: "رَبِيعُ الأَوَّل", madura: "Molod" },
    { arab: "رَبِيعُ الثَّانِي", madura: "Rasol" },
    { arab: "جُمَادَى الأُولَى", madura: "Dhiladâ’" },
    { arab: "جُمَادَى الآخِرَة", madura: "Dhilakhèr" },
    { arab: "رَجَب", madura: "Rejjheb" },
    { arab: "شَعْبَان", madura: "Rebbâ" },
    { arab: "رَمَضَان", madura: "Pasa" },
    { arab: "شَوَّال", madura: "Sawal" },
    { arab: "ذُو القَعْدَة", madura: "Takèpè’" },
    { arab: "ذُو الحِجَّة", madura: "Rejji" }
];


const kalBulanMasehi = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

let kalTahunH = 1448;
let kalBulanH = 6;

function kalKeAngkaArab(angka) {
    const digitArab = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return String(angka).replace(/\d/g, d => digitArab[d]);
}

function kalJdnKeHijriah(jdn, koreksi) {
    let l = (jdn + koreksi) - 1948440 + 10632;
    let n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    let j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
    l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
    let bulanH = Math.floor((24 * l) / 709);
    let tglH   = l - Math.floor((709 * bulanH) / 24);
    let tahunH = 30 * n + j - 30;
    return { tahunH, bulanH, tglH };
}

function kalHijriahKeJdn(tahunH, bulanH, tglH, koreksi) {
    let jdnDasar = Math.floor((11 * tahunH + 3) / 30) + 354 * tahunH + 30 * bulanH - Math.floor((bulanH - 1) / 2) + tglH + 1948440 - 385;
    return jdnDasar - koreksi;
}

function kalJdnKeMasehi(jdn) {
    let l = jdn + 68569;
    let n = Math.floor((4 * l) / 146097);
    l = l - Math.floor((146097 * n + 3) / 4);
    let i = Math.floor((4000 * (l + 1)) / 1461001);
    l = l - Math.floor((1461 * i) / 4) + 31;
    let j = Math.floor((80 * l) / 2447);
    let tanggal = l - Math.floor((2447 * j) / 80);
    l = Math.floor(j / 11);
    let bulan = j + 2 - 12 * l;
    let tahun = 100 * (n - 49) + i + l;
    return { tahun, bulan, tanggal };
}

function sinkronKalenderKeInput(resetBulan = true) {
    let tglInput = document.getElementById('input-tanggal')?.value;
    let jamInput = document.getElementById('input-jam')?.value || "08:00";
    let latInput = parseFloat(document.getElementById('input-lat')?.value) || -7.01;
    let lonInput = parseFloat(document.getElementById('input-lon')?.value) || 113.86;
    if (!tglInput) return;

    let [y, m, d] = tglInput.split('-').map(Number);
    let [jam, mnt = 0] = jamInput.split(':').map(Number);
    let menitLokal = (jam * 60) + mnt;

    let matahari = hisab.hitungWaktuMatahari(y, m, d, latInput, lonInput, 7);
    let isSetelahMaghrib = (menitLokal >= matahari.maghrib_menit);

    let koreksi = getKoreksiAktif();
    let jdnAktif = hisab.masehiToJDN(y, m, d) + 1 + (isSetelahMaghrib ? 1 : 0);

    if (resetBulan) {
        let hAktif = kalJdnKeHijriah(jdnAktif, koreksi);
        kalTahunH = hAktif.tahunH;
        kalBulanH = hAktif.bulanH;
    }
    renderKalenderBawah(jdnAktif);
}


function geserBulanKalender(arah) {
    kalBulanH += arah;
    if (kalBulanH > 12) {
        kalBulanH = 1;
        kalTahunH++;
    } else if (kalBulanH < 1) {
        kalBulanH = 12;
        kalTahunH--;
    }

    // Ambil koreksi khusus milik bulan kalender yang sedang dibuka
    let siklusTarget = `${kalTahunH}-${kalBulanH}`;
    let koreksi = (typeof getKoreksiUntukSiklus === 'function')
        ? getKoreksiUntukSiklus(siklusTarget)
        : getKoreksiAktif();

    let jdnTgl1 = kalHijriahKeJdn(kalTahunH, kalBulanH, 1, koreksi);
    while (kalJdnKeHijriah(jdnTgl1, koreksi).tglH !== 1 || kalJdnKeHijriah(jdnTgl1, koreksi).bulanH !== kalBulanH) {
        let cek = kalJdnKeHijriah(jdnTgl1, koreksi);
        if (cek.tahunH < kalTahunH || (cek.tahunH === kalTahunH && cek.bulanH < kalBulanH)) {
            jdnTgl1++;
        } else {
            jdnTgl1--;
        }
    }

    let mTgl1 = kalJdnKeMasehi(jdnTgl1);
    let tglBaruStr = `${mTgl1.tahun}-${hisab.pad2(mTgl1.bulan)}-${hisab.pad2(mTgl1.tanggal)}`;
    pilihTanggalDariKalender(tglBaruStr);
}


function kembaliKeHariIniKalender() {
    let now = new Date();
    let tglSekarang = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;
    let jamSekarang = `${hisab.pad2(now.getHours())}:${hisab.pad2(now.getMinutes())}`;

    const elTgl = document.getElementById('input-tanggal');
    const elJam = document.getElementById('input-jam');
    if (elTgl) elTgl.value = tglSekarang;
    if (elJam) elJam.value = jamSekarang;

    prosesHitung();
}

function pilihTanggalDariKalender(tglStr) {
    const elTgl = document.getElementById('input-tanggal');
    const elJam = document.getElementById('input-jam');
    if (elTgl) {
        elTgl.value = tglStr;
        // Pastikan jam berada sebelum Maghrib (misal 08:00) jika sebelumnya malam hari
        if (elJam) {
            let jamSaatIni = parseInt(elJam.value.split(':')[0], 10) || 0;
            if (jamSaatIni >= 17) {
                elJam.value = "08:00";
            }
        }
        prosesHitung();
    }
}


function renderKalenderBawah(jdnAktif) {
    const wadahGrid = document.getElementById('kal-grid-tanggal');
    if (!wadahGrid) return;

    let koreksi = getKoreksiAktif();
    let latInput = parseFloat(document.getElementById('input-lat')?.value) || -7.01;
    let lonInput = parseFloat(document.getElementById('input-lon')?.value) || 113.86;
    let infoBln = kalNamaBulan[kalBulanH] || { arab: "", madura: "" };

    document.getElementById('kal-judul-bulan').textContent = infoBln.arab;
    document.getElementById('kal-tahun-arab').textContent  = `${kalKeAngkaArab(kalTahunH)} هـ`;


    let jdnTgl1 = kalHijriahKeJdn(kalTahunH, kalBulanH, 1, koreksi);
    while (kalJdnKeHijriah(jdnTgl1, koreksi).tglH !== 1 || kalJdnKeHijriah(jdnTgl1, koreksi).bulanH !== kalBulanH) {
        let cek = kalJdnKeHijriah(jdnTgl1, koreksi);
        if (cek.tahunH < kalTahunH || (cek.tahunH === kalTahunH && cek.bulanH < kalBulanH)) {
            jdnTgl1++;
        } else {
            jdnTgl1--;
        }
    }

    // 1. Ubah baris mTgl1 dan mAkhirGrid (hapus - 1)
    let mTgl1 = kalJdnKeMasehi(jdnTgl1);
    let hariPertama = new Date(mTgl1.tahun, mTgl1.bulan - 1, mTgl1.tanggal).getDay();
    let jdnMulaiGrid = jdnTgl1 - hariPertama;
    let mAkhirGrid = kalJdnKeMasehi(jdnTgl1 + 28);


    document.getElementById('kal-sub-bulan').textContent =
        `${infoBln.madura} • ${kalBulanMasehi[mTgl1.bulan - 1]} - ${kalBulanMasehi[mAkhirGrid.bulan - 1]} ${mAkhirGrid.tahun}`;


    const kalDaftarPasaran = ['Manis', 'Paèng', 'Pon', 'Bâgi', 'Klèbun'];

    let htmlSel = "";
    for (let i = 0; i < 42; i++) {
        let jdnSel = jdnMulaiGrid + i;
        let hSel = kalJdnKeHijriah(jdnSel, koreksi);
        let mSel = kalJdnKeMasehi(jdnSel);
        let tglStr = `${mSel.tahun}-${hisab.pad2(mSel.bulan)}-${hisab.pad2(mSel.tanggal)}`;

        // Hitung pasaran yang selaras dengan tanggal Masehi sel tersebut
        let jdnMasehiSel = hisab.masehiToJDN(mSel.tahun, mSel.bulan, mSel.tanggal);
        let namaPasaran  = kalDaftarPasaran[(jdnMasehiSel + 1) % 5];

        let isBulanIni = (hSel.bulanH === kalBulanH && hSel.tahunH === kalTahunH);
        let isAktif    = (jdnSel === jdnAktif);

        let analisaSiang = hisab.analisisWaktu(mSel.tahun, mSel.bulan, mSel.tanggal, "09:00", latInput, lonInput, 7, "umum", koreksi);
        let isHariSae = (analisaSiang.verdict.skor >= 75) || [13, 14, 15].includes(hSel.tglH);

        let cls = "kal-sel-tgl position-relative py-1 px-0";
        if (!isBulanIni) cls += " luar-bulan";
        if (isAktif) cls += " aktif";

        let titikPojok = isHariSae
            ? `<span class="kal-titik-sae position-absolute" style="top: 4px; right: 5px; width: 5px; height: 5px; margin: 0;"></span>`
            : "";

        htmlSel += `
        <div onclick="pilihTanggalDariKalender('${tglStr}')" class="${cls}" style="height: auto; min-height: 36px; padding-top: 3px !important; padding-bottom: 3px !important;">
            ${titikPojok}
            <span class="lh-1" style="font-size: 14px;">${kalKeAngkaArab(hSel.tglH)}</span>
            <span class="d-block opacity-75 lh-1" style="font-size: 8.5px; margin-top: 2px; letter-spacing: -0.2px;">${namaPasaran}</span>
        </div>`;

    }


    wadahGrid.innerHTML = htmlSel;

    // 3. Di bagian bawah renderKalenderBawah, ubah mAktif (hapus - 1)
    let mAktif = kalJdnKeMasehi(jdnAktif);
    let hAktif = kalJdnKeHijriah(jdnAktif, koreksi);
    let blnAktif = kalNamaBulan[hAktif.bulanH] || { madura: "" };
    document.getElementById('kal-info-terpilih').textContent =
        `${mAktif.tanggal} ${kalBulanMasehi[mAktif.bulan - 1]} ${mAktif.tahun} • ${hAktif.tglH} ${blnAktif.madura} ${hAktif.tahunH} H`;
}