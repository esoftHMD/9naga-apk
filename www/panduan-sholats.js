// panduan-sholat.js - Panduan Sholat Wajib & Sunnah Ahlus Sunnah wal Jama'ah (Madzhab Syafi'i)
// Dilengkapi Niat (Munfarid/Ma'mum/Imam), Bacaan Surat Tiap Raka'at, Rujukan Kitab & Audio

let modalPanduanSholatBS = null;
let posisiNiatAktif = 'munfarid'; // 'munfarid' | 'makmum' | 'imam'
let filterKategoriAktif = 'semua'; // 'semua' | 'wajib' | 'sunnah'
let tombolAudioAktif = null;
let pemutarAudioNiat = new Audio();

const DAFTAR_SHOLAT = [
    // ==========================================
    // KELOMPOK 1: SHOLAT WAJIB (FARDHU)
    // ==========================================
        {
        no: 1,
        kategori: "wajib",
        nama: "Sholat Sobbu",
        rakaat: "2 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhash-shubhi rak'ataini mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Sobbu duwâ’ raka’at ngadhep kiblat",
        surat: "Disunnahkan Thiwalul Mufashshal (Qaf / Al-Waqi'ah), oṭabâ Raka'at 1: Al-Kafirun, Raka'at 2: Al-Ikhlas. (Arè Juma'at: As-Sajdah & Al-Insan).",
        rujukan: "HR. Muslim & Kitab Al-Majmu' (Imam An-Nawawi)",
        qunut: {
            arabMunfarid: "اَللّهُمَّ اهْدِنِيْ فِيْمَنْ هَدَيْتَ، وَعَافِنِيْ فِيْمَنْ عَافَيْتَ، وَتَوَلَّنِيْ فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لِيْ فِيْمَا أَعْطَيْتَ، وَقِنِيْ شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِيْ وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ، فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، أَسْتَغْفِرُكَ وَأَتُوْبُ إِلَيْكَ، وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
            latinMunfarid: "Allaahummahdinii fiiman hadait, wa 'aafinii fiiman 'aafait, wa tawallanii fiiman tawallait, wa baarik lii fiimaa a'thait, wa qinii syarra maa qadhait, fa innaka taqdhii wa laa yuqdhaa 'alaik, wa innahuu laa yadzillu man waalait, wa laa ya'izzu man 'aadait, tabaarakta rabbanaa wa ta'aalait, falakal-hamdu 'alaa maa qadhait, astaghfiruka wa atuubu ilaik, wa shallallaahu 'alaa sayyidinaa Muhammadinin-nabiyyil ummiyyi wa 'alaa aalihii wa shahbihii wa sallam.",
            arabImam: "اَللّهُمَّ اهْدِنَا فِيْمَنْ هَدَيْتَ، وَعَافِنَا فِيْمَنْ عَافَيْتَ، وَتَوَلَّنَا فِيْمَنْ تَوَلَّيْتَ، وَبَارِكْ لَنَا فِيْمَا أَعْطَيْتَ، وَقِنَا شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِيْ وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ، فَلَكَ الْحَمْدُ عَلَى مَا قَضَيْتَ، نَسْتَغْفِرُكَ وَنَتُوْبُ إِلَيْكَ، وَصَلَّى اللهُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ",
            latinImam: "Allaahummahdinaa fiiman hadait, wa 'aafinaa fiiman 'aafait, wa tawallanaa fiiman tawallait, wa baarik lanaa fiimaa a'thait, wa qinaa syarra maa qadhait, fa innaka taqdhii wa laa yuqdhaa 'alaik, wa innahuu laa yadzillu man waalait, wa laa ya'izzu man 'aadait, tabaarakta rabbanaa wa ta'aalait, falakal-hamdu 'alaa maa qadhait, nastaghfiruka wa natuubu ilaik, wa shallallaahu 'alaa sayyidinaa Muhammadinin-nabiyyil ummiyyi wa 'alaa aalihii wa shahbihii wa sallam.",
            arti: "Duh Allah, parèngè pètodhu dâ’ kaulâ (sadhâjâ) akadhi orèng sè ampon Panjhennengngan parèngè pètodhu, parèngè kasèhadhân, lindungè, parèngè kabârâka’an dâ’ papareng Panjhennengngan, tor jhâuwâghi dâri kajhubâ’ân papasthèn Panjhennengngan..."
        },
        opsiJamaah: true
    },
    {
        no: 2,
        kategori: "wajib",
        nama: "Sholat Dhuhur",
        rakaat: "4 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhazh-zhuhri arba'a raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Dhuhur empa’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Ausathul Mufashshal (Asy-Syams, Al-Lail, Ad-Dhuha, Al-Insyirah). Raka'at 3–4: Al-Fatihah saos.",
        rujukan: "HR. Abu Dawud & Minhajut Thalibin (Imam An-Nawawi)",
        opsiJamaah: true
    },
    {
        no: 3,
        kategori: "wajib",
        nama: "Sholat Asar",
        rakaat: "4 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-'ashri arba'a raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Asar empa’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Ausathul Mufashshal (Ad-Dhuha, Al-Insyirah, At-Tin). Raka'at 3–4: Al-Fatihah saos.",
        rujukan: "HR. Muslim & Kitab Al-Majmu' Syarh Al-Muhadzdzab",
        opsiJamaah: true
    },
    {
        no: 4,
        kategori: "wajib",
        nama: "Sholat Maghrib",
        rakaat: "3 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Maghrib tello’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Qisharul Mufashshal (Raka'at 1: Al-Kafirun, Raka'at 2: Al-Ikhlas, oṭabâ At-Tin & Al-Qadr). Raka'at 3: Al-Fatihah saos.",
        rujukan: "HR. An-Nasa'i & Nihayatuz Zain (Syekh Nawawi Al-Bantani)",
        opsiJamaah: true
    },
    {
        no: 5,
        kategori: "wajib",
        nama: "Sholat Isya'",
        rakaat: "4 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-'isyaa'i arba'a raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Isya’ empa’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Ausathul Mufashshal (At-Tin, Al-'Alaq, Al-Qadr, Al-Bayyinah). Raka'at 3–4: Al-Fatihah saos.",
        rujukan: "HR. Bukhari-Muslim & Fathul Mu'in",
        opsiJamaah: true
    },
    {
        no: 6,
        kategori: "wajib",
        nama: "Sholat Juma'at",
        rakaat: "2 Raka'at • Fardhu 'Ain (Berjamaah)",
        arabBase: "أُصَلِّي فَرْضَ الْجُمُعَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-jumu'ati rak'ataini mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Juma’at duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-A'la (oṭabâ Al-Jumu'ah). Raka'at 2: Surah Al-Ghasyiyah (oṭabâ Al-Munafiqun).",
        rujukan: "HR. Muslim & I'anatuth Thalibin",
        opsiJamaah: true,
        wajibJamaah: true
    },

    // ==========================================
    // KELOMPOK 2: SHOLAT SUNNAH (URUT KEUTAMAAN)
    // ==========================================
    {
        no: 7,
        kategori: "sunnah",
        nama: "Sholat Idul Fitri",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِعِيدِ الْفِطْرِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan li 'iidil-fithri rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah Idul Fitri duwâ’ raka’at",
        surat: "Raka'at 1 (sa’amponna 7x takbir): Surah Qaf oṭabâ Al-A'la. Raka'at 2 (sa’amponna 5x takbir): Surah Al-Qamar oṭabâ Al-Ghasyiyah.",
        rujukan: "HR. Muslim & Kifayatul Akhyar",
        opsiJamaah: true
    },
    {
        no: 8,
        kategori: "sunnah",
        nama: "Sholat Idul Adha",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِعِيدِ الْأَضْحَى رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan li 'iidil-adhhaa rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah Idul Adha duwâ’ raka’at",
        surat: "Raka'at 1 (sa’amponna 7x takbir): Surah Qaf oṭabâ Al-A'la. Raka'at 2 (sa’amponna 5x takbir): Surah Al-Qamar oṭabâ Al-Ghasyiyah.",
        rujukan: "HR. Muslim & Al-Majmu' (Imam An-Nawawi)",
        opsiJamaah: true
    },
    {
        no: 9,
        kategori: "sunnah",
        nama: "Sholat Kusuf (Gerhana Matahari)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِكُسُوفِ الشَّمْسِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan likusuufisy-syamsi rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah gerhana mata'arè duwâ’ raka’at",
        surat: "2 Raka'at (sabbhân raka'at 2x Al-Fatihah & 2x ruku'). Bacaan lirih (sirr); disunnahkan surat lanjhâng (Al-Baqarah / Ali 'Imran) oṭabâ surat seddheng.",
        rujukan: "HR. Bukhari-Muslim & Fathul Qarib",
        opsiJamaah: true
    },
    {
        no: 10,
        kategori: "sunnah",
        nama: "Sholat Khusuf (Gerhana Bulan)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِخُسُوفِ الْقَمَرِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan likhusuufil-qamari rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah gerhana bulân duwâ’ raka’at",
        surat: "2 Raka'at (sabbhân raka'at 2x Al-Fatihah & 2x ruku'). Bacaan nyaring (jahr); disunnahkan surat lanjhâng oṭabâ seddheng.",
        rujukan: "HR. Bukhari-Muslim & Minhajut Thalibin",
        opsiJamaah: true
    },
    {
        no: 11,
        kategori: "sunnah",
        nama: "Sholat Istisqa' (Minta Hujan)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةَ الْاِسْتِسْقَاءِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatal-istisqaa'i rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah Istisqa’ (nyo’on ojhân) duwâ’ raka’at",
        surat: "Kadhâddhiyân 7x takbir è raka'at 1 (maos Qaf / Al-A'la) & 5x takbir è raka'at 2 (maos Al-Qamar / Al-Ghasyiyah), lajhu 2 khutbah.",
        rujukan: "HR. Abu Dawud & Al-Muhadzdzab",
        opsiJamaah: true
    },
    {
        no: 12,
        kategori: "sunnah",
        nama: "Sholat Witir (2 Raka'at)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad Utama",
        arabBase: "أُصَلِّي سُنَّةً مِنَ الْوِتْرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan minal-witri rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Witir duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-A'la. Raka'at 2: Surah Al-Kafirun. (Èterrossaghi 1 raka'at salam).",
        rujukan: "HR. Abu Dawud, Tirmidzi & Al-Adzkar (Imam An-Nawawi)",
        opsiJamaah: true
    },
    {
        no: 13,
        kategori: "sunnah",
        nama: "Sholat Witir (1 Raka'at)",
        rakaat: "1 Raka'at • Penutup Ganjil",
        arabBase: "أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-witri rak'atan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Witir sèttong raka’at ngadhep kiblat",
        surat: "Maos Surah Al-Ikhlas, Al-Falaq, sareng An-Nas. (È separo akhir Ramadhan disunnahkan Qunut).",
        rujukan: "HR. Tirmidzi & Nihayatuz Zain",
        opsiJamaah: true
    },
    {
        no: 14,
        kategori: "sunnah",
        nama: "Sholat Sunnah Fajar (Qabliyah Sobbu)",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الصُّبْحِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatash-shubhi rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Sobbu duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun (oṭabâ Al-Insyirah). Raka'at 2: Surah Al-Ikhlas (oṭabâ Al-Fil).",
        rujukan: "HR. Muslim & I'anatuth Thalibin",
        opsiJamaah: false
    },
    {
        no: 15,
        kategori: "sunnah",
        nama: "Sholat Rawatib Qabliyah Dhuhur",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatazh-zhuhri rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Dhuhur duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim & Al-Majmu'",
        opsiJamaah: false
    },
    {
        no: 16,
        kategori: "sunnah",
        nama: "Sholat Rawatib Ba'diyah Dhuhur",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ بَعْدِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatazh-zhuhri rak'ataini ba'diyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sa’amponna Dhuhur duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim & Fathul Mu'in",
        opsiJamaah: false
    },
    {
        no: 17,
        kategori: "sunnah",
        nama: "Sholat Rawatib Qabliyah Asar",
        rakaat: "2 Raka'at • Ghairu Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْعَصْرِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-'ashri rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Asar duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Abu Dawud & Tirmidzi",
        opsiJamaah: false
    },
    {
        no: 18,
        kategori: "sunnah",
        nama: "Sholat Rawatib Qabliyah Maghrib",
        rakaat: "2 Raka'at • Ghairu Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-maghribi rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Maghrib duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Bukhari & Minhajut Thalibin",
        opsiJamaah: false
    },
    {
        no: 19,
        kategori: "sunnah",
        nama: "Sholat Rawatib Ba'diyah Maghrib",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ بَعْدِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-maghribi rak'ataini ba'diyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sa’amponna Maghrib duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Tirmidzi & Ibnu Majah",
        opsiJamaah: false
    },
    {
        no: 20,
        kategori: "sunnah",
        nama: "Sholat Rawatib Qabliyah Isya'",
        rakaat: "2 Raka'at • Ghairu Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْعِشَاءِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-'isyaa'i rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Isya’ duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim",
        opsiJamaah: false
    },
    {
        no: 21,
        kategori: "sunnah",
        nama: "Sholat Rawatib Ba'diyah Isya'",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْعِشَاءِ رَكْعَتَيْنِ بَعْدِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-'isyaa'i rak'ataini ba'diyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sa’amponna Isya’ duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim",
        opsiJamaah: false
    },
    {
        no: 22,
        kategori: "sunnah",
        nama: "Sholat Tahajud",
        rakaat: "2 Raka'at • Qiyamul Lail",
        arabBase: "أُصَلِّي سُنَّةَ التَّهَجُّدِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-tahajjudi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tahajud duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun (oṭabâ Ayat Kursi). Raka'at 2: Al-Ikhlas (oṭabâ akhir Al-Baqarah). Saè jhughân surat lanjhâng.",
        rujukan: "QS. Al-Isra': 79 & Ihya' Ulumiddin (Imam Al-Ghazali)",
        opsiJamaah: false
    },
    {
        no: 23,
        kategori: "sunnah",
        nama: "Sholat Tarawih",
        rakaat: "2 Raka'at • Bulan Ramadhan (20 Raka'at)",
        arabBase: "أُصَلِّي سُنَّةَ التَّرَاوِيحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-taraawiihi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tarawih duwâ’ raka’at ngadhep kiblat",
        surat: "Disunnahkan khatam Al-Qur'an dâlem sabulân, oṭabâ maos At-Takatsur s/d Al-Lahab è raka'at 1 & Al-Ikhlas è raka'at 2.",
        rujukan: "Nihayatuz Zain & Kifayatul Akhyar",
        opsiJamaah: true
    },
    {
        no: 24,
        kategori: "sunnah",
        nama: "Sholat Dhuha",
        rakaat: "2 Raka'at • Waktu Pagi",
        arabBase: "أُصَلِّي سُنَّةَ الضُّحَى رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatadh-dhuhaa rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Dhuha duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Asy-Syams (oṭabâ Al-Kafirun). Raka'at 2: Surah Ad-Dhuha (oṭabâ Al-Ikhlas).",
        rujukan: "Nihayatuz Zain & I'anatuth Thalibin",
        opsiJamaah: false
    },
    {
        no: 25,
        kategori: "sunnah",
        nama: "Sholat Tahiyyatul Masjid",
        rakaat: "2 Raka'at • Saat Masuk Masjid",
        arabBase: "أُصَلِّي سُنَّةَ تَحِيَّةِ الْمَسْجِدِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnata tahiyyatil-masjidi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tahiyyatul Masjid duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim & Fathul Mu'in",
        opsiJamaah: false
    },
    {
        no: 26,
        kategori: "sunnah",
        nama: "Sholat Sunnah Wudhu",
        rakaat: "2 Raka'at • Setelah Berwudhu",
        arabBase: "أُصَلِّي سُنَّةَ الْوُضُوءِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-wudhuu'i rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah wudhu duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas.",
        rujukan: "HR. Muslim & Al-Adzkar",
        opsiJamaah: false
    },
    {
        no: 27,
        kategori: "sunnah",
        nama: "Sholat Awwabin",
        rakaat: "2 Raka'at • Antara Maghrib & Isya'",
        arabBase: "أُصَلِّي سُنَّةَ الْأَوَّابِينَ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-awwaabiina rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Awwabin duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Fatihah, Al-Ikhlas 6x, Al-Falaq 1x, An-Nas 1x (oṭabâ Al-Kafirun & Al-Ikhlas).",
        rujukan: "Ihya' Ulumiddin & I'anatuth Thalibin",
        opsiJamaah: false
    },
    {
        no: 28,
        kategori: "sunnah",
        nama: "Sholat Tasbih",
        rakaat: "2 Raka'at • 300x Tasbih (4 Raka'at)",
        arabBase: "أُصَلِّي سُنَّةَ التَّسْبِيحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-tasbiihi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tasbih duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: At-Takatsur, Raka'at 2: Al-'Ashr, Raka'at 3: Al-Kafirun, Raka'at 4: Al-Ikhlas (+ 75x tasbih sabbhân raka'at).",
        rujukan: "HR. Abu Dawud & Al-Adzkar (Imam An-Nawawi)",
        opsiJamaah: false
    },
    {
        no: 29,
        kategori: "sunnah",
        nama: "Sholat Istikharah",
        rakaat: "2 Raka'at • Mohon Petunjuk Pilihan",
        arabBase: "أُصَلِّي سُنَّةَ الْاِسْتِخَارَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-istikhaarati rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Istikharah duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas. Sa’amponna salam maos Doa Istikharah.",
        rujukan: "HR. Bukhari & Al-Adzkar",
        opsiJamaah: false
    },
    {
        no: 30,
        kategori: "sunnah",
        nama: "Sholat Hajat",
        rakaat: "2 Raka'at • Mohon Terkabul Hajat",
        arabBase: "أُصَلِّي سُنَّةَ الْحَاجَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-haajati rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Hajat duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun (oṭabâ Ayat Kursi 3x). Raka'at 2: Surah Al-Ikhlas (oṭabâ Al-Ikhlas, Al-Falaq, An-Nas).",
        rujukan: "Ihya' Ulumiddin & Nihayatuz Zain",
        opsiJamaah: false
    },
    {
        no: 31,
        kategori: "sunnah",
        nama: "Sholat Taubat",
        rakaat: "2 Raka'at • Mohon Ampunan Dosa",
        arabBase: "أُصَلِّي سُنَّةَ التَّوْبَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-taubati rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Taubat duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas. Lajhu maos Sayyidul Istighfar.",
        rujukan: "HR. Abu Dawud, Tirmidzi & I'anatuth Thalibin",
        opsiJamaah: false
    },
    {
        no: 32,
        kategori: "sunnah",
        nama: "Sholat Sunnah Safar",
        rakaat: "2 Raka'at • Sebelum / Sesudah Bepergian",
        arabBase: "أُصَلِّي سُنَّةَ السَّفَرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatas-safari rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Safar duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun (oṭabâ Al-Falaq). Raka'at 2: Surah Al-Ikhlas (oṭabâ An-Nas).",
        rujukan: "Al-Adzkar (Imam An-Nawawi)",
        opsiJamaah: false
    },
    {
        no: 33,
        kategori: "sunnah",
        nama: "Sholat Sunnah Ihram & Thawaf",
        rakaat: "2 Raka'at • Ibadah Haji / Umrah",
        arabBase: "أُصَلِّي سُنَّةَ الطَّوَافِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnath-thawaafi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Thawaf duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Surah Al-Kafirun. Raka'at 2: Surah Al-Ikhlas (è pengkèr Maqam Ibrahim).",
        rujukan: "HR. Muslim & Al-Idhah fi Manasikil Hajj",
        opsiJamaah: false
    },
    {
        no: 34,
        kategori: "sunnah",
        nama: "Sholat Sunnah Mutlak (Lidaf'il Bala)",
        rakaat: "4 Raka'at (2x Salam) • Tolak Bala / Rebbhu Wekasan",
        arabBase: "أُصَلِّي سُنَّةً رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah (mutlak) duwâ’ raka’at ngadhep kiblat (kalabân neyat è até nyo’on kaslametân dâri bhâbhâjâ)",
        surat: "Èlakonè 4 raka'at kalabân 2x salam: Raka'at 1–2 (salam), lajhu ngadhek polè neyat 2 raka'at ka'angghuy Raka'at 3–4 (salam). Sabbhân raka'at (1 s/d 4) maos Al-Fatihah, Al-Kautsar 17x, Al-Ikhlas 5x, Al-Falaq 1x, An-Nas 1x.",
        rujukan: "Kitab Kanzun Najah was Surur (bi tasliimataini) & Amaliyah KH. Maimoen Zubair (Sarang)",
        opsiJamaah: false
    }
];

// ==========================================
// 1. PEMUTAR AUDIO UCAPAN NIAT (MP3 LOKAL -> FALLBACK TTS PERANGKAT)
// ==========================================
function hentikanAudioNiat() {
    if (pemutarAudioNiat) {
        try {
            pemutarAudioNiat.pause();
            pemutarAudioNiat.currentTime = 0;
        } catch (e) {}
    }
    if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (window.Android9Naga && typeof window.Android9Naga.stopPengumuman === 'function') {
        try { window.Android9Naga.stopPengumuman(); } catch (e) {}
    }
    if (typeof stopPengumuman9Naga === 'function') {
        try { stopPengumuman9Naga(); } catch (e) {}
    }

    if (tombolAudioAktif) {
        tombolAudioAktif.innerHTML = '🔊 Dengarkan';
        tombolAudioAktif.classList.remove('btn-danger', 'text-white');
        tombolAudioAktif.classList.add('btn-outline-success');
        tombolAudioAktif = null;
    }
}

function putarAudioNiat(noUrut, modePosisi, teksArab, teksLatin, btnEl) {
    if (tombolAudioAktif === btnEl) {
        hentikanAudioNiat();
        return;
    }

    hentikanAudioNiat();

    if (typeof stopAudioSholawat === 'function') stopAudioSholawat();
    if (typeof stopPengumuman9Naga === 'function') stopPengumuman9Naga();

    if (btnEl) {
        tombolAudioAktif = btnEl;
        btnEl.innerHTML = '⏹️ Ambu';
        btnEl.classList.remove('btn-outline-success');
        btnEl.classList.add('btn-danger', 'text-white');
    }

    const petaFileMp3 = {
        '1-munfarid':  '1-sobbu-munfarid.mp3',
        '1-makmum':    '1-sobbu-makmum.mp3',
        '1-imam':      '1-sobbu-imam.mp3',
        '2-munfarid':  '2-dhuhur-munfarid.mp3',
        '2-makmum':    '2-dhuhur-makmum.mp3',
        '2-imam':      '2-dhuhur-imam.mp3',
        '3-munfarid':  '3-asar-munfarid.mp3',
        '3-makmum':    '3-asar-makmum.mp3',
        '3-imam':      '3-asar-imam.mp3',
        '4-munfarid':  '4-maghrib-munfarid.mp3',
        '4-makmum':    '4-maghrib-makmum.mp3',
        '4-imam':      '4-maghrib-imam.mp3',
        '5-munfarid':  '5-isya-munfarid.mp3',
        '5-makmum':    '5-isya-makmum.mp3',
        '5-imam':      '5-isya-imam.mp3',
        '6-makmum':    '6-jumat-makmum.mp3',
        '6-imam':      '6-jumat-imam.mp3',
        '7-munfarid':  '7-idul-fitri-munfarid.mp3',
        '7-makmum':    '7-idul-fitri-makmum.mp3',
        '7-imam':      '7-idul-fitri-imam.mp3',
        '8-munfarid':  '8-idul-adha-munfarid.mp3',
        '8-makmum':    '8-idul-adha-makmum.mp3',
        '8-imam':      '8-idul-adha-imam.mp3',
        '9-munfarid':  '9-kusuf-munfarid.mp3',
        '9-makmum':    '9-kusuf-makmum.mp3',
        '9-imam':      '9-kusuf-imam.mp3',
        '10-munfarid': '10-khusuf-munfarid.mp3',
        '10-makmum':   '10-khusuf-makmum.mp3',
        '10-imam':     '10-khusuf-imam.mp3',
        '11-munfarid': '11-istisqa-munfarid.mp3',
        '11-makmum':   '11-istisqa-makmum.mp3',
        '11-imam':     '11-istisqa-imam.mp3',
        '12-munfarid': '12-witir2-munfarid.mp3',
        '12-makmum':   '12-witir2-makmum.mp3',
        '12-imam':     '12-witir2-imam.mp3',
        '13-munfarid': '13-witir1-munfarid.mp3',
        '13-makmum':   '13-witir1-makmum.mp3',
        '13-imam':     '13-witir1-imam.mp3',
        '14-munfarid': '14-qabliyah-sobbu.mp3',
        '15-munfarid': '15-qabliyah-dhuhur.mp3',
        '16-munfarid': '16-badiyah-dhuhur.mp3',
        '17-munfarid': '17-qabliyah-asar.mp3',
        '18-munfarid': '18-qabliyah-maghrib.mp3',
        '19-munfarid': '19-badiyah-maghrib.mp3',
        '20-munfarid': '20-qabliyah-isya.mp3',
        '21-munfarid': '21-badiyah-isya.mp3',
        '22-munfarid': '22-tahajud.mp3',
        '23-munfarid': '23-tarawih-munfarid.mp3',
        '23-makmum':   '23-tarawih-makmum.mp3',
        '23-imam':     '23-tarawih-imam.mp3',
        '24-munfarid': '24-dhuha.mp3',
        '25-munfarid': '25-tahiyyatul-masjid.mp3',
        '26-munfarid': '26-sunnah-wudhu.mp3',
        '27-munfarid': '27-awwabin.mp3',
        '28-munfarid': '28-tasbih.mp3',
        '29-munfarid': '29-istikharah.mp3',
        '30-munfarid': '30-hajat.mp3',
        '31-munfarid': '31-taubat.mp3',
        '32-munfarid': '32-safar.mp3',
        '33-munfarid': '33-thawaf.mp3',
        '34-munfarid': '34-mutlak.mp3'
    };

    const kunciFile = `${noUrut}-${modePosisi}`;
    const namaFile  = petaFileMp3[kunciFile];

    if (namaFile) {
        pemutarAudioNiat = new Audio(`./audio/${namaFile}`);
        pemutarAudioNiat.onended = () => hentikanAudioNiat();
        pemutarAudioNiat.onerror = () => {
            jalankanFallbackTtsLokal(teksArab, teksLatin, btnEl);
        };
        pemutarAudioNiat.play().catch(() => {
            jalankanFallbackTtsLokal(teksArab, teksLatin, btnEl);
        });
    } else {
        jalankanFallbackTtsLokal(teksArab, teksLatin, btnEl);
    }
}

function jalankanFallbackTtsLokal(teksArab, teksLatin, btnEl) {
    if ('speechSynthesis' in window) {
        const daftarSuara  = window.speechSynthesis.getVoices();
        const suaraArab    = daftarSuara.find(v => v.lang && v.lang.toLowerCase().startsWith('ar'));
        const adaSuaraArab = Boolean(suaraArab);

        const ucapan  = new SpeechSynthesisUtterance(adaSuaraArab ? teksArab : teksLatin);
        ucapan.lang   = adaSuaraArab ? suaraArab.lang : 'id-ID';
        ucapan.rate   = 0.85;
        ucapan.pitch  = 1.0;
        ucapan.volume = 1.0;
        if (suaraArab) ucapan.voice = suaraArab;

        let sudahMulai = false;
        ucapan.onstart = () => { sudahMulai = true; };
        ucapan.onend   = () => hentikanAudioNiat();
        ucapan.onerror = () => jalankanFallbackNativeAndroid(teksLatin);

        window.speechSynthesis.speak(ucapan);

        setTimeout(() => {
            if (!sudahMulai && tombolAudioAktif === btnEl && !window.speechSynthesis.speaking) {
                jalankanFallbackNativeAndroid(teksLatin);
            }
        }, 600);
        return;
    }

    jalankanFallbackNativeAndroid(teksLatin);
}

function jalankanFallbackNativeAndroid(teksLatin) {
    const teksBaca = String(teksLatin || '')
        .replace(/aa/gi, 'a')
        .replace(/ii/gi, 'i')
        .replace(/uu/gi, 'u')
        .replace(/dh/gi, 'd')
        .replace(/zh/gi, 'z')
        .replace(/sh/gi, 's')
        .replace(/ts/gi, 's')
        .replace(/kh/gi, 'k')
        .replace(/['’]/g, '');

    if (window.Android9Naga && typeof window.Android9Naga.putarPengumuman === 'function') {
        window.Android9Naga.putarPengumuman(teksBaca, 90);
        setTimeout(() => hentikanAudioNiat(), Math.max(3500, teksBaca.length * 85));
    } else if (typeof putarPengumuman9Naga === 'function') {
        putarPengumuman9Naga(teksBaca, 90);
        setTimeout(() => hentikanAudioNiat(), Math.max(3500, teksBaca.length * 85));
    } else {
        hentikanAudioNiat();
    }
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}

// ==========================================
// 2. RENDER MODAL & TAB KONTROL LENGKAP
// ==========================================
function bukaModalPanduanSholat() {
    renderKontenSholat('');

    const modalEl = document.getElementById('modalPanduanSholat');
    if (!modalPanduanSholatBS && modalEl) {
        modalPanduanSholatBS = new bootstrap.Modal(modalEl);
        modalEl.addEventListener('hidden.bs.modal', hentikanAudioNiat);
    }
    if (modalPanduanSholatBS) modalPanduanSholatBS.show();
}

function ubahPosisiNiat(posisi) {
    hentikanAudioNiat();
    posisiNiatAktif = posisi;
    const kataCari = document.getElementById('input-cari-sholat')?.value || '';
    renderKontenSholat(kataCari);
}

function ubahFilterKategori(kategori) {
    hentikanAudioNiat();
    filterKategoriAktif = kategori;
    const kataCari = document.getElementById('input-cari-sholat')?.value || '';
    renderKontenSholat(kataCari);
}

function saringTabelSholat(kataKunci) {
    renderKontenSholat(kataKunci);
}

function hapusPencarianSholat() {
    const inputEl = document.getElementById('input-cari-sholat');
    if (inputEl) {
        inputEl.value = '';
        inputEl.focus();
    }
    renderKontenSholat('');
}

function renderKontenSholat(filterTeks) {
    const wadah = document.getElementById('isi-panduan-sholat');
    if (!wadah) return;

    const teksAsli = String(filterTeks || '');
    const teksAmanAttr = teksAsli.replace(/"/g, '&quot;');
    const q = teksAsli.toLowerCase().trim();

    const dataTampil = DAFTAR_SHOLAT.filter(item => {
        const cocokKategori = (filterKategoriAktif === 'semua') || (item.kategori === filterKategoriAktif);
        const cocokTeks =
            item.nama.toLowerCase().includes(q) ||
            item.latinBase.toLowerCase().includes(q) ||
            item.rakaat.toLowerCase().includes(q) ||
            (item.surat && item.surat.toLowerCase().includes(q)) ||
            (item.rujukan && item.rujukan.toLowerCase().includes(q));
        return cocokKategori && cocokTeks;
    });

    const barisTabel = dataTampil.map(item => {
        let mode = item.opsiJamaah ? posisiNiatAktif : 'munfarid';
        if (item.wajibJamaah && mode === 'munfarid') mode = 'makmum';

        let tmbArab  = mode === 'makmum' ? " مَأْمُومًا لِلَّهِ تَعَالَى" : (mode === 'imam' ? " إِمَامًا لِلَّهِ تَعَالَى" : " لِلَّهِ تَعَالَى");
        let tmbLatin = mode === 'makmum' ? " ma'muuman lillaahi ta'aalaa." : (mode === 'imam' ? " imaaman lillaahi ta'aalaa." : " lillaahi ta'aalaa.");
        let tmbArti  = mode === 'makmum' ? " dhâddhi ma’mum karana Allah Ta’ala." : (mode === 'imam' ? " dhâddhi imam karana Allah Ta’ala." : " karana Allah Ta’ala.");

        const teksArabPenuh  = `${item.arabBase}${tmbArab}`;
        const teksLatinPenuh = `${item.latinBase}${tmbLatin}`;
        const teksArabAman   = teksArabPenuh.replace(/'/g, "\\'");
        const teksLatinAman  = teksLatinPenuh.replace(/'/g, "\\'");

        const isWajib = (item.kategori === 'wajib');
        const bgBaris = isWajib ? 'style="background-color: #f0fdfa;"' : '';
        const lencana = isWajib
            ? `<span class="badge bg-toska mt-1" style="font-size: 9px;">Wajib</span>`
            : `<span class="badge bg-secondary bg-opacity-25 text-dark mt-1" style="font-size: 9px;">Sunnah</span>`;

        const infoPosisi = item.opsiJamaah
            ? `<span class="badge bg-warning text-dark mt-1 ms-1" style="font-size: 9px;">${mode === 'makmum' ? "Ma'mum" : (mode === 'imam' ? "Imam" : "Dhibi'")}</span>`
            : '';

        const blokSurat = item.surat
            ? `<div class="mt-2 p-2 rounded bg-white border-start border-3 border-info" style="font-size: 10.5px;">` +
                `<strong class="text-toska d-block">📖 Sorat Tiap Raka'at:</strong>` +
                `<span class="text-dark d-block">${item.surat}</span>` +
                `${item.rujukan ? `<small class="text-muted fst-italic d-block mt-1">📚 Rujukan: ${item.rujukan}</small>` : ''}` +
              `</div>`
            : '';
        let blokQunut = '';
        if (item.qunut) {
            const isImam     = (mode === 'imam');
            const arabQunut  = isImam ? item.qunut.arabImam : item.qunut.arabMunfarid;
            const latinQunut = isImam ? item.qunut.latinImam : item.qunut.latinMunfarid;
            const labelQunut = isImam ? "🤲 Doa Qunut Sobbu (Lafaz Imam — Jamak)" : "🤲 Doa Qunut Sobbu (Sunnah Ab'adh)";

            blokQunut =
                `<div class="mt-2 p-2 rounded bg-white border-start border-3 border-success" style="font-size: 10.5px;">` +
                    `<strong class="text-toska d-block mb-1">${labelQunut}:</strong>` +
                    `<div class="p-2 mb-1 rounded bg-light border text-end teks-arab-kalender" dir="rtl" style="font-size: 17px; line-height: 1.9; color: #0f172a;">` +
                        `${arabQunut}` +
                    `</div>` +
                    `<div class="fst-italic text-dark mb-1" style="font-size: 10.5px;">${latinQunut}</div>` +
                    `<div class="text-secondary">${item.qunut.arti}</div>` +
                `</div>`;
        }

        return `<tr ${bgBaris}>` +
            `<td class="text-center fw-bold text-toska align-top pt-2" style="width: 34px;">${item.no}</td>` +
            `<td class="align-top pt-2" style="width: 34%;">` +
                `<strong class="d-block text-dark lh-sm">${item.nama}</strong>` +
                `<small class="text-muted d-block mt-1" style="font-size: 10px;">${item.rakaat}</small>` +
                `${lencana}${infoPosisi}` +
            `</td>` +
            `<td class="align-top pt-2">` +
                `<div class="d-flex justify-content-end mb-1">` +
                    `<button type="button" onclick="putarAudioNiat(${item.no}, '${mode}', '${teksArabAman}', '${teksLatinAman}', this)" class="btn btn-outline-success btn-sm py-0 px-2 fw-semibold" style="font-size: 10.5px;">` +
                        `🔊 Dengarkan` +
                    `</button>` +
                `</div>` +
                `<div class="p-2 mb-1 rounded bg-light border text-end teks-arab-kalender" dir="rtl" style="font-size: 17.5px; line-height: 1.85; color: #0f172a;">` +
                    `${teksArabPenuh}` +
                `</div>` +
                `<div class="fst-italic text-dark mb-1" style="font-size: 11px;">${teksLatinPenuh}</div>` +
                `<div class="text-secondary" style="font-size: 10.5px;">${item.artiBase}${tmbArti}</div>` +
                `${blokSurat}` +
                `${blokQunut}` +
            `</td>` +

        `</tr>`;
    }).join('');

    // Jika sedang mengetik di kotak pencarian, cukup perbarui isi tbody tanpa mereset fokus input
    const tbodyExist = document.getElementById('tbody-daftar-sholat');
    if (tbodyExist && document.activeElement?.id === 'input-cari-sholat') {
        tbodyExist.innerHTML = barisTabel || `<tr><td colspan="3" class="text-center text-muted py-4">Sholat sè èsarè ta’ ètemmo.</td></tr>`;
        return;
    }

    // Bangun daftar pilihan dropdown (<datalist>) dari seluruh nama sholat
    const opsiDatalist = DAFTAR_SHOLAT.map(item =>
        `<option value="${item.nama}">${item.rakaat}</option>`
    ).join('');

    wadah.innerHTML =
        `<div class="m-0 p-3">` +
            `<div class="input-group input-group-sm mb-2">` +
                `<input type="text" id="input-cari-sholat" list="list-pilihan-sholat" value="${teksAmanAttr}" oninput="saringTabelSholat(this.value)" onchange="saringTabelSholat(this.value)" class="form-control" placeholder="🔍 Ketik oṭabâ pèlè daftar sholat...">` +
                `${teksAsli ? `<button type="button" onclick="hapusPencarianSholat()" class="btn btn-outline-secondary fw-bold" title="Hapus pencarian">✕</button>` : ''}` +
            `</div>` +
            `<datalist id="list-pilihan-sholat">${opsiDatalist}</datalist>` +
            `<div class="d-flex gap-1 mb-1">` +
                `<div class="btn-group btn-group-sm flex-fill" role="group">` +
                    `<button type="button" onclick="ubahFilterKategori('semua')" class="btn ${filterKategoriAktif === 'semua' ? 'btn-toska fw-bold' : 'btn-outline-secondary'}" style="font-size: 10.5px;">Semua</button>` +
                    `<button type="button" onclick="ubahFilterKategori('wajib')" class="btn ${filterKategoriAktif === 'wajib' ? 'btn-toska fw-bold' : 'btn-outline-secondary'}" style="font-size: 10.5px;">Wajib</button>` +
                    `<button type="button" onclick="ubahFilterKategori('sunnah')" class="btn ${filterKategoriAktif === 'sunnah' ? 'btn-toska fw-bold' : 'btn-outline-secondary'}" style="font-size: 10.5px;">Sunnah</button>` +
                `</div>` +
                `<div class="btn-group btn-group-sm flex-fill" role="group">` +
                    `<button type="button" onclick="ubahPosisiNiat('munfarid')" class="btn ${posisiNiatAktif === 'munfarid' ? 'btn-toska fw-bold' : 'btn-outline-secondary'}" style="font-size: 10.5px;">Dhibi'</button>` +
                    `<button type="button" onclick="ubahPosisiNiat('makmum')" class="btn ${posisiNiatAktif === 'makmum' ? 'btn-toska fw-bold' : 'btn-outline-secondary'}" style="font-size: 10.5px;">Ma'mum</button>` +
                    `<button type="button" onclick="ubahPosisiNiat('imam')" class="btn ${posisiNiatAktif === 'imam' ? 'btn-toska fw-bold' : 'btn-outline-secondary'}" style="font-size: 10.5px;">Imam</button>` +
                `</div>` +
            `</div>` +
        `</div>` +
        `<div class="table-responsive">` +
            `<table class="table table-sm table-bordered align-middle mb-0 small">` +
                `<thead class="bg-toska text-white text-center">` +
                    `<tr>` +
                        `<th style="width: 34px;">No</th>` +
                        `<th style="width: 34%;">Nama</th>` +
                        `<th>Niat &amp; Bacaan Surat</th>` +
                    `</tr>` +
                `</thead>` +
                `<tbody id="tbody-daftar-sholat">` +
                    `${barisTabel || '<tr><td colspan="3" class="text-center text-muted py-4">Sholat sè èsarè ta’ ètemmo.</td></tr>'}` +
                `</tbody>` +
            `</table>` +
        `</div>`;
}
