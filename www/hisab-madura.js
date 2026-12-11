const DataKitabMadura = {
    bulanHijriah: {
        1: 'Muharram (Sorah)', 2: 'Safar (Sappar)', 3: 'Rabiul Awal (Molod)',
        4: 'Rabiul Akhir (Rasol)', 5: 'Jumadil Awal (Dhilawal)', 6: 'Jumadil Akhir (Dhilakhèr)',
        7: 'Rajab (Rejjheb)', 8: "Sya'ban (Rebba)", 9: 'Ramadhan (Pasah)',
        10: 'Syawal (Sabhâl)', 11: "Dzulqa'dah (Takèpèk)", 12: 'Dzulhijjah (Reajèh)'
    },
    namaHari: ['Ahad', 'Sennin', 'Salasa', 'Rebbhu', 'Kemmis', "Juma'at", 'Satto'],
    namaPasaran: ['Manis', 'Paèng', 'Pon', 'Bâgi', 'Klèbun'],
    neptuHari: new Array(5, 4, 3, 7, 8, 6, 9),
    neptuPasaran: new Array(5, 9, 7, 4, 8),

    petonganLima: [
        { nama: "Pati (Alangan)", skor: -15, ket: "Berrâ’ & bânnya’ alangan; jhâuwi hajat rajâ" },
        { nama: "Sandhang (Rejjhekkè)", skor: 10, ket: "Lancar rejjhekkè & kabhutoan arèan" },
        { nama: "Pangan (Makmor)", skor: 15, ket: "Bârâka, subur & ontong dâlem usaha" },
        { nama: "Gedhong (Koko / Arta)", skor: 12, ket: "Koko, saè maddek bengko & nyèmpen arta" },
        { nama: "Lara (Waspada)", skor: -10, ket: "Rawan sakè’ otabâ pasalisiyan; ngastètè" }
    ],
    petonganPettong: [
        { nama: "Segara Wasesa", skor: 7, ket: "Bârâka & jembar rejjhekkèna akadhi tasè’" },
        { nama: "Tunggak Semi", skor: 6, ket: "Rejjhekkè terros tombu sanajjân èghuna’aghi" },
        { nama: "Satria Wibawa", skor: 5, ket: "Olle kamoljâ’ân & èhormadhi orèng bânnya’" },
        { nama: "Sumur Sinaba", skor: 4, ket: "Dâddhi kennengngan nyarè èlmo & pètodhu" },
        { nama: "Satria Wirang", skor: -5, ket: "Waspada todhus otabâ pasalisiyan; ngastètè" },
        { nama: "Bumi Kapetak", skor: -4, ket: "Berrâ’ è dâlem usaha; parlo sabbhâr & ikhtiar" },
        { nama: "Lebu Katiup Angin", skor: -7, ket: "Arta ghâmpang kalowar; tahan blânjhâ rajâ" }
    ],
    watakAwalTaon: {
        0: "Taon Ahad (Naongan Mata'arè) — Wibawa & tèngghi drajhât, tapè agak panas",
        1: "Taon Sennin (Naongan Bulân) — Subur, damai & bânnya’ ojhân/rejjhekkè",
        2: "Taon Salasa (Naongan Mirrikh) — Kerras & ghâncang; parlo sabbhâr",
        3: "Taon Rebbhu (Naongan Athorid) — Saè ka’angghuy èlmo, nolès & adâghâng",
        4: "Taon Kemmis (Naongan Musytari) — Bârâka, makmor & saè hajatan rajâ",
        5: "Taon Juma'at (Naongan Zuhroh) — Penno mahabbah, silaturahmi & akabin",
        6: "Taon Satto (Naongan Zuhal) — Tennang & koko, tapè alon ajhâlân"
    },
    ikhtiarTolakBala: {
        0: "Sedekah aèng ènom otabâ dhâ’ârân manès sabellunna mangkat, maos Ayat Kursi 3x.",
        1: "Sedekah bherrâs/kakanan potè, maos Shalawat Nariyah 3x & Bismillah tawakkaltu.",
        2: "Sedekah dâ’ fakèr mèskèn, tahan amarah, maos Al-Ikhlas 3x & Istighfar 7x.",
        3: "Sedekah pèssè kènè’ è masjid/kotak amal, maos Al-Fatihah 1x & Hasbunallah 7x.",
        4: "Sedekah buwâ otabâ dhâ’ârân konèng, maos Shalawat Munjiyat & doa kalowar bengko.",
        5: "Sedekah è arè Juma'at (minyak/aèng/dhâ’ârân), maos Al-Kahfi/Shalawat 10x.",
        6: "Sedekah ka na’-kana’ yatim otabâ orèng seppo, maos Al-Falaq & An-Nas 3x."
    },

    watakWeton35: {
        'Ahad Manis': 'Pendiam tapè tajem pèkkèranna; saè nyarè èlmo',
        'Ahad Paèng': 'Wibawa & bânnya’ rejjhekkè; saè mokka’ usaha',
        'Ahad Pon': 'Tennang & koko; cocok maddek bengko & nabung',
        'Ahad Bâgi': 'Ghâncang aghuli; saè safar & adâghâng',
        'Ahad Klèbun': 'Alos budina; saè silaturahmi & musyawarah',
        'Sennin Manis': 'Jujur & tennang; saè molaè kalakoan anyar',
        'Sennin Paèng': 'Kerras kemaoanna; cocok usaha & ngadhebbi pejabat',
        'Sennin Pon': 'Wibawa & èhormadhi; saè akad & urusan resmi',
        'Sennin Bâgi': 'Lancar rejjhekkèna; saè adâghâng & atanè',
        'Sennin Klèbun': 'Sabbhâr & bârâka; sanget saè akabin & hajatan',
        'Salasa Manis': 'Panas & bângal; saè usaha kerras, jhâuwi atokar',
        'Salasa Paèng': 'Kerras & tegghu; cocok nyarè naffakah, korang saè akabin',
        'Salasa Pon': 'Waspada dâ’ pasalisiyan; saè atambhâ & jâgâ arta',
        'Salasa Bâgi': 'Ghâncang & bânnya’ alangan; ngastètè dâlem safar',
        'Salasa Klèbun': 'Tajem pangghâliyânna; saè ngalè tana & atanè',
        'Rebbhu Manis': 'Sopan & bânnya’ kanca; sanget saè bâkalan & silaturahmi',
        'Rebbhu Paèng': 'Rejjhekkè jembar (Segara Wasesa); saè sakabbhina hajat',
        'Rebbhu Pon': 'Koko & bârâka; sanget saè mokka’ usaha & maddek bengko',
        'Rebbhu Bâgi': 'Alos & perasa; saè akad jhuwâl-belli & ngajhi',
        'Rebbhu Klèbun': 'Wibawa & makmor; saè hajatan (kajhâbhâ Taliwangke)',
        'Kemmis Manis': 'Tèngghi drajhât & welas asè; sanget saè akabin & safar',
        'Kemmis Paèng': 'Tegghes & ontong; saè molaè usaha rajâ & akad',
        'Kemmis Pon': 'Tennang & berwibawa; saè nyèmpen arta & maddek bengko',
        'Kemmis Bâgi': 'Pènter ngator urusan; saè adâghâng & musyawarah',
        'Kemmis Klèbun': 'Bârâka & èhormadhi; sanget saè akabin & hajatan rajâ',
        "Juma'at Manis": 'Bârâka & dermawan; saè ibâdâ, sedekah & silaturahmi',
        "Juma'at Paèng": 'Kowat imanna & jembar rejjhekkè; saè usaha (kajhâbhâ Taliwangke)',
        "Juma'at Pon": 'Tennang & bijaksana; saè nyarè èlmo & ngallè tempat',
        "Juma'at Bâgi": 'Cerdas & ceppet paham; saè nolès, akad & adâghâng',
        "Juma'at Klèbun": 'Moljâ & makmor; sanget saè akabin, hajatan & molaè usaha',
        'Satto Manis': 'Sabbhâr & koko; saè maddek pondasi bengko & atanè',
        'Satto Paèng': 'Neptu palèng tèngghi; kowat & wibawa, parlo sabbhâr',
        'Satto Pon': 'Makmor & koko; saè nyèmpen arta & usaha jangka lanjhâng',
        'Satto Bâgi': 'Bânnya’ ghuli & pènter nyarè rejjhekkè; saè adâghâng',
        'Satto Klèbun': 'Tennang & dhâddhi panutan; saè musyawarah & urusan resmi'
    },

    adabLangkahHarian: {
        0: { pintu: "Ngadhep ka Tèmor sakèjja’", wangi: "Cendana / Za'faran", logam: "Emas / Kuningan" },
        1: { pintu: "Ngadhep ka Bârâ’ sakèjja’", wangi: "Melati / Kafur", logam: "Perak / Mutiara" },
        2: { pintu: "Ngadhep ka Dâjâ sakèjja’", wangi: "Kasturi / Kayu Gaharu", logam: "Besse / Batu Mèra" },
        3: { pintu: "Ngadhep ka Lao’ sakèjja’", wangi: "Minyak Misik / Rose", logam: "Permata Bhiru / Perak" },
        4: { pintu: "Ngadhep ka Tèmor Dâjâ sakèjja’", wangi: "Gaharu / Amber", logam: "Emas / Batu Konèng" },
        5: { pintu: "Ngadhep ka Bârâ’ Dâjâ sakèjja’", wangi: "Mawar / Melati Potè", logam: "Perak / Zamrud" },
        6: { pintu: "Ngadhep ka Tèmor Lao’ sakèjja’", wangi: "Kemenyan Arab / Cendana", logam: "Batu Celleng / Besse" }
    },

    planetData: {
        SY: { nama: "Syams (Mata'arè)", status: "Sangat Beccè'", skor: 95 },
        ZH: { nama: 'Zuhroh (Bintang Tèmor)', status: "Sangat Beccè'", skor: 90 },
        AT: { nama: 'Athorid', status: "Beccè'", skor: 80 },
        QM: { nama: 'Qamar (Bulân)', status: "Beccè'", skor: 85 },
        ZL: { nama: 'Zuhal', status: "Nahas / Berrâ'", skor: 25 },
        MS: { nama: 'Musytari', status: "Sangat Beccè'", skor: 95 },
        MR: { nama: 'Mirrikh', status: 'Nahas / Panas', skor: 20 }
    },
    siklusPlanet: ['SY', 'ZH', 'AT', 'QM', 'ZL', 'MS', 'MR'],
    nabiData: [
        "Nabi Adam AS (Beccè' molaè usaha)",
        'Nabi Nuh AS (Waspada / cocok alajâr)',
        'Nabi Ibrahim AS (Slamet & bârâka)',
        'Nabi Musa AS (Kerras / ngadhebbi pangobâsa)',
        "Nabi Isa AS (Beccè' ka'angghuy atambhâ)",
        "Nabi Yusuf AS (Beccè' adâghâng & arè' rejjhekkè)",
        'Nabi Muhammad SAW (Palèng otama / samporna)'
    ],
    unsurData: [
        { nama: 'Apoy (Api)', sifat: 'Panas, kerras, ghâncang', skor: 45 },
        { nama: 'Angin (Udara)', sifat: 'Lancar, ghâncang ajhâlân', skor: 80 },
        { nama: 'Aèng (Air)', sifat: 'Cellep, damai, bârâka', skor: 90 },
        { nama: 'Tana (Ghunong / Bhumè)', sifat: "Koko, tennang, tapè berrâ'", skor: 65 }
    ],
    saatLimaData: [
        { nama: "Slamet", arah: "Dâjâ", warna: "Potè", hex: "#FFFFFF", skor: 90, watak: "Slamet dâri bhâbhâjâ; saè safar, ngadhebbi pejabat & akad" },
        { nama: "Rejhekkè", arah: "Tèmor", warna: "Konèng", hex: "#FACC15", skor: 95, watak: "Pènto rejjhekkè tabukka’; saè adâghâng, mokka’ usaha & naghi otang" },
        { nama: "Pangkalan", arah: "Neng-neng", warna: "Celleng", hex: "#1E293B", skor: 20, watak: "Alangan & tatèndhâ; saèna neng-neng è bengko, tunda hajat rajâ" },
        { nama: "Pacak Besse", arah: "Bârâ’", warna: "Mèra", hex: "#DC2626", skor: 35, watak: "Panas, kerras & rawan atokar; jhâuwi ka’angghuy akabin / damai" },
        { nama: "Nasèhat", arah: "Lao’", warna: "Bhiru Dheun", hex: "#16A34A", skor: 85, watak: "Olle pètodhu & mahabbah; saè musyawarah, bâkalan, silaturahmi & atambhâ" }
    ],

    naghehArah: [
        { pantangan: 'Tèmor', terbaik: "Bârâ'" },
        { pantangan: "Tèmor Lao'", terbaik: "Bârâ' Dâjâ" },
        { pantangan: "Lao'", terbaik: 'Dâjâ' },
        { pantangan: "Bârâ' Lao'", terbaik: 'Tèmor Dâjâ' },
        { pantangan: "Bârâ'", terbaik: 'Tèmor' },
        { pantangan: "Bârâ' Dâjâ", terbaik: "Tèmor Lao'" },
        { pantangan: 'Dâjâ', terbaik: "Lao'" }
    ],
    arah8: [
        'Tèmor', 'Tèmor Dâjâ', 'Dâjâ', "Bârâ' Dâjâ",
        "Bârâ'", "Bârâ' Lao'", "Lao'", "Tèmor Lao'"
    ],
    nahasBulanan: {
        1: new Array(14, 20),
        2: new Array(1, 20),
        3: new Array(1, 14),
        4: new Array(10, 20),
        5: new Array(10, 11),
        6: new Array(10, 14),
        7: new Array(11, 13),
        8: new Array(4, 26),
        9: new Array(9, 20),
        10: new Array(2, 10),
        11: new Array(2, 21),
        12: new Array(6, 25)
    },
    nahasMutlak: new Array(3, 5, 13, 16, 21, 24, 25),
    kalaDinahData: {
        0: { mulai: 630, selesai: 720, jam: '10:30 - 12:00', arah: 'Dâjâ' },
        1: { mulai: 540, selesai: 630, jam: '09:00 - 10:30', arah: 'Tèmor' },
        2: { mulai: 900, selesai: 990, jam: '15:00 - 16:30', arah: "Lao'" },
        3: { mulai: 720, selesai: 810, jam: '12:00 - 13:30', arah: "Bârâ'" },
        4: { mulai: 810, selesai: 900, jam: '13:30 - 15:00', arah: 'Tèmor Dâjâ' },
        5: { mulai: 450, selesai: 540, jam: '07:30 - 09:00', arah: "Bârâ' Lao'" },
        6: { mulai: 360, selesai: 450, jam: '06:00 - 07:30', arah: "Tèmor Lao'" }
    },
    winduData: {
        1: { nama: 'Taon Alif', sifat: "Awa' anyar, seimbang, saè molaè usaha & akabin" },
        2: { nama: 'Taon Ha', sifat: "Bânnya' ghuli, saè adâghâng & ngallè" },
        3: { nama: 'Taon Jim', sifat: 'Panas / kerras, saèna ngastètè & nabung' },
        4: { nama: 'Taon Za', sifat: "Subur, bânnya' ojhân, saè atanè & hajatan" },
        5: { nama: 'Taon Dal', sifat: 'Tennang, damai, saè maddek bengko & ngajhi' },
        6: { nama: 'Taon Ba', sifat: 'Rejjhekkè ngalèr, saè akanca usaha' },
        7: { nama: 'Taon Wawu', sifat: 'Waspada kasèhadhân & pasalisiyan, pabhâghus sedekah' },
        0: { nama: 'Taon Jim Akhir', sifat: 'Panotop siklus, saè malonas otang & mamarè kalakoan' }
    },
    burujData: [
        { nama: 'Al-Hamal (Aries)', unsur: 'Apoy', watak: 'Saè molaè usaha anyar' },
        { nama: 'Ats-Tsaur (Taurus)', unsur: 'Tana', watak: 'Saè atanè, mellè tana & akabin' },
        { nama: "Al-Jauza' (Gemini)", unsur: 'Angin', watak: 'Saè safar, adâghâng & nyarè èlmo' },
        { nama: 'As-Sarathan (Cancer)', unsur: 'Aèng', watak: 'Saè urusan kalowarga, alajâr & atambhâ' },
        { nama: 'Al-Asad (Leo)', unsur: 'Apoy', watak: 'Bâkto wibawa, saè urusan resmi' },
        { nama: 'As-Sunbulah (Virgo)', unsur: 'Tana', watak: 'Saè panèn & nyèmpen arta' },
        { nama: 'Al-Mizan (Libra)', unsur: 'Angin', watak: 'Saè perdamaian, kontrak & bâkalan' },
        { nama: 'Al-Aqrab (Scorpio)', unsur: 'Aèng', watak: "Korang saè ka'angghuy akabin" },
        { nama: 'Al-Qaus (Sagitarius)', unsur: 'Apoy', watak: 'Saè ajhâlân jhâu (safar)' },
        { nama: 'Al-Jadyu (Capricorn)', unsur: 'Tana', watak: 'Saè maddek pondasi bengko' },
        { nama: 'Ad-Dalwu (Aquarius)', unsur: 'Angin', watak: 'Saè musyawarah & silaturahmi' },
        { nama: 'Al-Hut (Pisces)', unsur: 'Aèng', watak: 'Saè ibâdâ, alajâr & sedekah' }
    ],
    taliwangkeData: [[3, 4], [4, 0], [5, 1], [6, 2], [0, 3]],
    daftarManazil: {
        1: ["Asy-Syarathain", "Jhubâ’", "Panas & ghâncang; korang saè akabin, cocok atambhâ"],
        2: ["Al-Buthain", "Beccè’", "Saè adâghâng, nyarè rejjhekkè & ngadhebbi pejabat"],
        3: ["Ats-Tsurayya", "Sangat Beccè’", "Bârâka; sanget saè akabin, safar & mokka’ usaha"],
        4: ["Ad-Dabaran", "Jhubâ’", "Berrâ’ & rawan atokar; jhâuwi hajatan & akabin"],
        5: ["Al-Haq’ah", "Beccè’", "Saè safar, ngajhi, nyarè èlmo & maddek bengko"],
        6: ["Al-Han’ah", "Seddheng", "Seddheng; saè silaturahmi & urusan kalowarga"],
        7: ["Adz-Dzira’", "Sangat Beccè’", "Lancar & bârâka; sanget saè adâghâng, safar & akabin"],
        8: ["An-Natsrah", "Beccè’", "Saè atambhâ, perdamaian & akabin"],
        9: ["Ath-Tharf", "Jhubâ’", "Korang saè; rawan pasalisiyan & rugi dâlem usaha"],
        10: ["Al-Jabhah", "Beccè’", "Wibawa; saè urusan resmi & maddek pondasi bengko"],
        11: ["Az-Zubrah", "Sangat Beccè’", "Sanget saè akabin, adâghâng & molaè kalakoan rajâ"],
        12: ["Ash-Sharfah", "Seddheng", "Seddheng; cocok atanè, nanem & ngallè bengko"],
        13: ["Al-’Awwa’", "Beccè’", "Saè safar, akad jhuwâl-belli & akabin"],
        14: ["As-Simak", "Seddheng", "Seddheng; saè atanè & ngalè somor / tana"],
        15: ["Al-Ghafr", "Sangat Beccè’", "Damai & bârâka; sanget saè akabin, ngajhi & ibâdâ"],
        16: ["Az-Zubana", "Jhubâ’", "Nahas; jhâuwi akabin, safar & mokka’ usaha anyar"],
        17: ["Al-Iklil", "Jhubâ’", "Kerras; korang saè ka’angghuy hajatan & perjalanan"],
        18: ["Al-Qalb", "Beccè’", "Koko; saè maddek bengko, atanè & mellè arta"],
        19: ["Asy-Syaulah", "Jhubâ’", "Waspada; rawan alangan dâlem safar & adâghâng"],
        20: ["An-Na’a’im", "Sangat Beccè’", "Sanget saè safar, adâghâng, akabin & sakabbhina hajat"],
        21: ["Al-Baldah", "Jhubâ’", "Seppè / tatèndhâ; korang saè akabin & akad"],
        22: ["Sa’d adz-Dzabih", "Beccè’", "Saè atambhâ, safar & urusan penting"],
        23: ["Sa’d Bula’", "Beccè’", "Saè atambhâ, ngajhi & nyarè èlmo"],
        24: ["Sa’d as-Su’ud", "Sangat Beccè’", "Palèng ontong; sanget saè akabin, adâghâng & hajatan"],
        25: ["Sa’d al-Akhbiyah", "Beccè’", "Saè safar, silaturahmi & ngallè tempat"],
        26: ["Al-Fargh al-Muqaddam", "Sangat Beccè’", "Bârâka; sanget saè akabin, atanè & molaè usaha"],
        27: ["Al-Fargh al-Mu’akhkhar", "Beccè’", "Saè nyèmpen arta, maddek bengko & ibâdâ"],
        28: ["Batn al-Hut", "Sangat Beccè’", "Samporna; sanget saè akabin, adâghâng, alajâr & atanè"]
    }
};

class HisabMaduraJS {
    norm360(deg) {
        let res = deg % 360.0;
        return res < 0 ? res + 360.0 : res;
    }

    deg2rad(d) { return d * Math.PI / 180.0; }
    rad2deg(r) { return r * 180.0 / Math.PI; }
    pad2(n) { return String(Math.floor(n)).padStart(2, '0'); }

    formatIstiwak12(menitIstiwak, denganKeterangan = true) {
        let m = (Math.round(menitIstiwak) + 1440) % 1440;
        let jam24 = Math.floor(m / 60);
        let menit = m % 60;
        let jam12 = jam24 % 12 || 12;
        let strJam = `${this.pad2(jam12)}:${this.pad2(menit)}`;
        if (!denganKeterangan) return strJam;

        let ket = '';
        if (jam24 >= 6 && jam24 < 12) ket = '';
        else if (jam24 >= 12 && jam24 < 18) ket = '';
        else if (jam24 >= 18) ket = '';
        return `${strJam} ${ket}`;
    }

    masehiToJDN(tahun, bulan, tanggal) {
        if (bulan <= 2) { tahun -= 1; bulan += 12; }
        let a = Math.floor(tahun / 100);
        let b = 2 - a + Math.floor(a / 4);
        return Math.floor(Math.floor(365.25 * (tahun + 4716)) + Math.floor(30.6001 * (bulan + 1)) + tanggal + b - 1524.5);
    }

    hitungJadwalSholat(tahun, bulan, tanggal, lintang = -7.01, bujur = 113.86, zonaWaktu = 7, ketinggian = 10.0) {
        let jd = this.masehiToJDN(tahun, bulan, tanggal) + 0.5 + ((12.0 - zonaWaktu) / 24.0);
        let t = (jd - 2451545.0) / 36525.0;

        let l0 = this.norm360(280.46646 + t * (36000.76983 + 0.0003032 * t));
        let m  = this.norm360(357.52911 + t * (35999.05029 - 0.0001537 * t));
        let mRad = this.deg2rad(m);

        let c = (1.914602 - t * (0.004817 + 0.000014 * t)) * Math.sin(mRad)
              + (0.019993 - 0.000101 * t) * Math.sin(2 * mRad)
              + 0.000289 * Math.sin(3 * mRad);

        let theta = l0 + c;
        let epsilon = 23.439291 - 0.0130042 * t;
        let deltaRad = Math.asin(Math.sin(this.deg2rad(epsilon)) * Math.sin(this.deg2rad(theta)));

        let e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
        let y = Math.pow(Math.tan(this.deg2rad(epsilon / 2.0)), 2);
        let l0Rad = this.deg2rad(l0);

        let eotRad = y * Math.sin(2 * l0Rad) - 2 * e * Math.sin(mRad)
                   + 4 * e * y * Math.sin(mRad) * Math.cos(2 * l0Rad)
                   - 0.5 * y * y * Math.sin(4 * l0Rad) - 1.25 * e * e * Math.sin(2 * mRad);
        let eotMenit = this.rad2deg(eotRad) * 4.0;

        let bujurDaerah = zonaWaktu * 15.0;
        let kulminasiJam = 12.0 + ((bujurDaerah - bujur) / 15.0) - (eotMenit / 60.0);
        let latRad = this.deg2rad(lintang);
        let dip = 0.0347 * Math.sqrt(Math.max(0.0, ketinggian));

        const sudutKeJam = (sudutDerajat) => {
            let hRad = this.deg2rad(sudutDerajat);
            let cosH = Math.max(-1.0, Math.min(1.0, (Math.sin(hRad) - Math.sin(latRad) * Math.sin(deltaRad)) / (Math.cos(latRad) * Math.cos(deltaRad))));
            return this.rad2deg(Math.acos(cosH)) / 15.0;
        };

        let sudutAshar = this.rad2deg(Math.atan(1.0 / (1.0 + Math.tan(Math.abs(latRad - deltaRad)))));

        let subuhMnt   = Math.round((kulminasiJam - sudutKeJam(-20.0)) * 60 + 2);
        let imsakMnt   = subuhMnt - 10;
        let thulukMnt  = Math.floor((kulminasiJam - sudutKeJam(-0.8333 - dip)) * 60);
        let dhuhaMnt   = Math.round((kulminasiJam - sudutKeJam(4.5)) * 60 + 2);
        let dzuhurMnt  = Math.round(kulminasiJam * 60 + 2);
        let asharMnt   = Math.round((kulminasiJam + sudutKeJam(sudutAshar)) * 60 + 2);
        let maghribMnt = Math.round((kulminasiJam + sudutKeJam(-0.8333 - dip)) * 60 + 2);
        let isyaMnt    = Math.round((kulminasiJam + sudutKeJam(-18.0)) * 60 + 2);

        const fmt = mnt => {
            let mNorm = (mnt + 1440) % 1440;
            return `${this.pad2(Math.floor(mNorm / 60))}:${this.pad2(mNorm % 60)}`;
        };

        return [
            { id: 'imsak',   nama: 'Imsak',     menit: imsakMnt,   jam: fmt(imsakMnt) },
            { id: 'subuh',   nama: 'Sobbu',     menit: subuhMnt,   jam: fmt(subuhMnt) },
            { id: 'thuluk',  nama: "Thulu'",    menit: thulukMnt,  jam: fmt(thulukMnt) },
            { id: 'dhuha',   nama: 'Dhuha',     menit: dhuhaMnt,   jam: fmt(dhuhaMnt) },
            { id: 'dzuhur',  nama: 'Dhuhur',    menit: dzuhurMnt,  jam: fmt(dzuhurMnt) },
            { id: 'ashar',   nama: 'Asar',      menit: asharMnt,   jam: fmt(asharMnt) },
            { id: 'maghrib', nama: 'Maghrib',   menit: maghribMnt, jam: fmt(maghribMnt) },
            { id: 'isya',    nama: "Isya'",     menit: isyaMnt,    jam: fmt(isyaMnt) }
        ];
    }

    hitungWaktuMatahari(tahun, bulan, tanggal, lintang, bujur, zonaWaktu = 7, ketinggian = 10.0) {
        let jd = this.masehiToJDN(tahun, bulan, tanggal) + 0.5 + ((12.0 - zonaWaktu) / 24.0);
        let t = (jd - 2451545.0) / 36525.0;

        let l0 = this.norm360(280.46646 + t * (36000.76983 + 0.0003032 * t));
        let m  = this.norm360(357.52911 + t * (35999.05029 - 0.0001537 * t));
        let mRad = this.deg2rad(m);

        let c = (1.914602 - t * (0.004817 + 0.000014 * t)) * Math.sin(mRad)
              + (0.019993 - 0.000101 * t) * Math.sin(2 * mRad)
              + 0.000289 * Math.sin(3 * mRad);

        let theta = l0 + c;
        let epsilon = 23.439291 - 0.0130042 * t;
        let deltaRad = Math.asin(Math.sin(this.deg2rad(epsilon)) * Math.sin(this.deg2rad(theta)));

        let e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
        let y = Math.pow(Math.tan(this.deg2rad(epsilon / 2.0)), 2);
        let l0Rad = this.deg2rad(l0);

        let eotRad = y * Math.sin(2 * l0Rad) - 2 * e * Math.sin(mRad)
                   + 4 * e * y * Math.sin(mRad) * Math.cos(2 * l0Rad)
                   - 0.5 * y * y * Math.sin(4 * l0Rad) - 1.25 * e * e * Math.sin(2 * mRad);
        let eotMenit = this.rad2deg(eotRad) * 4.0;

        let bujurDaerah = zonaWaktu * 15.0;
        let kulminasiJam = 12.0 + ((bujurDaerah - bujur) / 15.0) - (eotMenit / 60.0);
        let latRad = this.deg2rad(lintang);
        let dip = 0.0347 * Math.sqrt(Math.max(0.0, ketinggian));

        const sudutKeJam = (sudutDerajat) => {
            let hRad = this.deg2rad(sudutDerajat);
            let cosH = Math.max(-1.0, Math.min(1.0, (Math.sin(hRad) - Math.sin(latRad) * Math.sin(deltaRad)) / (Math.cos(latRad) * Math.cos(deltaRad))));
            return this.rad2deg(Math.acos(cosH)) / 15.0;
        };

        // Sudut Ashar (Mazhab Syafi'i: bayangan = panjang benda + bayangan saat zawal)
        let sudutAshar = this.rad2deg(Math.atan(1.0 / (1.0 + Math.tan(Math.abs(latRad - deltaRad)))));

        let subuhMnt   = Math.round((kulminasiJam - sudutKeJam(-20.0)) * 60 + 2);
        let imsakMnt   = subuhMnt - 10;
        let thulukMnt  = Math.floor((kulminasiJam - sudutKeJam(-0.8333 - dip)) * 60);
        let dhuhaMnt   = Math.round((kulminasiJam - sudutKeJam(4.5)) * 60 + 2);
        let dzuhurMnt  = Math.round(kulminasiJam * 60 + 2);
        let asharMnt   = Math.round((kulminasiJam + sudutKeJam(sudutAshar)) * 60 + 2);
        let maghribMnt = Math.round((kulminasiJam + sudutKeJam(-0.8333 - dip)) * 60 + 2);
        let isyaMnt    = Math.round((kulminasiJam + sudutKeJam(-18.0)) * 60 + 2);

        const fmt = mnt => {
            let mNorm = (mnt + 1440) % 1440;
            return `${this.pad2(Math.floor(mNorm / 60))}:${this.pad2(mNorm % 60)}`;
        };

        return [
            { id: 'imsak',   nama: 'Imsak',     menit: imsakMnt,   jam: fmt(imsakMnt) },
            { id: 'subuh',   nama: 'Sobbu',     menit: subuhMnt,   jam: fmt(subuhMnt) },
            { id: 'thuluk',  nama: "Thulu'",    menit: thulukMnt,  jam: fmt(thulukMnt) },
            { id: 'dhuha',   nama: 'Dhuha',     menit: dhuhaMnt,   jam: fmt(dhuhaMnt) },
            { id: 'dzuhur',  nama: 'Dhuhur',    menit: dzuhurMnt,  jam: fmt(dzuhurMnt) },
            { id: 'ashar',   nama: 'Asar',      menit: asharMnt,   jam: fmt(asharMnt) },
            { id: 'maghrib', nama: 'Maghrib',   menit: maghribMnt, jam: fmt(maghribMnt) },
            { id: 'isya',    nama: "Isya'",     menit: isyaMnt,    jam: fmt(isyaMnt) }
        ];
    }

    hitungWaktuMatahari(tahun, bulan, tanggal, lintang, bujur, zonaWaktu = 7, ketinggian = 10.0) {
        let jd = this.masehiToJDN(tahun, bulan, tanggal) + 0.5 + ((12.0 - zonaWaktu) / 24.0);
        let t = (jd - 2451545.0) / 36525.0;

        let l0 = this.norm360(280.46646 + t * (36000.76983 + 0.0003032 * t));
        let m  = this.norm360(357.52911 + t * (35999.05029 - 0.0001537 * t));
        let mRad = this.deg2rad(m);

        let c = (1.914602 - t * (0.004817 + 0.000014 * t)) * Math.sin(mRad)
              + (0.019993 - 0.000101 * t) * Math.sin(2 * mRad)
              + 0.000289 * Math.sin(3 * mRad);

        let theta = l0 + c;
        let epsilon = 23.439291 - 0.0130042 * t;
        let deltaRad = Math.asin(Math.sin(this.deg2rad(epsilon)) * Math.sin(this.deg2rad(theta)));

        let e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
        let y = Math.pow(Math.tan(this.deg2rad(epsilon / 2.0)), 2);
        let l0Rad = this.deg2rad(l0);

        let eotRad = y * Math.sin(2 * l0Rad) - 2 * e * Math.sin(mRad)
                   + 4 * e * y * Math.sin(mRad) * Math.cos(2 * l0Rad)
                   - 0.5 * y * y * Math.sin(4 * l0Rad) - 1.25 * e * e * Math.sin(2 * mRad);
        let eotMenit = this.rad2deg(eotRad) * 4.0;

        let bujurDaerah = zonaWaktu * 15.0;
        let kulminasiJam = 12.0 + ((bujurDaerah - bujur) / 15.0) - (eotMenit / 60.0);

        let dip = 0.0347 * Math.sqrt(Math.max(0.0, ketinggian));
        let h0Rad = this.deg2rad(-0.8333 - dip);
        let latRad = this.deg2rad(lintang);

        let cosH = Math.max(-1.0, Math.min(1.0, (Math.sin(h0Rad) - Math.sin(latRad) * Math.sin(deltaRad)) / (Math.cos(latRad) * Math.cos(deltaRad))));
        let hJam = this.rad2deg(Math.acos(cosH)) / 15.0;

        let terbitMenit  = Math.floor((kulminasiJam - hJam) * 60);
        let maghribMenit = Math.round((kulminasiJam + hJam) * 60 + 2.0);

        return {
            terbit_menit: terbitMenit,
            maghrib_menit: maghribMenit,
            jam_syuruq: `${this.pad2(terbitMenit / 60)}:${this.pad2(terbitMenit % 60)}`,
            jam_maghrib: `${this.pad2(maghribMenit / 60)}:${this.pad2(maghribMenit % 60)}`,
            eot_menit: eotMenit,
            koreksi_bujur: (bujur - bujurDaerah) * 4.0
        };
    }

    hitungManazil(tahun, bulan, tanggal, jamDesimalUTC) {
        let jd = this.masehiToJDN(tahun, bulan, tanggal) + (jamDesimalUTC / 24.0);
        let t = (jd - 2451545.0) / 36525.0;

        let lP = this.norm360(218.3164477 + 481267.88123421 * t);
        let d  = this.norm360(297.8501921 + 445267.1114034 * t);
        let m  = this.norm360(357.5291092 + 35999.0502909 * t);
        let mP = this.norm360(134.9633964 + 477198.8675055 * t);
        let f  = this.norm360(93.2720950 + 483202.0175233 * t);

        let koreksi = 6.288774 * Math.sin(this.deg2rad(mP))
                    + 1.274027 * Math.sin(this.deg2rad(2 * d - mP))
                    + 0.658314 * Math.sin(this.deg2rad(2 * d))
                    + 0.213618 * Math.sin(this.deg2rad(2 * mP))
                    - 0.185116 * Math.sin(this.deg2rad(m))
                    - 0.114332 * Math.sin(this.deg2rad(2 * f));

        let lambdaSidereal = this.norm360(this.norm360(lP + koreksi) - (23.853 + (1.39697 * t)));
        let noManzil = Math.floor(lambdaSidereal / (360.0 / 28.0)) + 1;
        return {
            nomor: noManzil,
            nama: DataKitabMadura.daftarManazil[noManzil][0],
            status: DataKitabMadura.daftarManazil[noManzil][1],
            watak: DataKitabMadura.daftarManazil[noManzil][2]
        };
    }

    getSiklusBulanDasar(tahun, bulan, tanggal, jamLokal, lintang = -7.01, bujur = 113.86, zonaWaktu = 7) {
        let [jam, menit = 0] = jamLokal.split(':').map(Number);
        let menitLokal = (jam * 60) + menit;
        let matahari = this.hitungWaktuMatahari(tahun, bulan, tanggal, lintang, bujur, zonaWaktu);
        let isSetelahMaghrib = (menitLokal >= matahari.maghrib_menit);

        let jdn = this.masehiToJDN(tahun, bulan, tanggal) + (isSetelahMaghrib ? 1 : 0);
        let l = jdn - 1948440 + 10632;
        let n = Math.floor((l - 1) / 10631);
        l = l - 10631 * n + 354;
        let j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
        l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
        let bulanH = Math.floor((24 * l) / 709);
        let tahunH = 30 * n + j - 30;

        return `${tahunH}-${bulanH}`;
    }

        analisisWaktu(tahun, bulan, tanggal, jamLokal, lintang = -7.01, bujur = 113.86, zonaWaktu = 7, hajat = 'umum', koreksiHijriah = 1) {
        let [jam, menit = 0] = jamLokal.split(':').map(Number);
        let menitLokal = (jam * 60) + menit;

        // 1. Hitung Posisi Surya, Jadwal Sholat & Waktu Istiwak
        let matahari = this.hitungWaktuMatahari(tahun, bulan, tanggal, lintang, bujur, zonaWaktu);
        let jadwalSholatHariIni = this.hitungJadwalSholat(tahun, bulan, tanggal, lintang, bujur, zonaWaktu);

        let subuhMnt  = jadwalSholatHariIni.find(s => s.id === 'subuh').menit;
        let dhuhaMnt  = jadwalSholatHariIni.find(s => s.id === 'dhuha').menit;
        let dhuhurMnt = jadwalSholatHariIni.find(s => s.id === 'dzuhur').menit;
        let asharMnt  = jadwalSholatHariIni.find(s => s.id === 'ashar').menit;

        let isSetelahMaghrib = (menitLokal >= matahari.maghrib_menit);
        let isMalem = (menitLokal >= matahari.maghrib_menit || menitLokal < matahari.terbit_menit);

        let menitHakiki   = ((menitLokal + matahari.koreksi_bujur + matahari.eot_menit) % 1440 + 1440) % 1440;
        let menitIstiwak  = ((menitHakiki - 720) % 1440 + 1440) % 1440;
        let jamIstiwakStr = this.formatIstiwak12(menitIstiwak, true);

        // 2. Penentuan 7 Pembagian Sub-Waktu Harian Madura
        let ketSubWaktu = '';
        if (menitLokal >= matahari.maghrib_menit && menitLokal < 1260) {
            ketSubWaktu = 'Rik-bherik';        // Maghrib - 21:00
        } else if (menitLokal >= 1260) {
            ketSubWaktu = 'Malem';             // 21:00 - 24:00
        } else if (menitLokal >= 0 && menitLokal < 240) {
            ketSubWaktu = 'Jhetak Bâjâ';       // 00:00 - 04:00
        } else if (menitLokal >= 240 && menitLokal < matahari.terbit_menit) {
            ketSubWaktu = 'Pajjhâr';           // 04:00 - Thulu'
        } else if (menitLokal >= matahari.terbit_menit && menitLokal < dhuhurMnt) {
            ketSubWaktu = 'Ghulagghu';         // Thulu' - Dhuhur
        } else if (menitLokal >= dhuhurMnt && menitLokal < asharMnt) {
            ketSubWaktu = 'Seyang';            // Dhuhur - Asar
        } else if (menitLokal >= asharMnt && menitLokal < matahari.maghrib_menit) {
            ketSubWaktu = 'Sorè';              // Asar - Maghrib
        }

        // 3. JDN Dasar, Hari, Pasaran & Tanggal Hijriah
        let jdnDasar   = this.masehiToJDN(tahun, bulan, tanggal) + (isSetelahMaghrib ? 1 : 0);
        let idxHari    = (jdnDasar + 2) % 7;
        let idxPasaran = (jdnDasar + 1) % 5;

        let jdnH   = jdnDasar + 1 + koreksiHijriah;
        let l      = jdnH - 1948440 + 10632;
        let n      = Math.floor((l - 1) / 10631);
        l          = l - 10631 * n + 354;
        let j      = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
        l          = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
        let bulanH = Math.floor((24 * l) / 709);
        let tglH   = l - Math.floor((709 * bulanH) / 24);
        let tahunH = 30 * n + j - 30;

        // 4. Perhitungan Sa'at Bintang, Nabi, Unsur Alam & Jhèjèh
        let isSiang = (menitLokal >= matahari.terbit_menit && menitLokal < matahari.maghrib_menit);
        let jamKe, idxPlanet, idxNabi, menitSegmen, durasiSegmen5;
        if (isSiang) {
            let durasiSiang = matahari.maghrib_menit - matahari.terbit_menit;
            jamKe = Math.max(1, Math.min(12, Math.floor((menitLokal - matahari.terbit_menit) / (durasiSiang / 12.0)) + 1));
            idxPlanet = ((jamKe - 1) + (idxHari * 5)) % 7;
            idxNabi   = ((jamKe - 1) + idxHari) % 7;
            menitSegmen = menitLokal - matahari.terbit_menit;
            durasiSegmen5 = durasiSiang / 5.0;
        } else {
            let durasiMalam = 1440 - (matahari.maghrib_menit - matahari.terbit_menit);
            let selisihMalam = (menitLokal >= matahari.maghrib_menit) ? (menitLokal - matahari.maghrib_menit) : (menitLokal + (1440 - matahari.maghrib_menit));
            jamKe = Math.max(1, Math.min(12, Math.floor(selisihMalam / (durasiMalam / 12.0)) + 1));
            idxPlanet = (2 + (jamKe - 1) + (idxHari * 5)) % 7;
            idxNabi   = (12 + (jamKe - 1) + idxHari) % 7;
            menitSegmen = selisihMalam;
            durasiSegmen5 = durasiMalam / 5.0;
        }

        let kodePlanet = DataKitabMadura.siklusPlanet[idxPlanet];
        let planet = DataKitabMadura.planetData[kodePlanet];
        let nabi   = DataKitabMadura.nabiData[idxNabi];
        let unsur  = DataKitabMadura.unsurData[((jamKe - 1) + idxHari) % 4];
        let dhejeh = DataKitabMadura.saatLimaData[(Math.min(4, Math.floor(menitSegmen / durasiSegmen5)) + idxPasaran) % 5];

        // 5. Arah Nagheh, Rijalul Ghaib, Manzil Bulan & Windu
        let nagheh = DataKitabMadura.naghehArah[idxHari];
        let idxRijal = (tglH - 1) % 8;
        let rijalPantangan = DataKitabMadura.arah8[idxRijal];
        let rijalTerbaik   = DataKitabMadura.arah8[(idxRijal + 4) % 8];

        let manzil = this.hitungManazil(tahun, bulan, tanggal, (jam + (menit / 60.0)) - zonaWaktu);

        let sisaWindu = (tahunH + 4) % 8;
        let infoWindu = `${DataKitabMadura.winduData[sisaWindu].nama} — ${DataKitabMadura.winduData[sisaWindu].sifat}`;

        let md = (bulan * 100) + tanggal;
        let idxBuruj = 11;
        if (md >= 321 && md <= 419) idxBuruj = 0;
        else if (md >= 420 && md <= 520) idxBuruj = 1;
        else if (md >= 521 && md <= 620) idxBuruj = 2;
        else if (md >= 621 && md <= 722) idxBuruj = 3;
        else if (md >= 723 && md <= 822) idxBuruj = 4;
        else if (md >= 823 && md <= 922) idxBuruj = 5;
        else if (md >= 923 && md <= 1022) idxBuruj = 6;
        else if (md >= 1023 && md <= 1121) idxBuruj = 7;
        else if (md >= 1122 && md <= 1221) idxBuruj = 8;
        else if (md >= 1222 || md <= 119) idxBuruj = 9;
        else if (md >= 120 && md <= 218) idxBuruj = 10;
        let infoBuruj = `${DataKitabMadura.burujData[idxBuruj].nama} [Unsur ${DataKitabMadura.burujData[idxBuruj].unsur}] — ${DataKitabMadura.burujData[idxBuruj].watak}`;

        let arahNaghehBulen = ['Tèmor', 'Dâjâ', "Bârâ'", "Lao'"];
        let infoNaghehBulen = `Posisi è ${arahNaghehBulen[Math.floor((bulanH - 1) / 3)]}`;

        let twTarget = DataKitabMadura.taliwangkeData[(bulanH - 1) % 5];
        let isTaliwangke = (idxHari === twTarget[0] && idxPasaran === twTarget[1]);
        let isSamparwangke = (idxPasaran === ((idxHari + 1) % 5));
        let statusWangke = [];
        if (isTaliwangke) statusWangke.push('Pantangan hajatan');
        if (isSamparwangke) statusWangke.push('Pantangan safar');
        let infoWangke = statusWangke.length === 0 ? 'Aman (hajatan/safar)' : statusWangke.join(' & ');

        let infoAreTase = "Bulân Peteng (Aèng sorot ekstrem, pantangan alajâr jhâu)";
        if ((tglH >= 1 && tglH <= 3) || (tglH >= 19 && tglH <= 22)) infoAreTase = "Sangat Beccè' (Angin teduh, ombâ' kènè')";
        else if (tglH >= 4 && tglH <= 6) infoAreTase = "Beccè' (Arus seddheng, jhuko' akompol)";
        else if ((tglH >= 7 && tglH <= 10) || (tglH >= 16 && tglH <= 18)) infoAreTase = "Waspada / Seddheng (Angin aobâ-obâ)";
        else if (tglH >= 11 && tglH <= 15) infoAreTase = "Porrama (Aèng pasang tèngghi, arus derres)";

        // 6. Peringatan Nahas & Kesesuaian Hajat
        let peringatan = [];
        let bonusHajat = 0;
        let isNahasBln = DataKitabMadura.nahasBulanan[bulanH] && DataKitabMadura.nahasBulanan[bulanH].includes(tglH);
        let isNahasMtl = DataKitabMadura.nahasMutlak.includes(tglH);
        let isRebbhuTerakhir = (idxHari === 3 && tglH >= 24);
        let isRebbhuWekasan = (isRebbhuTerakhir && bulanH === 2);

        if (isNahasBln) peringatan.push(`Arè Nahas Bulân ${DataKitabMadura.bulanHijriah[bulanH]}`);
        if (isNahasMtl) peringatan.push(`Arè Nahas Mutlak (Tanggal ${tglH} Hijriah)`);
        if (isRebbhuWekasan) peringatan.push("Rebbhu Wekasan (Rebbhu dhi-budhi bulân Sappar) — Pantangan hajatan & safar");
        else if (isRebbhuTerakhir) peringatan.push(`Rebbhu Pungkasan (Rebbhu dhi-budhi bulân ${DataKitabMadura.bulanHijriah[bulanH]})`);

        if (isTaliwangke && (hajat === 'nikah' || hajat === 'bangun')) peringatan.push('Arè Taliwangke — Pantangan hajatan & akabin');
        if (isSamparwangke && hajat === 'safar') peringatan.push('Arè Samparwangke — Pantangan ajhâlân jhâu');

        let kalaHariIni = DataKitabMadura.kalaDinahData[idxHari];
        let isKalaDinah = (menitLokal >= kalaHariIni.mulai && menitLokal < kalaHariIni.selesai);
        let statusKalaStr = isKalaDinah ? `Aktif (Jhâuwi ngalè/maddek è ${kalaHariIni.arah})` : `Aman (Kala Dinah pokol ${kalaHariIni.jam})`;

        if (hajat === 'nikah') {
            if (bulanH === 1) peringatan.push('Bulân Sora (Pantangan akabin / hajatan rajâ)');
            if (idxHari === 2 || idxHari === 6) peringatan.push("Arè Salasa/Satto korang saè ka'angghuy akabin");
            if (kodePlanet === 'ZH' || kodePlanet === 'MS') bonusHajat += 15;
            if (unsur.nama.includes('Aèng')) bonusHajat += 10;
            if (kodePlanet === 'MR') bonusHajat -= 20;
        } else if (hajat === 'dagang') {
            if (idxHari === 2) peringatan.push("Arè Salasa korang saè mokka' usaha anyar");
            if (['QM', 'AT', 'MS'].includes(kodePlanet)) bonusHajat += 15;
            if (dhejeh.nama === 'Rejhekkè') bonusHajat += 15;
            if (idxNabi === 5) bonusHajat += 10;
        } else if (hajat === 'safar') {
            if (idxHari === 5 && isSiang && jam < 13) peringatan.push("Arè Juma'at sabellunna Juma'atan (Pantangan safar)");
            if (kodePlanet === 'QM' || kodePlanet === 'SY') bonusHajat += 15;
            if (unsur.nama.includes('Angin')) bonusHajat += 15;
            if (unsur.nama.includes('Tana') || kodePlanet === 'ZL') bonusHajat -= 15;
        } else if (hajat === 'bangun') {
            if (bulanH === 1) peringatan.push('Bulân Sora (Pantangan maddek bengko)');
            if (isKalaDinah) peringatan.push(`Bâkto Kala Dinah (${kalaHariIni.jam}) — Pantangan ngalè tana è ${kalaHariIni.arah}`);
            if (kodePlanet === 'MS' || unsur.nama.includes('Tana')) bonusHajat += 15;
        } else if (hajat === 'melaut') {
            if (tglH >= 23 && tglH <= 30) peringatan.push(`Bulân Peteng (Tgl ${tglH} H) — Waspada alajâr jhâu`);
            else if (tglH >= 11 && tglH <= 15) peringatan.push(`Porrama (Tgl ${tglH} H) — Ombâ' rajâ tor arus derres`);
            else if ((tglH >= 1 && tglH <= 3) || (tglH >= 19 && tglH <= 22)) bonusHajat += 20;
            if (idxNabi === 1 || unsur.nama.includes('Aèng')) bonusHajat += 10;
        } else {
            if (isKalaDinah) peringatan.push(`Bâkto Kala Dinah (${kalaHariIni.jam}) — Jhâuwi ngalè tana`);
        }

        // 7. Neptu, Harmoni Anasir & Waktu Karahah Matahari
        let totalNeptu = DataKitabMadura.neptuHari[idxHari] + DataKitabMadura.neptuPasaran[idxPasaran];
        let sisaNeptu5 = totalNeptu % 5;
        let infoNeptu  = DataKitabMadura.petonganLima[sisaNeptu5];
        if (sisaNeptu5 === 0) {
            peringatan.push(`Petongan Neptu ${totalNeptu} (${infoNeptu.nama}) — ${infoNeptu.ket}`);
        }

        let sisaNeptu7 = totalNeptu % 7;
        let infoNeptu7 = DataKitabMadura.petonganPettong[sisaNeptu7];

        let jdnAwalTahun = jdnH - Math.round((bulanH - 1) * 29.53) - (tglH - 1);
        let idxHariAwalTahun = ((jdnAwalTahun - koreksiHijriah) + 1) % 7;
        if (idxHariAwalTahun < 0) idxHariAwalTahun += 7;
        let ketAwalTahun = DataKitabMadura.watakAwalTaon[idxHariAwalTahun];

        let unsurJam   = unsur.nama.split(' ')[0];
        let unsurMusim = DataKitabMadura.burujData[idxBuruj].unsur;
        let bonusAnasir = 0;
        let statusAnasir = "Seddheng";

        if (unsurJam === unsurMusim) {
            bonusAnasir = 10;
            statusAnasir = `Harmonis (${unsurJam} + ${unsurMusim})`;
        } else if ((unsurJam === 'Aèng' && unsurMusim === 'Tana') || (unsurJam === 'Tana' && unsurMusim === 'Aèng')) {
            bonusAnasir = 12;
            statusAnasir = "Subur & Tennang (Aèng + Tana)";
        } else if ((unsurJam === 'Apoy' && unsurMusim === 'Angin') || (unsurJam === 'Angin' && unsurMusim === 'Apoy')) {
            bonusAnasir = (hajat === 'nikah') ? -10 : 8;
            statusAnasir = (hajat === 'nikah') ? "Panas / Rawan Atokar (Apoy + Angin)" : "Ghâncang & Semangat (Apoy + Angin)";
        } else if ((unsurJam === 'Apoy' && unsurMusim === 'Aèng') || (unsurJam === 'Aèng' && unsurMusim === 'Apoy')) {
            bonusAnasir = -10;
            statusAnasir = "Tabrakan Unsur (Apoy vs Aèng)";
        }

        let kulminasiMnt = Math.round((12.0 + ((zonaWaktu * 15.0 - bujur) / 15.0) - (matahari.eot_menit / 60.0)) * 60);
        let isWaktuSyuruq = (menitLokal >= matahari.terbit_menit && menitLokal < matahari.terbit_menit + 15);
        let isWaktuZawal  = (menitLokal >= kulminasiMnt - 10 && menitLokal <= kulminasiMnt + 2);
        let isWaktuGhurub = (menitLokal >= matahari.maghrib_menit - 15 && menitLokal < matahari.maghrib_menit);

        let penaltiSurya = 0;
        if (isWaktuSyuruq) {
            penaltiSurya = -15;
            peringatan.push("Bâkto Syuruq (Mata'arè bhuru terbi’) — Tunda hajat sakèjja’ (±15 mnt)");
        } else if (isWaktuZawal) {
            penaltiSurya = -15;
            peringatan.push("Bâkto Zawal / Istiwa’ (Mata'arè teppa’ è attas cèthak) — Panas, tunda hajat");
        } else if (isWaktuGhurub) {
            penaltiSurya = -15;
            peringatan.push("Bâkto Ghurub (Para’ Maghrib) — Bâkto peralihan, korang saè molaè hajat");
        }

        // 8. Fase Bulan, Berkah Waktu, Khali al-Masar & Sifat Jam
        let bonusQamar = 0;
        let ketFaseQamar = "";
        if (tglH >= 1 && tglH <= 7) {
            bonusQamar = isSiang ? 6 : 0;
            ketFaseQamar = "Hilal (Tombu / Saè Seyang)";
        } else if (tglH >= 8 && tglH <= 14) {
            bonusQamar = (!isSiang && jam >= 18) ? 6 : 2;
            ketFaseQamar = "Bulân Terrang (Saè Malèm)";
        } else if (tglH >= 15 && tglH <= 21) {
            bonusQamar = (isSiang && jam < 12) ? 6 : 0;
            ketFaseQamar = "Badr / Sorot (Saè Lagghu & Atambhâ)";
        } else {
            bonusQamar = !isSiang ? -5 : 0;
            ketFaseQamar = "Mahaq / Peteng (Ngastètè Malèm)";
        }

        let bonusBerkahWaktu = 0;
        let labelBerkahWaktu = "";
        if (menitLokal >= subuhMnt && menitLokal < matahari.terbit_menit) {
            bonusBerkahWaktu = (hajat === 'dagang' || hajat === 'umum') ? 7 : 3;
            labelBerkahWaktu = "Bâkto Bârâka Bakda Sobbu";
        } else if (menitLokal >= dhuhaMnt && menitLokal < kulminasiMnt - 10) {
            bonusBerkahWaktu = 7;
            labelBerkahWaktu = "Bâkto Dhuha (Rejjhekkè & Urusan Lancar)";
        }

        let durasiSatuJamBintang = isSiang
            ? (matahari.maghrib_menit - matahari.terbit_menit) / 12.0
            : (1440 - (matahari.maghrib_menit - matahari.terbit_menit)) / 12.0;
        let posisiDalamJam = isSiang
            ? (menitLokal - matahari.terbit_menit) % durasiSatuJamBintang
            : (((menitLokal >= matahari.maghrib_menit) ? (menitLokal - matahari.maghrib_menit) : (menitLokal + 1440 - matahari.maghrib_menit)) % durasiSatuJamBintang);

        let sisaMenitBintang = durasiSatuJamBintang - posisiDalamJam;
        let isKhaliAlMasar = (sisaMenitBintang > 0 && sisaMenitBintang <= 12);
        let penaltiKhali = isKhaliAlMasar ? -6 : 0;

        let jamKeIstiwak = parseInt(jamIstiwakStr.split(':')[0], 10) || 12;
        let isJamGanjil  = (jamKeIstiwak % 2 === 1);
        let sifatJamStr  = isJamGanjil
            ? `Jhâm Ganjil (${jamKeIstiwak}) — Aktif (Saè Dagang & Safar)`
            : `Jhâm Genap (${jamKeIstiwak}) — Koko (Saè Akad, Nikah & Bengko)`;

        let bonusSifatJam = 0;
        if (isJamGanjil && (hajat === 'dagang' || hajat === 'safar')) bonusSifatJam = 4;
        if (!isJamGanjil && (hajat === 'nikah' || hajat === 'bangun')) bonusSifatJam = 4;

        const daftarIttishal = [
            { planet: 'Qamar',    skor: 3, ket: 'Lancar safar & umum' },
            { planet: 'Athorid',  skor: 3, ket: 'Saè èlmo, nolès & akad' },
            { planet: 'Zuhroh',   skor: 4, ket: 'Lembut, mahabbah & akabin' },
            { planet: 'Syams',    skor: 4, ket: 'Wibawa & urusan resmi' },
            { planet: 'Mirrikh',  skor: -4, ket: 'Panas; jhâuwi pasalisiyan' },
            { planet: 'Musytari', skor: 5, ket: 'Bârâka & hajat rajâ' },
            { planet: 'Zuhal',    skor: -3, ket: 'Alon; cocok atanè' }
        ];
        let ittishalHari = daftarIttishal[(tglH - 1) % 7];

        let isWaktuSahar  = (menitLokal >= 90 && menitLokal < subuhMnt);
        let isAyyamulBidh = [13, 14, 15].includes(tglH);
        let bonusLathaif  = (isWaktuSahar ? 5 : 0) + (isAyyamulBidh ? 3 : 0);
        let infoLathaif   = isWaktuSahar ? ' • Bâkto Sahar (Mustajab)' : '';

        let adabHari = DataKitabMadura.adabLangkahHarian[idxHari];
        let isTglHijamah = [17, 19, 21].includes(tglH);
        let isHariHijamah = [1, 2, 4].includes(idxHari);
        let statusTadawi = (isTglHijamah && isHariHijamah)
            ? "Otama Sanget (Tgl & Arè Sunnah Hijamah/Atambhâ)"
            : (isTglHijamah ? "Saè (Tanggal Sunnah Hijamah)" : (isAyyamulBidh ? "Waspada (Porrama Dârâ Tèngghi)" : "Seddheng / Aman"));

        // 9. Kalkulasi Skor Akhir & Pembentukan Output
        let skorTanggal = isNahasMtl ? 15 : 75;
        let skorManzil  = manzil.status === "Sangat Beccè'" ? 92 : (manzil.status === "Beccè'" ? 75 : (manzil.status === 'Seddheng' ? 55 : 20));
        let skorNabi    = [6, 2, 5].includes(idxNabi) ? 90 : ([0, 4].includes(idxNabi) ? 75 : 40);

        let poinNeptu  = Math.round(infoNeptu.skor * 0.4) + Math.round(infoNeptu7.skor * 0.5);
        let poinAnasir = Math.round(bonusAnasir * 0.6);

        let skorDasar = (skorTanggal * 0.22)
                + (planet.skor * 0.23)
                + (skorNabi * 0.15)
                + (unsur.skor * 0.15)
                + (dhejeh.skor * 0.10)
                + (skorManzil * 0.15)
                + Math.round(bonusHajat * 0.7)
                + poinNeptu
                + poinAnasir
                + penaltiSurya
                + bonusQamar
                + bonusBerkahWaktu
                + penaltiKhali
                + bonusSifatJam
                + ittishalHari.skor
                + bonusLathaif;

        let skorAkhir = Math.max(5, Math.min(98, Math.round(skorDasar - (peringatan.length > 0 ? 32 : 0))));

        let statusLabel = "Korang Beccè' / Nahas", warnaKartu = 'rose';
        let ringkasan   = "Bâkto ka'dinto korang saè (nahas). Mon ta' parlo ongghu, langkong saè ètunda ka bâkto laèn.";
        if (skorAkhir >= 85) {
            statusLabel = "Sangat Beccè'"; warnaKartu = 'teal';
            ringkasan   = `Bâkto ka'dinto sanget saè tor bârâka (naongan bintang ${planet.nama}), palèng otama ka'angghuy sakabbhina hajat.`;
        } else if (skorAkhir >= 75) {
            statusLabel = "Beccè'"; warnaKartu = 'blue';
            ringkasan   = `Bâkto ka'dinto saè tor bârâka (naongan bintang ${planet.nama}), cocok ka'angghuy ngalakonè hajat.`;
        } else if (skorAkhir >= 50) {
            statusLabel = 'Seddheng / Ngastètè'; warnaKartu = 'amber';
            ringkasan   = "Bâkto ka'dinto seddheng, saèna ngastètè tor ngèrèngè arah langkah sè lerres.";
        }

        let daftarNahasBln = [];
        if (isNahasBln) daftarNahasBln.push(`Nahas Bulân ${DataKitabMadura.bulanHijriah[bulanH]}`);
        if (isRebbhuWekasan) daftarNahasBln.push('Rebbhu Wekasan (Rebbhu dhi-budhi Sappar)');
        else if (isRebbhuTerakhir) daftarNahasBln.push('Rebbhu Pungkasan (Rebbhu dhi-budhi bulân)');
        let ketNahasBulan = daftarNahasBln.length === 0 ? 'Aman dâri Nahas Bulân' : daftarNahasBln.join(' + ');

        let labelUtamaWaktu = `${isMalem ? 'Malèm ' : 'Arè '}${DataKitabMadura.namaHari[idxHari]}${ketSubWaktu ? ` (${ketSubWaktu})` : ''}`;

        return {
            verdict: {
                skor: skorAkhir, status: statusLabel, warna_kartu: warnaKartu, ringkasan: ringkasan,
                jam_istiwak: `${jamIstiwakStr}`,
                info_waktu: `${labelUtamaWaktu} ${DataKitabMadura.namaPasaran[idxPasaran]}`,
                tgl_hijriah: `${tglH} ${DataKitabMadura.bulanHijriah[bulanH]} ${tahunH} H`,
                jadwal_surya: `Syuruq: ${matahari.jam_syuruq} | Maghrib: ${matahari.jam_maghrib}`,
                koreksi_detik: Math.round((matahari.koreksi_bujur + matahari.eot_menit) * 60)
            },
            panduan: {
                arah_sae: (dhejeh.arah === nagheh.pantangan) ? rijalTerbaik : dhejeh.arah,
                arah_pantangan: Array.from(new Set([nagheh.pantangan, rijalPantangan])),
                warna_klambhi: dhejeh.warna, hex_warna: dhejeh.hex, peringatan: peringatan,
                ikhtiar: DataKitabMadura.ikhtiarTolakBala[idxHari]
            },
            rincian_kitab: {
                "1. Jhâm Suryâ": `${jamIstiwakStr} Istiwak (${matahari.jam_syuruq} - ${matahari.jam_maghrib}) • ${sifatJamStr}${labelBerkahWaktu ? ' • ' + labelBerkahWaktu : ''}${infoLathaif}`,
                "2. Sa'at Bintang": `${planet.nama} — ${planet.status}${isKhaliAlMasar ? ' (Khali al-Masar / Para’ Aobâ)' : ''}`,
                "3. Sa'at Nabbih": nabi,
                "4. Sa'at Alam": `${unsur.nama} • ${statusAnasir}`,
                "5. Sa'at Jhèjèh": `${dhejeh.nama} — Arah ${dhejeh.arah} (${dhejeh.warna}) • ${dhejeh.watak}`,
                "6. Kualitas Arè": `${isNahasMtl ? 'Nahas Mutlak' : (isAyyamulBidh ? 'Ayyamul Bidh (Purnama)' : 'Tanggal Saè')} • Neptu ${totalNeptu} (${infoNeptu.nama} / ${infoNeptu7.nama}) — ${DataKitabMadura.watakWeton35[`${DataKitabMadura.namaHari[idxHari]} ${DataKitabMadura.namaPasaran[idxPasaran]}`] || ''}`,
                "7. Nahas Bulân": ketNahasBulan,
                "8. Posisi Bulân": `${manzil.nama} (${manzil.status}) • ${ketFaseQamar} • Ittishal ${ittishalHari.planet} (${ittishalHari.ket}) — ${manzil.watak}`,
                "9. Bâtek Mosèm": infoBuruj,
                "10. Siklus Taonan": `${infoWindu} • ${ketAwalTahun}`,
                "11. Nagheh Dinah": `Saè ka ${nagheh.terbaik} (Cèthak è ${nagheh.pantangan})`,
                "12. Nagheh Bulen": `${infoNaghehBulen} Jhâuwi`,
                "13. Rijalul Ghaib": `Saè ka ${rijalTerbaik} (Posisi è ${rijalPantangan})`,
                "14. Ngalè Tana": statusKalaStr,
                "15. Hajhât Rajâ": infoWangke,
                "16. Arè Tasè'": infoAreTase,
                "17. Sedekah & Wirid": DataKitabMadura.ikhtiarTolakBala[idxHari],
                "18. Adab Kalowar Bengko": `${adabHari.pintu} • Kaki kanan dhimèn`,
                "19. Bâkto Atambhâ": statusTadawi,
                "20. Wewangian & Logam": `Wangi: ${adabHari.wangi} • Logam/Bâto: ${adabHari.logam}`,
                "21. Doa & Tawakal": "Maos: Bismillahi tawakkaltu 'alallah, la haula wa la quwwata illa billah"
            }
        };
    }


    daftarPerJamIstiwak(tahun, bulan, tanggal, lintang = -7.01, bujur = 113.86, zonaWaktu = 7, hajat = 'umum', koreksiHijriah = 1, jamInput = '12:00') {
        let [jIn, mIn = 0] = jamInput.split(':').map(Number);
        let menitDicari = (jIn * 60) + mIn;

        let matahariHariIni = this.hitungWaktuMatahari(tahun, bulan, tanggal, lintang, bujur, zonaWaktu);
        let tglDipilih = new Date(tahun, bulan - 1, tanggal);

        let tglMulai = new Date(tglDipilih);
        let tglSelesai = new Date(tglDipilih);
        if (menitDicari < matahariHariIni.maghrib_menit) {
            tglMulai.setDate(tglMulai.getDate() - 1);
        } else {
            tglSelesai.setDate(tglSelesai.getDate() + 1);
        }

        let fmtDate = d => `${d.getFullYear()}-${this.pad2(d.getMonth() + 1)}-${this.pad2(d.getDate())}`;
        let tglMulaiStr = fmtDate(tglMulai);
        let tglSelesaiStr = fmtDate(tglSelesai);

        let matMulai = this.hitungWaktuMatahari(tglMulai.getFullYear(), tglMulai.getMonth() + 1, tglMulai.getDate(), lintang, bujur, zonaWaktu);
        let matSelesai = this.hitungWaktuMatahari(tglSelesai.getFullYear(), tglSelesai.getMonth() + 1, tglSelesai.getDate(), lintang, bujur, zonaWaktu);

        let koreksiTotal = matahariHariIni.koreksi_bujur + matahariHariIni.eot_menit;
        let totalMenitSiklus = (1440 - matMulai.maghrib_menit) + matSelesai.maghrib_menit;

        let titikBatas = new Set([0, totalMenitSiklus]);
        let offsetSyuruq = (1440 - matMulai.maghrib_menit) + matSelesai.terbit_menit;
        titikBatas.add(offsetSyuruq);

        // 1. Batas 12 Jam Bintang/Nabi & 5 Segmen Jhèjèh Malam
        let durasiMalam = offsetSyuruq;
        let jamBintangMalam = durasiMalam / 12.0;
        for (let i = 1; i <= 12; i++) {
            let akhirSegmen = Math.ceil(i * jamBintangMalam);
            if (akhirSegmen < durasiMalam) titikBatas.add(akhirSegmen);
            let awalKhali = Math.ceil(akhirSegmen - 12);
            if (awalKhali > 0 && awalKhali < durasiMalam) titikBatas.add(awalKhali);
        }
        for (let i = 1; i < 5; i++) titikBatas.add(Math.ceil(i * (durasiMalam / 5.0)));

        // 2. Batas 12 Jam Bintang/Nabi & 5 Segmen Jhèjèh Siang
        let durasiSiang = totalMenitSiklus - offsetSyuruq;
        let jamBintangSiang = durasiSiang / 12.0;
        for (let i = 1; i <= 12; i++) {
            let akhirSegmen = offsetSyuruq + Math.ceil(i * jamBintangSiang);
            if (akhirSegmen < totalMenitSiklus) titikBatas.add(akhirSegmen);
            let awalKhali = Math.ceil(akhirSegmen - 12);
            if (awalKhali > offsetSyuruq && awalKhali < totalMenitSiklus) titikBatas.add(awalKhali);
        }
        for (let i = 1; i < 5; i++) titikBatas.add(offsetSyuruq + Math.ceil(i * (durasiSiang / 5.0)));

        // 3. Batas Kala Dinah, Subuh, Dhuha, & Jendela Karahah Surya (Mandiri tanpa +1)
        let jdnSiklus = this.masehiToJDN(tglSelesai.getFullYear(), tglSelesai.getMonth() + 1, tglSelesai.getDate());
        let kalaHari  = DataKitabMadura.kalaDinahData[(jdnSiklus + 2) % 7]; // <-- Ubah dari + 1 menjadi + 2
        let kulminasiSelesai = Math.round((12.0 + ((zonaWaktu * 15.0 - bujur) / 15.0) - (matSelesai.eot_menit / 60.0)) * 60);

        let sholatSiklus = this.hitungJadwalSholat(tglSelesai.getFullYear(), tglSelesai.getMonth() + 1, tglSelesai.getDate(), lintang, bujur, zonaWaktu);
        let subuhSiklus  = sholatSiklus.find(s => s.id === 'subuh').menit;
        let dhuhaSiklus  = sholatSiklus.find(s => s.id === 'dhuha').menit;
        let dhuhurSiklus = sholatSiklus.find(s => s.id === 'dzuhur').menit;
        let asharSiklus  = sholatSiklus.find(s => s.id === 'ashar').menit;

        let batasKhusus = [
            0, 90, 240, 780, 1260,
            subuhSiklus, dhuhaSiklus, dhuhurSiklus, asharSiklus,
            kalaHari.mulai, kalaHari.selesai,
            matSelesai.terbit_menit + 15,
            kulminasiSelesai - 10, kulminasiSelesai + 3,
            matSelesai.maghrib_menit - 15
        ];

        for (let mLokal of batasKhusus) {
            let off = (mLokal >= matMulai.maghrib_menit)
                ? (mLokal - matMulai.maghrib_menit)
                : ((1440 - matMulai.maghrib_menit) + mLokal);
            if (off > 0 && off < totalMenitSiklus) titikBatas.add(off);
        }

        // 4. Batas Pergantian Manzil Bulan
        let getManzilAtOffset = (off) => {
            let mAbs = matMulai.maghrib_menit + off;
            let isH2 = mAbs >= 1440;
            let mLok = mAbs % 1440;
            let dAkt = isH2 ? tglSelesai : tglMulai;
            return this.hitungManazil(dAkt.getFullYear(), dAkt.getMonth() + 1, dAkt.getDate(), (mLok / 60.0) - zonaWaktu).nomor;
        };

        let manzilAwal = getManzilAtOffset(0);
        for (let step = 60; step <= totalMenitSiklus; step += 60) {
            let cekOff = Math.min(step, totalMenitSiklus - 1);
            let manzilCek = getManzilAtOffset(cekOff);
            if (manzilCek !== manzilAwal) {
                let low = step - 60, high = cekOff;
                while (low < high) {
                    let mid = Math.floor((low + high) / 2);
                    if (getManzilAtOffset(mid) === manzilAwal) low = mid + 1;
                    else high = mid;
                }
                titikBatas.add(low);
                manzilAwal = manzilCek;
            }
        }

        let sortedTitik = Array.from(titikBatas)
            .filter(x => x >= 0 && x <= totalMenitSiklus)
            .sort((a, b) => a - b);

        let daftarBlok = [];
        let blokAktif = null;

        for (let i = 0; i < sortedTitik.length - 1; i++) {
            let offset = sortedTitik[i];
            let nextOffset = sortedTitik[i + 1];
            if (offset >= nextOffset) continue;

            let menitAbs = matMulai.maghrib_menit + offset;
            let isHariKedua = menitAbs >= 1440;
            let menitLokal = menitAbs % 1440;
            let dAktif = isHariKedua ? tglSelesai : tglMulai;
            let tglAktifStr = isHariKedua ? tglSelesaiStr : tglMulaiStr;

            let jamStr = `${this.pad2(menitLokal / 60)}:${this.pad2(menitLokal % 60)}`;
            let analisa = this.analisisWaktu(dAktif.getFullYear(), dAktif.getMonth() + 1, dAktif.getDate(), jamStr, lintang, bujur, zonaWaktu, hajat, koreksiHijriah);

            let r = analisa.rincian_kitab;
            let kunciStatus = `${analisa.verdict.info_waktu}|${analisa.verdict.skor}|${r["2. Sa'at Bintang"]}|${r["3. Sa'at Nabbih"]}|${r["5. Sa'at Jhèjèh"]}|${r["8. Posisi Bulân"]}|${r["14. Ngalè Tana"]}`;

            if (!blokAktif) {
                blokAktif = { tgl_masehi: tglAktifStr, mulai_lokal: menitLokal, kunci: kunciStatus, data: analisa };
            } else if (blokAktif.kunci !== kunciStatus) {
                daftarBlok.push(this.formatBlokWaktu(blokAktif, menitLokal, koreksiTotal));
                blokAktif = { tgl_masehi: tglAktifStr, mulai_lokal: menitLokal, kunci: kunciStatus, data: analisa };
            }
        }

        if (blokAktif) {
            daftarBlok.push(this.formatBlokWaktu(blokAktif, matSelesai.maghrib_menit, koreksiTotal));
        }

        return daftarBlok;
    }

    formatBlokWaktu(blok, menitAkhirLokal, koreksiTotal) {
        let mAwal = blok.mulai_lokal;
        let mAkhir = menitAkhirLokal;
        let mAwalIst = Math.round(((mAwal + koreksiTotal - 720) % 1440 + 2880) % 1440);
        let mAkhirIst = Math.round(((mAkhir + koreksiTotal - 720) % 1440 + 2880) % 1440);
        let durasi = (mAkhir - mAwal + 1440) % 1440 || 1440;

        let durasiTeks = durasi >= 60
            ? (durasi % 60 > 0 ? `${Math.floor(durasi / 60)} jhâm ${durasi % 60} mnt` : `${Math.floor(durasi / 60)} jhâm`)
            : `${durasi} mnt`;

        let a = blok.data;
        return {
            tgl_masehi: blok.tgl_masehi,
            jam_mulai_input: `${this.pad2(mAwal / 60)}:${this.pad2(mAwal % 60)}`,
            mulai_lokal_menit: mAwal,
            selesai_lokal_menit: mAkhir,
            rentang_istiwak: `${this.formatIstiwak12(mAwalIst, false)} - ${this.formatIstiwak12(mAkhirIst, true)}`,
            rentang_lokal: `${this.pad2(mAwal / 60)}:${this.pad2(mAwal % 60)} - ${this.pad2(mAkhir / 60)}:${this.pad2(mAkhir % 60)}`,
            durasi_teks: durasiTeks,
            waktu_hijriah: a.verdict.info_waktu,
            skor: a.verdict.skor,
            status: a.verdict.status,
            warna_kartu: a.verdict.warna_kartu,
            bintang: a.rincian_kitab["2. Sa'at Bintang"],
            nabi: a.rincian_kitab["3. Sa'at Nabbih"],
            unsur: a.rincian_kitab["4. Sa'at Alam"],
            dhejeh: a.rincian_kitab["5. Sa'at Jhèjèh"],
            analisa: a
        };
    }

    daftarWaktuTerbaikSebulan(tahun, bulan, tanggal, jamLokal, lintang = -7.01, bujur = 113.86, zonaWaktu = 7, hajat = 'umum', koreksiHijriah = 1, jumlahHari = 30) {
        let [jIn, mIn = 0] = jamLokal.split(':').map(Number);
        let menitSekarang = (jIn * 60) + mIn;
        let tglDasar = new Date(tahun, bulan - 1, tanggal);
        let hasilSemua = [];
        let kunciUnik = new Set();

        for (let hariKe = 0; hariKe <= jumlahHari; hariKe++) {
            let tglCek = new Date(tglDasar);
            tglCek.setDate(tglCek.getDate() + hariKe);

            let thn = tglCek.getFullYear();
            let bln = tglCek.getMonth() + 1;
            let tgl = tglCek.getDate();

            let jamMulaiCek = (hariKe === 0) ? jamLokal : '18:05';
            let daftarBlok = this.daftarPerJamIstiwak(thn, bln, tgl, lintang, bujur, zonaWaktu, hajat, koreksiHijriah, jamMulaiCek);

            for (let blok of daftarBlok) {
                if (blok.skor >= 75) {
                    let [bThn, bBln, bTgl] = blok.tgl_masehi.split('-').map(Number);
                    let isHariSebelum = (bThn < tahun) || (bThn === tahun && bBln < bulan) || (bThn === tahun && bBln === bulan && bTgl < tanggal);
                    let isHariSama = (bThn === tahun && bBln === bulan && bTgl === tanggal);

                    if (isHariSebelum) continue;
                    if (isHariSama && blok.mulai_lokal_menit <= menitSekarang) continue;

                    let idBlok = `${blok.tgl_masehi}|${blok.jam_mulai_input}`;
                    if (!kunciUnik.has(idBlok)) {
                        kunciUnik.add(idBlok);
                        hasilSemua.push(blok);
                    }
                }
            }
        }
        return hasilSemua;
    }

    cariWaktuTerbaikBerikutnya(tahun, bulan, tanggal, jamLokal, lintang = -7.01, bujur = 113.86, zonaWaktu = 7, hajat = 'umum', koreksiHijriah = 1, maksHari = 7) {
        let [jIn, mIn = 0] = jamLokal.split(':').map(Number);
        let menitSekarang = (jIn * 60) + mIn;
        let tglDasar = new Date(tahun, bulan - 1, tanggal);

        for (let hariKe = 0; hariKe <= maksHari; hariKe++) {
            let tglCek = new Date(tglDasar);
            tglCek.setDate(tglCek.getDate() + hariKe);

            let thn = tglCek.getFullYear();
            let bln = tglCek.getMonth() + 1;
            let tgl = tglCek.getDate();

            // Jika hari pertama, mulai cek dari jam input; jika hari berikutnya, cek siklus penuh mulai pukul 18:05
            let jamMulaiCek = (hariKe === 0) ? jamLokal : '18:05';
            let daftarBlok = this.daftarPerJamIstiwak(thn, bln, tgl, lintang, bujur, zonaWaktu, hajat, koreksiHijriah, jamMulaiCek);

            for (let blok of daftarBlok) {
                if (blok.skor >= 75) {
                    // Pada hari ke-0, pastikan blok berada setelah jam yang sedang dipilih
                    if (hariKe === 0) {
                        let [bThn, bBln, bTgl] = blok.tgl_masehi.split('-').map(Number);
                        let isHariSebelum = (bThn < tahun) || (bThn === tahun && bBln < bulan) || (bThn === tahun && bBln === bulan && bTgl < tanggal);
                        let isHariSama = (bThn === tahun && bBln === bulan && bTgl === tanggal);

                        if (isHariSebelum) continue;
                        if (isHariSama && blok.mulai_lokal_menit <= menitSekarang) continue;
                    }
                    return blok;
                }
            }
        }
        return null;
    }
}
