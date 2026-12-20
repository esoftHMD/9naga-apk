let modalFormHisabBS = null;

function toggleFormHisab() {
    const modalEl = document.getElementById('modalFormHisab');
    if (!modalEl) return;

    if (!modalFormHisabBS && window.bootstrap) {
        modalFormHisabBS = new bootstrap.Modal(modalEl);
        // Hentikan audio pratinjau sholawat/adzan/pengingat saat popup ditutup
        modalEl.addEventListener('hidden.bs.modal', () => {
            if (typeof stopAudioSholawat === 'function') stopAudioSholawat();
            if (typeof stopPengumuman9Naga === 'function') stopPengumuman9Naga();
        });
    }

    if (modalFormHisabBS) {
        if (modalEl.classList.contains('show')) {
            modalFormHisabBS.hide();
        } else {
            modalFormHisabBS.show();
        }
    }
}

function setWaktuSekarang() {
    let now = new Date();
    document.getElementById('input-tanggal').value = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;
    document.getElementById('input-jam').value = `${hisab.pad2(now.getHours())}:${hisab.pad2(now.getMinutes())}`;
    prosesHitung();
}

function ambilGPS() {
    if (!navigator.geolocation) {
        alert("Browser ta’ nolongè GPS.");
        return;
    }
    navigator.geolocation.getCurrentPosition(function(pos) {
        document.getElementById("input-lat").value = pos.coords.latitude.toFixed(4);
        document.getElementById("input-lon").value = pos.coords.longitude.toFixed(4);
        prosesHitung();
    });
}

function buatRingkasanKaya(hasil) {
    let v = hasil.verdict;
    let r = hasil.rincian_kitab;
    let p = hasil.panduan;

    let bintangStr = r["2. Sa’at Bintang"] || r["2. Sa'at Bintang"] || "";
    let nabiStr    = r["3. Sa’at Nabbih"]  || r["3. Sa'at Nabbih"]  || "";
    let unsurStr   = r["4. Sa’at Alam"]    || r["4. Sa'at Alam"]    || "";
    let dhejehStr  = r["5. Sa’at Jhèjèh"]  || r["5. Sa'at Jhèjèh"]  || "";
    let manzilStr  = r["8. Posisi Bulân"]  || "";
    let kalaStr    = r["14. Ngalè Tana"]   || "";
    let wangkeStr  = r["15. Hajhât Rajâ"]  || "";
    let taseStr    = r["16. Arè Tasè’"]    || r["16. Arè Tasè'"] || "";

    let namaBintang = bintangStr.split(" — ")[0].split(" (")[0].trim();
    let ketBintang  = bintangStr.includes(" — ") ? bintangStr.split(" — ")[1].trim() : "";
    let namaNabi    = nabiStr.split(" (")[0].replace(/^Nabi\s+/i, "").replace(/\s+(AS|SAW)/i, "").trim();
    let namaUnsur   = unsurStr.split(" (")[0].trim();
    let ketUnsur    = (unsurStr.includes("(") && unsurStr.includes(")")) ? unsurStr.split("(")[1].split(")")[0].trim() : "";
    let namaDhejeh  = dhejehStr.split(" — ")[0].trim();
    let ketDhejeh   = (dhejehStr.includes(" — ")) ? dhejehStr.split(" — ")[1].split(" • ")[0].trim() : "";
    let statManzil  = (manzilStr.includes("(") && manzilStr.includes(")")) ? manzilStr.split("(")[1].split(")")[0].trim() : "";

    let pendukung = [];
    let pemberat  = [];

    const itemRef = (ikon, refId, teks) =>
        `<span onclick="bukaModalRujukan('${refId}')" title="Klik ka’angghuy ngoladi tabel rujukan" class="cursor-pointer"><small class="opacity-71">${ikon}</small>${teks}</span>`;

    if (ketBintang.toLowerCase().includes("saè") || ketBintang.toLowerCase().includes("beccè")) {
        pendukung.push(itemRef("⭐", "ref-2", `Bintang <b>${namaBintang}</b> (${ketBintang})`));
    } else if (ketBintang) {
        pemberat.push(itemRef("⭐", "ref-2", `Bintang <b>${namaBintang}</b> (${ketBintang})`));
    }

    if (namaNabi) pendukung.push(itemRef("🕌", "ref-3", `Nabbih <b>${namaNabi}</b>`));

    if (ketUnsur.toLowerCase().includes("jhubâ") || ketUnsur.toLowerCase().includes("nahas")) {
        pemberat.push(itemRef("🌿", "ref-4", `Unsur <b>${namaUnsur}</b> (${ketUnsur})`));
    } else if (namaUnsur) {
        pendukung.push(itemRef("🌿", "ref-4", `Unsur <b>${namaUnsur}</b>`));
    }

    if (ketDhejeh.toLowerCase().includes("jhubâ") || ketDhejeh.toLowerCase().includes("nahas")) {
        pemberat.push(itemRef("👑", "ref-5", `<b>${namaDhejeh}</b> (${ketDhejeh})`));
    } else if (namaDhejeh) {
        pendukung.push(itemRef("👑", "ref-5", `<b>${namaDhejeh}</b>`));
    }

    if (statManzil.toLowerCase().includes("saè") || statManzil.toLowerCase().includes("beccè")) {
        pendukung.push(itemRef("🌌", "ref-8", `Manzil Bulân <b>${statManzil}</b>`));
    } else if (statManzil.toLowerCase().includes("jhubâ") || statManzil.toLowerCase().includes("nahas")) {
        pemberat.push(itemRef("🌌", "ref-8", `Manzil Bulân <b>${statManzil}</b>`));
    }

    if (p.peringatan && p.peringatan.length > 0) {
        p.peringatan.forEach(w => {
            let judulPeringatan = w.split(" (")[0].trim();
            pemberat.push(itemRef("⚠️", "ref-6", `<b>${judulPeringatan}</b>`));
        });
    }
    if (!wangkeStr.startsWith("Aman")) pemberat.push(itemRef("💒", "ref-15", `<b>${wangkeStr.split(" (")[0].trim()}</b>`));
    if (kalaStr.startsWith("Aktif")) pemberat.push(itemRef("⛏️", "ref-14", `<b>Kala / Ngalè Tana</b> aktif`));
    if (taseStr.toLowerCase().includes("pantangan") || taseStr.toLowerCase().includes("jhubâ")) {
        pemberat.push(itemRef("⛵", "ref-16", `<b>${taseStr.split(" (")[0].trim()}</b>`));
    }

    let kalimat = `${v.ringkasan} `;
    if (pendukung.length > 0) kalimat += `Èsokong sareng ${pendukung.join(", ")}. `;
    if (pemberat.length > 0)  kalimat += `Skor toron polana bâdâ ${pemberat.join(", ")}.`;
    return kalimat.trim();
}

function bangunInfoSingkatBlok(analisa, tglMasehi) {
    let rk = analisa.rincian_kitab;
    let p  = analisa.panduan;

    let tglAsli = analisa.verdict.tgl_hijriah;
    let tglHijriahSingkat = tglAsli;
    if (tglAsli.includes("(") && tglAsli.includes(")")) {
        let angkaTgl  = tglAsli.split(" ")[0];
        let blnMadura = tglAsli.split("(")[1].split(")")[0];
        let thnH      = tglAsli.split(")")[1].trim();
        tglHijriahSingkat = `${angkaTgl} ${blnMadura} ${thnH}`;
    }

    let angkaTglH = parseInt(tglAsli.split(" ")[0], 10) || 0;
    let barisAkhirBulan = (angkaTglH >= 28 || angkaTglH <= 1)
        ? `⚠️ Ngastètè pètongan arè, tanggal & awwâl bulân anyar.`
        : "";

    let naghehDinahStr = rk["11. Nagheh Dinah"] || "";
    let saeNaghehDinah = naghehDinahStr.includes("Saè ka ")
        ? naghehDinahStr.split("Saè ka ")[1].split(" (")[0].trim()
        : p.arah_sae;
    let arahSae = (saeNaghehDinah && saeNaghehDinah !== p.arah_sae) ? `${p.arah_sae}, ${saeNaghehDinah}` : p.arah_sae;

    let cethakNagheh   = naghehDinahStr.includes("Cèthak è ") ? naghehDinahStr.split("Cèthak è ")[1].replace(")", "").trim() : "";
    let naghehBulenStr = rk["12. Nagheh Bulen"] || "";
    let posBulen       = naghehBulenStr.includes("Posisi è ") ? naghehBulenStr.split("Posisi è ")[1].replace(" Jhâuwi", "").trim() : "";
    let rijalStr       = rk["13. Rijalul Ghaib"] || "";
    let posRijal       = rijalStr.includes("Posisi è ") ? rijalStr.split("Posisi è ")[1].replace(")", "").trim() : "";
    let arahJauwi      = [cethakNagheh, posBulen, posRijal].filter(Boolean).join(", ");

    let [y, m, d]      = tglMasehi.split("-").map(Number);
    let namaHari       = namaHariMasehi[new Date(y, m - 1, d).getDay()];
    let warnaHari      = (warnaDhinahMap[namaHari] || { nama: "Potè" }).nama;
    let kataWaktu      = analisa.verdict.info_waktu.split(" ");
    let pasaran        = kataWaktu[kataWaktu.length - 1] || "";
    let warnaPasaran   = warnaPasaranMap[pasaran] || "";
    let warnaTambahan  = [warnaHari, warnaPasaran].filter(Boolean).join(", ");

    let tempDiv = document.createElement("div");
    tempDiv.innerHTML = buatRingkasanKaya(analisa);
    tempDiv.querySelectorAll("small").forEach(el => el.remove());
    let ringkasanPolos = (tempDiv.textContent || tempDiv.innerText || "").replace(/\s+/g, " ").trim();
    // Tambahkan pengambilan Sa'at Alam di dalam bangunInfoSingkatBlok()
    let unsurAlamStr = rk["4. Sa’at Alam"] || rk["4. Sa'at Alam"] || "-";

    return {
        tglHijriahSingkat,
        barisAkhirBulan,
        arahSae,
        arahJauwi,
        warnaUtama: p.warna_klambhi,
        warnaTambahan,
        unsurAlam: unsurAlamStr, // <-- Tambahkan properti ini
        ringkasanPolos,
        barisArah:    `🧭 Saè: ${arahSae} • Jhâuwi: ${arahJauwi}`,
        barisWarna:   `👕 Bhârna: ${p.warna_klambhi} (${warnaTambahan})`,
        barisCatatan: `${ringkasanPolos}`
    };

}


function prosesHitung(e) {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (event) {
        event.preventDefault();
        toggleFormHisab();
    }

    let tglInput   = document.getElementById('input-tanggal').value;
    let jamInput   = document.getElementById('input-jam').value;
    let hajatInput = document.getElementById('input-hajat').value;
    let latInput   = parseFloat(document.getElementById('input-lat').value) || -7.01;
    let lonInput   = parseFloat(document.getElementById('input-lon').value) || 113.86;
    let koreksi    = getKoreksiAktif();

    let [tahun, bulan, tanggal] = tglInput.split('-').map(Number);

    let hasil = hisab.analisisWaktu(tahun, bulan, tanggal, jamInput, latInput, lonInput, 7, hajatInput, koreksi);
    let daftarPerubahan = hisab.daftarPerJamIstiwak(tahun, bulan, tanggal, latInput, lonInput, 7, hajatInput, koreksi, jamInput);

    // Perbarui Live Header & Jadwal Sholat Hari Ini
    let now = new Date();
    let hasilLive = hisab.analisisWaktu(now.getFullYear(), now.getMonth() + 1, now.getDate(), `${hisab.pad2(now.getHours())}:${hisab.pad2(now.getMinutes())}`, latInput, lonInput, 7, 'umum', koreksi);
    koreksiIstiwakDetik = hasilLive.verdict.koreksi_detik;
    document.getElementById('live-tgl-masehi').textContent  = formatTanggalMasehi(`${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`);
    document.getElementById('live-tgl-hijriah').textContent = `${hasilLive.verdict.info_waktu} — ${hasilLive.verdict.tgl_hijriah}`;

    tglSholatAktif = `${now.getFullYear()}-${hisab.pad2(now.getMonth() + 1)}-${hisab.pad2(now.getDate())}`;
    jadwalSholatLive = hisab.hitungJadwalSholat(now.getFullYear(), now.getMonth() + 1, now.getDate(), latInput, lonInput, 7);
    const wadahGridHeader = document.getElementById('live-grid-sholat');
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

    let v = hasil.verdict;
    let p = hasil.panduan;
    let [yW, mW, dW] = tglInput.split('-').map(Number);
    let namaHariAktif = namaHariMasehi[new Date(yW, mW - 1, dW).getDay()];
    let infoHariObj   = warnaDhinahMap[namaHariAktif] || { nama: "Potè", hex: "#ffffff" };

    let kataWaktu    = v.info_waktu.split(" ");
    let pasaranAktif = kataWaktu[kataWaktu.length - 1] || "";
    let warnaPasaran = warnaPasaranMap[pasaranAktif] || "";

    let r = hasil.rincian_kitab;

    let naghehDinahStr   = r["11. Nagheh Dinah"] || "";
    let saeNaghehDinah   = naghehDinahStr.includes("Saè ka ")
        ? naghehDinahStr.split("Saè ka ")[1].split(" (")[0].trim()
        : p.arah_sae;
    let cethakNaghehDinah = naghehDinahStr.includes("Cèthak è ")
        ? naghehDinahStr.split("Cèthak è ")[1].replace(")", "").trim()
        : "";

    let naghehBulenStr    = r["12. Nagheh Bulen"] || "";
    let posisiNaghehBulen = naghehBulenStr.includes("Posisi è ")
        ? naghehBulenStr.split("Posisi è ")[1].replace(" Jhâuwi", "").trim()
        : "";

    let rijalStr          = r["13. Rijalul Ghaib"] || "";
    let posisiRijal       = rijalStr.includes("Posisi è ")
        ? rijalStr.split("Posisi è ")[1].replace(")", "").trim()
        : "";

    let bgKartu = 'bg-grad-hijau';
    if (v.warna_kartu === 'blue')  bgKartu = 'bg-grad-biru';
    if (v.warna_kartu === 'amber') bgKartu = 'bg-grad-orange';
    if (v.warna_kartu === 'rose')  bgKartu = 'bg-grad-merah';

    let htmlPeringatan = '';
    if (p.peringatan.length > 0) {
        htmlPeringatan = `
        <div class="mt-2 py-2 px-3 rounded-3 small text-dark border border-white border-opacity-50" style="background: rgba(255, 255, 255, 0.71);">
            <strong class="d-block mb-1">⚠️ Pèngèt / Pantangan:</strong>
            <ul class="mb-0 ps-3">
                ${p.peringatan.map(w => `<li>${w}</li>`).join('')}
            </ul>
        </div>`;
    }

    // Peringatan khusus akhir & awal bulan Hijriah (Tgl >= 28 & <= 1 H) + Tombol Hitung Ulang Tanggal
    let tglHijriahAngka = parseInt(v.tgl_hijriah.split(' ')[0], 10) || 0;
    let htmlPeringatanAkhirBulan = '';

    if (tglHijriahAngka >= 28 || tglHijriahAngka <= 1) {
        let opsiTanggalCepat = [-3, -2, -1, 0, 1, 2, 3].map(val => {
            let cekTgl = hisab.analisisWaktu(tahun, bulan, tanggal, jamInput, latInput, lonInput, 7, hajatInput, val);
            let tglFull = cekTgl.verdict.tgl_hijriah;
            let angkaTgl = tglFull.split(' ')[0];

            let namaBulan = (tglFull.includes('(') && tglFull.includes(')'))
                ? tglFull.split('(')[1].split(')')[0].trim()
                : tglFull.split(' ')[1];

            let isAktif = (val === koreksi);
            let clsBtn = isAktif
                ? 'btn-toska fw-bold text-white shadow-sm'
                : 'btn-outline-warning text-dark bg-white border-warning-subtle';
            return `
            <button type="button" onclick="setKoreksiCepat(${val})" title="${angkaTgl} ${namaBulan}" class="btn btn-sm ${clsBtn} px-1 py-1 lh-1 flex-fill" style="min-width: 0;">
                <span class="d-block fw-bold" style="font-size: 11px;">${angkaTgl}</span>
                <span class="d-block text-truncate opacity-75 mt-1" style="font-size: 9px;">${namaBulan}</span>
            </button>`;
        }).join('');

        let judulPeringatan = (tglHijriahAngka >= 28)
            ? `🌙 Pèngèt Akhir Bulân (Tgl ${tglHijriahAngka} H):`
            : `🌙 Pèngèt Awwâl Bulân (Tgl ${tglHijriahAngka} H):`;

        htmlPeringatanAkhirBulan = `
        <div class="mt-2 py-2 px-3 rounded-3 small text-dark border border-warning" style="background: #fef9c3;">
            <strong class="d-block mb-1 text-warning-emphasis">${judulPeringatan}</strong>
            <span class="d-block mb-2">Ngastètè è dâlem pètongan arè, tanggal, sareng awwâl bulân anyar (sabâb bâdâ kamongkènan bhidhâ rukyatul hilal / istikmal).</span>
            <div class="pt-1 border-top border-warning border-opacity-50">
                <span class="d-block text-warning-emphasis fw-semibold mb-1" style="font-size: 11px;">Ètong Ulang (Pèlè Tanggal):</span>
                <div class="d-flex align-items-stretch gap-1">
                    ${opsiTanggalCepat}
                </div>
            </div>
        </div>`;
    }

    let htmlIkhtiar = '';
    if (v.skor < 65 || p.peringatan.length > 0) {
        htmlIkhtiar = `
        <div class="mt-2 py-2 px-3 rounded-3 small text-dark border border-white border-opacity-50" style="background: rgba(255, 255, 255, 0.71);">
            <strong class="d-block mb-1">🤲 Ikhtiar & Sedekah Tolak Bala (Kitab Mujarrobat):</strong>
            <span>${p.ikhtiar}</span>
        </div>`;
    }

    const mapTargetRef = {
        1: "ref-1", 2: "ref-2", 3: "ref-3", 4: "ref-4", 5: "ref-5",
        6: "ref-6", 7: "ref-6", 8: "ref-8", 9: "ref-9", 10: "ref-10",
        11: "ref-11", 12: "ref-12", 13: "ref-13", 14: "ref-14", 15: "ref-15",
        16: "ref-16", 17: "ref-17", 18: "ref-18", 19: "ref-19", 20: "ref-20",
        21: "ref-21", 22: "ref-22"
    };

    const mapIkonRincian = {
        1: "🕑", 2: "⭐", 3: "🕌", 4: "🌿", 5: "👑",
        6: "📅", 7: "⚠️", 8: "🌌", 9: "☀️", 10: "🔄",
        11: "🐉", 12: "🌙", 13: "👻", 14: "⛏️", 15: "💒",
        16: "⛵", 17: "🤲", 18: "🚪", 19: "🩺", 20: "🌸",
        21: "📿", 22: "👕"
    };

    r["22. Bhârna Klambhi Arè"] = `${infoHariObj.nama} (${namaHariAktif})${warnaPasaran ? ` • ${warnaPasaran} (${pasaranAktif})` : ''}`;

    let htmlRincian = "";
    let idx = 0;
    for (let [kunci, nilai] of Object.entries(r)) {
        idx++;
        let targetId    = mapTargetRef[idx] || "ref-1";
        let ikonItem    = mapIkonRincian[idx] || "•";
        let labelBersih = kunci.replace(/^\d+\.\s*/, "");

        htmlRincian += `
        <div onclick="bukaModalRujukan(&quot;${targetId}&quot;)" title="Klik ka’angghuy ngoladi tabel rujukan" class="px-2 py-2 border-bottom d-flex flex-column flex-sm-row justify-content-between gap-1 cursor-pointer baris-jadwal">
            <span class="text-secondary fw-medium">
                <b>${ikonItem} ${labelBersih}</b> :<br>
                ${nilai}</span>
        </div>`;
    }

    let [jDicari, mDicari = 0] = jamInput.split(':').map(Number);
    let menitDicari = (jDicari * 60) + mDicari;

    let nowLive = new Date();
    let tglLiveStr = `${nowLive.getFullYear()}-${hisab.pad2(nowLive.getMonth() + 1)}-${hisab.pad2(nowLive.getDate())}`;
    let menitLiveSekarang = (nowLive.getHours() * 60) + nowLive.getMinutes();

    let htmlJadwal = daftarPerubahan.map(function(row) {
        let badgeStyle = row.warna_kartu === "blue" ? "text-bg-primary" : (row.warna_kartu === "amber" ? "text-bg-warning" : (row.warna_kartu === "rose" ? "text-bg-danger" : "text-bg-success"));
        let ikonBaris  = row.warna_kartu === "blue" ? "🔵" : (row.warna_kartu === "amber" ? "🟡" : (row.warna_kartu === "rose" ? "🔴" : "🟢"));

        let isSelected = (row.mulai_lokal_menit <= row.selesai_lokal_menit)
            ? (menitDicari >= row.mulai_lokal_menit && menitDicari < row.selesai_lokal_menit)
            : (menitDicari >= row.mulai_lokal_menit || menitDicari < row.selesai_lokal_menit);

        let isLiveNow = (row.tgl_masehi === tglLiveStr) && (
            (row.mulai_lokal_menit <= row.selesai_lokal_menit)
                ? (menitLiveSekarang >= row.mulai_lokal_menit && menitLiveSekarang < row.selesai_lokal_menit)
                : (menitLiveSekarang >= row.mulai_lokal_menit || menitLiveSekarang < row.selesai_lokal_menit)
        );

        let bagianWaktu = row.waktu_hijriah.split(" ");
        bagianWaktu.pop(); // Hapus nama pasaran di kata terakhir
        let hariSajaFmt = bagianWaktu.join(" ");


        let [jamMulai24, mntMulai] = row.jam_mulai_input.split(":").map(Number);
        let ampmMulai  = jamMulai24 >= 12 ? "PM" : "AM";
        let jamMulai12 = jamMulai24 % 12 || 12;

        let totalMntSelesai = (row.selesai_lokal_menit + 1440) % 1440;
        let jamAkhir24  = Math.floor(totalMntSelesai / 60);
        let mntAkhir    = totalMntSelesai % 60;
        let ampmAkhir   = jamAkhir24 >= 12 ? "PM" : "AM";
        let jamAkhir12  = jamAkhir24 % 12 || 12;

        let rentangJamAmPm = (ampmMulai === ampmAkhir)
            ? `${hisab.pad2(jamMulai12)}:${hisab.pad2(mntMulai)} - ${hisab.pad2(jamAkhir12)}:${hisab.pad2(mntAkhir)} ${ampmAkhir}`
            : `${hisab.pad2(jamMulai12)}:${hisab.pad2(mntMulai)} ${ampmMulai} - ${hisab.pad2(jamAkhir12)}:${hisab.pad2(mntAkhir)} ${ampmAkhir}`;

        let durasiRapat = row.durasi_teks.replace(" mnt", "mnt");
        let info = bangunInfoSingkatBlok(row.analisa, row.tgl_masehi);
        let badgeLive = isLiveNow ? `<span class="badge bg-toska text-white ms-1" style="font-size: 10px;">Samangkèn</span>` : "";

        return `
        <tr data-skor="${row.skor}" class="${isSelected ? "baris-terpilih" : ""} baris-jadwal cursor-pointer">
            <td onclick="toggleDetailJadwal(this)" class="px-0 py-1 ps-2 align-middle">
                <div class="d-flex align-items-center flex-wrap gap-1">
                    <span class="fw-bold text-dark">${ikonBaris} ${hariSajaFmt}, ${rentangJamAmPm}</span>
                    <span class="text-muted" style="font-size: 11px;">(${durasiRapat})</span>
                    ${badgeLive}
                    <span class="ikon-lipat text-muted ms-1" style="font-size: 11px;">▾</span>
                </div>
                <div class="detail-blok-jadwal d-none text-secondary mt-1 lh-base" style="font-size: 11px;">
                    <div>📅 ${row.analisa.verdict.info_waktu}, ${info.tglHijriahSingkat} (${formatTanggalMasehi(row.tgl_masehi)})</div>
                    ${info.barisAkhirBulan ? `<div class="text-warning-emphasis fw-semibold">${info.barisAkhirBulan}</div>` : ""}
                    <div>${info.barisArah}</div>
                    <div>${info.barisWarna}</div>
                    <div>${info.barisCatatan}</div>
                </div>
            </td>
            <td onclick="pilihBlokWaktu('${row.tgl_masehi}', '${row.jam_mulai_input}')" title="Klik ka’angghuy ngoladi rincian bâkto ka’dinto" class="px-2 py-2 align-middle text-end">
                <span class="btn-skor-klik badge ${badgeStyle} rounded-2 px-2 py-2 fw-bold d-inline-flex align-items-center justify-content-center gap-1 shadow-sm border border-white border-opacity-25">
                    <span class="lh-1" style="font-size: 13px;">${row.skor}%</span>
                    <span class="lh-1" style="font-size: 21px; opacity: 0.9; margin-top: -2px;">›</span>
                </span>
            </td>

        </tr>`;
    }).join("");

    // [DIUBAH] Menggunakan findIndex agar urutan blok sebelumnya bisa diambil
    let idxBlokAktif = daftarPerubahan.findIndex(function(row) {
        return (row.mulai_lokal_menit <= row.selesai_lokal_menit)
            ? (menitDicari >= row.mulai_lokal_menit && menitDicari < row.selesai_lokal_menit)
            : (menitDicari >= row.mulai_lokal_menit || menitDicari < row.selesai_lokal_menit);
    });
    let blokAktifKartu = idxBlokAktif !== -1 ? daftarPerubahan[idxBlokAktif] : null;

    window.targetDetikBlokAktif = null;
    let infoSisaDurasi = '';
    if (blokAktifKartu) {
        let tglSekarangKartu = `${nowLive.getFullYear()}-${hisab.pad2(nowLive.getMonth() + 1)}-${hisab.pad2(nowLive.getDate())}`;
        if (tglInput === tglSekarangKartu) {
            window.targetDetikBlokAktif = blokAktifKartu.selesai_lokal_menit * 60;
        }

        // [DITAMBAH] 1. Hitung Target Blok Sebelumnya
        let tglSebelumnya = blokAktifKartu.tgl_masehi;
        let jamSebelumnya = '';
        if (idxBlokAktif > 0) {
            let blokPrev = daftarPerubahan[idxBlokAktif - 1];
            tglSebelumnya = blokPrev.tgl_masehi;
            jamSebelumnya = blokPrev.jam_mulai_input;
        } else {
            let mntMundur = (blokAktifKartu.mulai_lokal_menit - 1 + 1440) % 1440;
            if (blokAktifKartu.mulai_lokal_menit === 0) {
                let [yP, mP, dP] = blokAktifKartu.tgl_masehi.split('-').map(Number);
                let dtPrev = new Date(yP, mP - 1, dP - 1);
                tglSebelumnya = `${dtPrev.getFullYear()}-${hisab.pad2(dtPrev.getMonth() + 1)}-${hisab.pad2(dtPrev.getDate())}`;
            }
            jamSebelumnya = `${hisab.pad2(Math.floor(mntMundur / 60))}:${hisab.pad2(mntMundur % 60)}`;
        }

        // [TETAP] 2. Hitung Target Blok Berikutnya & Sisa Durasi
        let sisaMenit = (blokAktifKartu.selesai_lokal_menit - menitDicari + 1440) % 1440;
        let sisaTeks = sisaMenit >= 60
            ? (sisaMenit % 60 > 0 ? `${Math.floor(sisaMenit / 60)} jhâm ${sisaMenit % 60} mnt` : `${Math.floor(sisaMenit / 60)} jhâm`)
            : `${sisaMenit} mnt`;

        let tglBerikutnya = blokAktifKartu.tgl_masehi;
        if (blokAktifKartu.selesai_lokal_menit < blokAktifKartu.mulai_lokal_menit) {
            let [yB, mB, dB] = blokAktifKartu.tgl_masehi.split('-').map(Number);
            let dtNext = new Date(yB, mB - 1, dB + 1);
            tglBerikutnya = `${dtNext.getFullYear()}-${hisab.pad2(dtNext.getMonth() + 1)}-${hisab.pad2(dtNext.getDate())}`;
        }
        let jamBerikutnya = `${hisab.pad2(Math.floor(blokAktifKartu.selesai_lokal_menit / 60))}:${hisab.pad2(blokAktifKartu.selesai_lokal_menit % 60)}`;

        infoSisaDurasi = `
        <div class="d-inline-flex align-items-center gap-1 ms-auto shrink-0">
            <span onclick="pilihBlokWaktu('${tglSebelumnya}', '${jamSebelumnya}')" title="Klik ka’angghuy ngoladi bâkto sabellunna (${jamSebelumnya} WIB)" class="badge rounded-pill border-2 border border-white border-opacity-75 text-white fw-bold cursor-pointer d-inline-flex align-items-center justify-content-center shadow-sm" style="background: rgba(0,0,0,0.38); padding: 7px 12px; min-height: 32px;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            </span>
            <span onclick="pilihBlokWaktu('${tglBerikutnya}', '${jamBerikutnya}')" title="Klik ka’angghuy ngoladi bâkto saterrossa (${jamBerikutnya} WIB)" class="badge rounded-pill border-2 border border-white border-opacity-75 text-white fw-bold cursor-pointer d-inline-flex align-items-center shadow-sm" style="background: rgba(0,0,0,0.38); font-size: 11px; padding: 7px 12px; min-height: 32px;">
                ⏱️ Karè <span id="live-sisa-blok" class="mx-1 fw-bolder">${sisaTeks}</span> ➔ ${jamBerikutnya}
            </span>
        </div>`;


    }


    document.getElementById('hasil-container').innerHTML = `
        <!-- KARTU UTAMA -->
        <div class="${bgKartu} kartu-shadow text-light p-3 rounded-2 shadow-lg">
            <div class="p-2 rounded-3 border border-white border-opacity-25 text-center small" style="background: rgba(0,0,0,0.18);">
                <strong class="d-block">${formatTanggalMasehi(tglInput)}</strong>
                <div class="border-top border-white border-opacity-10 pt-1 mt-1 fw-bold">${v.info_waktu} — ${v.tgl_hijriah}</div>
                                <div class="d-flex justify-content-between align-items-center border-top border-white border-opacity-10 pt-2 mt-2 font-mono text-start gap-1">
                    <div>
                        <span class="d-block text-uppercase opacity-75 font-sans" style="font-size: 10px;">Jhâm Lokal</span>
                        <strong>${jamInput} WIB</strong>
                    </div>


                    <div class="text-end">
                        <span class="d-block text-uppercase opacity-75 font-sans" style="font-size: 10px;">Jhâm Istiwak</span>
                        <strong>${v.jam_istiwak}</strong>
                    </div>
                </div>

            </div>

            <div class="mt-3 d-flex justify-content-between align-items-center gap-2">
                <div class="lh-1">
                    <span class="display-6 fw-bolder d-block mb-1">${v.skor}%</span>
                    <span class="fs-6 fw-bold d-block">${v.status}</span>
                </div>
                ${infoSisaDurasi}
            </div>


            <p class="mt-1 mb-2 small opacity-90 lh-base">${buatRingkasanKaya(hasil)}</p>

            <div class="row g-2 mt-2 small">
                <div class="col-7">
                    <div class="p-2 ps-2 rounded-3 h-100" style="background: rgba(0,0,0,0.41);">
                        <span onclick="bukaModalRujukan('ref-5')" title="Rujukan Sa'at Jhèjèh & Nagheh" class="text-light d-block mb-1 cursor-pointer">🧭 Arah Saè</span>
                        <div class="text-white fw-bold fs-6 mb-1">
                            <span onclick="bukaModalRujukan('ref-5')" title="Arah Rejhèkkè (Sa'at Jhèjèh)" class="cursor-pointer">${p.arah_sae}<sup>👑</sup></span>
                            ${saeNaghehDinah && saeNaghehDinah !== p.arah_sae ? ` <span onclick="bukaModalRujukan('ref-11')" title="Arah Saè Nagheh Dinah" class="cursor-pointer">${saeNaghehDinah}<sup>🐉</sup></span>` : ''}
                        </div>
                        <div class="text-light d-block mt-1">
                            Jhâuwi: 
                            ${cethakNaghehDinah ? `<span onclick="bukaModalRujukan('ref-11')" title="Cèthak Nagheh Dinah" class="cursor-pointer">${cethakNaghehDinah}<sup>🐉</sup></span>` : ''}${posisiNaghehBulen ? `, <span onclick="bukaModalRujukan('ref-12')" title="Nagheh Bulen" class="cursor-pointer">${posisiNaghehBulen}<sup>🌙</sup></span>` : ''}${posisiRijal ? `, <span onclick="bukaModalRujukan('ref-13')" title="Rijalul Ghaib" class="cursor-pointer">${posisiRijal}<sup>👻</sup></span>` : ''}
                        </div>
                    </div>
                </div>

                <div class="col-5">
                    <div class="p-2 pe-2 text-end rounded-3 h-100" style="background: rgba(0,0,0,0.41);">
                        <div onclick="bukaModalRujukan('ref-5')" title="Rujukan Bhârna Sa’at Jhèjèh" class="float-start shadow-md border border-light cursor-pointer" style="width: 33px; height: 33px; border-radius:50%;">
                            <div class="spinner-grow m-0" role="status" style="width: 31px; height: 31px; background-color: ${p.hex_warna};"></div>
                        </div>
                        <span onclick="bukaModalRujukan('ref-5')" class="text-light d-block mb-1 cursor-pointer">👕 Bhârna se Saè</span>
                        <strong onclick="bukaModalRujukan('ref-5')" title="Rujukan Sa’at Jhèjèh" class="text-white fs-6 d-block cursor-pointer">${p.warna_klambhi}<sup>👑</sup></strong>
                        <div onclick="bukaModalRujukan('ref-22')" title="Rujukan Bhârna Dhinah & Pasaran" class="text-light d-block mt-1 cursor-pointer" style="font-size: 11px;">
                            ${infoHariObj.nama}<sup>👕</sup>${warnaPasaran ? `, ${warnaPasaran}<sup>👕</sup>` : ''}
                        </div>
                    </div>
                </div>
            </div>


            <!-- KALENDER HIJRIAH PINDAH KE SINI (TANPA BACKGROUND) -->
            <div class="mt-3 pt-3 border-top border-white border-opacity-25 bg-transparent" id="wadah-kalender-bawah" style="background: transparent !important; box-shadow: none !important;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <div class="fw-bold fs-4 lh-sm teks-arab-kalender" id="kal-judul-bulan">جُمَادَى الآخِرَة</div>
                        <small class="text-white-50" style="font-size: 11px;" id="kal-sub-bulan">Dhilakhèr • Nov - Des 2026</small>
                    </div>

                    <div class="d-flex align-items-center gap-2">
                        <span class="text-light fw-bold me-1 teks-arab-kalender" style="font-size: 16px;" id="kal-tahun-arab">١٤٤٨ هـ</span>
                        <button type="button" onclick="geserBulanKalender(-1)" class="btn btn-sm text-white fw-bold d-flex align-items-center justify-content-center" style="width: 44px; height: 40px; font-size: 22px; border-radius: 10px; background: rgba(255,255,255,0.16);" title="Bulân Sabellunna">‹</button>
                        <button type="button" onclick="kembaliKeHariIniKalender()" class="btn btn-sm text-dark bg-warning fw-bold d-flex align-items-center justify-content-center" style="width: 44px; height: 40px; border-radius: 10px;" title="Abâli ka Arè Samangkèn">
                            <span style="width: 12px; height: 12px; border-radius: 50%; background-color: #0e2a30; display: inline-block;"></span>
                        </button>
                        <button type="button" onclick="geserBulanKalender(1)" class="btn btn-sm text-white fw-bold d-flex align-items-center justify-content-center" style="width: 44px; height: 40px; font-size: 22px; border-radius: 10px; background: rgba(255,255,255,0.16);" title="Bulân Saterrossa">›</button>
                    </div>
                </div>

                <div class="kal-grid-hari">
                    <div class="lh-sm py-1">
                        <span class="d-block teks-arab-kalender" style="font-size: 13px;">الأَحَد</span>
                        <span class="d-block opacity-75" style="font-size: 10px;">Ahad</span>
                    </div>
                    <div class="lh-sm py-1">
                        <span class="d-block teks-arab-kalender" style="font-size: 13px;">الإِثْنَيْن</span>
                        <span class="d-block opacity-75" style="font-size: 10px;">Senning</span>
                    </div>
                    <div class="lh-sm py-1">
                        <span class="d-block teks-arab-kalender" style="font-size: 13px;">الثُّلَاثَاء</span>
                        <span class="d-block opacity-75" style="font-size: 10px;">Salasa</span>
                    </div>
                    <div class="lh-sm py-1">
                        <span class="d-block teks-arab-kalender" style="font-size: 13px;">الأَرْبِعَاء</span>
                        <span class="d-block opacity-75" style="font-size: 10px;">Rebbhu</span>
                    </div>
                    <div class="lh-sm py-1">
                        <span class="d-block teks-arab-kalender" style="font-size: 13px;">الخَمِيس</span>
                        <span class="d-block opacity-75" style="font-size: 10px;">Kemmis</span>
                    </div>
                    <div class="lh-sm py-1">
                        <span class="d-block teks-arab-kalender" style="font-size: 13px;">الجُمُعَة</span>
                        <span class="d-block opacity-75" style="font-size: 10px;">Jum'at</span>
                    </div>
                    <div class="lh-sm py-1">
                        <span class="d-block teks-arab-kalender" style="font-size: 13px;">السَّبْت</span>
                        <span class="d-block opacity-75" style="font-size: 10px;">Satto</span>
                    </div>
                </div>


                <div id="kal-grid-tanggal" class="kal-grid-tanggal"></div>

                <div class="border-top border-white border-opacity-10 mt-3 pt-2 d-flex justify-content-between align-items-center" style="font-size: 11px;">
                    <span class="text-light" id="kal-info-terpilih">-</span>
                    <span class="text-white-50">
                        <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:#facc15;margin-right:3px;"></span>Arè Saè
                    </span>
                </div>
            </div>


            ${htmlPeringatanAkhirBulan}
            ${htmlPeringatan}

            <details class="p-2 my-2 rounded-3 border-top small border-white bg-light text-dark">
                <summary class="fw-bold text-toska cursor-pointer py-0 d-flex justify-content-between align-items-center">
                    <span>📜 Rincian Bhètongan </span>
                    <button type="button" onclick="event.preventDefault(); event.stopPropagation(); bukaModalRujukan(); tampilkanSemuaRef();" class="btn btn-sm btn-outline-secondary py-1 px-2 fw-semibold border-opacity-50" style="font-size: 11px;" title="Ngoladi Tabel Rujukan Kitab">
                        📖 Rujukan
                    </button>
                </summary>
                <div class="mt-2 pt-1 border-top">
                    ${htmlRincian}
                </div>
            </details>


            ${htmlIkhtiar}

            <div class="pt-2 border-top small border-white border-opacity-25 d-flex justify-content-between opacity-75">
                <span>${v.jadwal_surya}</span>
                <span>GPS: ${latInput.toFixed(2)}, ${lonInput.toFixed(2)}</span>
            </div>
        </div>

        

        <!-- ACCORDION BOOTSTRAP 5: JADWAL WAKTU (Terbuka Secara Default) -->
        <div class="accordion mt-1 shadow-lg" id="accordionHisab">
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button fw-bold small py-2.5 bg-toska text-white" type="button" data-bs-toggle="collapse" data-bs-target="#collapseJadwal" aria-expanded="true" aria-controls="collapseJadwal">
                        <div>
                            <span class="d-block">🕒 Jadwal Obâ’na Bâkto (<span id="jumlah-blok-tampil">${daftarPerubahan.length}</span> Bâkto)</span>
                            <small class="fw-normal text-white-50" style="font-size: 11px;">Klik ka’angghuy ngoladi rincian ${v.info_waktu}</small>
                        </div>
                    </button>
                </h2>
                <div id="collapseJadwal" class="accordion-collapse collapse show">
                    <div class="accordion-body p-0">
                        <!-- BARIS FILTER CEPAT -->
                        <div class="p-2 bg-light border-bottom d-flex gap-1 overflow-auto">
                            <button type="button" data-filter="semua" class="btn btn-toska btn-sm fw-bold flex-fill btn-filter-jadwal" style="font-size: 11px;">
                                Sakabbhina
                            </button>
                            <button type="button" data-filter="sangat_becce" class="btn btn-outline-success btn-sm fw-bold flex-fill btn-filter-jadwal" style="font-size: 11px;">
                                🟢 Sangat Beccè’
                            </button>
                            <button type="button" data-filter="becce" class="btn btn-outline-primary btn-sm fw-bold flex-fill btn-filter-jadwal" style="font-size: 11px;">
                                🔵 Beccè’
                            </button>
                            <button type="button" data-filter="aman" class="btn btn-outline-warning text-dark btn-sm fw-bold flex-fill btn-filter-jadwal" style="font-size: 11px;">
                                🟡 Aman
                            </button>
                            <button type="button" data-filter="jhube" class="btn btn-outline-danger btn-sm fw-bold flex-fill btn-filter-jadwal" style="font-size: 11px;">
                                🔴 Jhubâ’
                            </button>
                        </div>

                        <table class="table table-sm mb-0 small">
                            <tbody id="tbody-jadwal-waktu">${htmlJadwal}</tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
    sinkronKalenderKeInput(true);
}

function pilihBlokWaktu(tanggalMasehi, jamLokal) {
    document.getElementById("input-tanggal").value = tanggalMasehi;
    document.getElementById("input-jam").value = jamLokal;
    prosesHitung();
    const kartuUtama = document.getElementById("hasil-container");
    if (kartuUtama) {
        kartuUtama.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

let modalWaktuSaeBS = null;

function bukaDaftarWaktuSae() {
    let tglInput   = document.getElementById('input-tanggal').value;
    let jamInput   = document.getElementById('input-jam').value;
    
    const petaNamaHajat = {
        umum: "Kabhutoan Umum / Kalowar Bengko",
        nikah: "Akad Nikah / Bâkalan",
        dagang: "Adâghâng / Mokka' Usaha Anyar",
        safar: "Ajhâlân Jhâu (Safar)",
        bangun: "Maddek Bengko / Ngallè",
        melaut: "Alajâr / Nyarè Jhuko' (Tasè')"
    };
    let hajatEl    = document.getElementById('input-hajat');
    let hajatInput = hajatEl ? hajatEl.value : 'umum';
    let namaHajat  = petaNamaHajat[hajatInput] || "Kabhutoan Umum";


    let latInput   = parseFloat(document.getElementById('input-lat').value) || -7.01;
    let lonInput   = parseFloat(document.getElementById('input-lon').value) || 113.86;
    let koreksi    = getKoreksiAktif();

    let [tahun, bulan, tanggal] = tglInput.split('-').map(Number);
    let daftarSae = hisab.daftarWaktuTerbaikSebulan(tahun, bulan, tanggal, jamInput, latInput, lonInput, 7, hajatInput, koreksi, 30);

    document.getElementById('subjudul-waktu-sae').textContent = `30 Arè molaè ${formatTanggalMasehi(tglInput)} • ${namaHajat}`;
    const wadahIsi = document.getElementById('isi-modal-waktu-sae');

    const btn75 = document.getElementById('btn-filter-sae-75');
    const btn85 = document.getElementById('btn-filter-sae-85');
    btn75.className = 'btn btn-toska btn-sm fw-bold flex-fill btn-filter-sae';
    btn85.className = 'btn btn-outline-success btn-sm fw-bold flex-fill btn-filter-sae';

    if (daftarSae.length === 0) {
        wadahIsi.innerHTML = `<tr><td colspan="2" class="p-4 text-center text-muted">Tadâ’ bâkto sè skorra ≥ 75% dâlem 30 arè ka adâ’ ka’angghuy hajat ka’dinto.</td></tr>`;
    } else {
        let grupTgl = "";
        wadahIsi.innerHTML = daftarSae.map(row => {
            let headerTgl = "";
            if (row.tgl_masehi !== grupTgl) {
                grupTgl = row.tgl_masehi;
                headerTgl = `
                <tr data-tgl-grup="${row.tgl_masehi}" class="header-grup-sae">
                    <td colspan="2" class="px-2 py-2 fw-bold bg-toska border-bottom border-top text-white">
                        📅 ${formatTanggalMasehi(row.tgl_masehi)}
                    </td>
                </tr>`;
            }

            let badgeStyle = row.warna_kartu === "blue" ? "text-bg-primary" : "text-bg-success";
            let ikonBaris  = row.warna_kartu === "blue" ? "🔵" : "🟢";

            let bagianWaktu = row.waktu_hijriah.split(" ");
            bagianWaktu.pop(); // Hapus nama pasaran di kata terakhir
            let hariSajaFmt = bagianWaktu.join(" ");



            let [jamMulai24, mntMulai] = row.jam_mulai_input.split(":").map(Number);
            let ampmMulai  = jamMulai24 >= 12 ? "PM" : "AM";
            let jamMulai12 = jamMulai24 % 12 || 12;

            let totalMntSelesai = (row.selesai_lokal_menit + 1440) % 1440;
            let jamAkhir24  = Math.floor(totalMntSelesai / 60);
            let mntAkhir    = totalMntSelesai % 60;
            let ampmAkhir   = jamAkhir24 >= 12 ? "PM" : "AM";
            let jamAkhir12  = jamAkhir24 % 12 || 12;

            let rentangJamAmPm = (ampmMulai === ampmAkhir)
                ? `${hisab.pad2(jamMulai12)}:${hisab.pad2(mntMulai)} - ${hisab.pad2(jamAkhir12)}:${hisab.pad2(mntAkhir)} ${ampmAkhir}`
                : `${hisab.pad2(jamMulai12)}:${hisab.pad2(mntMulai)} ${ampmMulai} - ${hisab.pad2(jamAkhir12)}:${hisab.pad2(mntAkhir)} ${ampmAkhir}`;

            let durasiRapat = row.durasi_teks.replace(" mnt", "mnt");
            let info = bangunInfoSingkatBlok(row.analisa, row.tgl_masehi);

            return `
            ${headerTgl}
            <tr data-tgl-item="${row.tgl_masehi}" data-skor="${row.skor}" class="item-waktu-sae baris-jadwal cursor-pointer">
                <td onclick="toggleDetailJadwal(this)" class="ps-4 pe-0 py-1 align-middle">
                    <div class="d-flex align-items-center flex-wrap gap-1">
                        <span class="fw-bold text-dark">${ikonBaris} ${hariSajaFmt}, ${rentangJamAmPm}</span>
                        <span class="text-muted" style="font-size: 11px;">(${durasiRapat})</span>
                        <span class="ikon-lipat text-muted ms-1" style="font-size: 11px;">▾</span>
                    </div>
                    <div class="detail-blok-jadwal d-none text-secondary mt-1 lh-base" style="font-size: 11px;">
                        <div>📅 ${row.analisa.verdict.info_waktu}, ${info.tglHijriahSingkat}</div>
                        ${info.barisAkhirBulan ? `<div class="text-warning-emphasis fw-semibold">${info.barisAkhirBulan}</div>` : ""}
                        <div>${info.barisArah}</div>
                        <div>${info.barisWarna}</div>
                        <div>${info.barisCatatan}</div>
                    </div>
                </td>
                <td onclick="pilihDariModalSae('${row.tgl_masehi}', '${row.jam_mulai_input}')" class="pe-2 ps-1 py-2 align-middle text-end" title="Klik ka’angghuy mèlè bâkto ka’dinto">
                    <span class="badge ${badgeStyle} px-2 py-2 fw-bold">${row.skor}%</span>
                </td>
            </tr>`;
        }).join('');
    }

    document.getElementById('info-jumlah-sae').textContent = `${daftarSae.length} bâkto ètemmo`;

    if (!modalWaktuSaeBS) {
        modalWaktuSaeBS = new bootstrap.Modal(document.getElementById('modalWaktuSae'));
    }
    modalWaktuSaeBS.show();
}

function saringModalSae(minSkor, btnKlik) {
    document.querySelectorAll('.btn-filter-sae').forEach(b => {
        b.classList.remove('btn-toska', 'btn-success', 'text-white');
        b.classList.add('btn-outline-success');
    });
    btnKlik.classList.remove('btn-outline-success');
    btnKlik.classList.add(minSkor === 75 ? 'btn-toska' : 'btn-success', 'text-white');

    let tampil = 0;
    let tglTerlihat = new Set();

    document.querySelectorAll('.item-waktu-sae').forEach(el => {
        let skor = parseInt(el.getAttribute('data-skor'), 10) || 0;
        if (skor >= minSkor) {
            el.classList.remove('d-none');
            tglTerlihat.add(el.getAttribute('data-tgl-item'));
            tampil++;
        } else {
            el.classList.add('d-none');
        }
    });

    document.querySelectorAll('.header-grup-sae').forEach(hdr => {
        let tgl = hdr.getAttribute('data-tgl-grup');
        if (tglTerlihat.has(tgl)) hdr.classList.remove('d-none');
        else hdr.classList.add('d-none');
    });

    document.getElementById('info-jumlah-sae').textContent = `${tampil} bâkto ètemmo`;
}

function pilihDariModalSae(tglMasehi, jamLokal) {
    if (modalWaktuSaeBS) modalWaktuSaeBS.hide();
    pilihBlokWaktu(tglMasehi, jamLokal);
}

function lompatKeWaktuTerbaik() {
    let tglInput   = document.getElementById('input-tanggal').value;
    let jamInput   = document.getElementById('input-jam').value;
    let hajatInput = document.getElementById('input-hajat').value;
    let latInput   = parseFloat(document.getElementById('input-lat').value) || -7.01;
    let lonInput   = parseFloat(document.getElementById('input-lon').value) || 113.86;
    let koreksi = getKoreksiAktif();

    let [tahun, bulan, tanggal] = tglInput.split('-').map(Number);
    let blokTerbaik = hisab.cariWaktuTerbaikBerikutnya(tahun, bulan, tanggal, jamInput, latInput, lonInput, 7, hajatInput, koreksi, 7);

    if (blokTerbaik) {
        pilihBlokWaktu(blokTerbaik.tgl_masehi, blokTerbaik.jam_mulai_input);
    } else {
        alert("Tadâ’ bâkto sè skorra ≥ 75% dâlem 7 arè ka adâ’ ka’angghuy hajat ka’dinto.");
    }
}

function toggleDetailJadwal(el) {
    const kotakDetail = el.querySelector(".detail-blok-jadwal");
    const ikonPanah   = el.querySelector(".ikon-lipat");
    if (!kotakDetail) return;

    const sedangTutup = kotakDetail.classList.contains("d-none");
    if (sedangTutup) {
        kotakDetail.classList.remove("d-none");
        if (ikonPanah) ikonPanah.textContent = "▴";
    } else {
        kotakDetail.classList.add("d-none");
        if (ikonPanah) ikonPanah.textContent = "▾";
    }
}

document.addEventListener("click", function(e) {
    const tombolAktif = e.target.closest(".btn-filter-jadwal");
    if (!tombolAktif) return;

    const kategori = tombolAktif.getAttribute("data-filter");
    const barisSemua = document.querySelectorAll("#tbody-jadwal-waktu tr");
    const tombolSemua = document.querySelectorAll(".btn-filter-jadwal");
    let hitungTampil = 0;

    tombolSemua.forEach(function(btn) {
        const tipe = btn.getAttribute("data-filter");
        btn.classList.remove("btn-toska", "btn-success", "btn-primary", "btn-warning", "btn-danger", "text-white", "text-dark");
        if (tipe === "semua")        btn.classList.add("btn-outline-secondary");
        if (tipe === "sangat_becce") btn.classList.add("btn-outline-success");
        if (tipe === "becce")        btn.classList.add("btn-outline-primary");
        if (tipe === "aman")         btn.classList.add("btn-outline-warning", "text-dark");
        if (tipe === "jhube")        btn.classList.add("btn-outline-danger");
    });

    tombolAktif.classList.remove("btn-outline-secondary", "btn-outline-success", "btn-outline-primary", "btn-outline-warning", "btn-outline-danger");
    if (kategori === "semua")        tombolAktif.classList.add("btn-toska", "text-white");
    if (kategori === "sangat_becce") tombolAktif.classList.add("btn-success", "text-white");
    if (kategori === "becce")        tombolAktif.classList.add("btn-primary", "text-white");
    if (kategori === "aman")         tombolAktif.classList.add("btn-warning", "text-dark");
    if (kategori === "jhube")        tombolAktif.classList.add("btn-danger", "text-white");

    barisSemua.forEach(function(tr) {
        const skor = parseInt(tr.getAttribute("data-skor"), 10) || 0;
        let tampilkan = true;

        if (kategori === "sangat_becce" && skor < 85) tampilkan = false;
        if (kategori === "becce" && (skor < 75 || skor >= 85)) tampilkan = false;
        if (kategori === "aman" && (skor < 50 || skor >= 75)) tampilkan = false;
        if (kategori === "jhube" && skor >= 50) tampilkan = false;

        if (tampilkan) {
            tr.classList.remove("d-none");
            hitungTampil++;
        } else {
            tr.classList.add("d-none");
        }
    });

    const labelJumlah = document.getElementById("jumlah-blok-tampil");
    if (labelJumlah) labelJumlah.textContent = hitungTampil;
});


















function pilihHajatCepat(nilaiHajat, btnEl) {
    const inputHajat = document.getElementById('input-hajat');
    if (inputHajat) inputHajat.value = nilaiHajat;

    document.querySelectorAll('#grup-tombol-hajat button').forEach(btn => {
        btn.classList.remove('btn-toska');
        btn.classList.add('btn-outline-secondary');
    });

    if (btnEl) {
        btnEl.classList.remove('btn-outline-secondary');
        btnEl.classList.add('btn-toska');
    }

    if (typeof prosesHitung === 'function') prosesHitung();
}

function perbaruiLabelKoreksiCepat() {
    const selKoreksi = document.getElementById('input-koreksi');
    const lblCepat   = document.getElementById('label-koreksi-cepat');
    if (!selKoreksi || !lblCepat) return;
    const val = parseInt(selKoreksi.value, 10) || 0;
    lblCepat.textContent = (val > 0 ? `+${val}` : `${val}`) + ' Arè';
}


function ubahKoreksiHijriahCepat(delta) {
    const selKoreksi = document.getElementById('input-koreksi');
    if (!selKoreksi) return;

    const nilaiSekarang = parseInt(selKoreksi.value, 10) || 0;
    const nilaiBaru = Math.max(-3, Math.min(3, nilaiSekarang + delta));
    if (nilaiBaru === nilaiSekarang) return;

    // Ubah nilai sementara pada sesi ini tanpa menyimpan permanen ke localStorage
    selKoreksi.value = String(nilaiBaru);
    perbaruiLabelKoreksiCepat();

    if (typeof updateLiveClock === 'function') updateLiveClock();
    if (typeof prosesHitung === 'function') prosesHitung();
    if (typeof cekPerubahanWaktuNotif === 'function') cekPerubahanWaktuNotif(false);
}


window.addEventListener('DOMContentLoaded', () => {
    setTimeout(perbaruiLabelKoreksiCepat, 150);
});