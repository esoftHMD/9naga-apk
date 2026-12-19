// surat-pendek.js - Kumpulan Lengkap Surat Pendek & Ayat Pilihan dalam Sholat
// Dilengkapi Arab, Latin, Terjemahan Bahasa Madura, Pencarian & Audio

let modalSuratPendekBS = null;
let tombolAudioSuratAktif = null;

const DATA_SURAT_PENDEK = [
    {
        id: "ayat-kursi",
        nama: "Ayat Kursi (Al-Baqarah: 255)",
        kategori: "Ayat Pilihan",
        ayat: "1 Ayat • Madaniyah",
        arab: "اَللهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        latin: "Allaahu laa ilaaha illaa huwal-hayyul-qayyuum, laa ta'khudzuhuu sinatuw-wa laa naum, lahuu maa fis-samaawaati wa maa fil-ardh, man dzalladzii yasyfa'u 'indahuu illaa bi'idznih, ya'lamu maa baina aidiihim wa maa khalfahum, wa laa yuhiithuuna bisyai'im-min 'ilmihii illaa bimaa syaa', wasi'a kursiyyuhus-samaawaati wal-ardh, wa laa ya'uuduhuu hifzhuhumaa wa huwal-'aliyyul-'azhiim.",
        arti: "Allah, tadâ’ Pangèran kajhâbhâ Salèrana Sè Maha Oḍi’ tor Sè Ngoros sadhâjâ makhlok, ta’ ngantok tor ta’ asarèn. Kaghunganna Salèrana ponapa sè bâdâ è langngè’ sareng è bhumè. Kursi Allah malèpothè langngè’ sareng bhumè, tor Salèrana Maha Tèngghi tor Maha Aghung."
    },
    {
        id: "akhir-al-baqarah",
        nama: "Akhir Al-Baqarah (Ayat 285–286)",
        kategori: "Ayat Pilihan",
        ayat: "2 Ayat • Madaniyah",
        arab: "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ وَقَالُوا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ﴿٢٨٥﴾ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ ﴿٢٨٦﴾",
        latin: "Aamanar-rasuulu bimaa unzila ilaihi mir-rabbihii wal-mu'minuun, kullun aamana billaahi wa malaa'ikatihii wa kutubihii wa rusulih, laa nufarriqu baina ahadim-mir-rusulih, wa qaaluu sami'naa wa atha'naa ghufraanaka rabbanaa wa ilaikal-mashiir (285). Laa yukallifullaahu nafsan illaa wus'ahaa, lahaa maa kasabat wa 'alaihaa maktasabat, rabbanaa laa tu'aakhidznaa in nasiinaa au akhtha'naa, rabbanaa wa laa tahmil 'alainaa ishran kamaa hamaltahuu 'alalladziina min qablinaa, rabbanaa wa laa tuhammilnaa maa laa thaaqata lanaa bih, wa'fu 'annaa waghfir lanaa warhamnaa anta maulaanaa fanshurnaa 'alal-qaumil-kaafiriin (286).",
        arti: "Rasul (Muhammad) ampon iman dâ’ Al-Qur'an sè ètoronaghi dâ’ Salèrana dâri Pangèrana, sapanèka jhughân orèng-orèng mu'min... Duh Pangèran kaulâ, sapora kaulâ, ampuni kaulâ, tor kasèyanè kaulâ."
    },
    {
        id: "as-sajdah-pilihan",
        nama: "Surah As-Sajdah (Ayat 15–17)",
        kategori: "Ayat Pilihan",
        ayat: "3 Ayat • Makkiyah (Ayat Sajdah)",
        arab: "إِنَّمَا يُؤْمِنُ بِآيَاتِنَا الَّذِينَ إِذَا ذُكِّرُوا بِهَا خَرُّوا سُجَّدًا وَسَبَّحُوا بِحَمْدِ رَبِّهِمْ وَهُمْ لَا يَسْتَكْبِرُونَ ۩ ﴿١٥﴾ تَتَجَافَى جُنُوبُهُمْ عَنِ الْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ ﴿١٦﴾ فَلَا تَعْلَمُ نَفْسٌ مَا أُخْفِيَ لَهُمْ مِنْ قُرَّةِ أَعْيُنٍ جَزَاءً بِمَا كَانُوا يَعْمَلُونَ ﴿١٧﴾",
        latin: "Innamaa yu'minu bi'aayaatinalladziina idzaa dzukkiruu bihaa kharruu sujjadaw-wa sabbahuu bihamdi rabbihim wa hum laa yastakbiruun (15). Tatajaafaa junuubuhum 'anil-madhaaji'i yad'uuna rabbahum khaufaw-wa thama'aw-wa mimmaa razaqnaahum yunfiquun (16).",
        arti: "Saongghuna orèng sè iman dâ’ ayat-ayat Kaulâ èngghi panèka orèng sè nalèka èpèngè’aghi, marèka langsung asujud tor maos tasbih mojhi Pangèrana."
    },
    {
        id: "al-jumuah-pilihan",
        nama: "Surah Al-Jumu'ah (Ayat 9–11)",
        kategori: "Ayat Pilihan",
        ayat: "3 Ayat • Madaniyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِنْ يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَى ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ ذَلِكُمْ خَيْرٌ لَكُمْ إِنْ كُنْتُمْ تَعْلَمُونَ ﴿٩﴾ فَإِذَا قُضِيَتِ الصَّلَاةُ فَانْتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِنْ فَضْلِ اللَّهِ وَاذْكُرُوا اللَّهَ كَثِيرًا لَعَلَّكُمْ تُفْلِحُونَ ﴿١٠﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Yaa ayyuhalladziina aamanuu idzaa nuudiya lish-shalaati miy-yaumil-jumu'ati fas'au ilaa dzikrillaahi wa dzarul-bai', dzaalikum khairul-lakum in kuntum ta'lamuun (9). Fa'idzaa qudhiyatish-shalaatu fantasyiruu fil-ardhi wabtaghuu min fadhlillaahi wadzkurullaaha katsiiral-la'allakum tuflihuun (10).",
        arti: "Duh orèng-orèng sè iman, nalèka èserro ka’angghuy sholat è arè Juma’at, maka dhuli entar ka’angghuy ènga’ dâ’ Allah tor dhina’aghi jhuwâl-belli."
    },
    {
        id: "al-munafiqun-pilihan",
        nama: "Surah Al-Munafiqun (Ayat 9–11)",
        kategori: "Ayat Pilihan",
        ayat: "3 Ayat • Madaniyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُلْهِكُمْ أَمْوَالُكُمْ وَلَا أَوْلَادُكُمْ عَنْ ذِكْرِ اللَّهِ وَمَنْ يَفْعَلْ ذَلِكَ فَأُولَئِكَ هُمُ الْخَاسِرُونَ ﴿٩﴾ وَأَنْفِقُوا مِنْ مَا رَزَقْنَاكُمْ مِنْ قَبْلِ أَنْ يَأْتِيَ أَحَدَكُمُ الْمَوْتُ فَيَقُولَ رَبِّ لَوْلَا أَخَّرْتَنِي إِلَى أَجَلٍ قَرِيبٍ فَأَصَّدَّقَ وَأَكُنْ مِنَ الصَّالِحِينَ ﴿١٠﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Yaa ayyuhalladziina aamanuu laa tulhikum amwaalukum wa laa aulaadukum 'an dzikrillaah, wa may-yaf'al dzaalika fa'ulaa'ika humul-khaasiruun (9). Wa anfiquu mimmaa razaqnaakum min qabli ay-ya'tiya ahadakumul-maut (10).",
        arti: "Duh orèng-orèng sè iman, jhâ’ kantos arta sareng na’-kana’na bâ’na malalè bâ’na dâri ènga’ dâ’ Allah."
    },
    {
        id: "al-insan-pilihan",
        nama: "Surah Al-Insan (Ayat 1–9)",
        kategori: "Ayat Pilihan",
        ayat: "9 Ayat • Madaniyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ هَلْ أَتَى عَلَى الْإِنْسَانِ حِينٌ مِنَ الدَّهْرِ لَمْ يَكُنْ شَيْئًا مَذْكُورًا ﴿١﴾... إِنَّ الْأَبْرَارَ يَشْرَبُونَ مِنْ كَأْسٍ كَانَ مِزَاجُهَا كَافُورًا ﴿٥﴾... إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنْكُمْ جَزَاءً وَلَا شُكُورًا ﴿٩﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Hal ataa 'alal-insaani hiinum-minad-dahri lam yakun syai'am-madzkuuraa (1)... Innal-abraara yasyrabuuna min ka'sin kaana mizaajuhaa kaafuuraa (5)... Innamaa nuth'imukum liwajhillaahi laa nuriidu minkum jazaa'aw-wa laa syukuuraa (9).",
        arti: "Saongghuna orèng-orèng sè alako kabhâghusân bhâkal ngènom dâri gelas (sowarghâ)... Marèka ngoca’: 'Saongghuna kaulâ aberri’ dhâ’ârân dâ’ panjhennengngan karana ngarep ridha Allah.'"
    },
    {
        id: "al-ala",
        nama: "Surah Al-A'la (الأعلى)",
        kategori: "Juz 'Amma",
        ayat: "19 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى ﴿١﴾ الَّذِي خَلَقَ فَسَوَّى ﴿٢﴾ وَالَّذِي قَدَّرَ فَهَدَى ﴿٣﴾ وَالَّذِي أَخْرَجَ الْمَرْعَى ﴿٤﴾ فَجَعَلَهُ غُثَاءً أَحْوَى ﴿٥﴾ سَنُقْرِئُكَ فَلَا تَنْسَى ﴿٦﴾ إِلَّا مَا شَاءَ اللَّهُ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَى ﴿٧﴾ وَنُيَسِّرُكَ لِلْيُسْرَى ﴿٨﴾ فَذَكِّرْ إِنْ نَفَعَتِ الذِّكْرَى ﴿٩﴾ سَيَذَّكَّرُ مَنْ يَخْشَى ﴿١٠﴾ وَيَتَجَنَّبُهَا الْأَشْقَى ﴿١١﴾ الَّذِي يَصْلَى النَّارَ الْكُبْرَى ﴿١٢﴾ ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَى ﴿١٣﴾ قَدْ أَفْلَحَ مَنْ تَزَكَّى ﴿١٤﴾ وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّى ﴿١٥﴾ بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا ﴿١٦﴾ وَالْآخِرَةُ خَيْرٌ وَأَبْقَى ﴿١٧﴾ إِنَّ هَذَا لَفِي الصُّحُفِ الْأُولَى ﴿١٨﴾ صُحُفِ إِبْرَاهِيمَ وَمُوسَى ﴿١٩﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Sabbihisma rabbikal-a'laa (1). Alladzii khalaqa fasawwaa (2). Walladzii qaddara fahadaa (3). Walladzii akhrajal-mar'aa (4). Faja'alahuu ghutsaa'an ahwaa (5). Sanuqri'uka falaa tansaa (6). Illaa maa syaa'allaah, innahuu ya'lamul-jahra wa maa yakhfaa (7). Wa nuyassiruka lilyusraa (8). Fadzakkir in nafa'atidz-dzikraa (9). Sayadz-dzakkaru may-yakhsyaa (10). Wa yatajannabuhal-asyqaa (11). Alladzii yashlan-naaral-kubraa (12). Tsumma laa yamuutu fiihaa wa laa yahyaa (13). Qad aflaha man tazakkaa (14). Wa dzakarasma rabbihii fashallaa (15). Bal tu'tsiruunal-hayaatad-dunyaa (16). Wal-aakhiratu khairuw-wa abqaa (17). Inna haadzaa lafish-shuhufil-uulaa (18). Shuhufi Ibraahiima wa Muusaa (19).",
        arti: "Soccèyaghi asma Pangèran bâ’na Sè Maha Tèngghi... Saongghuna ontong orèng sè mabersè abâ’na (kalabân iman), tor ènga’ dâ’ asma Pangèrana lajhu alakonè sholat."
    },
    {
        id: "al-ghasyiyah",
        nama: "Surah Al-Ghasyiyah (الغاشية)",
        kategori: "Juz 'Amma",
        ayat: "26 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ ﴿١﴾ وُجُوهٌ يَوْمَئِذٍ خَاشِعَةٌ ﴿٢﴾ عَامِلَةٌ نَاصِبَةٌ ﴿٣﴾... وُجُوهٌ يَوْمَئِذٍ نَاعِمَةٌ ﴿٨﴾ لِسَعْيِهَا رَاضِيَةٌ ﴿٩﴾ فِي جَنَّةٍ عَالِيَةٍ ﴿١٠﴾... فَذَكِّرْ إِنَّمَا أَنْتَ مُذَكِّرٌ ﴿٢١﴾ لَسْتَ عَلَيْهِمْ بِمُصَيْطِرٍ ﴿٢٢﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Hal ataaka hadiitsul-ghaasyiyah (1). Wujuuhuy-yauma'idzin khaasyi'ah (2)... Wujuuhuy-yauma'idzin naa'imah (8). Lisa'yihaa raadhiyah (9). Fii jannatin 'aaliyah (10)... Fadzakkir innamaa anta mudzakkir (21).",
        arti: "Ponapa ampon dâteng dâ’ bâ’na carèta parkara arè Kiamat? Bâdâ mowa sè è arè jârèya asèri-sèri (bhunga) sabâb usahana, bâdâ è sowarghâ sè tèngghi."
    },
    {
        id: "ad-dhuha",
        nama: "Surah Ad-Dhuha (الضحى)",
        kategori: "Juz 'Amma",
        ayat: "11 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ وَالضُّحَى ﴿١﴾ وَاللَّيْلِ إِذَا سَجَى ﴿٢﴾ مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى ﴿٣﴾ وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَى ﴿٤﴾ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَى ﴿٥﴾ أَلَمْ يَجِدْكَ يَتِيمًا فَآوَى ﴿٦﴾ وَوَجَدَكَ ضَالًّا فَهَدَى ﴿٧﴾ وَوَجَدَكَ عَائِلًا فَأَغْنَى ﴿٨﴾ فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ﴿٩﴾ وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ ﴿١٠﴾ وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ ﴿١١﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Wadh-dhuhaa (1). Wallaili idzaa sajaa (2). Maa wadda'aka rabbuka wa maa qalaa (3). Wa lal-aakhiratu khairul-laka minal-uulaa (4). Wa lasaufa yu'thiika rabbuka fatardhaa (5). Alam yajidka yatiiman fa'aawaa (6). Wa wajadaka dhaallan fahadaa (7). Wa wajadaka 'aa'ilan fa'aghnaa (8). Fa'ammal-yatiima falaa taqhar (9). Wa ammas-saa'ila falaa tanhar (10). Wa ammaa bini'mati rabbika fahaddits (11).",
        arti: "Demi bâkto Dhuha, sareng demi malem nalèka sepè. Pangèran bâ’na ta’ ningghâllaghi bâ’na tor ta’ bhândhu."
    },
    {
        id: "al-insyirah",
        nama: "Surah Al-Insyirah (الشرح)",
        kategori: "Juz 'Amma",
        ayat: "8 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ﴿١﴾ وَوَضَعْنَا عَنْكَ وِزْرَكَ ﴿٢﴾ الَّذِي أَنْقَضَ ظَهْرَكَ ﴿٣﴾ وَرَفَعْنَا لَكَ ذِكْرَكَ ﴿٤﴾ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٥﴾ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٦﴾ فَإِذَا فَرَغْتَ فَانْصَبْ ﴿٧﴾ وَإِلَى رَبِّكَ فَارْغَبْ ﴿٨﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Alam nasyrah laka shadrak (1). Wa wadha'naa 'anka wizrak (2). Alladzii anqadha zhahrak (3). Wa rafa'naa laka dzikrak (4). Fa'inna ma'al-'usri yusraa (5). Inna ma'al-'usri yusraa (6). Fa'idzaa faraghta fanshab (7). Wa ilaa rabbika farghab (8).",
        arti: "Bânnèka Kaulâ ampon malapang dâdâna bâ’na? Karana saongghuna abhâreng kamalaradhân bâdâ kaghâmpangan."
    },
    {
        id: "at-tin",
        nama: "Surah At-Tin (التين)",
        kategori: "Juz 'Amma",
        ayat: "8 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ وَالتِّينِ وَالزَّيْتُونِ ﴿١﴾ وَطُورِ سِينِينَ ﴿٢﴾ وَهَذَا الْبَلَدِ الْأَمِينِ ﴿٣﴾ لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ ﴿٤﴾ ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ ﴿٥﴾ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ ﴿٦﴾ فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ ﴿٧﴾ أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ ﴿٨﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Wattiini wazzaituun (1). Wa thuuri siiniin (2). Wa haadzal-baladil-amiin (3). Laqad khalaqnal-insaana fii ahsani taqwiim (4). Tsumma radadnaahu asfala saafiliin (5). Illalladziina aamanuu wa 'amilush-shaalihaati falahum ajrun ghairu mamnuun (6). Famaa yukadz-dzibuka ba'du biddiin (7). Alaisallaahu bi'ahkamil-haakimiin (8).",
        arti: "Demi buwâ Tin sareng buwâ Zaitun, demi Ghunong Sinai, sareng demi kottha (Makkah) sè aman ka’dinto."
    },
    {
        id: "al-alaq",
        nama: "Surah Al-'Alaq (العلق)",
        kategori: "Juz 'Amma",
        ayat: "19 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴿١﴾ خَلَقَ الْإِنْسَانَ مِنْ عَلَقٍ ﴿٢﴾ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ﴿٣﴾ الَّذِي عَلَّمَ بِالْقَلَمِ ﴿٤﴾ عَلَّمَ الْإِنْسَانَ مَا لَمْ يَعْلَمْ ﴿٥﴾... كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِبْ ﴿١٩﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Iqra' bismi rabbikalladzii khalaq (1). Khalaqal-insaana min 'alaq (2). Iqra' wa rabbukal-akram (3). Alladzii 'allama bil-qalam (4). 'Allamal-insaana maa lam ya'lam (5)... Kallaa laa tuthi'hu wasjud waqtarib (19).",
        arti: "Maos kalabân nyebbhut asma Pangèran bâ’na Sè nyèpta’aghi, Sè nyèpta’aghi manossa dâri sagumpal dârâ."
    },
    {
        id: "al-qadr",
        nama: "Surah Al-Qadr (القدر)",
        kategori: "Juz 'Amma",
        ayat: "5 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ﴿١﴾ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ﴿٢﴾ لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ ﴿٣﴾ تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ ﴿٤﴾ سَلَامٌ هِيَ حَتَّى مَطْلَعِ الْفَجْرِ ﴿٥﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Innaa anzalnaahu fii lailatil-qadr (1). Wa maa adraaka maa lailatul-qadr (2). Lailatul-qadri khairum-min alfi syahr (3). Tanazzalul-malaa'ikatu war-ruuhu fiihaa bi'idzni rabbihim min kulli amr (4). Salaamun hiya hattaa mathla'il-fajr (5).",
        arti: "Saongghuna Kaulâ ampon noronaghi Al-Qur'an è malem Lailatul Qadr. Malem Lailatul Qadr jârèya lebbi bhâghus dâri saèbu bulân."
    },
    {
        id: "al-bayyinah",
        nama: "Surah Al-Bayyinah (البينة)",
        kategori: "Juz 'Amma",
        ayat: "8 Ayat • Madaniyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنْفَكِّينَ حَتَّى تَأْتِيَهُمُ الْبَيِّنَةُ ﴿١﴾... إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَئِكَ هُمْ خَيْرُ الْبَرِيَّةِ ﴿٧﴾ جَزَاؤُهُمْ عِنْدَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا رَضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ذَلِكَ لِمَنْ خَشِيَ رَبِّهُ ﴿٨﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Lam yakunilladziina kafaruu min ahlil-kitaabi wal-musyrikiina munfakkiina hattaa ta'tiyahumul-bayyinah (1)... Innalladziina aamanuu wa 'amilush-shaalihaati ulaa'ika hum khairul-bariyyah (7). Jazaa'uhum 'inda rabbihim jannaatu 'adnin tajrii min tahtihal-anhaaru khaalidiina fiihaa abadaa (8).",
        arti: "Saongghuna orèng-orèng sè iman tor alako amal shalih, marèka jârèya sabhâghus-bhâghussa makhlok."
    },
    {
        id: "az-zalzalah",
        nama: "Surah Az-Zalzalah (الزلزلة)",
        kategori: "Juz 'Amma",
        ayat: "8 Ayat • Madaniyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ﴿١﴾ وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ﴿٢﴾ وَقَالَ الْإِنْسَانُ مَا لَهَا ﴿٣﴾ يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا ﴿٤﴾ بِأَنَّ رَبَّكَ أَوْحَى لَهَا ﴿٥﴾ يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ ﴿٦﴾ فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ﴿٧﴾ وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ ﴿٨﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Idzaa zulzilatil-ardhu zilzaalahaa (1). Wa akhrajatil-ardhu atsqaalahaa (2). Wa qaalal-insaanu maa lahaa (3). Yauma'idzin tuhadditsu akhbaarahaa (4). Bi'anna rabbaka auhaa lahaa (5). Yauma'idziy-yashdurun-naasu asytaatal-liyurau a'maalahum (6). Famay-ya'mal mitsqaala dzarratin khairay-yarah (7). Wa may-ya'mal mitsqaala dzarratin syarray-yarah (8).",
        arti: "Pas sapa bhâi sè alako kabhâghusân saberrâ’na dzarrah, bhâkal ngatèla bhâlessânna. Tor sapa bhâi sè alako kajhubâ’ân saberrâ’na dzarrah, bhâkal ngatèla bhâlessânna."
    },
    {
        id: "al-adiyat",
        nama: "Surah Al-'Adiyat (العاديات)",
        kategori: "Juz 'Amma",
        ayat: "11 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ وَالْعَادِيَاتِ ضَبْحًا ﴿١﴾ فَالْمُورِيَاتِ قَدْحًا ﴿٢﴾ فَالْمُغِيرَاتِ صُبْحًا ﴿٣﴾ فَأَثَرْنَ بِهِ نَقْعًا ﴿٤﴾ فَوَسَطْنَ بِهِ جَمْعًا ﴿٥﴾ إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ ﴿٦﴾ وَإِنَّهُ عَلَى ذَلِكَ لَشَهِيدٌ ﴿٧﴾ وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ ﴿٨﴾ أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ ﴿٩﴾ وَحُصِّلَ مَا فِي الصُّدُورِ ﴿١٠﴾ إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ ﴿١١﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Wal-'aadiyaati dhabhaa (1). Fal-muuriyaati qadhaa (2). Fal-mughiiraati shubhaa (3). Fa'atsarna bihii naq'aa (4). Fawasathna bihii jam'aa (5). Innal-insaana lirabbihii lakanuud (6)...",
        arti: "Demi jhârân perrang sè berka’ terngè’... Saongghuna manossa jârèya sanget engkar dâ’ nikmat Pangèrana."
    },
    {
        id: "al-qariah",
        nama: "Surah Al-Qari'ah (القارعة)",
        kategori: "Juz 'Amma",
        ayat: "11 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ الْقَارِعَةُ ﴿١﴾ مَا الْقَارِعَةُ ﴿٢﴾ وَمَا أَدْرَاكَ مَا الْقَارِعَةُ ﴿٣﴾ يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ ﴿٤﴾ وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ ﴿٥﴾ فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ ﴿٦﴾ فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ ﴿٧﴾ وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ ﴿٨﴾ فَأُمُّهُ هَاوِيَةٌ ﴿٩﴾ وَمَا أَدْرَاكَ مَا هِيَهْ ﴿١٠﴾ نَارٌ حَامِيَةٌ ﴿١١﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Al-qaari'ah (1). Mal-qaari'ah (2). Wa maa adraaka mal-qaari'ah (3)... Fa'ammaa man tsaqulat mawaaziinuh (6). Fahuwa fii 'iisyatir-raadhiyah (7)...",
        arti: "Arè Kiamat sè ngagètthaghi. Pas orèng sè berrâ’ tèmbhângan amal bhâghussa, maka salèrana bâdâ dâlem kaodi’ân sè nyennengngaghi."
    },
    {
        id: "at-takatsur",
        nama: "Surah At-Takatsur (التكاثر)",
        kategori: "Juz 'Amma",
        ayat: "8 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ أَلْهَاكُمُ التَّكَاثُرُ ﴿١﴾ حَتَّى زُرْتُمُ الْمَقَابِرَ ﴿٢﴾ كَلَّا سَوْفَ تَعْلَمُونَ ﴿٣﴾ ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ ﴿٤﴾ كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ ﴿٥﴾ لَتَرَوُنَّ الْجَحِيمَ ﴿٦﴾ ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ ﴿٧﴾ ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ ﴿٨﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Alhaakumut-takaatsur (1). Hattaa zurtumul-maqaabir (2). Kallaa saufa ta'lamuun (3). Tsumma kallaa saufa ta'lamuun (4). Kallaa lau ta'lamuuna 'ilmal-yaqiin (5). Latarawunnal-jahiim (6). Tsumma latarawunnahaa 'ainal-yaqiin (7). Tsumma latus'alunna yauma'idzin 'anin-na'iim (8).",
        arti: "Alomba-lomba mabânnya’ arta ampon malalè bâ’na, kantos bâ’na maso’ ka kobhurân."
    },
    {
        id: "al-ashr",
        nama: "Surah Al-'Ashr (العصر)",
        kategori: "Juz 'Amma",
        ayat: "3 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ وَالْعَصْرِ ﴿١﴾ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ﴿٢﴾ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ ﴿٣﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Wal-'ashr (1). Innal-insaana lafii khusr (2). Illalladziina aamanuu wa 'amilush-shaalihaati wa tawaashau bil-haqqi wa tawaashau bish-shabr (3).",
        arti: "Demi bâkto. Saongghuna manossa jârèya bâdâ dâlem karogiyân, kajhâbhâ orèng-orèng sè iman, alako amal shalih, salèng aberri’ nasèhat dâlem kabhenderrân, tor kasabbhârân."
    },
    {
        id: "al-humazah",
        nama: "Surah Al-Humazah (الهمزة)",
        kategori: "Juz 'Amma",
        ayat: "9 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ ﴿١﴾ الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ ﴿٢﴾ يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ ﴿٣﴾ كَلَّا لَيُنْبَذَنَّ فِي الْحُطَمَةِ ﴿٤﴾ وَمَا أَدْرَاكَ مَا الْحُطَمَةُ ﴿٥﴾ نَارُ اللَّهِ الْمُوقَدَةُ ﴿٦﴾ الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ ﴿٧﴾ إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ ﴿٨﴾ فِي عَمَدٍ مُمَدَّدَةٍ ﴿٩﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Wailul-likulli humazatil-lumazah (1). Alladzii jama'a maalaw-wa 'addadah (2)...",
        arti: "Calaka ka’angghuy sabbhân orèng sè senneng ngompât tor nyacah."
    },
    {
        id: "al-fil",
        nama: "Surah Al-Fil (الفيل)",
        kategori: "Juz 'Amma",
        ayat: "5 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ ﴿١﴾ أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ ﴿٢﴾ وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ ﴿٣﴾ تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ ﴿٤﴾ فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ ﴿٥﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Alam tara kaifa fa'ala rabbuka bi'ash-haabil-fiil (1). Alam yaj'al kaidahum fii tadhliil (2). Wa arsala 'alaihim thairan abaabiil (3). Tarmiihim bihijaaratim-min sijjiil (4). Faja'alahum ka'ashfim-ma'kuul (5).",
        arti: "Ponapa bâ’na ta’ ngatèla kadi ponapa Pangèran bâ’na ngalakowaghi dâ’ pasukan ghâjhâ (Abrahah)?"
    },
    {
        id: "quraisy",
        nama: "Surah Quraisy (قريش)",
        kategori: "Juz 'Amma",
        ayat: "4 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ لِإِيلَافِ قُرَيْشٍ ﴿١﴾ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ﴿٢﴾ فَلْيَعْبُدُوا رَبَّ هَذَا الْبَيْتِ ﴿٣﴾ الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ ﴿٤﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Li'iilaafi quraisy (1). Iilaafihim rihlatasy-syitaa'i wash-shaif (2). Falya'buduu rabba haadzal-bait (3). Alladzii ath'amahum min juu'iw-wa aamanahum min khauf (4).",
        arti: "Karana kabiyasa’anna orèng-orèng Quraisy, maka kodhuna marèka nyembhâ Pangèran Bengko ka’dinto (Ka'bah)."
    },
    {
        id: "al-maun",
        nama: "Surah Al-Ma'un (الماعون)",
        kategori: "Juz 'Amma",
        ayat: "7 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ﴿١﴾ فَذَلِكَ الَّذِي يَدُعُّ الْيَتِيمَ ﴿٢﴾ وَلَا يَحُضُّ عَلَى طَعَامِ الْمِسْكِينِ ﴿٣﴾ فَوَيْلٌ لِلْمُصَلِّينَ ﴿٤﴾ الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ ﴿٥﴾ الَّذِينَ هُمْ يُرَاءُونَ ﴿٦﴾ وَيَمْنَعُونَ الْمَاعُونَ ﴿٧﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Ara'aitalladzii yukadz-dzibu biddiin (1). Fadzaalikal-ladzii yadu''ul-yatiim (2). Wa laa yahudhdhu 'alaa tha'aamil-miskiin (3). Fawailul-lilmushalliin (4). Alladziina hum 'an shalaatihim saahuun (5). Alladziina hum yuraa'uun (6). Wa yamna'uunal-maa'uun (7).",
        arti: "Onèngnga bâ’na orèng sè ngèngkarè aghâma? Èngghi panèka orèng sè nolak na’-kana’ yatim tor ta’ ngajhâk aberri’ dhâ’ârân orèng mèskèn."
    },
    {
        id: "al-kautsar",
        nama: "Surah Al-Kautsar (الكوثر)",
        kategori: "Juz 'Amma",
        ayat: "3 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ﴿١﴾ فَصَلِّ لِرَبِّكَ وَانْحَرْ ﴿٢﴾ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ ﴿٣﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Innaa a'thainaakal-kautsar (1). Fashalli lirabbika wanhar (2). Inna syaani'aka huwal-abtar (3).",
        arti: "Saongghuna Kaulâ ampon aparèng dâ’ bâ’na nikmat sè bânnya’ (telaga Al-Kautsar). Maka alakonè sholat karana Pangèran bâ’na tor asambhelli qurban."
    },
    {
        id: "al-kafirun",
        nama: "Surah Al-Kafirun (الكافرون)",
        kategori: "Juz 'Amma",
        ayat: "6 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ قُلْ يَا أَيُّهَا الْكَافِرُونَ ﴿١﴾ لَا أَعْبُدُ مَا تَعْبُدُونَ ﴿٢﴾ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٣﴾ وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ ﴿٤﴾ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٥﴾ لَكُمْ دِينُكُمْ وَلِيَ دِينِ ﴿٦﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Qul yaa ayyuhal-kaafiruun (1). Laa a'budu maa ta'buduun (2). Wa laa antum 'aabiduuna maa a'bud (3). Wa laa anaa 'aabidum-maa 'abattum (4). Wa laa antum 'aabiduuna maa a'bud (5). Lakum diinukum wa liya diin (6).",
        arti: "Koca’aghi: 'Duh orèng-orèng kafir! Kaulâ ta’ nyembhâ ponapa sè panjhennengngan sembhâ. Ka’angghuy panjhennengngan aghâma panjhennengngan, sareng ka’angghuy kaulâ aghâma kaulâ.'"
    },
    {
        id: "an-nashr",
        nama: "Surah An-Nashr (النصر)",
        kategori: "Juz 'Amma",
        ayat: "3 Ayat • Madaniyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ﴿١﴾ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا ﴿٢﴾ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا ﴿٣﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Idzaa jaa'a nashrullaahi wal-fath (1). Wa ra'aitan-naasa yadkhuluuna fii diinillaahi afwaajaa (2). Fasabbih bihamdi rabbika wastaghfirh, innahuu kaana tawwaabaa (3).",
        arti: "Nalèka ampon dâteng partolongan Allah sareng kamennangan (Fathu Makkah), maka maos tasbih mojhi Pangèran bâ’na tor nyo’on sapora dâ’ Salèrana."
    },
    {
        id: "al-lahab",
        nama: "Surah Al-Lahab (المسد)",
        kategori: "Juz 'Amma",
        ayat: "5 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ ﴿١﴾ مَا أَغْنَى عَنْهُ مَالُهُ وَمَا كَسَبَ ﴿٢﴾ سَيَصْلَى نَارًا ذَاتَ لَهَبٍ ﴿٣﴾ وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ ﴿٤﴾ فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ ﴿٥﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Tabbat yadaa abii lahabiw-wa tabb (1). Maa aghnaa 'anhu maaluhuu wa maa kasab (2). Sayashlaa naaran dzaata lahab (3). Wamra'atuhuu hammaalatal-hathab (4). Fii jiidihaa hablum-mim-masad (5).",
        arti: "Calaka duwâ’ tanangnga Abu Lahab tor ongghu-ongghu calaka salèrana. Ta’ aghuna artana tor ponapa sè èkaollè."
    },
    {
        id: "al-ikhlas",
        nama: "Surah Al-Ikhlas (الإخلاص)",
        kategori: "Juz 'Amma",
        ayat: "4 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴿٤﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Qul huwallaahu ahad (1). Allaahush-shamad (2). Lam yalid wa lam yuulad (3). Wa lam yakul-lahuu kufuwan ahad (4).",
        arti: "Koca’aghi: 'Salèrana Allah Sè Maha Sèttong. Allah kennengnganna nyo’on sadhâjâ perkawis. Salèrana ta’ ngaghungè potra tor ta’ èpotra’aghi. Tor tadâ’ sèttong ponapa sè padâ sareng Salèrana.'"
    },
    {
        id: "al-falaq",
        nama: "Surah Al-Falaq (الفلق)",
        kategori: "Juz 'Amma",
        ayat: "5 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِنْ شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Qul a'uudzu birabbil-falaq (1). Min syarri maa khalaq (2). Wa min syarri ghaasiqin idzaa waqab (3). Wa min syarrin-naffaatsaati fil-'uqad (4). Wa min syarri haasidin idzaa hasad (5).",
        arti: "Koca’aghi: 'Kaulâ nyalèndhung dâ’ Pangèran sè ngobâsaè bâkto sobbu, dâri kajhubâ’ânna makhlok sè ècèpta’aghi.'"
    },
    {
        id: "an-nas",
        nama: "Surah An-Nas (الناس)",
        kategori: "Juz 'Amma",
        ayat: "6 Ayat • Makkiyah",
        arab: "بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَهِ النَّاسِ ﴿٣﴾ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ﴿٤﴾ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ﴿٥﴾ مِنَ الْجِنَّةِ وَالنَّاسِ ﴿٦﴾",
        latin: "Bismillaahir-rahmaanir-rahiim. Qul a'uudzu birabbin-naas (1). Malikin-naas (2). Ilaahin-naas (3). Min syarril-waswaasil-khannaas (4). Alladzii yuwaswisu fii shuduurin-naas (5). Minal-jinnati wan-naas (6).",
        arti: "Koca’aghi: 'Kaulâ nyalèndhung dâ’ Pangèran manossa, Rato manossa, Sè èsembhâ manossa, dâri kajhubâ’ânna bisikan syètan sè ngitek.'"
    }
];

// ==========================================
// FUNGSI PEMBANTU PENCARIAN & AUDIO
// ==========================================
function normalisasiTeksSurat(teks) {
    return String(teks || '')
        .toLowerCase()
        .replace(/['’`-]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function hentikanAudioSurat() {
    if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (window.Android9Naga && typeof window.Android9Naga.stopPengumuman === 'function') {
        try { window.Android9Naga.stopPengumuman(); } catch (e) {}
    }
    if (tombolAudioSuratAktif) {
        tombolAudioSuratAktif.innerHTML = '🔊 Maos';
        tombolAudioSuratAktif.classList.remove('btn-danger', 'text-white');
        tombolAudioSuratAktif.classList.add('btn-outline-success');
        tombolAudioSuratAktif = null;
    }
}

function putarAudioSurat(teksArab, teksLatin, btnEl) {
    if (tombolAudioSuratAktif === btnEl) {
        hentikanAudioSurat();
        return;
    }
    hentikanAudioSurat();
    if (typeof hentikanAudioNiat === 'function') hentikanAudioNiat();

    if (btnEl) {
        tombolAudioSuratAktif = btnEl;
        btnEl.innerHTML = '⏹️ Ambu';
        btnEl.classList.remove('btn-outline-success');
        btnEl.classList.add('btn-danger', 'text-white');
    }

    if ('speechSynthesis' in window) {
        const daftarSuara = window.speechSynthesis.getVoices();
        const suaraArab = daftarSuara.find(v => v.lang && v.lang.toLowerCase().startsWith('ar'));
        const ucapan = new SpeechSynthesisUtterance(suaraArab ? teksArab : teksLatin);
        ucapan.lang = suaraArab ? suaraArab.lang : 'id-ID';
        ucapan.rate = 0.85;
        if (suaraArab) ucapan.voice = suaraArab;

        ucapan.onend = () => hentikanAudioSurat();
        ucapan.onerror = () => hentikanAudioSurat();
        window.speechSynthesis.speak(ucapan);
    } else {
        hentikanAudioSurat();
    }
}

function pastikanModalSuratAda() {
    if (document.getElementById('modalSuratPendek')) return;

    const modalHtml = `
    <div class="modal fade" id="modalSuratPendek" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content rounded-4 border-0 shadow">
                <div class="modal-header bg-toska py-2">
                    <div>
                        <h5 class="modal-title fs-6 fw-bold mb-0">📖 Surat-Surat Pendek &amp; Ayat Pilihan</h5>
                        <small class="text-white-50" style="font-size:11px;">Juz 'Amma &amp; Bacaan Sholat</small>
                    </div>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Totop"></button>
                </div>
                <div class="modal-body small p-0" id="isi-modal-surat-pendek"></div>
                <div class="modal-footer bg-light py-2">
                    <button type="button" class="btn btn-dark btn-sm px-3" data-bs-dismiss="modal">Totop</button>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function renderIsiModalSurat(kataCari = '') {
    const wadah = document.getElementById('isi-modal-surat-pendek');
    if (!wadah) return;

    const q = normalisasiTeksSurat(kataCari);
    const hasilFilter = DATA_SURAT_PENDEK.filter(s => {
        if (!q) return true;
        return normalisasiTeksSurat(s.nama).includes(q) ||
               normalisasiTeksSurat(s.latin).includes(q) ||
               normalisasiTeksSurat(s.arti).includes(q) ||
               normalisasiTeksSurat(s.kategori).includes(q);
    });

    const daftarHtml = hasilFilter.map(s => {
        const arabAman = s.arab.replace(/'/g, "\\'");
        const latinAman = s.latin.replace(/'/g, "\\'");
        return `
        <div class="p-2 mb-2 rounded-3 bg-light border">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                <div>
                    <strong class="text-toska d-block" style="font-size: 13px;">${s.nama}</strong>
                    <small class="text-muted" style="font-size: 10px;">${s.ayat} • ${s.kategori}</small>
                </div>
                <button type="button" onclick="putarAudioSurat('${arabAman}', '${latinAman}', this)" class="btn btn-outline-success btn-sm py-0 px-2 fw-semibold shrink-0" style="font-size: 10.5px;">🔊 Maos</button>
            </div>
            <div class="p-2 mb-1 rounded bg-white border text-end teks-arab-kalender" dir="rtl" style="font-size: 18px; line-height: 2;">${s.arab}</div>
            <div class="fst-italic text-dark mb-1" style="font-size: 11px;">${s.latin}</div>
            <div class="text-secondary border-top pt-1 mt-1" style="font-size: 10.5px;">${s.arti}</div>
        </div>`;
    }).join('');

    const wadahList = document.getElementById('list-kartu-surat');
    if (wadahList && document.activeElement?.id === 'input-cari-surat-pendek') {
        wadahList.innerHTML = daftarHtml || `<div class="text-center text-muted py-4">Surat sè èsarè ta’ ètemmo.</div>`;
        return;
    }

    const teksAman = String(kataCari || '').replace(/"/g, '&quot;');
    wadah.innerHTML = `
        <div class="sticky-top bg-white p-2 mb-2 border-bottom" style="z-index: 10;">
            <div class="input-group input-group-sm">
                <input type="text" id="input-cari-surat-pendek" value="${teksAman}" oninput="renderIsiModalSurat(this.value)" class="form-control" placeholder="🔍 Sarè nyama surat (conto: Al-Ikhlas, Ayat Kursi, At-Tin)...">
                ${kataCari ? `<button type="button" onclick="renderIsiModalSurat('')" class="btn btn-outline-secondary fw-bold">✕</button>` : ''}
            </div>
        </div>
        <div id="list-kartu-surat" class="px-2 pb-2">
            ${daftarHtml || `<div class="text-center text-muted py-4">Surat sè èsarè ta’ ètemmo.</div>`}
        </div>
    `;
}

function bukaModalSuratPendek(kataCari = '') {
    pastikanModalSuratAda();
    renderIsiModalSurat(kataCari);

    const modalEl = document.getElementById('modalSuratPendek');
    if (!modalSuratPendekBS && modalEl) {
        modalSuratPendekBS = new bootstrap.Modal(modalEl);
        modalEl.addEventListener('hidden.bs.modal', hentikanAudioSurat);
    }
    if (modalSuratPendekBS) modalSuratPendekBS.show();
}

// ==========================================
// UBAH NAMA SURAT DI TEKS MENJADI LINK KLIK
// ==========================================
function tautkanNamaSurat(teks, modeGelap = false) {
    if (!teks) return '';

    const daftarKeyword = [
        { kunci: "Akhir Al-Baqarah", cari: "Akhir Al-Baqarah" },
        { kunci: "Ayat Kursi",       cari: "Ayat Kursi" },
        { kunci: "Al-Munafiqun",     cari: "Al-Munafiqun" },
        { kunci: "Al-Ghasyiyah",     cari: "Al-Ghasyiyah" },
        { kunci: "Al-Insyirah",      cari: "Al-Insyirah" },
        { kunci: "Az-Zalzalah",      cari: "Az-Zalzalah" },
        { kunci: "At-Takatsur",      cari: "At-Takatsur" },
        { kunci: "Al-Humazah",       cari: "Al-Humazah" },
        { kunci: "Al-Bayyinah",      cari: "Al-Bayyinah" },
        { kunci: "Asy-Syams",        cari: "Asy-Syams" },
        { kunci: "As-Sajdah",        cari: "As-Sajdah" },
        { kunci: "Al-Jumu'ah",       cari: "Al-Jumu'ah" },
        { kunci: "Al-Kautsar",       cari: "Al-Kautsar" },
        { kunci: "Al-Kafirun",       cari: "Al-Kafirun" },
        { kunci: "Al-Qari'ah",       cari: "Al-Qari'ah" },
        { kunci: "Al-'Adiyat",       cari: "Al-'Adiyat" },
        { kunci: "Al-Ikhlas",        cari: "Al-Ikhlas" },
        { kunci: "An-Nashr",         cari: "An-Nashr" },
        { kunci: "Al-Falaq",         cari: "Al-Falaq" },
        { kunci: "Al-Lahab",         cari: "Al-Lahab" },
        { kunci: "Al-Insan",         cari: "Al-Insan" },
        { kunci: "Al-Ma'un",         cari: "Al-Ma'un" },
        { kunci: "Al-'Alaq",         cari: "Al-'Alaq" },
        { kunci: "Al-'Ashr",         cari: "Al-'Ashr" },
        { kunci: "Quraisy",          cari: "Quraisy" },
        { kunci: "Ad-Dhuha",         cari: "Ad-Dhuha" },
        { kunci: "Al-Qadr",          cari: "Al-Qadr" },
        { kunci: "Al-Lail",          cari: "Al-Lail" },
        { kunci: "Al-A'la",          cari: "Al-A'la" },
        { kunci: "Al-Fil",           cari: "Al-Fil" },
        { kunci: "At-Tin",           cari: "At-Tin" },
        { kunci: "An-Nas",           cari: "An-Nas" }
    ];

    const gayaLink = modeGelap
        ? 'text-decoration: none; color: #fc0; cursor: pointer;'
        : 'text-decoration: none; color: #00595c; font-weight: 600; cursor: pointer;';


    let hasil = String(teks);
    daftarKeyword.forEach((item, idx) => {
        const polaEscaped = item.kunci.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(?<![A-Za-z'’-])${polaEscaped}(?![A-Za-z'’-])`, 'g');
        hasil = hasil.replace(regex, `@@SURAT_${idx}@@`);
    });

    daftarKeyword.forEach((item, idx) => {
        const cariAman = item.cari.replace(/'/g, "\\'");
        const htmlLink = `<span onclick="event.stopPropagation(); bukaModalSuratPendek('${cariAman}')" title="Klik ka'angghuy maos ${item.kunci}" style="${gayaLink}">${item.kunci}</span>`;
        hasil = hasil.replaceAll(`@@SURAT_${idx}@@`, htmlLink);
    });

    return hasil;
}
