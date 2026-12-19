// panduan-sholat.js - Panduan Ibadah Lengkap Ahlus Sunnah wal Jama'ah (Madzhab Syafi'i)
// Tab 1: Adzan & Iqamah | Tab 2: Wudhu & Tayammum | Tab 3: Niat & Wirid | Tab 4: Bacaan Sholat

let modalPanduanSholatBS = null;
let tabPanduanAktif = 'niat'; // 'adzan' | 'wudhu' | 'niat' | 'bacaan'
let posisiNiatAktif = 'munfarid'; // 'munfarid' | 'makmum' | 'imam'
let filterKategoriAktif = 'semua'; // 'semua' | 'wajib' | 'sunnah'
let tombolAudioAktif = null;
let pemutarAudioNiat = new Audio();

// ==========================================
// DATA TAB 1: ADZAN, JAWABAN ADZAN & IQAMAH
// ==========================================
const DATA_ADZAN_IQAMAH = [
    {
        judul: "1. Lafaz Adzan & Jawabannya (Muadzin & Pendengar)",
        ket: "Sabbhân muadzin ngoca’aghi lafaz adzan, orèng sè mèyarsa disunnahkan ajâwâb akadhi lafaz muadzin kajhâbhâ è bâgiyân Hayya 'alash-shalah / 'alal-falah sareng Tatswib Sobbu.",
        baris: [
            {
                muadzinArab: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ (٢×)",
                muadzinLatin: "Allaahu Akbar, Allaahu Akbar (2x)",
                jawabArab: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ",
                jawabLatin: "Allaahu Akbar, Allaahu Akbar",
                arti: "Allah Maha Rajâ, Allah Maha Rajâ."
            },
            {
                muadzinArab: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ (٢×)",
                muadzinLatin: "Asyhadu allaa ilaaha illallaah (2x)",
                jawabArab: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ",
                jawabLatin: "Asyhadu allaa ilaaha illallaah",
                arti: "Kaulâ anyaksè’è jhâ’ tadâ’ Pangèran kajhâbhâ Allah."
            },
            {
                muadzinArab: "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ (٢×)",
                muadzinLatin: "Asyhadu anna Muhammadar-rasuulullaah (2x)",
                jawabArab: "أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ",
                jawabLatin: "Asyhadu anna Muhammadar-rasuulullaah",
                arti: "Kaulâ anyaksè’è jhâ’ Kanjeng Nabi Muhammad panèka otosanna Allah."
            },
            {
                muadzinArab: "حَيَّ عَلَى الصَّلَاةِ (٢×)",
                muadzinLatin: "Hayya 'alash-shalaah (2x)",
                jawabArab: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيمِ",
                jawabLatin: "Laa haula wa laa quwwata illaa billaahil-'aliyyil-'azhiim",
                arti: "Tadâ’ dhâjâ sareng kakowadhân kajhâbhâ kalabân pètodhu Allah Sè Maha Tèngghi tor Maha Aghung."
            },
            {
                muadzinArab: "حَيَّ عَلَى الْفَلَاحِ (٢×)",
                muadzinLatin: "Hayya 'alal-falaah (2x)",
                jawabArab: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيمِ",
                jawabLatin: "Laa haula wa laa quwwata illaa billaahil-'aliyyil-'azhiim",
                arti: "Tadâ’ dhâjâ sareng kakowadhân kajhâbhâ kalabân pètodhu Allah Sè Maha Tèngghi tor Maha Aghung."
            },
            {
                muadzinArab: "اَلصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ (٢×) — Khusus Adzan Sobbu",
                muadzinLatin: "Ash-shalaatu khairum-minan-nauum (2x)",
                jawabArab: "صَدَقْتَ وَبَرَرْتَ وَأَنَا عَلَى ذَلِكَ مِنَ الشَّاهِدِينَ",
                jawabLatin: "Shadaqta wa bararta wa anaa 'alaa dzaalika minasy-syaahidiin",
                arti: "Panjhennengngan lerres tor bhâghus, sareng kaulâ tamaso’ orèng sè anyaksè’è hal ka’dinto."
            },
            {
                muadzinArab: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ — لَا إِلَهَ إِلَّا اللهُ",
                muadzinLatin: "Allaahu Akbar, Allaahu Akbar — Laa ilaaha illallaah",
                jawabArab: "اللهُ أَكْبَرُ، اللهُ أَكْبَرُ — لَا إِلَهَ إِلَّا اللهُ",
                jawabLatin: "Allaahu Akbar, Allaahu Akbar — Laa ilaaha illallaah",
                arti: "Allah Maha Rajâ — Tadâ’ Pangèran kajhâbhâ Allah."
            }
        ]
    },
    {
        judul: "2. Doa Sa'amponna Adzan",
        arab: "اَللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ سَيِّدَنَا مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ، إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ",
        latin: "Allaahumma rabba haadzihid-da'watit-taammah, wash-shalaatil-qaa'imah, aati sayyidanaa Muhammadanil-wasiilata wal-fadhiilah, wab'atshu maqaamam-mahmuudanilladzii wa'adtah, innaka laa tukhliful-mii'aad.",
        arti: "Duh Allah, Pangèran sè ngaghungè serroan sè samporna ka’dinto sareng sholat sè bhâkal èjhâlânaghi, parèngè dâ’ Kanjeng Nabi Muhammad pangkat wasilah sareng kautama’an, tor bangkitaghi Salèrana è kennengngan sè èpojhi akadhi sè ampon Panjhennengngan jhânjhiyaghi."
    },
    {
        judul: "3. Lafaz Iqamah & Jawabannya",
        arab: "قَدْ قَامَتِ الصَّلَاةُ (٢×) ➔ Jawab: أَقَامَهَا اللهُ وَأَدَامَهَا مَا دَامَتِ السَّمَاوَاتُ وَالْأَرْضُ",
        latin: "Qad qaamatish-shalaah (2x) ➔ Jawab: Aqaamahallaahu wa adaamahaa maa daamatis-samaawaatu wal-ardh.",
        arti: "Moga Allah majhâgâ sholat ka’dinto tor malanggheng salanjhânga langngè’ sareng bhumè ghi’ bâdâ."
    }
];

// ==========================================
// DATA TAB 2: WUDHU LENGKAP (DOA TIAP ANGGOTA) & TAYAMMUM
// ==========================================
const DATA_WUDHU_TAYAMMUM = [
    {
        judul: "1. Ngobâssè Duwâ' Tapak Tanang (Sunnah Awal)",
        ket: "Sabellunna wudhu disunnahkan maos Basmalah sareng ngobâssè duwâ’ tapak tanang 3x.",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ، اَللَّهُمَّ احْفَظْ يَدَيَّ مِنْ مَعَاصِيكَ كُلِّهَا",
        latin: "Bismillaahir-rahmaanir-rahiim. Allaahummahfazh yadayya min ma'aashiika kullihaa.",
        arti: "Kalabân nyebbhut asma Allah Sè Maha Bellâs tor Maha Asè. Duh Allah, jâgâ duwâ’ tanang kaulâ dâri sakabbhina kalakowan maksiat dâ’ Panjhennengngan."
    },
    {
        judul: "2. Akèmor / Madhmadhah (Sunnah 3x)",
        ket: "Ngobâssè dhâlemma colo’ kantos bhersè.",
        arab: "اَللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
        latin: "Allaahumma a'innii 'alaa dzikrika wa syukrika wa husni 'ibaadatik.",
        arti: "Duh Allah, tolong kaulâ ka’angghuy terros ènga’ (dzikir), asyokkor, tor mabâghus ibadah dâ’ Panjhennengngan."
    },
    {
        judul: "3. Nyèrot Aèng ka Èlong / Istinsyaq (Sunnah 3x)",
        ket: "Nyèrot aèng sakonè’ ka èlong lajhu makalowar polè (Istintsar).",
        arab: "اَللَّهُمَّ أَرِحْنِي رَائِحَةَ الْجَنَّةِ وَلَا تُرِحْنِي رَائِحَةَ النَّارِ",
        latin: "Allaahumma arihnii raa'ihatal-jannati wa laa turihnii raa'ihatan-naar.",
        arti: "Duh Allah, parèngè kaulâ ngambhu ro’omma sowarghâ tor jhâ’ parèngè kaulâ ngambhu bâuwa apuy naraka."
    },
    {
        judul: "4. Neyat Wudhu & Ngobâssè Mowa (Rukun ka-1 & ka-2 • 3x)",
        ket: "Neyat è dâlem até abhâreng kalabân aèng sè kapèng sèttong nyèddhing mowa (tombuna obu’ kantos bâbâna jânggu’, kopèng kanan kantos kacèr).",
        arab: "نَوَيْتُ الْوُضُوءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلَّهِ تَعَالَى<br><br>اَللَّهُمَّ بَيِّضْ وَجْهِي يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ",
        latin: "Nawaitul-wudhuu'a liraf'il-hadatsil-ashghari fardhan lillaahi ta'aalaa.<br><br>Doa Mowa: Allaahumma bayyidh wajhii yauma tabyadhdhu wujuuhuw-wa taswaddu wujuuh.",
        arti: "Kaulâ neyat wudhu ka’angghuy ngèlangaghi hadats kènè’ fardhu karana Allah Ta’ala. (Duh Allah, pèpotè mowa kaulâ è arè Kiamat nalèka bâdâ mowa sè potè bân bâdâ mowa sè celleng)."
    },
    {
        judul: "5. Ngobâssè Tanang Kanan Kantos Sèko' (Rukun ka-3 • 3x)",
        ket: "Wajib ngobâssè molaè ujung ghârigghi’ kantos lèbât sèko’ kanan 3x.",
        arab: "اَللَّهُمَّ أَعْطِنِي كِتَابِي بِيَمِينِي وَحَاسِبْنِي حِسَابًا يَسِيرًا",
        latin: "Allaahumma a'thinii kitaabii biyamiinii wa haasibnii hisaaban yasiiraa.",
        arti: "Duh Allah, parèngaghi kitab cathedhân amal kaulâ kalabân tanang kanan kaulâ, tor hisab kaulâ kalabân hisab sè ghâmpang."
    },
    {
        judul: "6. Ngobâssè Tanang Kacèr Kantos Sèko' (Rukun ka-3 • 3x)",
        ket: "Wajib ngobâssè molaè ujung ghârigghi’ kantos lèbât sèko’ kacèr 3x.",
        arab: "اَللَّهُمَّ لَا تُعْطِنِي كِتَابِي بِشِمَالِي وَلَا مِنْ وَرَاءِ ظَهْرِي",
        latin: "Allaahumma laa tu'thinii kitaabii bisyimaalii wa laa min waraa'i zhahrii.",
        arti: "Duh Allah, jhâ’ parèngaghi kitab cathedhân amal kaulâ kalabân tanang kacèr kaulâ oṭabâ dâri budhina tenggheng kaulâ."
    },
    {
        judul: "7. Ngosap Sabâgiyân Cèthak (Rukun ka-4 • 3x)",
        ket: "Ngosap kulè’ oṭabâ obu’ è bâtes cèthak kalabân tanang sè bhâsa.",
        arab: "اَللَّهُمَّ حَرِّمْ شَعْرِي وَبَشَرِي عَلَى النَّارِ وَأَظِلَّنِي تَحْتَ ظِلِّ عَرْشِكَ يَوْمَ لَا ظِلَّ إِلَّا ظِلُّكَ",
        latin: "Allaahumma harrim sya'rii wa basyarii 'alan-naari wa azhillanii tahta zhilli 'arsyika yauma laa zhilla illaa zhilluk.",
        arti: "Duh Allah, haramaghi obu’ sareng kulè’ kaulâ dâri apuy naraka, tor ayomè kaulâ è bâbâna ayomanna 'Arsy Panjhennengngan è arè sè tadâ’ ayoman kajhâbhâ ayoman Panjhennengngan."
    },
    {
        judul: "8. Ngosap Duwâ' Kopèng (Sunnah 3x)",
        ket: "Ngosap bâgiyân dâlem sareng lowar duwâ’ kopèng kalabân aèng anyar.",
        arab: "اَللَّهُمَّ اجْعَلْنِي مِنَ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ",
        latin: "Allaahummaj'alnii minalladziina yastami'uunal-qaula fayattabi'uuna ahsanah.",
        arti: "Duh Allah, dhâddhiyâghi kaulâ tamaso’ orèng sè mèyarsa’aghi dhâbu lajhu noro’è sè palèng saè."
    },
    {
        judul: "9. Ngobâssè Soko Kanan & Kacèr Kantos Mata Soko (Rukun ka-5 • 3x)",
        ket: "Ngobâssè soko kanan 3x lajhu soko kacèr 3x kantos lèbât mata soko, sambi nyela-nyela ghârigghi’ soko.",
        arab: "اَللَّهُمَّ ثَبِّتْ قَدَمَيَّ عَلَى الصِّرَاطِ يَوْمَ تَزِلُّ فِيهِ الْأَقْدَامُ<br><br>اَللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ تَزِلَّ قَدَمِي عَنِ الصِّرَاطِ فِي النَّارِ",
        latin: "Soko Kanan: Allaahumma tsabbit qadamayya 'alash-shiraathi yauma tazillu fiihil-aqdaam.<br><br>Soko Kacèr: Allaahumma innii a'uudzu bika an tazilla qadamii 'anish-shiraathi fin-naar.",
        arti: "Soko Kanan: Duh Allah, teteppaghi duwâ’ soko kaulâ è attas tèthèyan Shirathal Mustaqim. Soko Kacèr: Duh Allah, kaulâ nyalèndhung dâ’ Panjhennengngan sopajâ soko kaulâ ta’ kaplèset dâri tèthèyan ka dâlem naraka."
    },
    {
        judul: "10. Doa Sa'amponna Wudhu (Ngadhep Kiblat)",
        ket: "Èmaos sa’amponna wudhu kalabân ngadhep kiblat sareng ngangkat duwâ’ tanang. Rujukan: HR. Muslim, Tirmidzi & Kitab Al-Adzkar.",
        arab: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اَللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ، وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ",
        latin: "Asyhadu allaa ilaaha illallaahu wahdahuu laa syariikalah, wa asyhadu anna Muhammadan 'abduhuu wa rasuuluh. Allaahummaj'alnii minat-tawwaabiina waj'alnii minal-mutathahhiriin, waj'alnii min 'ibaadikash-shaalihiin.",
        arti: "Kaulâ anyaksè’è tadâ’ Pangèran kajhâbhâ Allah Sèttong, tor Kanjeng Nabi Muhammad panèka abdhi sareng otosanna Allah. Duh Allah, dhâddhiyâghi kaulâ tamaso’ orèng sè atobat, orèng sè asoccè, sareng abdhi Panjhennengngan sè shalih."
    },
    {
        judul: "11. Rèngkesan 6 Rukun Wudhu & 4 Perkawis Sè Mabâttalaghi",
        ket: "Rukun ka-6 èngghi panèka Tartib (ngalakonè kalabân orotan sè lerres dâri neyat/mowa kantos soko).",
        poin: [
            "🏛️ 6 Rukun Wudhu: (1) Neyat, (2) Ngobâssè mowa, (3) Ngobâssè duwâ’ tanang kantos sèko’, (4) Ngosap sabâgiyân cèthak, (5) Ngobâssè duwâ’ soko kantos mata soko, (6) Tartib.",
            "⚠️ 4 Pembatal Wudhu: (1) Kalowar perkawis dâri qubul oṭabâ dubur, (2) Èlang akal/tèdung sè ta’ neteppaghi pantat, (3) Atèmpona kulè’ lakè’-binè’ dhibâsa bânnè mahram tanpa alèng-alèng, (4) Nyèddhing qubul/dubur kalabân dhâlemma tapak tanang."
        ]
    },
    {
        judul: "12. Neyat & 4 Rukun Tayammum (Pangghântè Wudhu)",
        ket: "Èlakonè nalèka tadâ’ aèng oṭabâ alangan ngangghuy aèng karana sakè’.",
        arab: "نَوَيْتُ التَّيَمُّمَ لِاسْتِبَاحَةِ الصَّلَاةِ فَرْضًا لِلَّهِ تَعَالَى",
        latin: "Nawaitut-tayammuma listibaahatish-shalaati fardhan lillaahi ta'aalaa.",
        arti: "Kaulâ neyat tayammum ka’angghuy ollè alakonè sholat fardhu karana Allah Ta’ala.",
        poin: [
            "1. Neyat è dâlem até abhâreng mindahaghi debhu sè soccè ka mowa.",
            "2. Ngosap sakabbhina mowa kalabân debhu sè soccè.",
            "3. Ngosap duwâ’ tanang kantos sèko’ kalabân debhu sè soccè.",
            "4. Tartib (mowa dhimèn, lajhu duwâ’ tanang)."
        ]
    }
];


// ==========================================
// DATA WIRID & DOA BA'DA SHOLAT (DIGABUNG DI TAB 3)
// ==========================================
const DATA_WIRID_SHOLAT = [
    {
        judul: "1. Istighfar (3x)",
        arab: "أَسْتَغْفِرُ اللهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
        latin: "Astaghfirullaahal-'azhiimalladzii laa ilaaha illaa huwal-hayyul-qayyuumu wa atuubu ilaih (3x).",
        arti: "Kaulâ nyo’on sapora dâ’ Allah Sè Maha Aghung, sè tadâ’ Pangèran kajhâbhâ Salèrana Sè Maha Oḍi’ tor Sè Ngoros sadhâjâ makhlok, sareng kaulâ atobat dâ’ Salèrana."
    },
    {
        judul: "2. Tahlil Tauhid (3x / 10x)",
        arab: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        latin: "Laa ilaaha illallaahu wahdahuu laa syariikalah, lahul-mulku wa lahul-hamdu yuhyii wa yumiitu wa huwa 'alaa kulli syai'in qadiir.",
        arti: "Tadâ’ Pangèran sè wajib èsembhâ kajhâbhâ Allah Sèttong, tadâ’ sakoto ka’angghuy Salèrana..."
    },
    {
        judul: "3. Doa Kaslametân (Allahumma Antas-Salam)",
        arab: "اَللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ وَإِلَيْكَ يَعُودُ السَّلَامُ فَحَيِّنَا رَبَّنَا بِالسَّلَامِ وَأَدْخِلْنَا الْجَنَّةَ دَارَ السَّلَامِ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        latin: "Allaahumma antas-salaam wa minkas-salaam wa ilaika ya'uudus-salaam fahayyinaa rabbanaa bis-salaam wa adkhilnal-jannata daaras-salaam tabaarakta rabbanaa wa ta'aalaita yaa dzal-jalaali wal-ikraam.",
        arti: "Duh Allah, Panjhennengngan Sè Maha Nyalamettaghi, dâri Panjhennengngan kaslametân, tor dâ’ Panjhennengngan abâlina kaslametân..."
    },
    {
        judul: "4. Ayat Kursi (1x)",
        arab: "اللهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        latin: "Allaahu laa ilaaha illaa huwal-hayyul-qayyuum, laa ta'khudzuhuu sinatuw-wa laa naum, lahuu maa fis-samaawaati wa maa fil-ardh, man dzalladzii yasyfa'u 'indahuu illaa bi'idznih, ya'lamu maa baina aidiihim wa maa khalfahum, wa laa yuhiithuuna bisyai'im-min 'ilmihii illaa bimaa syaa', wasi'a kursiyyuhus-samaawaati wal-ardh, wa laa ya'uuduhuu hifzhuhumaa wa huwal-'aliyyul-'azhiim.",
        arti: "Allah, tadâ’ Pangèran kajhâbhâ Salèrana Sè Maha Oḍi’ tor Sè Ngoros sadhâjâ makhlok, ta’ ngantok tor ta’ asarèn..."
    },
    {
        judul: "5. Tasbih (33x), Tahmid (33x) & Takbir (33x)",
        arab: "سُبْحَانَ اللهِ (٣٣×) — الْحَمْدُ لِلَّهِ (٣٣×) — اللهُ أَكْبَرُ (٣٣×)",
        latin: "Subhaanallaah (33x), Alhamdulillaah (33x), Allaahu Akbar (33x).",
        arti: "Maha Soccè Allah (33x), Sakabbhina pojhi ka’angghuy Allah (33x), Allah Maha Rajâ (33x)."
    },
    {
        judul: "6. Doa Ba'da Sholat (Kaslametân, Orèng Seppo & Sapu Jagat)",
        arab: "اَللَّهُمَّ إِنَّا نَسْأَلُكَ سَلَامَةً فِي الدِّينِ، وَعَافِيَةً فِي الْجَسَدِ، وَزِيَادَةً فِي الْعِلْمِ، وَبَرَكَةً فِي الرِّزْقِ، وَتَوْبَةً قَبْلَ الْمَوْتِ، وَرَحْمَةً عِنْدَ الْمَوْتِ، وَمَغْفِرَةً بَعْدَ الْمَوْتِ. رَبَّنَا اغْفِرْ لَنَا وَلِوَالِدَيْنَا وَارْحَمْهُمَا كَمَا رَبَّيَانَا صِغَارًا. رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        latin: "Allaahumma innaa nas'aluka salaamatan fid-diin, wa 'aafiyatan fil-jasad, wa ziyaadatan fil-'ilm, wa barakatan fir-rizq, wa taubatan qablal-maut, wa rahmatan 'indal-maut, wa maghfiratan ba'dal-maut. Rabbighfir lanaa wa liwaalidiinaa warhamhumaa kamaa rabbayaanaa shighaaraa. Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanatan wa qinaa 'adzaaban-naar.",
        arti: "Duh Allah, kaulâ sadhâjâ nyo’on kaslametân dâlem aghâma, kasèhadhân bhâdhân, tambâna èlmo, kabârâka’an rejjhekkè, tobat sabellunna matè, rahmat è bâkto matè, tor sapora sa’amponna matè..."
    }
];

// ==========================================
// DATA TAB 4: BACAAN SHOLAT LENGKAP & 13 RUKUN SHOLAT
// ==========================================
const DATA_BACAAN_SHOLAT = [
    {
        judul: "1. Takbiratul Ihram (Rukun Qauli)",
        ket: "Èmaos kalabân ngangkat duwâ’ tanang sajâjhâr bhâu oṭabâ kopèng abhâreng kalabân neyat sholat è dâlem até.",
        arab: "اللهُ أَكْبَرُ",
        latin: "Allaahu Akbar.",
        arti: "Allah Maha Rajâ."
    },
    {
        judul: "2. Doa Iftitah — Versi Lanjhâng (Sunnah Hai'ah)",
        ket: "Èmaos è raka'at kapèng sèttong sa’amponna Takbiratul Ihram sabellunna Ta'awwudz.",
        arab: "اللهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللهِ بُكْرَةً وَأَصِيلًا، إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ، لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ",
        latin: "Allaahu akbar kabiiraa walhamdu lillaahi katsiiraa wa subhaanallaahi bukrataw-wa ashiilaa. Innii wajjahtu wajhiya lilladzii fatharas-samaawaati wal-ardha haniifam-muslimaw-wamaa anaa minal musyrikiin. Inna shalaatii wa nusukii wa mahyaaya wa mamaatii lillaahi rabbil-'aalamiin. Laa syariika lahuu wa bidzaalika umirtu wa anaa minal muslimiin.",
        arti: "Allah Maha Rajâ kalabân sakabbhina kaagungan, sakabbhina pojhi ka’angghuy Allah kalabân bânnya’, tor Maha Soccè Allah è bâkto lagghu sareng sorè. Saongghuna kaulâ ngadheppaghi mowa kaulâ dâ’ Sè nyèpta’aghi langngè’ sareng bhumè..."
    },
    {
        judul: "3. Doa Iftitah — Versi Rèngkes (Ka'angghuy Ma'mum Masbuq)",
        ket: "Saè èmaos manabi bâkto imam ampon para’ maos Al-Fatihah.",
        arab: "الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
        latin: "Alhamdulillaahi hamdan katsiiran thayyiban mubaarakan fiih.",
        arti: "Sakabbhina pojhi ka’angghuy Allah kalabân pojhiyân sè bânnya’, bhâghus, tor bârâka è dâlemma."
    },
    {
        judul: "4. Bacaan Ta'awwudz (Sunnah Sabellunna Al-Fatihah)",
        ket: "Èmaos kalabân lirih (sirr) sabbhân raka'at sabellunna maos Bismillah.",
        arab: "أَعُوذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
        latin: "A'uudzu billaahi minasy-syaithaanir-rajiim.",
        arti: "Kaulâ nyalèndhung dâ’ Allah dâri ghudhâ’ânna syètan sè èlaknat."
    },
    {
        judul: "5. Surah Al-Fatihah (Rukun Qauli)",
        ket: "Wajib èmaos è sabbhân raka'at (Basmalah tamaso’ ayat kapèng sèttong dâlem Madzhab Syafi'i).",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾ آمِينَ",
        latin: "Bismillaahir-rahmaanir-rahiim (1). Alhamdu lillaahi rabbil-'aalamiin (2). Ar-rahmaanir-rahiim (3). Maaliki yaumid-diin (4). Iyyaaka na'budu wa iyyaaka nasta'iin (5). Ihdinash-shiraathal-mustaqiim (6). Shiraathal-ladziina an'amta 'alaihim ghairil-maghdhuubi 'alaihim wa ladh-dhaalliin (7). Aamiin.",
        arti: "Kalabân nyebbhut asma Allah Sè Maha Bellâs tor Maha Asè. Sakabbhina pojhi ka’angghuy Allah Pangèran sakabbhina alam..."
    },
    {
        judul: "6. Takbir Intiqal (Sabbhân Ngallè Gerakan)",
        ket: "Èmaos sabbhân toron ka ruku’, sujud, oṭabâ ngadhek (kajhâbhâ jhâgâ dâri ruku’).",
        arab: "اللهُ أَكْبَرُ",
        latin: "Allaahu Akbar.",
        arti: "Allah Maha Rajâ."
    },
    {
        judul: "7. Bacaan Ruku' (3x)",
        ket: "Ruku’ kalabân tuma'ninah (bhâdhân rata 90 derajat, tanang negghu’ to’ot).",
        arab: "سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ",
        latin: "Subhaana rabbiyal-'azhiimi wa bihamdih (3x).",
        arti: "Maha Soccè Pangèran kaulâ Sè Maha Aghung tor kalabân mojhi dâ’ Salèrana."
    },
    {
        judul: "8. Bacaan I'tidal (Jhâgâ dâri Ruku')",
        ket: "Ngadhek jhejhek kalabân tuma'ninah sabellunna toron sujud.",
        arab: "سَمِعَ اللهُ لِمَنْ حَمِدَهُ — رَبَّنَا لَكَ الْحَمْدُ مِلْءُ السَّمَاوَاتِ وَمِلْءُ الْأَرْضِ وَمِلْءُ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ",
        latin: "Sami'allaahu liman hamidah — Rabbanaa lakal-hamdu mil'us-samaawaati wa mil'ul-ardhi wa mil'u maa syi'ta min syai'in ba'du.",
        arti: "Allah mèyarsa orèng sè mojhi Salèrana. Duh Pangèran kaulâ, ka’angghuy Panjhennengngan sakabbhina pojhi sepenno langngè’ sareng bhumè..."
    },
    {
        judul: "9. Bacaan Sujud (3x)",
        ket: "Sujud kalabân 7 angghuta bhâdhân (dhâi, duwâ’ tapak tanang, duwâ’ to’ot, duwâ’ ujung ghârigghi’ soko).",
        arab: "سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ",
        latin: "Subhaana rabbiyal-a'laa wa bihamdih (3x).",
        arti: "Maha Soccè Pangèran kaulâ Sè Maha Tèngghi tor kalabân mojhi dâ’ Salèrana."
    },
    {
        judul: "10. Duduk Antara Dua Sujud (Duduk Iftirasy)",
        ket: "Toju’ è attas soko kacèr, soko kanan èjhâgâ’aghi kalabân tuma'ninah.",
        arab: "رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي وَاعْفُ عَنِّي",
        latin: "Rabbighfirlii warhamnii wajburnii warfa'nii warzuqnii wahdinii wa'aafinii wa'fu 'annii.",
        arti: "Duh Pangèran, sapora kaulâ, kasèyanè kaulâ, cokopè kakorangan kaulâ, angkat drajhât kaulâ, parèngè rejjhekkè kaulâ, parèngè pètodhu kaulâ, parèngè sèhat kaulâ, tor sapora kasala’an kaulâ."
    },
    {
        judul: "11. Tasyahud Awal (Sunnah Ab'adh)",
        ket: "Èmaos è raka'at kapèng duwâ’ dâlem sholat sè 3 oṭabâ 4 raka'at.",
        arab: "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ. اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ",
        latin: "At-tahiyyaatul mubaarakaatush-shalawaatuth-thayyibaatu lillaah. As-salaamu 'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. As-salaamu 'alainaa wa 'alaa 'ibaadillaahish-shaalihiin. Asyhadu allaa ilaaha illallaah wa asyhadu anna Muhammadar-rasuulullaah. Allaahumma shalli 'alaa sayyidinaa Muhammad.",
        arti: "Sakabbhina kahormadhân, kabârâka’an, sholawat, sareng kabhâghusân kaghunganna Allah..."
    },
    {
        judul: "12. Tasyahud Akhir & Shalawat Ibrahimiyah (Rukun Qauli)",
        ket: "Toju’ Tawarruk (pantat kacèr langsung nyèddhing lantai), lajhu maos Tasyahud samporna kantos Innaka Hamiidum-Majiid.",
        arab: "التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ. اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ، وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
        latin: "At-tahiyyaatul mubaarakaatush-shalawaatuth-thayyibaatu lillaah... Allaahumma shalli 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa shallaita 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim, wa baarik 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa baarakta 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim fil-'aalamiina innaka hamiidum-majiid.",
        arti: "Sakabbhina kahormadhân, kabârâka’an, sholawat, sareng kabhâghusân kaghunganna Allah..."
    },
    {
        judul: "13. Doa Sabellunna Salam (Nyo'on Perlindungan 4 Perkawis)",
        ket: "Sunnah èmaos sa’amponna Shalawat Ibrahimiyah sabellunna atolè salam (HR. Muslim).",
        arab: "اَللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
        latin: "Allaahumma innii a'uudzu bika min 'adzaabi jahannam, wa min 'adzaabil-qabr, wa min fitnatil-mahyaa wal-mamaat, wa min syarri fitnatil-masiihid-dajjaal.",
        arti: "Duh Allah, kaulâ nyalèndhung dâ’ Panjhennengngan dâri sèksa naraka Jahannam, sèksa kobhur, fitnah odi’ sareng matè, tor dâri kajhubâ’ân fitnah Al-Masih Dajjal."
    },
    {
        judul: "14. Salam Pertama (Rukun) & Kedua (Sunnah) Beserta Bacaannya",
        ket: "Salam kapèng sèttong atolè ka kanan kantos pèpè katon dâri budhi (Rukun), lajhu salam kapèng duwâ’ atolè ka kacèr (Sunnah). Rujukan: Hasyiyah Al-Bujairimi & Amaliyah Pesantren.",
        arab: "١. السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ ➔ (أَسْأَلُكَ الْفَوْزَ بِالْجَنَّةِ)<br><br>٢. السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ ➔ (أَسْأَلُكَ النَّجَاةَ مِنَ النَّارِ وَالْعَفْوَ عِنْدَ الْحِسَابِ)",
        latin: "1. Salam Kanan: As-salaamu 'alaikum wa rahmatullaah ➔ (As'alukal-fauza bil-jannah).<br><br>2. Salam Kacèr: As-salaamu 'alaikum wa rahmatullaah ➔ (As'alukan-najaata minan-naari wal-'afwa 'indal-hisaab).",
        arti: "1. Kaslametân sareng rahmat Allah mugi tetep ka panjhennengngan sadhâjâ (Kaulâ nyo’on kaontongan maso’ sowarghâ).<br><br>2. Kaslametân sareng rahmat Allah mugi tetep ka panjhennengngan sadhâjâ (Kaulâ nyo’on kaslametân dâri naraka sareng pangapora è bâkto hisab)."
    },
    {
        judul: "15. Doa Ngosap Dhâi (Kening) Sa'amponna Salam",
        ket: "Sa’amponna salam kapèng duwâ’, tapak tanang kanan èosappaghi ka dhâi kalabân maos doa ka’dinto. Rujukan: Kitab Al-Adzkar (Imam An-Nawawi) & I'anatuth Thalibin.",
        arab: "بِسْمِ اللهِ الَّذِي لَا إِلَهَ إِلَّا هُوَ الرَّحْمَنُ الرَّحِيمُ، اَللَّهُمَّ أَذْهِبْ عَنِّي الْهَمَّ وَالْحَزَنَ",
        latin: "Bismillaahilladzii laa ilaaha illaa huwar-rahmaanur-rahiim. Allaahumma adzhib 'annil-hamma wal-hazan.",
        arti: "Kalabân nyebbhut asma Allah sè tadâ’ Pangèran kajhâbhâ Salèrana Sè Maha Bellâs tor Maha Asè. Duh Allah, èlangaghi dâri kaulâ rassa sossa sareng kaseddhiyân."
    },
    {
        judul: "16. Bacaan Sujud Sahwi (Loppabhân Raka'at / Sunnah Ab'adh)",
        ket: "Èlakonè 2x sujud sabellunna salam manabi loppabhân bitongan raka'at oṭabâ ningghâllaghi Qunut / Tasyahud Awal.",
        arab: "سُبْحَانَ مَنْ لَا يَنَامُ وَلَا يَسْهُو",
        latin: "Subhaana man laa yanaamu wa laa yashuu (3x).",
        arti: "Maha Soccè Allah Sè ta’ asarèn tor ta’ loppabhân."
    },
    {
        judul: "17. Bacaan Sujud Tilawah & Sujud Syukur",
        ket: "Èmaos nalèka maos/mèyarsa ayat Sajdah oṭabâ ollè nikmat/salamet dâri bhâbhâjâ.",
        arab: "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ وَصَوَّرَهُ وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ فَتَبَارَكَ اللهُ أَحْسَنُ الْخَالِقِينَ",
        latin: "Sajada wajhiya lilladzii khalaqahuu wa shawwarahuu wa syaqqa sam'ahuu wa basharahuu bihaulihii wa quwwatihii fatabaarakallaahu ahsanul-khaaliqiin.",
        arti: "Mowa kaulâ asujud dâ’ Sè nyèpta’aghi, abhânto ropana, tor mukka’ pangrèngan sareng panèngal kalabân dhâjâ tor kakowadhân Salèrana."
    }
];

const DAFTAR_RUKUN_SHOLAT = [
    "1. Neyat è dâlem até (Rukun Qalbi).",
    "2. Ngadhek jhejhek ka’angghuy sè kowat dâlem sholat fardhu (Rukun Fi'li).",
    "3. Takbiratul Ihram — Allaahu Akbar (Rukun Qauli).",
    "4. Maos Surah Al-Fatihah sabbhân raka'at (Rukun Qauli).",
    "5. Ruku’ kalabân tuma'ninah (Rukun Fi'li).",
    "6. I'tidal (jhâgâ dâri ruku’) kalabân tuma'ninah (Rukun Fi'li).",
    "7. Sujud duwâ’ kalè sabbhân raka'at kalabân tuma'ninah (Rukun Fi'li).",
    "8. Toju’ antara duwâ’ sujud kalabân tuma'ninah (Rukun Fi'li).",
    "9. Toju’ Tasyahud Akhir (Rukun Fi'li).",
    "10. Maos Tasyahud Akhir (Rukun Qauli).",
    "11. Maos Sholawat dâ’ Kanjeng Nabi Muhammad SAW è Tasyahud Akhir (Rukun Qauli).",
    "12. Salam sè kapèng sèttong — atolè ka kanan (Rukun Qauli).",
    "13. Tartib — ngalakonè sakabbhina rukun kalabân orotan sè lerres (Rukun Ma'nawi)."
];


const DAFTAR_SHOLAT = [
    // ==========================================
    // KELOMPOK 1: SHOLAT WAJIB (FARDHU)
    // ==========================================
    {
        no: 1,
        kategori: "wajib",
        nama: "Sobbu",
        rakaat: "2 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhash-shubhi rak'ataini mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Sobbu duwâ’ raka’at ngadhep kiblat",
        surat: "Disunnahkan Thiwalul Mufashshal (Qaf, Al-Waqi'ah, Al-Mulk). Arè Juma'at: Raka'at 1 As-Sajdah, Raka'at 2 Al-Insan. (Al-Kafirun & Al-Ikhlas khusus Qabliyah Sobbu otabâ bâkto safar).",
        rujukan: "HR. Bukhari, Muslim & Kitab Al-Majmu' (Imam An-Nawawi)",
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
        nama: "Dhuhur",
        rakaat: "4 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhazh-zhuhri arba'a raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Dhuhur empa’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Thiwalul Mufashshal / Asy-Syams, Al-Lail, Ad-Dhuha, Al-Insyirah. Raka'at 3–4: Al-Fatihah saos.",
        rujukan: "HR. Bukhari, Muslim & Kitab Minhajut Thalibin (Imam An-Nawawi)",
        opsiJamaah: true
    },
    {
        no: 3,
        kategori: "wajib",
        nama: "Asar",
        rakaat: "4 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-'ashri arba'a raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Asar empa’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Ausathul Mufashshal (Ad-Dhuha, Al-Insyirah, At-Tin). Raka'at 3–4: Al-Fatihah saos.",
        rujukan: "HR. Muslim & Kitab Al-Majmu' (Imam An-Nawawi)",
        opsiJamaah: true
    },
    {
        no: 4,
        kategori: "wajib",
        nama: "Maghrib",
        rakaat: "3 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Maghrib tello’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Qisharul Mufashshal (At-Tin s/d An-Nas, akadhi Al-Kafirun & Al-Ikhlas). Raka'at 3: Al-Fatihah saos.",
        rujukan: "HR. Bukhari, An-Nasa'i & Kitab Nihayatuz Zain",
        opsiJamaah: true
    },
    {
        no: 5,
        kategori: "wajib",
        nama: "Isya'",
        rakaat: "4 Raka'at • Fardhu 'Ain",
        arabBase: "أُصَلِّي فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-'isyaa'i arba'a raka'aatin mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Isya’ empa’ raka’at ngadhep kiblat",
        surat: "Raka'at 1–2: Ausathul Mufashshal (At-Tin, Al-'Alaq, Al-Qadr, Al-Bayyinah). Raka'at 3–4: Al-Fatihah saos.",
        rujukan: "HR. Bukhari, Muslim & Kitab Fathul Mu'in",
        opsiJamaah: true
    },
    {
        no: 6,
        kategori: "wajib",
        nama: "Juma'at",
        rakaat: "2 Raka'at • Fardhu 'Ain (Berjamaah)",
        arabBase: "أُصَلِّي فَرْضَ الْجُمُعَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً",
        latinBase: "Ushallii fardhal-jumu'ati rak'ataini mustaqbilal qiblati adaa'an",
        artiBase: "Kaulâ neyat sholat fardhu Juma’at duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Jumu'ah (oṭabâ Al-A'la). Raka'at 2: Al-Munafiqun (oṭabâ Al-Ghasyiyah).",
        rujukan: "HR. Muslim & Kitab I'anatuth Thalibin",
        opsiJamaah: true,
        wajibJamaah: true
    },

    // ==========================================
    // KELOMPOK 2: SHOLAT SUNNAH (URUT KEUTAMAAN)
    // ==========================================
    {
        no: 7,
        kategori: "sunnah",
        nama: "Idul Fitri",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِعِيدِ الْفِطْرِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan li 'iidil-fithri rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah Idul Fitri duwâ’ raka’at",
        surat: "Raka'at 1 (7x takbir): Surah Qaf oṭabâ Al-A'la. Raka'at 2 (5x takbir): Surah Al-Qamar oṭabâ Al-Ghasyiyah.",
        rujukan: "HR. Muslim & Kitab Kifayatul Akhyar",
        opsiJamaah: true
    },
    {
        no: 8,
        kategori: "sunnah",
        nama: "Idul Adha",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِعِيدِ الْأَضْحَى رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan li 'iidil-adhhaa rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah Idul Adha duwâ’ raka’at",
        surat: "Raka'at 1 (7x takbir): Surah Qaf oṭabâ Al-A'la. Raka'at 2 (5x takbir): Surah Al-Qamar oṭabâ Al-Ghasyiyah.",
        rujukan: "HR. Muslim & Kitab Al-Majmu' (Imam An-Nawawi)",
        opsiJamaah: true
    },
    {
        no: 9,
        kategori: "sunnah",
        nama: "Kusuf (Gerhana Matahari)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِكُسُوفِ الشَّمْسِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan likusuufisy-syamsi rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah gerhana mata'arè duwâ’ raka’at",
        surat: "2 Raka'at (sabbhân raka'at 2x Al-Fatihah & 2x ruku'). Bacaan lirih (sirr); disunnahkan sorat lanjhâng (Al-Baqarah, Ali 'Imran, An-Nisa', Al-Ma'idah) oṭabâ seddheng.",
        rujukan: "HR. Bukhari-Muslim & Kitab Fathul Qarib",
        opsiJamaah: true
    },
    {
        no: 10,
        kategori: "sunnah",
        nama: "Khusuf (Gerhana Bulan)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةً لِخُسُوفِ الْقَمَرِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatan likhusuufil-qamari rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah gerhana bulân duwâ’ raka’at",
        surat: "2 Raka'at (sabbhân raka'at 2x Al-Fatihah & 2x ruku'). Bacaan nyaring (jahr); disunnahkan sorat lanjhâng (Al-Baqarah, Ali 'Imran, An-Nisa', Al-Ma'idah) oṭabâ seddheng.",
        rujukan: "HR. Bukhari-Muslim & Kitab Minhajut Thalibin",
        opsiJamaah: true
    },
    {
        no: 11,
        kategori: "sunnah",
        nama: "Istisqa' (Minta Hujan)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad (Berjamaah)",
        arabBase: "أُصَلِّي سُنَّةَ الْاِسْتِسْقَاءِ رَكْعَتَيْنِ",
        latinBase: "Ushallii sunnatal-istisqaa'i rak'ataini",
        artiBase: "Kaulâ neyat sholat sunnah Istisqa’ (nyo’on ojhân) duwâ’ raka’at",
        surat: "Raka'at 1 (7x takbir): Qaf oṭabâ Al-A'la. Raka'at 2 (5x takbir): Al-Qamar oṭabâ Al-Ghasyiyah, lajhu 2 khutbah.",
        rujukan: "HR. Abu Dawud & Kitab Al-Muhadzdzab",
        opsiJamaah: true
    },
    {
        no: 12,
        kategori: "sunnah",
        nama: "Witir (2 Raka'at)",
        rakaat: "2 Raka'at • Sunnah Mu'akkad Utama",
        arabBase: "أُصَلِّي سُنَّةً مِنَ الْوِتْرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan minal-witri rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Witir duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-A'la. Raka'at 2: Al-Kafirun. (Èterrossaghi 1 raka'at salam).",
        rujukan: "HR. Abu Dawud & Kitab Al-Adzkar (Imam An-Nawawi)",
        opsiJamaah: true
    },
        {
        no: 13,
        kategori: "sunnah",
        nama: "Witir (1 Raka'at)",
        rakaat: "1 Raka'at • Penutup Ganjil",
        arabBase: "أُصَلِّي سُنَّةَ الْوِتْرِ رَكْعَةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-witri rak'atan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Witir sèttong raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Ikhlas, Al-Falaq, sareng An-Nas. (È separo akhir Ramadhan disunnahkan Qunut).",
        rujukan: "HR. Tirmidzi & Kitab Nihayatuz Zain",
        doa: {
            judul: "🤲 Doa Sa'amponna Sholat Witir (HR. Abu Dawud & An-Nasa'i)",
            arab: "سُبْحَانَ الْمَلِكِ الْقُدُّوسِ (٣×) اَللَّهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ لَا أُحْصِي ثَنَاءً عَلَيْكَ أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ",
            latin: "Subhaanal-malikil-qudduus (3x). Allaahumma innii a'uudzu biridhaaka min sakhathika wa bimu'aafaatika min 'uquubatika wa a'uudzu bika minka laa uhshii tsanaa'an 'alaika anta kamaa atsnaita 'alaa nafsik.",
            arti: "Maha Soccè Rato Sè Maha Soccè (3x). Duh Allah, kaulâ nyalèndhung kalabân ridha Panjhennengngan dâri bhândhuna Panjhennengngan..."
        },
        opsiJamaah: true
    },
    {
        no: 14,
        kategori: "sunnah",
        nama: "Fajar (Qabliyah Sobbu)",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الصُّبْحِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatash-shubhi rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Sobbu duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun (oṭabâ Al-Insyirah). Raka'at 2: Al-Ikhlas (oṭabâ Al-Fil).",
        rujukan: "HR. Muslim & Kitab I'anatuth Thalibin",
        opsiJamaah: false
    },
    {
        no: 15,
        kategori: "sunnah",
        nama: "Rawatib Qabliyah Dhuhur",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatazh-zhuhri rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Dhuhur duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim & Kitab Al-Majmu'",
        opsiJamaah: false
    },
    {
        no: 16,
        kategori: "sunnah",
        nama: "Rawatib Ba'diyah Dhuhur",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الظُّهْرِ رَكْعَتَيْنِ بَعْدِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatazh-zhuhri rak'ataini ba'diyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sa’amponna Dhuhur duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim & Kitab Fathul Mu'in",
        opsiJamaah: false
    },
    {
        no: 17,
        kategori: "sunnah",
        nama: "Rawatib Qabliyah Asar",
        rakaat: "2 Raka'at • Ghairu Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْعَصْرِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-'ashri rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Asar duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Abu Dawud & Tirmidzi",
        opsiJamaah: false
    },
    {
        no: 18,
        kategori: "sunnah",
        nama: "Rawatib Qabliyah Maghrib",
        rakaat: "2 Raka'at • Ghairu Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-maghribi rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Maghrib duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Bukhari & Kitab Minhajut Thalibin",
        opsiJamaah: false
    },
    {
        no: 19,
        kategori: "sunnah",
        nama: "Rawatib Ba'diyah Maghrib",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْمَغْرِبِ رَكْعَتَيْنِ بَعْدِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-maghribi rak'ataini ba'diyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sa’amponna Maghrib duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Tirmidzi & Ibnu Majah",
        opsiJamaah: false
    },
    {
        no: 20,
        kategori: "sunnah",
        nama: "Rawatib Qabliyah Isya'",
        rakaat: "2 Raka'at • Ghairu Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْعِشَاءِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-'isyaa'i rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Isya’ duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim",
        opsiJamaah: false
    },
    {
        no: 21,
        kategori: "sunnah",
        nama: "Rawatib Ba'diyah Isya'",
        rakaat: "2 Raka'at • Rawatib Mu'akkad",
        arabBase: "أُصَلِّي سُنَّةَ الْعِشَاءِ رَكْعَتَيْنِ بَعْدِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-'isyaa'i rak'ataini ba'diyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sa’amponna Isya’ duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim",
        opsiJamaah: false
    },
    {
        no: 22,
        kategori: "sunnah",
        nama: "Tahajud",
        rakaat: "2 Raka'at • Qiyamul Lail",
        arabBase: "أُصَلِّي سُنَّةَ التَّهَجُّدِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-tahajjudi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tahajud duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun (oṭabâ Ayat Kursi). Raka'at 2: Al-Ikhlas (oṭabâ akhir Al-Baqarah).",
        rujukan: "QS. Al-Isra': 79 & Kitab Ihya' Ulumiddin",
        doa: {
            judul: "🤲 Doa Sholat Tahajud (HR. Bukhari & Muslim)",
            arab: "اَللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ وَوَعْدُكَ الْحَقُّ وَلِقَاؤُكَ حَقٌّ، اَللَّهُمَّ لَكَ أَسْلَمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ",
            latin: "Allaahumma lakal-hamdu anta qayyimus-samaawaati wal-ardhi wa man fiihinna, wa lakal-hamdu anta nuurus-samaawaati wal-ardhi wa man fiihinna, wa lakal-hamdu antal-haqqu wa wa'dukal-haqqu wa liqaa'uka haqq. Allaahumma laka aslamtu wa bika aamantu wa 'alaika tawakkaltu, faghfir lii maa qaddamtu wa maa akhkhartu.",
            arti: "Duh Allah, ka’angghuy Panjhennengngan sakabbhina pojhi, Panjhennengngan Sè ngoros langngè’ sareng bhumè... Sapora dusa kaulâ sè ampon kalakon sareng sè bhâkal dâteng."
        },
        opsiJamaah: false
    },
    {
        no: 23,
        kategori: "sunnah",
        nama: "Tarawih",
        rakaat: "2 Raka'at • Bulan Ramadhan (20 Raka'at)",
        arabBase: "أُصَلِّي سُنَّةَ التَّرَاوِيحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-taraawiihi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tarawih duwâ’ raka’at ngadhep kiblat",
        surat: "Disunnahkan khatam Al-Qur'an dâlem sabulân, oṭabâ Raka'at 1: At-Takatsur s/d Al-Lahab (orot sabbhân 2 raka'at), Raka'at 2: Al-Ikhlas.",
        rujukan: "Kitab Nihayatuz Zain & Kifayatul Akhyar",
        opsiJamaah: true
    },
    {
        no: 24,
        kategori: "sunnah",
        nama: "Dhuha",
        rakaat: "2 Raka'at • Waktu Pagi",
        arabBase: "أُصَلِّي سُنَّةَ الضُّحَى رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatadh-dhuhaa rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Dhuha duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Asy-Syams (oṭabâ Al-Kafirun). Raka'at 2: Ad-Dhuha (oṭabâ Al-Ikhlas).",
        rujukan: "Kitab Nihayatuz Zain & I'anatuth Thalibin",
        doa: {
            judul: "🤲 Doa Sholat Dhuha (Kitab I'anatuth Thalibin)",
            arab: "اَللَّهُمَّ إِنَّ الضُّحَاءَ ضُحَاؤُكَ، وَالْبَهَاءَ بَهَاؤُكَ، وَالْجَمَالَ جَمَالُكَ، وَالْقُوَّةَ قُوَّتُكَ، وَالْقُدْرَةَ قُدْرَتُكَ، وَالْعِصْمَةَ عِصْمَتُكَ. اَللَّهُمَّ إِنْ كَانَ رِزْقِي فِي السَّمَاءِ فَأَنْزِلْهُ، وَإِنْ كَانَ فِي الْأَرْضِ فَأَخْرِجْهُ، وَإِنْ كَانَ مُعَسَّرًا فَيَسِّرْهُ، وَإِنْ كَانَ حَرَامًا فَطَهِّرْهُ، وَإِنْ كَانَ بَعِيدًا فَقَرِّبْهُ بِحَقِّ ضُحَائِكَ وَبَهَائِكَ وَجَمَالِكَ وَقُوَّتِكَ وَقُدْرَتِكَ، آتِنِي مَا آتَيْتَ عِبَادَكَ الصَّالِحِينَ",
            latin: "Allaahumma innadh-dhuhaa'a dhuhaa'uka, wal-bahaa'a bahaa'uka, wal-jamaala jamaaluka, wal-quwwata quwwatuka, wal-qudrata qudratuka, wal-'ishmata 'ishmatuka. Allaahumma in kaana rizqii fis-samaa'i fa anzilhu, wa in kaana fil-ardhi fa akhrijhu, wa in kaana mu'assaran fa yassirhu, wa in kaana haraaman fa thahhirhu, wa in kaana ba'iidan fa qarribhu bihaqqi dhuhaa'ika wa bahaa'ika wa jamaalika wa quwwatika wa qudratika, aatinii maa aataita 'ibaadakash-shaalihiin.",
            arti: "Duh Allah, saongghuna bâkto Dhuha ka’dinto bâkto Dhuha Panjhennengngan... Manabi rejjhekkè kaulâ bâdâ è langngè’ toronaghi, manabi bâdâ è dâlem bhumè makalowar, manabi malarat ghâmpangaghi..."
        },
        opsiJamaah: false
    },
        {
        no: 25,
        kategori: "sunnah",
        nama: "Tahiyyatul Masjid",
        rakaat: "2 Raka'at • Saat Masuk Masjid",
        arabBase: "أُصَلِّي سُنَّةَ تَحِيَّةِ الْمَسْجِدِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnata tahiyyatil-masjidi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tahiyyatul Masjid duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Bukhari-Muslim & Kitab Fathul Mu'in",
        opsiJamaah: false
    },
    {
        no: 26,
        kategori: "sunnah",
        nama: "Wudhu",
        rakaat: "2 Raka'at • Setelah Berwudhu",
        arabBase: "أُصَلِّي سُنَّةَ الْوُضُوءِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-wudhuu'i rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah wudhu duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas.",
        rujukan: "HR. Muslim & Kitab Al-Adzkar",
        opsiJamaah: false
    },
    {
        no: 27,
        kategori: "sunnah",
        nama: "Awwabin",
        rakaat: "2 Raka'at • Antara Maghrib & Isya'",
        arabBase: "أُصَلِّي سُنَّةَ الْأَوَّابِينَ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-awwaabiina rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Awwabin duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun (oṭabâ Al-Ikhlas 6x). Raka'at 2: Al-Ikhlas (oṭabâ Al-Falaq & An-Nas).",
        rujukan: "Kitab Ihya' Ulumiddin & I'anatuth Thalibin",
        opsiJamaah: false
    },
    {
        no: 28,
        kategori: "sunnah",
        nama: "Tasbih",
        rakaat: "4 Raka'at (2x Salam / 1x Salam) • 300x Tasbih",
        arabBase: "أُصَلِّي سُنَّةَ التَّسْبِيحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-tasbiihi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Tasbih duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: At-Takatsur, Raka'at 2: Al-'Ashr, Raka'at 3: Al-Kafirun, Raka'at 4: Al-Ikhlas. Orotan 75x tasbih sabbhân raka'at: (1) Sa'amponna maos sorat 15x, (2) Ruku' 10x, (3) I'tidal 10x, (4) Sujud 1: 10x, (5) Toju' antara 2 sujud 10x, (6) Sujud 2: 10x, (7) Toju' istirahat sabellunna ngadhek / salam 10x.",
        rujukan: "HR. Abu Dawud, Tirmidzi & Kitab Al-Adzkar (Imam An-Nawawi)",
        doa: {
            judul: "📿 Lafaz Tasbih Sholat Tasbih (300x — 75x Sabbhân Raka'at)",
            arab: "سُبْحَانَ اللهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ (وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ الْعَلِيِّ الْعَظِيمِ)",
            latin: "Subhaanallaahi wal-hamdulillaahi wa laa ilaaha illallaahu wallaahu akbar (wa laa haula wa laa quwwata illaa billaahil-'aliyyil-'azhiim).",
            arti: "Maha Soccè Allah, sakabbhina pojhi ka’angghuy Allah, tadâ’ Pangèran kajhâbhâ Allah, sareng Allah Maha Rajâ (tadâ’ dhâjâ sareng kakowadhân kajhâbhâ kalabân pètodhu Allah Sè Maha Tèngghi tor Maha Aghung)."
        },
        opsiJamaah: false
    },
    {
        no: 29,
        kategori: "sunnah",
        nama: "Istikharah",
        rakaat: "2 Raka'at • Mohon Petunjuk Pilihan",
        arabBase: "أُصَلِّي سُنَّةَ الْاِسْتِخَارَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-istikhaarati rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Istikharah duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas. Sa’amponna salam maos Doa Istikharah.",
        rujukan: "HR. Bukhari & Kitab Al-Adzkar",
        doa: {
            judul: "🤲 Doa Sholat Istikharah (HR. Bukhari)",
            arab: "اَللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اَللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ",
            latin: "Allaahumma innii astakhiiruka bi'ilmika wa astaqdiruka biqudratika wa as'aluka min fadhlikal-'azhiim, fa innaka taqdiru wa laa aqdiru wa ta'lamu wa laa a'lamu wa anta 'allaamul-ghuyuub. Allaahumma in kunta ta'lamu anna haadzal-amra khairul-lii fii diinii wa ma'aasyii wa 'aaqibati amrii faqdurhu lii wa yassirhu lii tsumma baarik lii fiih, wa in kunta ta'lamu anna haadzal-amra syarrul-lii fii diinii wa ma'aasyii wa 'aaqibati amrii fashrifhu 'annii washrifnii 'anhu waqdur liyal-khaira haitsu kaana tsumma ardhinii bih.",
            arti: "Duh Allah, kaulâ nyo’on pètodhu pèlèyan sè palèng saè kalabân èlmo Panjhennengngan... Manabi perkawis ka’dinto saè ka’angghuy aghâma sareng odi’ kaulâ, pasthèyaghi tor ghâmpangaghi..."
        },
        opsiJamaah: false
    },
    {
        no: 30,
        kategori: "sunnah",
        nama: "Hajat",
        rakaat: "2 Raka'at • Mohon Terkabul Hajat",
        arabBase: "أُصَلِّي سُنَّةَ الْحَاجَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-haajati rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Hajat duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun (oṭabâ Ayat Kursi 3x). Raka'at 2: Al-Ikhlas (oṭabâ Al-Ikhlas, Al-Falaq, An-Nas).",
        rujukan: "Kitab Ihya' Ulumiddin & Nihayatuz Zain",
        doa: {
            judul: "🤲 Doa Sholat Hajat (HR. Tirmidzi & Ibnu Majah)",
            arab: "لَا إِلَهَ إِلَّا اللهُ الْحَلِيمُ الْكَرِيمُ، سُبْحَانَ اللهِ رَبِّ الْعَرْشِ الْعَظِيمِ، الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، أَسْأَلُكَ مُوجِبَاتِ رَحْمَتِكَ وَعَزَائِمَ مَغْفِرَتِكَ وَالْغَنِيمَةَ مِنْ كُلِّ بِرٍّ وَالسَّلَامَةَ مِنْ كُلِّ إِثْمٍ، لَا تَدَعْ لِي ذَنْبًا إِلَّا غَفَرْتَهُ وَلَا هَمًّا إِلَّا فَرَّجْتَهُ وَلَا حَاجَةً هِيَ لَكَ رِضًا إِلَّا قَضَيْتَهَا يَا أَرْحَمَ الرَّاحِمِينَ",
            latin: "Laa ilaaha illallaahul-haliimul-kariim, subhaanallaahi rabbil-'arsyil-'azhiim, alhamdulillaahi rabbil-'aalamiin. As'aluka muujibaati rahmatika wa 'azaa'ima maghfiratika wal-ghaniimata min kulli birrin was-salaamata min kulli itsmin. Laa tada' lii dzanban illaa ghafartahu wa laa hamman illaa farrajtahu wa laa haajatan hiya laka ridhan illaa qadhaitahaa yaa arhamar-raahimiin.",
            arti: "Tadâ’ Pangèran kajhâbhâ Allah Sè Maha Arèh tor Maha Moljâ... Jhâ’ dhina’aghi hajat kaulâ sè Panjhennengngan ridhai kajhâbhâ Panjhennengngan kabulaghi, duh Sè Maha Asè."
        },
        opsiJamaah: false
    },
    {
        no: 31,
        kategori: "sunnah",
        nama: "Taubat",
        rakaat: "2 Raka'at • Mohon Ampunan Dosa",
        arabBase: "أُصَلِّي سُنَّةَ التَّوْبَةِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatat-taubati rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Taubat duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas. Lajhu maos Sayyidul Istighfar.",
        rujukan: "HR. Abu Dawud, Tirmidzi & Kitab I'anatuth Thalibin",
        doa: {
            judul: "🤲 Sayyidul Istighfar Ba'da Sholat Taubat (HR. Bukhari)",
            arab: "اَللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
            latin: "Allaahumma anta rabbii laa ilaaha illaa anta khalaqtanii wa anaa 'abduka wa anaa 'alaa 'ahdika wa wa'dika mastatha'tu, a'uudzu bika min syarri maa shana'tu, abuu'u laka bini'matika 'alayya wa abuu'u bidzanbii faghfir lii fa innahuu laa yaghfirudz-dzunuuba illaa anta.",
            arti: "Duh Allah, Panjhennengngan Pangèran kaulâ, tadâ’ Pangèran kajhâbhâ Panjhennengngan sè ampon nyèpta’aghi kaulâ... Sapora sadhâjâ dusa kaulâ."
        },
        opsiJamaah: false
    },
    {
        no: 32,
        kategori: "sunnah",
        nama: "Safar",
        rakaat: "2 Raka'at • Sebelum / Sesudah Bepergian",
        arabBase: "أُصَلِّي سُنَّةَ السَّفَرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatas-safari rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Safar duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun (oṭabâ Al-Falaq). Raka'at 2: Al-Ikhlas (oṭabâ An-Nas).",
        rujukan: "Kitab Al-Adzkar (Imam An-Nawawi)",
        opsiJamaah: false
    },
    {
        no: 33,
        kategori: "sunnah",
        nama: "Ihram & Thawaf",
        rakaat: "2 Raka'at • Ibadah Haji / Umrah",
        arabBase: "أُصَلِّي سُنَّةَ الطَّوَافِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnath-thawaafi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah Thawaf duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas (è pengkèr Maqam Ibrahim).",
        rujukan: "HR. Muslim & Kitab Al-Idhah fi Manasikil Hajj",
        opsiJamaah: false
    },
        {
        no: 34,
        kategori: "sunnah",
        nama: "Mutlak (Lidaf'il Bala)",
        rakaat: "4 Raka'at (2x Salam) • Tolak Bala / Rebbhu Wekasan",
        arabBase: "أُصَلِّي سُنَّةً رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah (mutlak) duwâ’ raka’at ngadhep kiblat (kalabân neyat è até nyo’on kaslametân dâri bhâbhâjâ)",
        surat: "Èlakonè 4 raka'at kalabân 2x salam: Raka'at 1–2 (salam), lajhu ngadhek polè neyat 2 raka'at ka'angghuy Raka'at 3–4 (salam). Sabbhân raka'at (1 s/d 4) maos Al-Fatihah, Al-Kautsar 17x, Al-Ikhlas 5x, Al-Falaq 1x, An-Nas 1x.",
        rujukan: "Kitab Kanzun Najah was Surur & Amaliyah KH. Maimoen Zubair (Sarang)",
        doa: {
            judul: "🤲 Doa Tolak Bala (Kitab Kanzun Najah was Surur)",
            arab: "اَللَّهُمَّ ادْفَعْ عَنَّا الْبَلَاءَ وَالْوَبَاءَ وَالْفَحْشَاءَ وَالْمُنْكَرَ وَالسُّيُوفَ الْمُخْتَلِفَةَ وَالشَّدَائِدَ وَالْمِحَنَ، مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ، مِنْ بَلَدِنَا هَذَا خَاصَّةً وَمِنْ بُلْدَانِ الْمُسْلِمِينَ عَامَّةً، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            latin: "Allaahummadfa' 'annal-balaa'a wal-wabaa'a wal-fahsyaa'a wal-munkara was-suyuufal-mukhtalifata wasy-syadaa'ida wal-mihana, maa zhahara minhaa wa maa bathana, min baladinaa haadzaa khaashshatan wa min buldaanil-muslimiina 'aammatan, innaka 'alaa kulli syai'in qadiir.",
            arti: "Duh Allah, tolakaghi dâri kaulâ sadhâjâ balâ’, wabah panyakè’, kalakowan keji, tor cobhâ’ân sè katon oṭabâ sè samar, dâri naghârâ kaulâ ka’dinto sareng sadhâjâ naghârâ orèng Islam."
        },
        opsiJamaah: false
    },
    {
        no: 35,
        kategori: "wajib",
        nama: "Jenazah (Fardhu Kifayah)",
        rakaat: "4 Takbir (Tanpa Ruku' & Sujud) • Fardhu Kifayah",
        arabBase: "أُصَلِّي عَلَى هَذَا الْمَيِّتِ (هَذِهِ الْمَيِّتَةِ) أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ",
        latinBase: "Ushallii 'alaa haadzal-mayyiti (haadzihil-mayyitati) arba'a takbiiraatin fardha kifaayatin",
        artiBase: "Kaulâ neyat nyolati mayyit lakè’ (binè’) ka’dinto empa’ takbir fardhu kifayah",
        surat: "Takbir 1: Al-Fatihah. Takbir 2: Shalawat Ibrahimiyah. Takbir 3: Doa Mayyit (è bâbâ). Takbir 4: Doa Sabellunna Salam, lajhu Salam.",
        rujukan: "HR. Muslim & Kitab Minhajut Thalibin (Imam An-Nawawi)",
        doa: {
            judul: "🤲 Bacaan Takbir 2, Takbir 3 & Takbir 4 Sholat Jenazah / Ghaib",
            arab: "<br><br>اَللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ، وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ<br><br>اَللَّهُمَّ اغْفِرْ لَهُ (لَهَا) وَارْحَمْهُ (هَا) وَعَافِهِ (هَا) وَاعْفُ عَنْهُ (عَنْهَا)<br><br>اَللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُ (هَا) وَلَا تَفْتِنَّا بَعْدَهُ (هَا) وَاغْفِرْ لَنَا وَلَهُ (لَهَا)",
            latin: "Takbir 2: Allaahumma shalli 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa shallaita 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim, wa baarik 'alaa sayyidinaa Muhammad wa 'alaa aali sayyidinaa Muhammad, kamaa baarakta 'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim fil-'aalamiina innaka hamiidum-majiid.<br><br>Takbir 3: Allaahummaghfir lahuu (lahaa) warhamhu (haa) wa 'aafihii (haa) wa'fu 'anhu ('anhaa).<br><br>Takbir 4: Allaahumma laa tahrimnaa ajrahuu (haa) wa laa taftinnaa ba'dahuu (haa) waghfir lanaa wa lahuu (lahaa).",
            arti: "Takbir 2: Duh Allah, mugi Panjhennengngan aparèng rahmat ta’dhim tor kabârâka’an dâ’ Kanjeng Nabi Muhammad sareng kalowargana akadhi dâ’ Nabi Ibrahim sareng kalowargana.<br><br>Takbir 3: Duh Allah, sapora mayyit ka’dinto, kasèyanè, parèngè kasèhadhân, tor sapora kasala’anna.<br><br>Takbir 4: Duh Allah, jhâ’ ngalangè kaulâ sadhâjâ dâri ganjaranna, jhâ’ aberri’ fitnah sa’amponna sèdhâna, tor sapora kaulâ sadhâjâ sareng mayyit ka’dinto."
        },
        opsiJamaah: true
    },
    {
        no: 36,
        kategori: "wajib",
        nama: "Ghaib (Jenazah Jauh)",
        rakaat: "4 Takbir (Tanpa Ruku' & Sujud) • Fardhu Kifayah",
        arabBase: "أُصَلِّي عَلَى الْمَيِّتِ الْغَائِبِ (الْمَيِّتَةِ الْغَائِبَةِ) أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ",
        latinBase: "Ushallii 'alal-mayyitil-ghaa'ibi (al-mayyitatil-ghaa'ibati) arba'a takbiiraatin fardha kifaayatin",
        artiBase: "Kaulâ neyat nyolati mayyit lakè’ (binè’) sè ghaib/jhâu empa’ takbir fardhu kifayah",
        surat: "Tata carana sami sareng Sholat Jenazah (4 Takbir: Al-Fatihah, Shalawat Ibrahimiyah, Doa Mayyit, Doa Penutup, lajhu Salam).",
        rujukan: "HR. Bukhari-Muslim (Kisah Raja Najasyi) & Kitab Fathul Qarib",
        opsiJamaah: true
    },
    {
        no: 37,
        kategori: "sunnah",
        nama: "Mutlak (Birrul Walidain)",
        rakaat: "2 Raka'at • Bakti Ka Orèng Seppo (Malam Kemmis / Juma'at)",
        arabBase: "أُصَلِّي سُنَّةً رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah (mutlak) duwâ’ raka’at ngadhep kiblat (kalabân neyat è até ngahadia’aghi ganjaranna ka’angghuy duwâ’ orèng seppo)",
        surat: "Sabbhân raka'at (Raka'at 1 & 2) maos Al-Fatihah, Ayat Kursi 5x, Al-Ikhlas 5x, Al-Falaq 5x, An-Nas 5x. Sa’amponna salam maos Istighfar 15x & Sholawat 15x.",
        rujukan: "Amaliyah Ulama Nusantara & Kitab Kanzun Najah was Surur",
        doa: {
            judul: "🤲 Doa Ka'angghuy Duwâ' Orèng Seppo Ba'da Salam",
            arab: "اَللَّهُمَّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
            latin: "Allaahummaghfir lii wa liwaalidayya warhamhumaa kamaa rabbayaanii shighaaraa.",
            arti: "Duh Allah, sapora dusa kaulâ sareng dusa duwâ’ orèng seppo kaulâ, tor kasèyanè kaḍuwâna akadhi kaḍuwâna ngaromat kaulâ è bâkto kènè’."
        },
        opsiJamaah: false
    },
    {
        no: 38,
        kategori: "sunnah",
        nama: "Qabliyah Juma'at",
        rakaat: "2 Raka'at • Sabellunna Khutbah Juma'at",
        arabBase: "أُصَلِّي سُنَّةَ الْجُمُعَةِ رَكْعَتَيْنِ قَبْلِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-jumu'ati rak'ataini qabliyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sabellunna Juma’at duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas (èlakonè sabellunna khatib ongghâ mimbar).",
        rujukan: "Kitab Al-Majmu' (Imam An-Nawawi) & Fathul Mu'in",
        opsiJamaah: false
    },
    {
        no: 39,
        kategori: "sunnah",
        nama: "Ba'diyah Juma'at",
        rakaat: "2 Raka'at (Compok) / 4 Raka'at (Masjid)",
        arabBase: "أُصَلِّي سُنَّةَ الْجُمُعَةِ رَكْعَتَيْنِ بَعْدِيَّةً مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatal-jumu'ati rak'ataini ba'diyyatan mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah sa’amponna Juma’at duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas (2 raka'at è compok oṭabâ 4 raka'at è masjid).",
        rujukan: "HR. Muslim & Kitab Minhajut Thalibin",
        opsiJamaah: false
    },
    {
        no: 40,
        kategori: "sunnah",
        nama: "Nikah (Pengantèn Anyar)",
        rakaat: "2 Raka'at • Berjamaah Lakè' (Imam) & Binè' (Ma'mum)",
        arabBase: "أُصَلِّي سُنَّةً لِلزِّفَافِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan lizzifaafi rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah nikah duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas. Sa’amponna salam nyèddhing ubun-ubun raji sambi maos doa.",
        rujukan: "Atsar Ibnu Mas'ud RA & Kitab I'anatuth Thalibin",
        doa: {
            judul: "🤲 Doa Ngastètè Ka'angghuy Raji (HR. Abu Dawud)",
            arab: "اَللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ",
            latin: "Allaahumma innii as'aluka khairahaa wa khaira maa jabaltahaa 'alaih, wa a'uudzu bika min syarrihaa wa syarri maa jabaltahaa 'alaih.",
            arti: "Duh Allah, kaulâ nyo’on kabhâghusânna raji kaulâ sareng kabhâghusân bâtek sè Panjhennengngan parèngaghi dâ’ salèrana, tor kaulâ nyalèndhung dâri kajhubâ’ânna."
        },
        opsiJamaah: true
    },
    {
        no: 41,
        kategori: "sunnah",
        nama: "Qudum (Molè dâri Safar)",
        rakaat: "2 Raka'at • È Masjid Sabellunna Maso' Compok",
        arabBase: "أُصَلِّي سُنَّةً لِلْقُدُومِ مِنَ السَّفَرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan lil-quduumi minas-safari rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah molè dâri parjhâlânan duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas (èlakonè è masjid sabellunna molè ka compok).",
        rujukan: "HR. Bukhari-Muslim & Kitab Al-Adzkar",
        opsiJamaah: false
    },
    {
        no: 42,
        kategori: "sunnah",
        nama: "Syukur (Syukrun Ni'mah)",
        rakaat: "2 Raka'at • Nyo'on Kasokkoran Nikmat Rajâ",
        arabBase: "أُصَلِّي سُنَّةَ الشُّكْرِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatasy-syukri rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah syokkor duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun. Raka'at 2: Al-Ikhlas (kajhâbhâ Sujud Syukur).",
        rujukan: "Kitab Nihayatuz Zain (Syekh Nawawi Al-Bantani)",
        opsiJamaah: false
    },
    {
        no: 43,
        kategori: "sunnah",
        nama: "Mutlak",
        rakaat: "2 Raka'at • Ta'pa Bâtes Bâkto & Jumlah",
        arabBase: "أُصَلِّي سُنَّةً رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ",
        latinBase: "Ushallii sunnatan rak'ataini mustaqbilal qiblati",
        artiBase: "Kaulâ neyat sholat sunnah mutlak duwâ’ raka’at ngadhep kiblat",
        surat: "Raka'at 1: Al-Kafirun (oṭabâ sorat ponapa saos). Raka'at 2: Al-Ikhlas (èlakonè 2 raka'at-2 raka'at è lowar bâkto karahah).",
        rujukan: "HR. Bukhari-Muslim & Kitab Minhajut Thalibin (Imam An-Nawawi)",
        opsiJamaah: false
    }
];



// ==========================================
// FUNGSI PEMUTAR AUDIO (MP3 LOKAL -> FALLBACK TTS)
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
        '1-munfarid':  '1-sobbu-munfarid.mp3',  '1-makmum':  '1-sobbu-makmum.mp3',  '1-imam':  '1-sobbu-imam.mp3',
        '2-munfarid':  '2-dhuhur-munfarid.mp3', '2-makmum':  '2-dhuhur-makmum.mp3', '2-imam':  '2-dhuhur-imam.mp3',
        '3-munfarid':  '3-asar-munfarid.mp3',   '3-makmum':  '3-asar-makmum.mp3',   '3-imam':  '3-asar-imam.mp3',
        '4-munfarid':  '4-maghrib-munfarid.mp3','4-makmum':  '4-maghrib-makmum.mp3','4-imam':  '4-maghrib-imam.mp3',
        '5-munfarid':  '5-isya-munfarid.mp3',   '5-makmum':  '5-isya-makmum.mp3',   '5-imam':  '5-isya-imam.mp3',
        '6-makmum':    '6-jumat-makmum.mp3',    '6-imam':    '6-jumat-imam.mp3',
        '7-munfarid':  '7-idul-fitri-munfarid.mp3', '7-makmum': '7-idul-fitri-makmum.mp3', '7-imam': '7-idul-fitri-imam.mp3',
        '8-munfarid':  '8-idul-adha-munfarid.mp3',  '8-makmum': '8-idul-adha-makmum.mp3',  '8-imam': '8-idul-adha-imam.mp3',
        '9-munfarid':  '9-kusuf-munfarid.mp3',      '9-makmum': '9-kusuf-makmum.mp3',      '9-imam': '9-kusuf-imam.mp3',
        '10-munfarid': '10-khusuf-munfarid.mp3',    '10-makmum':'10-khusuf-makmum.mp3',    '10-imam':'10-khusuf-imam.mp3',
        '11-munfarid': '11-istisqa-munfarid.mp3',   '11-makmum':'11-istisqa-makmum.mp3',   '11-imam':'11-istisqa-imam.mp3',
        '12-munfarid': '12-witir2-munfarid.mp3',    '12-makmum':'12-witir2-makmum.mp3',    '12-imam':'12-witir2-imam.mp3',
        '13-munfarid': '13-witir1-munfarid.mp3',    '13-makmum':'13-witir1-makmum.mp3',    '13-imam':'13-witir1-imam.mp3',
        '14-munfarid': '14-qabliyah-sobbu.mp3', '15-munfarid': '15-qabliyah-dhuhur.mp3', '16-munfarid': '16-badiyah-dhuhur.mp3',
        '17-munfarid': '17-qabliyah-asar.mp3',  '18-munfarid': '18-qabliyah-maghrib.mp3','19-munfarid': '19-badiyah-maghrib.mp3',
        '20-munfarid': '20-qabliyah-isya.mp3',  '21-munfarid': '21-badiyah-isya.mp3',   '22-munfarid': '22-tahajud.mp3',
        '23-munfarid': '23-tarawih-munfarid.mp3','23-makmum':  '23-tarawih-makmum.mp3',  '23-imam':   '23-tarawih-imam.mp3',
        '24-munfarid': '24-dhuha.mp3', '25-munfarid': '25-tahiyyatul-masjid.mp3', '26-munfarid': '26-sunnah-wudhu.mp3',
        '27-munfarid': '27-awwabin.mp3', '28-munfarid': '28-tasbih.mp3', '29-munfarid': '29-istikharah.mp3',
        '30-munfarid': '30-hajat.mp3', '31-munfarid': '31-taubat.mp3', '32-munfarid': '32-safar.mp3',
        '33-munfarid': '33-thawaf.mp3', '34-munfarid': '34-mutlak.mp3',
        '35-munfarid': '35-jenazah-munfarid.mp3', '35-makmum': '35-jenazah-makmum.mp3', '35-imam': '35-jenazah-imam.mp3',
        '36-munfarid': '36-ghaib-munfarid.mp3',   '36-makmum': '36-ghaib-makmum.mp3',   '36-imam': '36-ghaib-imam.mp3',
        '37-munfarid': '37-birrul-walidain.mp3',  '38-munfarid': '38-qabliyah-jumat.mp3', '39-munfarid': '39-badiyah-jumat.mp3',
        '40-munfarid': '40-nikah-munfarid.mp3',   '40-makmum': '40-nikah-makmum.mp3',     '40-imam': '40-nikah-imam.mp3',
        '41-munfarid': '41-qudum.mp3',            '42-munfarid': '42-syukur.mp3'

    };

    const namaFile = petaFileMp3[`${noUrut}-${modePosisi}`];
    if (namaFile) {
        pemutarAudioNiat = new Audio(`./audio/${namaFile}`);
        pemutarAudioNiat.onended = () => hentikanAudioNiat();
        pemutarAudioNiat.onerror = () => jalankanFallbackTtsLokal(teksArab, teksLatin, btnEl);
        pemutarAudioNiat.play().catch(() => jalankanFallbackTtsLokal(teksArab, teksLatin, btnEl));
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
        .replace(/aa/gi, 'a').replace(/ii/gi, 'i').replace(/uu/gi, 'u')
        .replace(/dh/gi, 'd').replace(/zh/gi, 'z').replace(/sh/gi, 's')
        .replace(/ts/gi, 's').replace(/kh/gi, 'k').replace(/['’]/g, '');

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
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// ==========================================
// FUNGSI KONTROL 4 TAB UTAMA MODAL PANDUAN
// ==========================================
function bukaModalPanduanSholat() {
    tabPanduanAktif = 'niat';
    renderModalPanduanUtama('');

    const modalEl = document.getElementById('modalPanduanSholat');
    if (!modalPanduanSholatBS && modalEl) {
        modalPanduanSholatBS = new bootstrap.Modal(modalEl);
        modalEl.addEventListener('hidden.bs.modal', hentikanAudioNiat);
    }
    if (modalPanduanSholatBS) modalPanduanSholatBS.show();
}

function gantiTabPanduan(namaTab) {
    hentikanAudioNiat();
    tabPanduanAktif = namaTab;
    renderModalPanduanUtama('');
}

function ubahPosisiNiat(posisi) {
    hentikanAudioNiat();
    posisiNiatAktif = posisi;
    const kataCari = document.getElementById('input-cari-sholat')?.value || '';
    renderModalPanduanUtama(kataCari);
}

function ubahFilterKategori(kategori) {
    hentikanAudioNiat();
    filterKategoriAktif = kategori;
    const kataCari = document.getElementById('input-cari-sholat')?.value || '';
    renderModalPanduanUtama(kataCari);
}

function saringTabelSholat(kataKunci) {
    renderModalPanduanUtama(kataKunci);
}

function hapusPencarianSholat() {
    const inputEl = document.getElementById('input-cari-sholat');
    if (inputEl) {
        inputEl.value = '';
        inputEl.focus();
    }
    renderModalPanduanUtama('');
}

function renderModalPanduanUtama(filterTeks) {
    const wadah = document.getElementById('isi-panduan-sholat');
    if (!wadah) return;

    
    const htmlTabNav =
        `<div class="sticky-top bg-white p-2 mb-2 border-bottom" style="z-index: 10; margin-top: -8px; padding-top: 8px;">` +
            `<div class="btn-group btn-group-sm w-100" role="group">` +
                `<button type="button" onclick="gantiTabPanduan('adzan')" class="btn ${tabPanduanAktif === 'adzan' ? 'btn-toska fw-bold' : 'btn-outline-secondary'} px-1" style="font-size: 10.5px;">📢 Adzan</button>` +
                `<button type="button" onclick="gantiTabPanduan('wudhu')" class="btn ${tabPanduanAktif === 'wudhu' ? 'btn-toska fw-bold' : 'btn-outline-secondary'} px-1" style="font-size: 10.5px;">💧 Wudhu</button>` +
                `<button type="button" onclick="gantiTabPanduan('niat')" class="btn ${tabPanduanAktif === 'niat' ? 'btn-toska fw-bold' : 'btn-outline-secondary'} px-1" style="font-size: 10.5px;">🤲 Niat &amp; Wirid</button>` +
                `<button type="button" onclick="gantiTabPanduan('bacaan')" class="btn ${tabPanduanAktif === 'bacaan' ? 'btn-toska fw-bold' : 'btn-outline-secondary'} px-1" style="font-size: 10.5px;">📖 Bacaan</button>` +
                `<button type="button" onclick="bukaModalSuratPendek('')" class="btn btn-outline-success px-1 fw-bold" style="font-size: 10.5px;">📜 Surat</button>` +
            `</div>` +
        `</div>`;

    // TAB 1: ADZAN & IQAMAH
    if (tabPanduanAktif === 'adzan') {
        const kontenAdzan = DATA_ADZAN_IQAMAH.map(blok => {
            if (blok.baris) {
                const barisHtml = blok.baris.map(b =>
                    `<div class="p-2 mb-2 rounded bg-white border">` +
                        `<div class="small fw-bold text-secondary mb-1">🎙️ Muadzin:</div>` +
                        `<div class="text-end teks-arab-kalender" dir="rtl" style="font-size: 17px; line-height: 1.8;">${b.muadzinArab}</div>` +
                        `<div class="fst-italic text-muted small mb-2">${b.muadzinLatin}</div>` +
                        `<div class="small fw-bold text-toska border-top pt-1 mb-1">💬 Jâwâbhân:</div>` +
                        `<div class="text-end teks-arab-kalender text-success" dir="rtl" style="font-size: 17px; line-height: 1.8;">${b.jawabArab}</div>` +
                        `<div class="fst-italic text-dark small">${b.jawabLatin}</div>` +
                        `<div class="text-secondary mt-1" style="font-size: 10.5px;">${b.arti}</div>` +
                    `</div>`
                ).join('');
                return `<div class="p-2 mb-3 rounded-3 bg-light border"><strong class="d-block text-toska mb-1">${blok.judul}</strong><p class="small text-secondary mb-2">${blok.ket}</p>${barisHtml}</div>`;
            }
            return `<div class="p-2 mb-2 rounded-3 bg-light border">` +
                `<strong class="d-block text-toska mb-2">${blok.judul}</strong>` +
                `<div class="p-2 mb-1 rounded bg-white border text-end teks-arab-kalender" dir="rtl" style="font-size: 18px; line-height: 1.9;">${blok.arab}</div>` +
                `<div class="fst-italic text-dark mb-1" style="font-size: 11px;">${blok.latin}</div>` +
                `<div class="text-secondary small border-top pt-1 mt-1">${blok.arti}</div>` +
            `</div>`;
        }).join('');

        wadah.innerHTML = htmlTabNav + kontenAdzan;
        return;
    }

    // TAB 2: WUDHU & TAYAMMUM
    if (tabPanduanAktif === 'wudhu') {
        const kontenWudhu = DATA_WUDHU_TAYAMMUM.map(blok => {
            const ketHtml = blok.ket
                ? `<small class="text-muted d-block mb-2" style="font-size: 10.5px;">${blok.ket}</small>`
                : '';
            const arabHtml = blok.arab
                ? `<div class="p-2 mb-1 rounded bg-white border text-end teks-arab-kalender" dir="rtl" style="font-size: 18px; line-height: 1.9;">${blok.arab}</div>` +
                  `<div class="fst-italic text-dark mb-1" style="font-size: 11px;">${blok.latin}</div>` +
                  `<div class="text-secondary small border-top pt-1 mb-2">${blok.arti}</div>`
                : '';
            const poinHtml = blok.poin
                ? `<div class="d-flex flex-column gap-1 mt-1">${blok.poin.map(p => `<div class="p-2 bg-white rounded border small text-dark">${p}</div>`).join('')}</div>`
                : '';
            return `<div class="p-2 mb-2 rounded-3 bg-light border"><strong class="d-block text-toska mb-1">${blok.judul}</strong>${ketHtml}${arabHtml}${poinHtml}</div>`;
        }).join('');

        wadah.innerHTML = htmlTabNav + kontenWudhu;
        return;
    }


    // TAB 4: BACAAN SHOLAT LENGKAP, 13 RUKUN SHOLAT & WIRID BA'DA SHOLAT
    if (tabPanduanAktif === 'bacaan') {
        const kontenBacaan = DATA_BACAAN_SHOLAT.map(item =>
            `<div class="p-2 mb-2 rounded-3 bg-light border">` +
                `<strong class="d-block text-toska mb-1">${item.judul}</strong>` +
                `${item.ket ? `<small class="text-muted d-block mb-2" style="font-size: 10.5px;">${item.ket}</small>` : ''}` +
                `<div class="p-2 mb-1 rounded bg-white border text-end teks-arab-kalender" dir="rtl" style="font-size: 18px; line-height: 1.9;">${item.arab}</div>` +
                `<div class="fst-italic text-dark mb-1" style="font-size: 11px;">${item.latin}</div>` +
                `<div class="text-secondary small border-top pt-1 mt-1">${item.arti}</div>` +
            `</div>`
        ).join('');

        const blokRukun =
            `<div class="mt-3 pt-3 border-top">` +
                `<div class="p-2 mb-2 rounded-3 bg-toska text-white fw-bold small">🏛️ Tello Bellâs (13) Rukun Sholat (Madzhab Syafi'i)</div>` +
                `<div class="d-flex flex-column gap-1">` +
                    DAFTAR_RUKUN_SHOLAT.map(r => `<div class="p-2 bg-white rounded border small text-dark">${r}</div>`).join('') +
                `</div>` +
            `</div>`;

        const blokWiridBawah =
            `<div class="mt-3 pt-3 border-top">` +
                `<div class="p-2 mb-2 rounded-3 bg-toska text-white fw-bold small">📿 Wirid &amp; Doa Ba'da Sholat (Amaliyah Aswaja)</div>` +
                DATA_WIRID_SHOLAT.map(w =>
                    `<div class="p-2 mb-2 rounded-3 bg-light border">` +
                        `<strong class="d-block text-toska mb-1">${w.judul}</strong>` +
                        `<div class="p-2 mb-1 rounded bg-white border text-end teks-arab-kalender" dir="rtl" style="font-size: 17.5px; line-height: 1.9;">${w.arab}</div>` +
                        `<div class="fst-italic text-dark mb-1" style="font-size: 11px;">${w.latin}</div>` +
                        `<div class="text-secondary" style="font-size: 10.5px;">${w.arti}</div>` +
                    `</div>`
                ).join('') +
            `</div>`;

        wadah.innerHTML = htmlTabNav + kontenBacaan + blokRukun + blokWiridBawah;
        return;
    }


    // TAB 3 (DEFAULT): NIAT SHOLAT + QUNUT + WIRID BA'DA SHOLAT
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
            ? `<span class="badge bg-warning text-dark mt-1" style="font-size: 9px;">${mode === 'makmum' ? "Ma'mum" : (mode === 'imam' ? "Imam" : "Dhibi'")}</span>`
            : '';

        const teksSuratHtml = typeof tautkanNamaSurat === 'function' ? tautkanNamaSurat(item.surat, false) : item.surat;
        // lalu ganti ${item.surat} di dalam blokSurat menjadi ${teksSuratHtml}
        const blokSurat = item.surat
            ? `<div class="mt-2 p-2 rounded bg-white border-start border-3 border-info" style="font-size: 10.5px;">` +
                `<strong class="text-toska d-block">📖 Sorat Tiap Raka'at:</strong>` +
                `<span class="text-dark d-block">${teksSuratHtml}</span>` +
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
                    `<div class="p-2 mb-1 rounded bg-light border text-end teks-arab-kalender" dir="rtl" style="font-size: 17px; line-height: 1.9;">${arabQunut}</div>` +
                    `<div class="fst-italic text-dark mb-1" style="font-size: 10.5px;">${latinQunut}</div>` +
                    `<div class="text-secondary">${item.qunut.arti}</div>` +
                `</div>`;
        }

        const blokDoaSunnah = item.doa
            ? `<div class="mt-2 p-2 rounded bg-white border-start border-3 border-warning" style="font-size: 10.5px;">` +
                `<strong class="text-toska d-block mb-1">${item.doa.judul}:</strong>` +
                `<div class="p-2 mb-1 rounded bg-light border text-end teks-arab-kalender" dir="rtl" style="font-size: 17px; line-height: 1.9;">${item.doa.arab}</div>` +
                `<div class="fst-italic text-dark mb-1" style="font-size: 10.5px;">${item.doa.latin}</div>` +
                `<div class="text-secondary">${item.doa.arti}</div>` +
              `</div>`
            : '';

        return `<tr ${bgBaris}>` +
            `<td class="align-top pt-2" style="width: 15%;">` +
                `<strong style="font-size: 13px;" class="d-block fw-bold text-dark lh-sm">${item.nama}</strong>` +
                `<small class="text-muted d-block mt-1" style="font-size: 10px;">${item.rakaat}</small>` +
                `${lencana}${infoPosisi}` +
            `</td>` +
            `<td class="align-top pt-2">` +
                `<div class="d-flex justify-content-end mb-1">` +
                    `<button type="button" onclick="putarAudioNiat(${item.no}, '${mode}', '${teksArabAman}', '${teksLatinAman}', this)" class="btn btn-outline-success btn-sm py-0 px-2 fw-semibold" style="font-size: 10.5px;">🔊 Dengarkan</button>` +
                `</div>` +
                `<div class="p-2 mb-1 rounded bg-light border text-end teks-arab-kalender" dir="rtl" style="font-size: 17.5px; line-height: 1.85;">${teksArabPenuh}</div>` +
                `<div class="fst-italic text-dark mb-1" style="font-size: 11px;">${teksLatinPenuh}</div>` +
                `<div class="text-secondary" style="font-size: 10.5px;">${item.artiBase}${tmbArti}</div>` +
                `${blokSurat}${blokQunut}${blokDoaSunnah}` +
            `</td>` +
        `</tr>`;
    }).join('');

    const tbodyExist = document.getElementById('tbody-daftar-sholat');
    if (tbodyExist && document.activeElement?.id === 'input-cari-sholat') {
        tbodyExist.innerHTML = barisTabel || `<tr><td colspan="2" class="text-center text-muted py-4">Sholat sè èsarè ta’ ètemmo.</td></tr>`;
        return;
    }

    const opsiDatalist = DAFTAR_SHOLAT.map(item =>
        `<option value="${item.nama}">${item.rakaat}</option>`
    ).join('');


        const navTabPolos =
        `<div class="btn-group btn-group-sm w-100 mb-2" role="group">` +
            `<button type="button" onclick="gantiTabPanduan('adzan')" class="btn btn-outline-secondary px-1" style="font-size: 10.5px;">📢 Adzan</button>` +
            `<button type="button" onclick="gantiTabPanduan('wudhu')" class="btn btn-outline-secondary px-1" style="font-size: 10.5px;">💧 Wudhu</button>` +
            `<button type="button" onclick="gantiTabPanduan('niat')" class="btn btn-toska fw-bold px-1" style="font-size: 10.5px;">🤲 Niat &amp; Wirid</button>` +
            `<button type="button" onclick="gantiTabPanduan('bacaan')" class="btn btn-outline-secondary px-1" style="font-size: 10.5px;">📖 Bacaan</button>` +
            `<button type="button" onclick="bukaModalSuratPendek('')" class="btn btn-outline-success px-1 fw-bold" style="font-size: 10.5px;">📜 Surat</button>`+
        `</div>`;

    wadah.innerHTML =
        `<div class="sticky-top bg-white p-2 mb-2 border-bottom" style="z-index: 10; margin-top: -8px; padding-top: 8px;">` +
            navTabPolos +
            `<div class="input-group input-group-sm mb-2">` +
                `<input type="text" id="input-cari-sholat" list="list-pilihan-sholat" value="${teksAmanAttr}" oninput="saringTabelSholat(this.value)" onchange="saringTabelSholat(this.value)" class="form-control" placeholder="🔍 Ketik oṭabâ pèlè daftar sholat...">` +
                `${teksAsli ? `<button type="button" onclick="hapusPencarianSholat()" class="btn btn-outline-secondary fw-bold" title="Hapus pencarian">✕</button>` : ''}` +
            `</div>` +
            `<datalist id="list-pilihan-sholat">${opsiDatalist}</datalist>` +
            `<div class="d-flex gap-1">` +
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
                        `<th>Nama</th>` +
                        `<th>Niat &amp; Bacaan Surat</th>` +
                    `</tr>` +
                `</thead>` +
                `<tbody id="tbody-daftar-sholat">` +
                    `${barisTabel || '<tr><td colspan="2" class="text-center text-muted py-4">Sholat sè èsarè ta’ ètemmo.</td></tr>'}` +
                `</tbody>` +
            `</table>` +
        `</div>`;

}



function cekApakahRebbhuWekasan() {
    try {
        if (typeof HisabMaduraJS === 'function') {
            const now = new Date();
            const jamStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            const lat = parseFloat(document.getElementById('input-lat')?.value) || -7.01;
            const lon = parseFloat(document.getElementById('input-lon')?.value) || 113.86;
            const kor = parseInt(document.getElementById('input-koreksi')?.value ?? '1', 10);

            const hisab = new HisabMaduraJS();
            const hasil = hisab.analisisWaktu(now.getFullYear(), now.getMonth() + 1, now.getDate(), jamStr, lat, lon, 7, 'umum', kor);
            const tglH = hasil?.verdict?.tgl_hijriah || '';
            const infoWkt = hasil?.verdict?.info_waktu || '';

            return tglH.includes('Safar') && infoWkt.includes('Rebbhu') && (hasil?.rincian_kitab?.["7. Nahas Bulân"] || '').includes('Rebbhu Wekasan');
        }
    } catch (e) {}
    return false;
}

function ambilDaftarSholatPerSesi(namaWaktu) {
    const w = String(namaWaktu || '').toLowerCase();
    const isHariJumat = new Date().getDay() === 5; // 5 = Jumat

    // 1. Waktu Subuh / Imsak
    if (w.includes('subuh') || w.includes('sobbu') || w.includes('imsak')) {
        return [
            { label: "Qabliyah Sobbu", cari: "Fajar (Qabliyah Sobbu)" },
            { label: "Sobbu",          cari: "Sobbu" }
        ];
    }

    // 2. Waktu Terbit / Syuruq (Waktu Karahah)
    if (w.includes('terbit') || w.includes('syuruq')) {
        return [];
    }

    // 3. Waktu Dhuha (Otomatis tambah Lidaf'il Bala jika Rebbhu Wekasan)
    if (w.includes('dhuha')) {
        const daftarDhuha = [
            { label: "Dhuha", cari: "Dhuha" }
        ];
        if (cekApakahRebbhuWekasan()) {
            daftarDhuha.push({ label: "Lidaf'il Bala", cari: "Mutlak (Lidaf'il Bala)" });
        }
        daftarDhuha.push({ label: "Mutlak", cari: "Mutlak" });
        return daftarDhuha;
    }

    // 4. Waktu Dhuhur / Jumat
    if (w.includes('dhuhur') || w.includes('dzuhur') || w.includes('juma')) {
        if (isHariJumat || w.includes('juma')) {
            return [
                { label: "Qabliyah Juma'at", cari: "Qabliyah Juma'at" },
                { label: "Juma'at",          cari: "Juma'at" },
                { label: "Ba'diyah Juma'at", cari: "Ba'diyah Juma'at" },
                { label: "Qabliyah Dhuhur",  cari: "Rawatib Qabliyah Dhuhur" },
                { label: "Dhuhur",           cari: "Dhuhur" },
                { label: "Ba'diyah Dhuhur",  cari: "Rawatib Ba'diyah Dhuhur" }
            ];
        }
        return [
            { label: "Qabliyah Dhuhur", cari: "Rawatib Qabliyah Dhuhur" },
            { label: "Dhuhur",          cari: "Dhuhur" },
            { label: "Ba'diyah Dhuhur", cari: "Rawatib Ba'diyah Dhuhur" },
            { label: "Mutlak",          cari: "Mutlak" }
        ];
    }

    // 5. Waktu Asar (Tanpa Ba'diyah karena masuk waktu karahah)
    if (w.includes('asar') || w.includes('ashar')) {
        return [
            { label: "Qabliyah Asar", cari: "Rawatib Qabliyah Asar" },
            { label: "Asar",          cari: "Asar" }
        ];
    }

    // 6. Waktu Maghrib
    if (w.includes('maghrib')) {
        return [
            { label: "Qabliyah Maghrib", cari: "Rawatib Qabliyah Maghrib" },
            { label: "Maghrib",          cari: "Maghrib" },
            { label: "Ba'diyah Maghrib", cari: "Rawatib Ba'diyah Maghrib" },
            { label: "Awwabin",          cari: "Awwabin" }
        ];
    }

    // 7. Waktu Isya' / Tengah Malam (Witir di akhir sebagai penutup)
    if (w.includes('isya')) {
        return [
            { label: "Qabliyah Isya'",    cari: "Rawatib Qabliyah Isya'" },
            { label: "Isya'",             cari: "Isya'" },
            { label: "Ba'diyah Isya'",    cari: "Rawatib Ba'diyah Isya'" },
            { label: "Tahajud",           cari: "Tahajud" },
            { label: "Tasbih",            cari: "Tasbih" },
            { label: "Taubat",            cari: "Taubat" },
            { label: "Hajat",             cari: "Hajat" },
            { label: "Istikharah",        cari: "Istikharah" },
            { label: "Birrul Walidain",   cari: "Mutlak (Birrul Walidain)" },
            { label: "Lidaf'il Bala",     cari: "Mutlak (Lidaf'il Bala)" },
            { label: "Mutlak",            cari: "Mutlak" },
            { label: "Witir (2 Raka'at)", cari: "Witir (2 Raka'at)" },
            { label: "Witir (1 Raka'at)", cari: "Witir (1 Raka'at)" }
        ];
    }

    return [{ label: "Mutlak", cari: "Mutlak" }];
}

function ambilDaftarSholatSesuaiWaktu(namaWaktuBerikut) {
    const w = String(namaWaktuBerikut || '').toLowerCase();
    let waktuSebelumnya = '';

    if (w.includes('subuh') || w.includes('sobbu') || w.includes('imsak')) {
        waktuSebelumnya = 'isya';
    } else if (w.includes('terbit') || w.includes('syuruq') || w.includes('dhuha')) {
        waktuSebelumnya = 'sobbu';
    } else if (w.includes('dhuhur') || w.includes('dzuhur') || w.includes('juma')) {
        waktuSebelumnya = 'dhuha';
    } else if (w.includes('asar') || w.includes('ashar')) {
        waktuSebelumnya = 'dhuhur';
    } else if (w.includes('maghrib')) {
        waktuSebelumnya = 'asar';
    } else if (w.includes('isya')) {
        waktuSebelumnya = 'maghrib';
    }

    const daftarLalu = waktuSebelumnya ? ambilDaftarSholatPerSesi(waktuSebelumnya) : [];
    const daftarNanti = ambilDaftarSholatPerSesi(namaWaktuBerikut);

    // Gabungkan waktu sebelumnya + waktu berikutnya tanpa duplikat
    const gabungan = [...daftarLalu, ...daftarNanti];
    const unik = [];
    const sudahAda = new Set();

    gabungan.forEach(item => {
        if (!sudahAda.has(item.cari)) {
            sudahAda.add(item.cari);
            unik.push(item);
        }
    });

    return unik.length > 0 ? unik : [{ label: "Mutlak", cari: "Mutlak" }];
}





function bukaNiatSholatSpesifik(kataCari) {
    tabPanduanAktif = 'niat';
    filterKategoriAktif = 'semua';
    renderModalPanduanUtama(kataCari);

    const modalEl = document.getElementById('modalPanduanSholat');
    if (!modalPanduanSholatBS && modalEl) {
        modalPanduanSholatBS = new bootstrap.Modal(modalEl);
        modalEl.addEventListener('hidden.bs.modal', hentikanAudioNiat);
    }
    if (modalPanduanSholatBS) modalPanduanSholatBS.show();
}

function bersihkanNamaSurat(teks) {
    if (!teks || teks === '-') return '-';
    let hasil = String(teks)
        // Ganti 'oṭabâ' (baik di dalam kurung maupun di luar) tanpa \b
        .replace(/\(\s*oṭabâ\s+([^)]+)\)/gi, ' / $1')
        .replace(/oṭabâ/gi, '/')
        // Hapus keterangan lain di dalam tanda kurung (...) agar ringkas di kolom tabel
        .replace(/\s*\([^)]*\)/g, '')
        // Hapus keterangan "Al-Fatihah" beserta kata penghubungnya
        .replace(/Al-Fatihah\s*(\+|,|&|lajhu\s+maos|sareng)?\s*/gi, '')
        // Hapus kata awalan "Surah" atau "Sorat"
        .replace(/\b(Surah|Sorat)\s+/gi, '')
        // Ganti koma atau "sareng" menjadi pemisah '+' (dalam satu rakaat)
        .replace(/\s*(?:,|sareng)\s*/gi, ' + ')
        // Rapikan spasi di sekitar tanda '/'
        .replace(/\s*\/\s*/g, ' / ')
        // Hapus kata "saos" jika berdiri sendiri
        .replace(/^saos$/i, '-')
        .replace(/\s+/g, ' ')
        .trim();

    return hasil || '-';
}


function ekstrakSuratRakaatRingkas(itemSholat) {
    if (!itemSholat || !itemSholat.surat) {
        return { jmlRakaat: '-', suratRingkas: '-' };
    }

    const jmlRakaat = (itemSholat.rakaat || '')
        .split('•')[0]
        .replace(/\s*\([^)]*\)/g, '')
        .replace(/2 Raka'at\s*\/\s*4 Raka'at/i, "2 / 4 Raka'at")
        .trim() || '-';

    const s = itemSholat.surat;

    // 1. Peta khusus untuk sholat dengan format bacaan unik & ringkas
        const petaSuratKhusus = {
        1:  "Thiwalul Mufashshal / As-Sajdah • Al-Insan",
        2:  "Asy-Syams • Al-Lail",
        3:  "Ad-Dhuha • Al-Insyirah",
        4:  "Al-Kafirun • Al-Ikhlas",
        5:  "At-Tin • Al-'Alaq",
        6:  "Al-Jumu'ah • Al-Munafiqun",
        9:  "Al-Baqarah • Ali 'Imran",
        10: "Al-Baqarah • Ali 'Imran",
        13: "Al-Ikhlas + Al-Falaq + An-Nas",
        23: "At-Takatsur s/d Al-Lahab • Al-Ikhlas",
        28: "At-Takatsur • Al-'Ashr • Al-Kafirun • Al-Ikhlas",
        34: "Al-Kautsar 17x + Al-Ikhlas 5x + Al-Falaq + An-Nas (Tiap Raka'at)",
        35: "Shalawat • Doa Mayyit",
        36: "Shalawat • Doa Mayyit",
        37: "Ayat Kursi 5x + Al-Ikhlas 5x + Al-Falaq 5x + An-Nas 5x (Tiap Raka'at)"
    };


    if (petaSuratKhusus[itemSholat.no]) {
        return {
            jmlRakaat,
            suratRingkas: petaSuratKhusus[itemSholat.no]
        };
    }

    // 2. Pola bacaan sama tiap raka'at (Lidaf'il Bala' No. 34 & Birrul Walidain No. 37)
    if (s.includes("Sabbhân raka'at")) {
        const isi = bersihkanNamaSurat(s.split('maos')[1]?.split('.')[0]);
        return { jmlRakaat, suratRingkas: isi };
    }

    // 3. Pola Raka'at 1–2 dan Raka'at 3–4
    const m12 = s.match(/Raka'at\s*1[–-]2\s*:\s*([^.]+)/i);
    const m34 = s.match(/Raka'at\s*3(?:[–-]4)?\s*:\s*([^.]+)/i);
    if (m12) {
        const b12 = bersihkanNamaSurat(m12[1]);
        const b34 = m34 ? bersihkanNamaSurat(m34[1]) : '-';
        return {
            jmlRakaat,
            suratRingkas: b34 !== '-' ? `${b12} • ${b34}` : b12
        };
    }

    // 4. Pola Raka'at 1: ... Raka'at 2: ... (Id, Witir 2, Rawatib, Dhuha, dll.)
    const m1 = s.match(/Raka'at\s*1(?:\s*\([^)]+\))?\s*:\s*([^.]+)/i);
    const m2 = s.match(/Raka'at\s*2(?:\s*\([^)]+\))?\s*:\s*([^.]+)/i);
    if (m1 && m2) {
        const b1 = bersihkanNamaSurat(m1[1]);
        const b2 = bersihkanNamaSurat(m2[1].split(',')[0]);
        return {
            jmlRakaat,
            suratRingkas: b1 === b2 ? b1 : `${b1} • ${b2}`
        };
    }

    // 5. Pola 1 Raka'at (Witir 1 Raka'at - No. 13)
    if (jmlRakaat.startsWith("1 Raka'at")) {
        const isi = bersihkanNamaSurat(s.replace(/^Raka'at\s*1\s*:\s*/i, '').split('.')[0]);
        return { jmlRakaat, suratRingkas: isi };
    }

    // 6. Fallback umum
    const bagianTitik = s.split(/\.\s+/)
        .map(b => b.replace(/\.$/, '').trim())
        .filter(b => b && !b.startsWith('(') && !/^(Sa’amponna|Èterrossaghi|Disunnahkan)/i.test(b));

    if (bagianTitik.length >= 2) {
        const s1 = bersihkanNamaSurat(bagianTitik[0]);
        const s2 = bersihkanNamaSurat(bagianTitik[1]);
        return {
            jmlRakaat,
            suratRingkas: s1 === s2 ? s1 : `${s1} • ${s2}`
        };
    }

    return { jmlRakaat, suratRingkas: bersihkanNamaSurat(bagianTitik[0] || s) };
}



let tampilkanSemuaBannerSholat = false;

function ubahModeSemuaBannerSholat() {
    tampilkanSemuaBannerSholat = !tampilkanSemuaBannerSholat;
    perbaruiBannerNotifSholat();
}

function ringkasNamaSholat(nama) {
    return String(nama || '')
        .replace(/^Rawatib\s+/i, '')
        .replace(/^Mutlak\s*\(([^)]+)\)/i, '$1')
        .replace(/\s*\([^)]*\)/g, '')
        .trim();
}

function perbaruiBannerNotifSholat() {
    const wadahBanner  = document.getElementById('notif-sholat-aktif');
    const elNamaTarget = document.getElementById('sholat-berikut-nama');
    if (!wadahBanner || !elNamaTarget) return;

    let daftarTampil = [];

        if (tampilkanSemuaBannerSholat) {
        daftarTampil = DAFTAR_SHOLAT.map(item => ({
            label: ringkasNamaSholat(item.nama),
            cari: item.nama,
            itemAsli: item
        }));
    } else {
        const daftarRujukan = ambilDaftarSholatSesuaiWaktu(elNamaTarget.textContent.trim());
        daftarTampil = daftarRujukan.map(rujukan => {
            const targetCari = rujukan.cari.toLowerCase();
            const itemAsli = DAFTAR_SHOLAT.find(d => d.nama.toLowerCase() === targetCari)
                || DAFTAR_SHOLAT.find(d => d.nama.toLowerCase().includes(targetCari));
            return {
                label: ringkasNamaSholat(rujukan.label),
                cari: rujukan.cari,
                itemAsli
            };
        });
    }


    if (daftarTampil.length === 0) {
        wadahBanner.innerHTML = '';
        return;
    }
        const barisTabel = daftarTampil.map((data, idx) => {
        const kataAman = data.cari.replace(/'/g, "\\'");
        const rkt = ekstrakSuratRakaatRingkas(data.itemAsli);
        const suratBannerHtml = typeof tautkanNamaSurat === 'function' ? tautkanNamaSurat(rkt.suratRingkas, true) : rkt.suratRingkas;

        return `<tr onclick="bukaNiatSholatSpesifik('${kataAman}')" role="button" class="border-bottom border-white border-opacity-10" style="cursor: pointer;">` +
            `<td class="text-center text-white-50 align-top" style="width: 24px;">${idx + 1}</td>` +
            `<td class="fw-bold text-warning align-top text-nowrap">${data.label}</td>` +
            `<td class="text-white align-top text-nowrap">${rkt.jmlRakaat}</td>` +
            `<td class="text-white align-top">${suratBannerHtml}</td>` +
        `</tr>`;
    }).join('');


    const teksTombol = tampilkanSemuaBannerSholat
        ? `🔼 Ringkes (Sesuai Bâkto)`
        : `📋 Tampilkan Semua Sholat (${DAFTAR_SHOLAT.length})`;

    wadahBanner.innerHTML =
        `<div class="rounded-3 border border-white border-opacity-25 overflow-hidden" style="background-color:rgba(0,0,0,.41); ">` +
            `<div class="table-responsive">` +
                `<table class="table table-sm table-borderless align-middle mb-0 text-white" style="font-size: 11px; --bs-table-bg: transparent;">` +
                    `<thead class="border-bottom border-white border-opacity-25 text-white text-uppercase">` +
                        `<tr>` +
                            `<th class="text-center text-white" style="width: 24px;">NO</th>` +
                            `<th class="text-start text-white">NAMA</th>` +
                            `<th class="text-start text-white">ROKAAT</th>` +
                            `<th class="text-start text-white">BACAAN SURAT TIAP ROKAAT</th>` +
                        `</tr>` +
                    `</thead>` +
                    `<tbody>` +
                        barisTabel +
                    `</tbody>` +
                `</table>` +
            `</div>` +
            `<div class="border-top border-white border-opacity-25 text-center py-1">` +
                `<button type="button" onclick="ubahModeSemuaBannerSholat()" class="btn btn-sm text-white fw-semibold py-0 px-2" style="font-size: 10px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25);">` +
                    `${teksTombol}` +
                `</button>` +
            `</div>` +
        `</div>`;
}
function perbaruiBannerNotifSholat() {
    const wadahBanner  = document.getElementById('notif-sholat-aktif');
    const elNamaTarget = document.getElementById('sholat-berikut-nama');
    if (!wadahBanner || !elNamaTarget) return;

    let daftarTampil = [];

    if (tampilkanSemuaBannerSholat) {
        daftarTampil = DAFTAR_SHOLAT.map(item => ({
            label: ringkasNamaSholat(item.nama),
            cari: item.nama,
            itemAsli: item
        }));
    } else {
        const daftarRujukan = ambilDaftarSholatSesuaiWaktu(elNamaTarget.textContent.trim());
        daftarTampil = daftarRujukan.map(rujukan => {
            const targetCari = rujukan.cari.toLowerCase();
            const itemAsli = DAFTAR_SHOLAT.find(d => d.nama.toLowerCase() === targetCari)
                || DAFTAR_SHOLAT.find(d => d.nama.toLowerCase().includes(targetCari));
            return {
                label: ringkasNamaSholat(rujukan.label),
                cari: rujukan.cari,
                itemAsli
            };
        });
    }

    if (daftarTampil.length === 0) {
        wadahBanner.innerHTML = '';
        return;
    }

    const barisTabel = daftarTampil.map((data, idx) => {
        const kataAman = data.cari.replace(/'/g, "\\'");
        const rkt = ekstrakSuratRakaatRingkas(data.itemAsli);
        const angkaRakaat = (rkt.jmlRakaat || '').replace(/\s*(Raka'at|Takbir)/gi, '').trim();
        const labelDenganAngka = angkaRakaat && angkaRakaat !== '-'
            ? `${data.label} <span class="text-white fw-normal">${angkaRakaat}</span>`
            : data.label;
        const suratBannerHtml = typeof tautkanNamaSurat === 'function'
            ? tautkanNamaSurat(rkt.suratRingkas, true)
            : rkt.suratRingkas;

        return `<tr onclick="bukaNiatSholatSpesifik('${kataAman}')" role="button" class="border-bottom border-white border-opacity-10" style="cursor: pointer;">` +
            `<td class="text-center text-white-50 align-top" style="width: 21px;">${idx + 1}</td>` +
            `<td class="fw-bold text-warning align-top text-nowrap">${labelDenganAngka}</td>` +
            `<td class="text-white align-top">${suratBannerHtml}</td>` +
        `</tr>`;
    }).join('');

    const teksTombol = tampilkanSemuaBannerSholat
        ? `🔼 Ringkes (Sesuai Bâkto)`
        : `📋 Tampilkan Semua Sholat (${DAFTAR_SHOLAT.length})`;

    wadahBanner.innerHTML =
        `<div class="rounded-3 border border-white border-opacity-25 overflow-hidden" style="background-color:rgba(0,0,0,.41); ">` +
            `<div class="table-responsive">` +
                `<table class="table table-sm table-borderless align-middle mb-0 text-white" style="font-size: 12px; --bs-table-bg: transparent;">` +
                    `<thead class="border-bottom border-white border-opacity-25 text-white text-uppercase">` +
                        `<tr>` +
                            `<th class="text-center text-white" style="width: 21px;">NO</th>` +
                            `<th class="text-start text-white">NAMA</th>` +
                            `<th class="text-start text-white">BACAAN SURAT TIAP ROKAAT</th>` +
                        `</tr>` +
                    `</thead>` +
                    `<tbody>` +
                        barisTabel +
                    `</tbody>` +
                `</table>` +
            `</div>` +
            `<div class="border-top border-white border-opacity-25 text-center py-1">` +
                `<button type="button" onclick="ubahModeSemuaBannerSholat()" class="btn btn-sm text-white fw-semibold py-0 px-2" style="font-size: 10px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25);">` +
                    `${teksTombol}` +
                `</button>` +
            `</div>` +
        `</div>`;
}


setInterval(perbaruiBannerNotifSholat, 1000);



