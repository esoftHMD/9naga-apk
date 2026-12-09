let modalRujukanBS = null;

document.addEventListener('DOMContentLoaded', function() {
    const wadah = document.getElementById('wadah-modal-rujukan');
    if (!wadah) return;

    const tbl = (head, rows) => {
        const th = head.map(h => `<th>${h}</th>`).join('');
        const tr = rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
        return `<div class="table-responsive border rounded mb-2"><table class="table table-sm table-striped mb-0" style="font-size:11px;"><thead class="table-light"><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
    };

    const kitabBadge = (namaKitab) => `<div class="mb-2"><span class="badge bg-success-subtle text-success border border-success-subtle fw-semibold" style="font-size:10px;">📖 Rujukan: ${namaKitab}</span></div>`;

    const s1 = tbl(['Jhâm Lokal', 'Jhâm Istiwak', 'Katerrangan'], [
        ['12:00 – 17:59', '12:00 – 05:59 Seyang', 'Seyang (Arè ajhâlân)'],
        ['18:00 – 23:59', '06:00 – 11:59 Malem', 'Masok Malem (Gântè Tanggal H)'],
        ['00:00 – 05:59', '12:00 – 05:59 Dini Arè', 'Norok malem sabellunna'],
        ['06:00 – 11:59', '06:00 – 11:59 Lagghu', 'Lagghu sabellunna dhuhur']
    ]) + tbl(['Sifat & Bâkto Khusus', 'Rentang / Angka', 'Watak & Adab (Al-Madkhal & Bidayatul Hidayah)'], [
        ['Jhâm Ganjil (Aktif)', '1, 3, 5, 7, 9, 11 Istiwak', '<span class="text-success fw-bold">Ekspansif</span> • Saè adâghâng, safar & molaè usaha.'],
        ['Jhâm Genap (Koko)', '2, 4, 6, 8, 10, 12 Istiwak', '<span class="text-success fw-bold">Stabil</span> • Saè akad nikah, parjhânjhiyân & maddek bengko.'],
        ['Bâkto Sahar', '01:30 WIB – Sobbu', '<span class="text-success fw-bold">Mustajab</span> • Sepertiga malèm dhi-budhi (Latha’iful Ma’arif).'],
        ['Bârâka Bakda Sobbu', 'Sobbu – Thulu’', '<span class="text-success fw-bold">Rejjhekkè</span> • Saè mokka’ usaha & adâghâng.'],
        ['Bâkto Dhuha', 'Dhuha – Para’ Zawal', '<span class="text-success fw-bold">Urusan Lancar</span> • Saè akad & ngadhebbi pejabat.'],
        ['Syuruq / Zawal / Ghurub', '±10–15 mnt peralihan', '<span class="text-danger fw-bold">Karahah</span> • Tunda hajat rajâ sakèjja’.'],
        ['Rumus Konversi', 'Istiwak = Lokal + Koreksi', '<code>((Bujur - BujurDaerah) × 4 mnt) + EoT - 12 jhâm</code>']
    ]);

    const s2 = tbl(['Bintang', 'Status', 'Kacocokan Hajat'], [
        ["Syams (Mata'arè)", '<span class="text-success fw-bold">Sangat Beccè\'</span>', 'Ngadhebbi pangobâsa, urusan resmi.'],
        ['Qamar (Bulân)', '<span class="text-success">Beccè\'</span>', "Safar, adâghâng, mokka' usaha."],
        ['Mirrikh (Mars)', '<span class="text-danger fw-bold">Nahas / Panas</span>', 'Jhâuwi akabin & safar.'],
        ['Athorid (Merkurius)', '<span class="text-success">Beccè\'</span>', 'Nolès, ajhâr, akad jhuwâl-belli.'],
        ['Musytari (Yupiter)', '<span class="text-success fw-bold">Sangat Beccè\'</span>', 'Akabin, hajatan rajâ, maddek bengko.'],
        ['Zuhroh (Venus)', '<span class="text-success fw-bold">Sangat Beccè\'</span>', 'Bâkalan, akabin, silaturahmi.'],
        ['Zuhal (Saturnus)', '<span class="text-danger fw-bold">Nahas / Berrâ\'</span>', 'Tertahan; coma cocok atanè / ngalè.'],
        ['Khali al-Masar', '<span class="text-warning-emphasis fw-bold">12 Mnt Akhir</span>', 'Jeda sabellunna bintang aobâ; urusan segghut tatèndhâ.']
    ]) + tbl(['Bâkto', 'Rumus Rotasi Bintang (Array: SY, ZH, AT, QM, ZL, MS, MR)'], [
        ['Seyang', '<code>((J - 1) + (IndexHari × 5)) mod 7</code>'],
        ['Malem', '<code>(2 + (J - 1) + (IndexHari × 5)) mod 7</code>']
    ]);

    const s3 = tbl(['Nabi', 'Watak & Kaguna\'an'], [
        ['1. Nabi Adam AS', "Sangat Beccè' molaè usaha anyar & atanè."],
        ['2. Nabi Nuh AS', 'Seddheng; saè alajâr, korang saè akabin.'],
        ['3. Nabi Ibrahim AS', 'Slamet & bârâka; saè safar & akabin.'],
        ['4. Nabi Musa AS', 'Kerras / wibawa; ngadhebbi pejabat.'],
        ['5. Nabi Isa AS', "Beccè' ka'angghuy atambhâ & nyarè èlmo."],
        ['6. Nabi Yusuf AS', 'Mahabbah & rejjhekkè; saè adâghâng.'],
        ['7. Nabi Muhammad SAW', 'Palèng otama & samporna ka sakabbhina hajat.']
    ]) + tbl(['Bâkto', 'Rumus Rotasi Sa\'at Nabi'], [
        ['Seyang', '<code>((J - 1) + IndexHari) mod 7</code>'],
        ['Malem', '<code>(12 + (J - 1) + IndexHari) mod 7</code>']
    ]);

    const s4 = tbl(['Unsur & Alam', 'Sifat', 'Katerrangan & Harmoni'], [
        ["Apoy (Mata'arè / Lèdhung)", 'Panas, kerras', 'Ghâncang tapè rawan atokar (Harmoni sareng Angin).'],
        ["Angin (Angin / Langngè')", 'Lancar, aghuli', 'Sangat saè safar & adâghâng.'],
        ["Aèng (Tasè' / Songay)", 'Cellep, damai', 'Sangat saè akabin & atambhâ (Harmoni sareng Tana).'],
        ['Tana (Ghunong / Bhumè)', 'Koko, tennang', "Saè maddek bengko, berrâ' safar."],
        ['Rumus Unsur', 'Rotasi 4 Jhâm', '<code>IndexUnsur = ((J - 1) + IndexHari) mod 4</code>']
    ]);

    const s5 = tbl(["Sa’at Jhèjèh", "Arah Langkah", "Warna Klambhi", "Watak & Kaguna’an"], [
        ["1. Slamet", "<span class=\"text-success fw-bold\">Dâjâ (Utara)</span>", "Potè (Putih)", "Slamet dâri bhâbhâjâ; saè safar, ngadhebbi pejabat & akad."],
        ["2. Rejhekkè", "<span class=\"text-success fw-bold\">Tèmor (Timur)</span>", "Konèng (Kuning)", "Pènto rejjhekkè tabukka’; saè adâghâng, mokka’ usaha & naghi otang."],
        ["3. Pangkalan", "<span class=\"text-danger fw-bold\">Neng-neng (Nahas)</span>", "Celleng (Hitam)", "Alangan & tatèndhâ; saèna neng-neng è bengko, tunda hajat rajâ."],
        ["4. Pacak Besse", "<span class=\"text-warning-emphasis fw-bold\">Bârâ’ (Barat)</span>", "Mèra (Merah)", "Panas, kerras & rawan atokar; jhâuwi ka’angghuy akabin / damai."],
        ["5. Nasèhat", "<span class=\"text-success fw-bold\">Lao’ (Selatan)</span>", "Bhiru Dheun (Hijau)", "Olle pètodhu & mahabbah; saè musyawarah, bâkalan, silaturahmi & atambhâ."]
    ]) + tbl(["Pasaran", "Segmen 1", "Segmen 2", "Segmen 3", "Segmen 4", "Segmen 5"], [
        ["Manis", "Slamet", "Rejhekkè", "<span class=\"text-danger\">Pangkalan</span>", "Pacak Besse", "Nasèhat"],
        ["Paèng", "Rejhekkè", "<span class=\"text-danger\">Pangkalan</span>", "Pacak Besse", "Nasèhat", "Slamet"],
        ["Pon", "<span class=\"text-danger\">Pangkalan</span>", "Pacak Besse", "Nasèhat", "Slamet", "Rejhekkè"],
        ["Bâgi", "Pacak Besse", "Nasèhat", "Slamet", "Rejhekkè", "<span class=\"text-danger\">Pangkalan</span>"],
        ["Klèbun", "Nasèhat", "Slamet", "Rejhekkè", "<span class=\"text-danger\">Pangkalan</span>", "Pacak Besse"],
        ["Rumus", "<td colspan='5'>Durasi seyang/malem èbâgi 5 segmen (±2j 24m). <code>IndexSaat = (Segmen + IndexPasaran) mod 5</code></td>"]
    ]);

    const s6 = tbl(['Kategori Nahas', 'Tanggal / Ketentuan Hijriah'], [
        ['Nahas Mutlak', '<span class="text-danger fw-bold">Tanggal 3, 5, 13, 16, 21, 24, 25 H</span> (Tiap bulân)'],
        ['Rebbhu Pungkasan', '<span class="text-danger fw-bold">Rebbhu dhi-budhi (Tgl ≥ 24)</span>, otamana <strong>Rebbhu Wekasan</strong> bulân Sappar'],
        ['Ayyamul Bidh', '<span class="text-success fw-bold">Tanggal 13, 14, 15 H</span> (Porrama; saè puasa sunnah & doa)']
    ]) + tbl(['Bulân Hijriah', 'Tanggal Nahas Bulânan'], [
        ['Sora / Molod / Mandhil Akhir', 'Tgl 14, 20 | Tgl 1, 14 | Tgl 10, 14'],
        ['Sappar / Rejjheb / Rebba', 'Tgl 1, 20 | Tgl 11, 13 | Tgl 4, 26'],
        ['Rasol / Mandhil Awal / Pasa', 'Tgl 10, 20 | Tgl 10, 11 | Tgl 9, 20'],
        ['Sabhel / Takepek / Reajjhi', 'Tgl 2, 10 | Tgl 2, 21 | Tgl 6, 25']
    ]) + tbl(['Arè (Neptu)', 'Pasaran (Neptu)', 'Bagi 5 (Lèma’)', 'Bagi 7 (Pèttong)'], [
        ['Ahad (5) • Sennin (4)', 'Manis (5) • Paèng (9)', '1: Sandhang • 2: Pangan', '0: Segara Wasesa • 1: Tunggak Semi'],
        ['Salasa (3) • Rebbhu (7)', 'Pon (7) • Bâgi (4)', '3: Gedhong • 4: Lara', '2: Satria Wibawa • 3: Sumur Sinaba'],
        ["Kemmis (8) • Juma'at (6) • Satto (9)", 'Klèbun (8)', '0: Pati (Alangan)', '4: S. Wirang • 5: B. Kapetak • 6: Lebu']
    ]) + tbl(['Weton (Arè + Pasaran)', 'Neptu', 'Watak & Kaguna’an Otama'], [
        ['Ahad Manis', '10', 'Pendiam tapè tajem pèkkèranna; saè nyarè èlmo.'],
        ['Ahad Paèng', '14', 'Wibawa & bânnya’ rejjhekkè; saè mokka’ usaha.'],
        ['Ahad Pon', '12', 'Tennang & koko; cocok maddek bengko & nabung.'],
        ['Ahad Bâgi', '9', 'Ghâncang aghuli; saè safar & adâghâng.'],
        ['Ahad Klèbun', '13', 'Alos budina; saè silaturahmi & musyawarah.'],
        ['Sennin Manis', '9', 'Jujur & tennang; saè molaè kalakoan anyar.'],
        ['Sennin Paèng', '13', 'Kerras kemaoanna; cocok usaha & ngadhebbi pejabat.'],
        ['Sennin Pon', '11', 'Wibawa & èhormadhi; saè akad & urusan resmi.'],
        ['Sennin Bâgi', '8', 'Lancar rejjhekkèna; saè adâghâng & atanè.'],
        ['Sennin Klèbun', '12', 'Sabbhâr & bârâka; sanget saè akabin & hajatan.'],
        ['Salasa Manis', '8', 'Panas & bângal; saè usaha kerras, jhâuwi atokar.'],
        ['Salasa Paèng', '12', 'Kerras & tegghu; cocok nyarè naffakah, korang saè akabin.'],
        ['Salasa Pon', '10', 'Waspada dâ’ pasalisiyan; saè atambhâ & jâgâ arta.'],
        ['Salasa Bâgi', '7', 'Ghâncang & bânnya’ alangan; ngastètè dâlem safar.'],
        ['Salasa Klèbun', '11', 'Tajem pangghâliyânna; saè ngalè tana & atanè.'],
        ['Rebbhu Manis', '12', 'Sopan & bânnya’ kanca; sanget saè bâkalan & silaturahmi.'],
        ['Rebbhu Paèng', '16', 'Rejjhekkè jembar (Segara Wasesa); saè sakabbhina hajat.'],
        ['Rebbhu Pon', '14', 'Koko & bârâka; sanget saè mokka’ usaha & maddek bengko.'],
        ['Rebbhu Bâgi', '11', 'Alos & perasa; saè akad jhuwâl-belli & ngajhi.'],
        ['Rebbhu Klèbun', '15', 'Wibawa & makmor; saè hajatan (kajhâbhâ Taliwangke).'],
        ['Kemmis Manis', '13', 'Tèngghi drajhât & welas asè; sanget saè akabin & safar.'],
        ['Kemmis Paèng', '17', 'Tegghes & ontong; saè molaè usaha rajâ & akad.'],
        ['Kemmis Pon', '15', 'Tennang & berwibawa; saè nyèmpen arta & maddek bengko.'],
        ['Kemmis Bâgi', '12', 'Pènter ngator urusan; saè adâghâng & musyawarah.'],
        ['Kemmis Klèbun', '16', 'Bârâka & èhormadhi; sanget saè akabin & hajatan rajâ.'],
        ["Juma'at Manis", '11', 'Bârâka & dermawan; saè ibâdâ, sedekah & silaturahmi.'],
        ["Juma'at Paèng", '15', 'Kowat imanna & jembar rejjhekkè; saè usaha (kajhâbhâ Taliwangke).'],
        ["Juma'at Pon", '13', 'Tennang & bijaksana; saè nyarè èlmo & ngallè tempat.'],
        ["Juma'at Bâgi", '10', 'Cerdas & ceppet paham; saè nolès, akad & adâghâng.'],
        ["Juma'at Klèbun", '14', 'Moljâ & makmor; sanget saè akabin, hajatan & molaè usaha.'],
        ['Satto Manis', '14', 'Sabbhâr & koko; saè maddek pondasi bengko & atanè.'],
        ['Satto Paèng', '18', 'Neptu palèng tèngghi; kowat & wibawa, parlo sabbhâr.'],
        ['Satto Pon', '16', 'Makmor & koko; saè nyèmpen arta & usaha jangka lanjhâng.'],
        ['Satto Bâgi', '13', 'Bânnya’ ghuli & pènter nyarè rejjhekkè; saè adâghâng.'],
        ['Satto Klèbun', '17', 'Tennang & dhâddhi panutan; saè musyawarah & urusan resmi.']
    ]);

    const s8 = tbl(["No.", "Manzil Bulân (Rumus: floor(BujurBulân / 12.857°) + 1)", "Status", "Watak & Kaguna’an"], [
        ["1", "Asy-Syarathain", "<span class=\"text-danger fw-bold\">Jhubâ’</span>", "Panas & ghâncang; korang saè akabin, cocok atambhâ."],
        ["2", "Al-Buthain", "<span class=\"text-success\">Beccè’</span>", "Saè adâghâng, nyarè rejjhekkè & ngadhebbi pejabat."],
        ["3", "Ats-Tsurayya", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Bârâka; sanget saè akabin, safar & mokka’ usaha."],
        ["4", "Ad-Dabaran", "<span class=\"text-danger fw-bold\">Jhubâ’</span>", "Berrâ’ & rawan atokar; jhâuwi hajatan & akabin."],
        ["5", "Al-Haq’ah", "<span class=\"text-success\">Beccè’</span>", "Saè safar, ngajhi, nyarè èlmo & maddek bengko."],
        ["6", "Al-Han’ah", "<span class=\"text-warning-emphasis\">Seddheng</span>", "Seddheng; saè silaturahmi & urusan kalowarga."],
        ["7", "Adz-Dzira’", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Lancar & bârâka; sanget saè adâghâng, safar & akabin."],
        ["8", "An-Natsrah", "<span class=\"text-success\">Beccè’</span>", "Saè atambhâ, perdamaian & akabin."],
        ["9", "Ath-Tharf", "<span class=\"text-danger fw-bold\">Jhubâ’</span>", "Korang saè; rawan pasalisiyan & rugi dâlem usaha."],
        ["10", "Al-Jabhah", "<span class=\"text-success\">Beccè’</span>", "Wibawa; saè urusan resmi & maddek pondasi bengko."],
        ["11", "Az-Zubrah", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Sanget saè akabin, adâghâng & molaè kalakoan rajâ."],
        ["12", "Ash-Sharfah", "<span class=\"text-warning-emphasis\">Seddheng</span>", "Seddheng; cocok atanè, nanem & ngallè bengko."],
        ["13", "Al-’Awwa’", "<span class=\"text-success\">Beccè’</span>", "Saè safar, akad jhuwâl-belli & akabin."],
        ["14", "As-Simak", "<span class=\"text-warning-emphasis\">Seddheng</span>", "Seddheng; saè atanè & ngalè somor / tana."],
        ["15", "Al-Ghafr", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Damai & bârâka; sanget saè akabin, ngajhi & ibâdâ."],
        ["16", "Az-Zubana", "<span class=\"text-danger fw-bold\">Jhubâ’</span>", "Nahas; jhâuwi akabin, safar & mokka’ usaha anyar."],
        ["17", "Al-Iklil", "<span class=\"text-danger fw-bold\">Jhubâ’</span>", "Kerras; korang saè ka’angghuy hajatan & perjalanan."],
        ["18", "Al-Qalb", "<span class=\"text-success\">Beccè’</span>", "Koko; saè maddek bengko, atanè & mellè arta."],
        ["19", "Asy-Syaulah", "<span class=\"text-danger fw-bold\">Jhubâ’</span>", "Waspada; rawan alangan dâlem safar & adâghâng."],
        ["20", "An-Na’a’im", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Sanget saè safar, adâghâng, akabin & sakabbhina hajat."],
        ["21", "Al-Baldah", "<span class=\"text-danger fw-bold\">Jhubâ’</span>", "Seppè / tatèndhâ; korang saè akabin & akad."],
        ["22", "Sa’d adz-Dzabih", "<span class=\"text-success\">Beccè’</span>", "Saè atambhâ, safar & urusan penting."],
        ["23", "Sa’d Bula’", "<span class=\"text-success\">Beccè’</span>", "Saè atambhâ, ngajhi & nyarè èlmo."],
        ["24", "Sa’d as-Su’ud", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Palèng ontong; sanget saè akabin, adâghâng & hajatan."],
        ["25", "Sa’d al-Akhbiyah", "<span class=\"text-success\">Beccè’</span>", "Saè safar, silaturahmi & ngallè tempat."],
        ["26", "Al-Fargh al-Muqaddam", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Bârâka; sanget saè akabin, atanè & molaè usaha."],
        ["27", "Al-Fargh al-Mu’akhkhar", "<span class=\"text-success\">Beccè’</span>", "Saè nyèmpen arta, maddek bengko & ibâdâ."],
        ["28", "Batn al-Hut", "<span class=\"text-success fw-bold\">Sangat Beccè’</span>", "Samporna; sanget saè akabin, adâghâng, alajâr & atanè."]
    ]) + tbl(["Tanggal Hijriah", "Fase Cahaya (Sa'at al-Qamar)", "Waktu Palèng Saè"], [
        ["Tgl 1 – 7 H", "Hilal (Cahaya Tombu)", "Bâkto Seyang (Molaè usaha & atanè)"],
        ["Tgl 8 – 14 H", "Bulân Terrang (Nisf)", "Bâkto Malèm (Akabin & silaturahmi)"],
        ["Tgl 15 – 21 H", "Badr / Sorot", "Bâkto Lagghu (Atambhâ & malonas otang)"],
        ["Tgl 22 – 30 H", "Mahaq / Bulân Peteng", "Ngastètè malèm (Ibâdâ & jâgâ arta)"]
    ]) + tbl(["Tanggal Hijriah", "Ittishal Qamar-Kawakib", "Watak Harian (Al-Fawa'id)"], [
        ["1, 8, 15, 22, 29 H", "Qamar (Bulân)", "Lancar ka’angghuy safar & kabhutoan umum."],
        ["2, 9, 16, 23, 30 H", "Athorid (Merkurius)", "Tajem ka’angghuy èlmo, nolès & akad."],
        ["3, 10, 17, 24 H", "Zuhroh (Venus)", "Lembut, mahabbah, bâkalan & akabin."],
        ["4, 11, 18, 25 H", "Syams (Mata'arè)", "Wibawa, urusan resmi & ngadhebbi pejabat."],
        ["5, 12, 19, 26 H", "Mirrikh (Mars)", "<span class='text-danger'>Panas</span> • Tahan amarah & jhâuwi pasalisiyan."],
        ["6, 13, 20, 27 H", "Musytari (Yupiter)", "<span class='text-success fw-bold'>Bârâka</span> • Saè sakabbhina hajat rajâ."],
        ["7, 14, 21, 28 H", "Zuhal (Saturnus)", "Alon / berrâ’; cocok atanè & kalakoan fisik."]
    ]);

    const s9 = tbl(['Rasi (Buruj)', 'Tanggal Masehi', 'Unsur & Watak'], [
        ['1. Hamal / 5. Asad / 9. Qaus', 'Mar / Jul / Nov', 'Unsur Apoy • Usaha & Safar'],
        ['2. Tsaur / 6. Sunbulah / 10. Jadyu', 'Apr / Agu / Des', 'Unsur Tana • Atanè & Bengko'],
        ["3. Jauza' / 7. Mizan / 11. Dalwu", 'Mei / Sep / Jan', 'Unsur Angin • Dagang & Akad'],
        ['4. Sarathan / 8. Aqrab / 12. Hut', 'Jun / Okt / Feb', 'Unsur Aèng • Alajâr & Ibâdâ']
    ]);

    const s10 = tbl(['Sisa Windu', 'Nama Taon (Rumus: (TaonH + 4) mod 8)', 'Watak & Kaguna\'an'], [
        ['1', 'Taon Alif', "Awa' anyar, saè molaè usaha & akabin"],
        ['2', 'Taon Ha', "Bânnya' ghuli, saè adâghâng & ngallè"],
        ['3', 'Taon Jim', 'Panas/kerras, saèna ngastètè & nabung'],
        ['4', 'Taon Za', "Subur, bânnya' ojhân, saè atanè"],
        ['5', 'Taon Dal', 'Tennang, damai, saè maddek bengko'],
        ['6', 'Taon Ba', 'Rejjhekkè ngalèr, saè akanca usaha'],
        ['7', 'Taon Wawu', 'Waspada kasèhadhân, pabhâghus sedekah'],
        ['0', 'Taon Jim Akhir', 'Panotop siklus, saè malonas otang']
    ]) + tbl(['Arè 1 Muharram', 'Naongan & Watak Taon (Kitab Mujarrobat)'], [
        ['Ahad / Sennin', "Mata'arè (Wibawa) / Bulân (Subur & Makmor)"],
        ['Salasa / Rebbhu', 'Mirrikh (Kerras) / Athorid (Èlmo & Dagang)'],
        ["Kemmis / Juma'at / Satto", 'Musytari (Bârâka) / Zuhroh (Mahabbah) / Zuhal (Koko)']
    ]);

    const s11 = tbl(['Arè', 'Cèthak Nagheh (Jhâuwi)', 'Arah Langkah Saè'], [
        ['Ahad / Kemmis', "Tèmor / Bârâ'", "Bârâ' / Tèmor"],
        ["Sennin / Juma'at", "Tèmor Lao' / Bârâ' Dâjâ", "Bârâ' Dâjâ / Tèmor Lao'"],
        ['Salasa / Satto', "Lao' / Dâjâ", "Dâjâ / Lao'"],
        ['Rebbhu', "Bârâ' Lao'", 'Tèmor Dâjâ']
    ]);

    const s12 = tbl(['Kelompok Bulân Hijriah', 'Posisi Nagheh (Jhâuwi)', 'Arah Langkah Saè'], [
        ['1. Sora, Sappar, Molod (Bln 1–3)', 'Tèmor (Timur)', "Bârâ' (Barat)"],
        ['2. Rasol, Mandhil Awal, Mandhil Akhir (Bln 4–6)', 'Dâjâ (Utara)', "Lao' (Selatan)"],
        ['3. Rejjheb, Rebba, Pasa (Bln 7–9)', "Bârâ' (Barat)", 'Tèmor (Timur)'],
        ['4. Sabhel, Takepek, Reajjhi (Bln 10–12)', "Lao' (Selatan)", 'Dâjâ (Utara)']
    ]);

    const s13 = tbl(['Tanggal Hijriah (Rumus: (TglH - 1) mod 8)', 'Posisi Rijalul Ghaib (Jhâuwi)', 'Arah Saè'], [
        ['1, 9, 17, 25 | 5, 13, 21, 29', "Tèmor | Bârâ'", "Bârâ' | Tèmor"],
        ['2, 10, 18, 26 | 6, 14, 22, 30', "Tèmor Dâjâ | Bârâ' Lao'", "Bârâ' Lao' | Tèmor Dâjâ"],
        ['3, 11, 19, 27 | 7, 15, 23', "Dâjâ | Lao'", "Lao' | Dâjâ"],
        ['4, 12, 20, 28 | 8, 16, 24', "Bârâ' Dâjâ | Tèmor Lao'", "Tèmor Lao' | Bârâ' Dâjâ"]
    ]);

    const s14 = tbl(['Arè', 'Jhâm Kala Dinah (Pantangan Ngalè Tana)', 'Arah Pantangan'], [
        ['Ahad / Sennin', '10:30–12:00 / 09:00–10:30', 'Dâjâ / Tèmor'],
        ['Salasa / Rebbhu', '15:00–16:30 / 12:00–13:30', "Lao' / Bârâ'"],
        ["Kemmis / Juma'at / Satto", '13:30–15:00 / 07:30–09:00 / 06:00–07:30', "Tèmor Dâjâ / Bârâ' Lao' / Tèmor Lao'"]
    ]);

    const s15 = tbl(['Kelompok Bulân / Ketentuan', 'Arè & Pasaran', 'Pantangan Otama'], [
        ['Sora, Mandhil Akhir, Takepek', 'Rebbhu Klèbun', 'Taliwangke (Akabin & Hajatan Rajâ)'],
        ['Sappar, Rejjheb, Reajjhi', 'Kemmis Manis', 'Taliwangke (Akabin & Hajatan Rajâ)'],
        ['Molod, Rebba', "Juma'at Paèng", 'Taliwangke (Akabin & Hajatan Rajâ)'],
        ['Rasol, Pasa', 'Satto Pon', 'Taliwangke (Akabin & Hajatan Rajâ)'],
        ['Mandhil Awal, Sabhel', 'Ahad Bâgi', 'Taliwangke (Akabin & Hajatan Rajâ)'],
        ['Samparwangke (Tiap Bulân)', 'Pasaran === (Hari + 1) mod 5', 'Pantangan Safar (Ajhâlân Jhâu)']
    ]);

    const s16 = tbl(['Tanggal Hijriah', 'Kondisi Tasè\' & Angin', 'Status'], [
        ['1–3 & 19–22', "Angin teduh, ombâ' kènè'", '<span class="text-success fw-bold">Sangat Beccè\'</span>'],
        ['4–6', "Arus seddheng, jhuko' akompol", '<span class="text-success">Beccè\'</span>'],
        ['7–10 & 16–18', 'Angin aobâ-obâ', '<span class="text-warning-emphasis">Waspada</span>'],
        ['11–15', 'Porrama (pasang tèngghi, arus derres)', '<span class="text-danger">Waspada Ombâ\'</span>'],
        ['23–30', 'Bulân Peteng (aèng sorot ekstrem)', '<span class="text-danger fw-bold">Jhâuwi Alajâr Jhâu</span>']
    ]);

    const s17 = tbl(['Arè', 'Sedekah Tolak Bala (Mujarrobat)', 'Wirid Harian (Bidayatul Hidayah)'], [
        ['Ahad', 'Aèng ènom / dhâ’ârân manès • Ayat Kursi 3x', 'Ya Hayyu Ya Qayyum (1.000x)'],
        ['Sennin', 'Bherrâs / kakanan potè • Shalawat Nariyah 3x', 'La haula wa la quwwata illa billah (1.000x)'],
        ['Salasa', 'Sedekah fakèr mèskèn • Al-Ikhlas 3x & Istighfar 7x', 'Shalawat Nabi SAW (1.000x)'],
        ['Rebbhu', 'Pèssè kènè’ è masjid • Al-Fatihah & Hasbunallah 7x', "Astaghfirullah al-'Azhim (1.000x)"],
        ['Kemmis', 'Buwâ / dhâ’ârân konèng • Shalawat Munjiyat', "Subhanallah al-'Azhim wa bihamdih (1.000x)"],
        ["Juma'at", 'Minyak / aèng / dhâ’ârân • Al-Kahfi & Shalawat', 'Ya Allah (1.000x)'],
        ['Satto', 'Sedekah yatim / orèng seppo • Al-Falaq & An-Nas 3x', 'La ilaha illallah (1.000x)']
    ]);

    const s18 = tbl(['Arè', 'Arah Ngadhep Sabellunna Alangkah', 'Adab Kalowar Bengko (Bahjatul Masa’il)'], [
        ['Ahad / Kemmis', 'Tèmor / Tèmor Dâjâ', 'Alangkah kaki kanan dhimèn & maos Basmalah.'],
        ['Sennin / Juma’at', 'Bârâ’ / Bârâ’ Dâjâ', 'Neng-neng sakèjja’ è labâng sambi maos Ayat Kursi.'],
        ['Salasa / Rebbhu', 'Dâjâ / Lao’', 'Tahan amarah & dhulih mangkat tanpa ragu.'],
        ['Satto', 'Tèmor Lao’', 'Nyèngghâ dâri cèthak Nagheh & niat nyarè ridha Allah.']
    ]);

    const s19 = tbl(['Tanggal / Arè Hijriah', 'Status Atambhâ & Hijamah (Tashilul Manafi’)', 'Katerrangan'], [
        ['Tgl 17, 19, 21 H + Sennin/Salasa/Kemmis', '<span class="text-success fw-bold">Otama Sanget</span>', 'Bâkto palèng saè hijamah (bekam) & atambhâ.'],
        ['Tgl 15 – 22 H (Bulân Sorot)', '<span class="text-success">Beccè’</span>', 'Dârâ molaè tennang; saè ngènom obhât.'],
        ['Tgl 13, 14, 15 H (Porrama)', '<span class="text-warning-emphasis">Waspada</span>', 'Pasang dârâ tèngghi; tunda bedah kènè’ kajhâbhâ darurat.']
    ]);

    const s20 = tbl(['Arè (Planet)', 'Wewangian Penyelaras', 'Logam / Permata (Jawahirul Khams)'], [
        ['Ahad (Syams)', "Cendana / Za'faran", 'Emas / Kuningan / Batu Konèng'],
        ['Sennin (Qamar)', 'Melati / Kafur', 'Perak / Mutiara Potè'],
        ['Salasa (Mirrikh)', 'Kasturi / Kayu Gaharu', 'Besse / Batu Mèra'],
        ['Rebbhu (Athorid)', 'Minyak Misik / Rose', 'Permata Bhiru / Perak'],
        ['Kemmis (Musytari)', 'Gaharu / Amber', 'Emas / Batu Konèng'],
        ["Juma'at (Zuhroh)", 'Mawar / Melati Potè', 'Perak / Zamrud Bhiru'],
        ['Satto (Zuhal)', 'Kemenyan Arab / Cendana', 'Batu Celleng / Besse']
    ]);

    const s21 = tbl(['Prinsip & Doa', 'Bacaan / Tuntunan (Ihya’ Ulumuddin — Al-Ghazali)'], [
        ['Nolak Tathayyur', 'Petongan falak namong tandhâ alam (sunnatullah); sadhâjâna atas kersana Allah SWT.'],
        ['Doa Kalowar Bengko', '<code>Bismillahi tawakkaltu \'alallah, la haula wa la quwwata illa billah</code>'],
        ['Kunci Kasalamadhân', 'Niat ikhlas, sedekah sabellunna mangkat, sareng tawakal samporna.']
    ]);
    const s22 = tbl(['Dhinah (Arè)', 'Bhârna Klambhi Saè', 'Watak & Kaguna’an'], [
        ['Ahad', 'Konèng / Potè', 'Wibawa, cahaya mata’arè; saè ngadhebbi pejabat.'],
        ['Sennin', 'Konèng / Potè', 'Tennang & jhernè; saè molaè kalakoan anyar.'],
        ['Salasa', 'Mèra / Konèng', 'Bângal & semangat; cocok usaha kerras.'],
        ['Rebbhu', 'Celleng / Potè', 'Koko & wibawa; saè nyarè èlmo & akad.'],
        ['Kemmis', 'Bhiru / Mèra', 'Bârâka & dermawan; saè hajatan & silaturahmi.'],
        ["Juma'at", 'Potè / Bhiru', 'Socè & damai; saè ibâdâ, sedekah & akabin.'],
        ['Satto', 'Celleng / Mèra', 'Tegghu & sabbhâr; saè atanè & maddek bengko.']
    ]) + tbl(['Pasaran (Pancawara)', 'Bhârna Saè', 'Arah Mata Angin'], [
        ['Manis (Legi)', 'Potè (Putih)', 'Tèmor (Timur)'],
        ['Paèng (Pahing)', 'Mèra (Merah)', 'Lao’ (Selatan)'],
        ['Pon', 'Konèng (Kuning)', 'Bârâ’ (Barat)'],
        ['Bâgi (Wage)', 'Celleng (Hitam)', 'Dâjâ (Utara)'],
        ['Klèbun (Kliwon)', 'Mancawarna (Campuran)', 'Tengnga (Pusat)']
    ]);

    const daftarBagianRef = [
        ['ref-1', '1. Jhâm Suryâ, Istiwak & Bâkto Bârâka', 'Falak Pesantren, Al-Madkhal, Bidayatul Hidayah & Latha’iful Ma’arif', s1],
        ['ref-2', "2. Sa'at Al-Kawakib (Jhâm 7 Bintang & Khali al-Masar)", 'Tajul Muluk, Syamsul Ma’arif & Al-Bari’ fi Ahkamin Nujum', s2],
        ['ref-3', "3. Sa'at 7 Nabi (Jhâm Tujuh Nabi)", 'Kitab Tajul Muluk & Mujarrobat ad-Dairabi', s3],
        ['ref-4', "4. Jhâm Unsur Alam (Empa' Anasir)", 'Syamsul Ma’arif al-Kubra (Bab Anasir Arba’ah)', s4],
        ['ref-5', "5. Jhâm Jhèjèh (Sa’at Lèma’ & Warna Klambhi)", 'Palintangan Pegon Madura & Primbon Jawa-Madura', s5],
        ['ref-6', '6 & 7. Kualitas Arè, Neptu, 35 Weton & Nahas Bulân', 'Tajul Muluk, Mujarrobat & Petongan Pegon Madura', s6],
        ['ref-8', "8. Posisi Bulân (28 Manazil, Sa'at al-Qamar & Ittishal)", 'Tajul Muluk, Syamsul Ma’arif, Al-Madkhal & Al-Fawa’id al-Falakiyah', s8],
        ['ref-9', '9. Al-Buruj (12 Rasi Suryâ / Mosèm)', 'Kitab Tajul Muluk & Ilmu Falak Klasik', s9],
        ['ref-10', '10. Siklus Taon Windu & Awal Taon 1 Muharram', 'Kitab Mujarrobat ad-Dairabi & Palintangan Madura', s10],
        ['ref-11', '11. Nagheh Dinah (Posisi per Arè)', 'Kitab Tajul Muluk & Palintangan Pegon Madura', s11],
        ['ref-12', '12. Nagheh Bulen (3 Bulân Hijriah)', 'Palintangan Pegon Madura (Naga Jatingarang)', s12],
        ['ref-13', '13. Rijalul Ghaib (Tanggal 1–30 H)', 'Syamsul Ma’arif al-Kubra & Fathul Malik al-Majid', s13],
        ['ref-14', '14. Kala Dinah (Pantangan Ngalè Tana)', 'Palintangan Pegon Madura & Primbon Agraris', s14],
        ['ref-15', '15. Taliwangke & Samparwangke', 'Palintangan Pegon Madura & Nusantara', s15],
        ['ref-16', "16. Arè Tasè' (Petongan Alajâr & Nyarè Jhuko')", 'Palintangan Bahari Madura (Ilmu Pelayaran Tradisional)', s16],
        ['ref-17', '17. Sedekah Tolak Bala & Wirid Harian', 'Mujarrobat ad-Dairabi & Bidayatul Hidayah (Al-Ghazali)', s17],
        ['ref-18', '18. Adab Kalowar Bengko & Arah Pintu', 'Kitab Bahjatul Masa’il & Adab as-Safar', s18],
        ['ref-19', '19. Bâkto Atambhâ & Hijamah (Bekam)', 'Kitab Tashilul Manafi’ & Thibbun Nabawi', s19],
        ['ref-20', '20. Wewangian & Logam Penyelaras Arè', 'Kitab Jawahirul Khams & Asrarul Auliya’', s20],
        ['ref-21', '21. Doa Kalowar Bengko & Adab Tawakal', 'Kitab Ihya’ Ulumuddin (Imam Al-Ghazali)', s21],
        ['ref-22', '22. Bhârna Klambhi Dhinah & Pasaran (Opsional)', 'Kitab Mujarrobat & Palintangan Pegon Madura', s22]
    ];


    wadah.innerHTML = `
    <div class="modal fade" id="modalRujukanBS" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content rounded-4 border-0 shadow">
                <div class="modal-header bg-toska py-2">
                    <div>
                        <h5 class="modal-title fs-6 fw-bold mb-0" id="modal-judul">Rujukan Tabel & Rumus Kitab</h5>
                        <small class="text-white-50" style="font-size:11px;">Tajul Muluk, Syamsul Ma’arif, Mujarrobat & Pegon Madura</small>
                    </div>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Totop"></button>
                </div>

                <div class="modal-body p-0 small" id="modal-body-rujukan">
                    ${daftarBagianRef.map(item => `
                        <div id="${item[0]}" class="ref-section p-3 border-bottom">
                            <h6 class="fw-bold text-toska mb-1">${item[1]}</h6>
                            ${kitabBadge(item[2])}
                            ${item[3]}
                        </div>
                    `).join('')}
                </div>

                <div class="modal-footer bg-light py-2">
                    <button type="button" onclick="tampilkanSemuaRef()" id="btn-lihat-semua" class="btn btn-link btn-sm text-toska fw-bold text-decoration-none me-auto d-none">
                        Oladi Sakabbhina (1–17)
                    </button>
                    <button type="button" class="btn btn-dark btn-sm px-3" data-bs-dismiss="modal">Totop</button>
                </div>
            </div>
        </div>
    </div>`;

    modalRujukanBS = new bootstrap.Modal(document.getElementById('modalRujukanBS'));
});

function bukaModalRujukan(targetId) {
    const semuaBagian = document.querySelectorAll('.ref-section');
    const btnSemua = document.getElementById('btn-lihat-semua');
    const judulModal = document.getElementById('modal-judul');

    if (targetId === 'semua') {
        semuaBagian.forEach(el => el.classList.remove('d-none'));
        btnSemua.classList.add('d-none');
        judulModal.textContent = 'Sakabbhina Rujukan Tabel & Rumus (1–17)';
    } else {
        semuaBagian.forEach(el => {
            if (el.id === targetId) el.classList.remove('d-none');
            else el.classList.add('d-none');
        });
        btnSemua.classList.remove('d-none');
        judulModal.textContent = 'Rujukan Tabel & Rumus Kitab';
    }

    if (modalRujukanBS) modalRujukanBS.show();
}

function tampilkanSemuaRef() {
    bukaModalRujukan('semua');
    document.getElementById('modal-body-rujukan').scrollTop = 0;
}
