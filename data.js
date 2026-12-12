// Database Tanya Jawab Fiqh Empat Mazhab berbasis Kitab Turats & Integrasi Maktabah Syamilah

const SHAMELA_BOOKS = [
  {
    id: "8183",
    title: "Bada'i al-Shana'i fi Tartib al-Syara'i",
    arabicTitle: "بدائع الصنائع في ترتيب الشرائع",
    author: "Imam 'Alauddin al-Kasani (w. 587 H)",
    madhhab: "Hanafi",
    desc: "Kitab induk fiqh Hanafi yang sistematis dan kaya akan istidlal."
  },
  {
    id: "23676",
    title: "Al-Mabsuth",
    arabicTitle: "المبسوط للسرخسي",
    author: "Imam Syamsul A'immah al-Sarakhsi (w. 483 H)",
    madhhab: "Hanafi",
    desc: "Syarah kitab al-Kafi karya al-Hakim al-Syahid, ensiklopedia fiqh Hanafi."
  },
  {
    id: "587",
    title: "Al-Mudawwanah al-Kubra",
    arabicTitle: "المدونة الكبرى",
    author: "Imam Malik / Riwayat Sahnun (w. 240 H)",
    madhhab: "Maliki",
    desc: "Rujukan utama fiqh madzhab Maliki berisi riwayat langsung dari Imam Malik."
  },
  {
    id: "21699",
    title: "Bidayatul Mujtahid wa Nihayatul Muqtashid",
    arabicTitle: "بداية المجتهد ونهاية المقتصد",
    author: "Imam Ibnu Rusyd al-Hafid (w. 595 H)",
    madhhab: "Maliki / Muqaranah",
    desc: "Kitab perbandingan mazhab klasik yang menguraikan sebab-sebab khilaf ulama."
  },
  {
    id: "1655",
    title: "Al-Umm",
    arabicTitle: "الأم للشافعي",
    author: "Imam Muhammad bin Idris al-Syafi'i (w. 204 H)",
    madhhab: "Syafi'i",
    desc: "Karya monumental pendiri madzhab Syafi'i dalam fiqh dan ushul."
  },
  {
    id: "2186",
    title: "Al-Majmu' Syarh al-Muhadzdzab",
    arabicTitle: "المجموع شرح المهذب",
    author: "Imam al-Nawawi (w. 676 H)",
    madhhab: "Syafi'i",
    desc: "Ensiklopedia fiqh Syafi'i yang juga memuat perbandingan empat mazhab secara luas."
  },
  {
    id: "8463",
    title: "Al-Mughni",
    arabicTitle: "المغني لابن قدامة",
    author: "Imam Ibnu Qudamah al-Maqdisi (w. 620 H)",
    madhhab: "Hanbali",
    desc: "Syarah Mukhtashar al-Khiraqi, rujukan utama fiqh Hanbali dan muqaranah."
  },
  {
    id: "21642",
    title: "Kasyful Qina' 'an Matn al-Iqna'",
    arabicTitle: "كشاف القناع عن متن الإقناع",
    author: "Imam Manshur al-Buhuti (w. 1051 H)",
    madhhab: "Hanbali",
    desc: "Kitab mu'tamad dalam madzhab Hanbali muta'akhkhirin."
  }
];

const FIQH_TOPICS = [
  {
    id: "sentuh-lawan-jenis",
    category: "thaharah",
    categoryLabel: "Thaharah",
    question: "Apakah menyentuh kulit lawan jenis (non-mahram) membatalkan wudhu?",
    keywords: ["sentuh", "wanita", "lawan jenis", "istri", "suami", "wudhu", "batal", "lams"],
    shamelaQuery: "مس المرأة ينقض الوضوء",
    summary:
      "Para ulama empat mazhab berbeda pendapat dalam menafsirkan makna 'lamastumun-nisa' pada QS. Al-Ma'idah: 6 — apakah bermakna menyentuh secara fisik (hakiki) atau berhubungan suami-istri (jimak).",
    dalilUmum: {
      label: "Dalil Al-Qur'an (QS. Al-Ma'idah: 6)",
      arabic: "أَوْ لَامَسْتُمُ النِّسَاءَ فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا",
      translation: "\"...atau kamu telah menyentuh perempuan, kemudian kamu tidak mendapat air, maka bertayamumlah kamu dengan tanah yang baik (suci).\"",
      source: "QS. Al-Ma'idah [5]: 6"
    },
    madhhabs: {
      hanafi: {
        hukum: "Tidak Membatalkan Wudhu",
        opinion:
          "Menyentuh kulit lawan jenis secara mutlak (baik dengan syahwat maupun tanpa syahwat) tidak membatalkan wudhu, kecuali jika terjadi persentuhan kemaluan tanpa penghalang yang memicu keluarnya sesuatu. Kata 'lamastum' ditafsirkan sebagai kinayah (kiasan) dari jimak, mengikuti riwayat Ibnu Abbas RA.",
        arabicIbarah: "وَمَسُّ الْمَرْأَةِ لَا يَنْقُضُ الْوُضُوءَ عِنْدَنَا سَوَاءٌ كَانَ بِشَهْوَةٍ أَوْ بِغَيْرِ شَهْوَةٍ، لِأَنَّ الْمُرَادَ بِالْمُلَامَسَةِ فِي الْآيَةِ الْجِمَاعُ",
        turatsTranslation: "\"Menyentuh wanita tidak membatalkan wudhu menurut kami, baik disertai syahwat maupun tidak, karena maksud mulamasah dalam ayat tersebut adalah jimak.\"",
        book: "Bada'i al-Shana'i",
        author: "Al-Kasani",
        juzPage: "Juz 1, Hal. 30",
        shamelaBookId: "8183",
        shamelaPage: "30"
      },
      maliki: {
        hukum: "Batal Jika Disertai Syahwat",
        opinion:
          "Menyentuh kulit lawan jenis membatalkan wudhu apabila disertai kelezatan/syahwat (atau berniat mencari kelezatan), meskipun di balik kain tipis yang masih terasa hangatnya kulit. Jika tanpa syahwat, maka tidak batal.",
        arabicIbarah: "يُنْقَضُ الْوُضُوءُ بِاللَّمْسِ إِنْ قَصَدَ اللَّذَّةَ أَوْ وَجَدَهَا وَلَوْ فَوْقَ حَائِلٍ خَفِيفٍ، وَإِنْ لَمْ يَقْصِدْ وَلَمْ يَجِدْ فَلَا نَقْضَ",
        turatsTranslation: "\"Wudhu batal karena sentuhan jika ia bermaksud mencari kelezatan atau merasakannya meskipun di atas penghalang tipis; jika tidak bermaksud dan tidak merasakannya, maka tidak batal.\"",
        book: "Al-Mudawwanah / Mukhtashar Khalil",
        author: "Imam Malik / Sahnun",
        juzPage: "Juz 1, Hal. 122",
        shamelaBookId: "587",
        shamelaPage: "122"
      },
      syafii: {
        hukum: "Membatalkan Wudhu Secara Mutlak",
        opinion:
          "Bertemunya kulit laki-laki dan perempuan yang bukan mahram secara langsung (tanpa penghalang) membatalkan wudhu kedua belah pihak (yang menyentuh dan disentuh), baik disertai syahwat maupun tidak, karena makna lahiriah ayat adalah menyentuh dengan tangan/kulit.",
        arabicIbarah: "الْتِقَاءُ بَشَرَتَيِ الرَّجُلِ وَالْمَرْأَةِ الْأَجْنَبِيَّيْنِ مِنْ غَيْرِ حَائِلٍ يَنْقُضُ الْوُضُوءَ سَوَاءٌ كَانَ بِشَهْوَةٍ أَوْ بِغَيْرِ شَهْوَةٍ",
        turatsTranslation: "\"Bertemunya dua kulit laki-laki dan perempuan ajnabi (non-mahram) tanpa penghalang membatalkan wudhu, baik dengan syahwat maupun tanpa syahwat.\"",
        book: "Al-Majmu' Syarh al-Muhadzdzab",
        author: "Imam al-Nawawi",
        juzPage: "Juz 2, Hal. 21",
        shamelaBookId: "2186",
        shamelaPage: "21"
      },
      hanbali: {
        hukum: "Batal Jika Disertai Syahwat",
        opinion:
          "Menurut pendapat mu'tamad dalam madzhab Hanbali, menyentuh kulit lawan jenis secara langsung hanya membatalkan wudhu apabila disertai syahwat. Jika bersentuhan tanpa syahwat (seperti tidak sengaja di keramaian), wudhunya tetap sah.",
        arabicIbarah: "مَسُّ الْمَرْأَةِ لِشَهْوَةٍ يَنْقُضُ الْوُضُوءَ، وَأَمَّا لِغَيْرِ شَهْوَةٍ فَلَا يَنْقُضُهُ فِي الصَّحِيحِ مِنَ الْمَذْهَبِ",
        turatsTranslation: "\"Menyentuh wanita karena syahwat membatalkan wudhu; adapun tanpa syahwat maka tidak membatalkannya menurut pendapat yang shahih dalam madzhab.\"",
        book: "Al-Mughni",
        author: "Ibnu Qudamah",
        juzPage: "Juz 1, Hal. 257",
        shamelaBookId: "8463",
        shamelaPage: "257"
      }
    }
  },
  {
    id: "qunut-subuh",
    category: "shalat",
    categoryLabel: "Shalat",
    question: "Bagaimana hukum membaca doa qunut dalam shalat Subuh?",
    keywords: ["qunut", "subuh", "doa", "shalat", "sunnah", "bidah", "rakaat kedua"],
    shamelaQuery: "القنوت في صلاة الفجر",
    summary:
      "Terdapat perbedaan pendapat ulama empat mazhab mengenai disyariatkannya qunut secara terus-menerus (ratib) pada shalat Subuh berdasarkan perbedaan penilaian terhadap hadits Anas bin Malik RA dan riwayat lainnya.",
    dalilUmum: {
      label: "Hadits Riwayat Anas bin Malik RA",
      arabic: "مَا زَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَقْنُتُ فِي الْفَجْرِ حَتَّى فَارَقَ الدُّنْيَا",
      translation: "\"Rasulullah SAW senantiasa membaca qunut pada shalat Subuh hingga beliau wafat.\"",
      source: "HR. Ahmad & Al-Daraquthni (diperselisihkan keshahihannya oleh ahli hadits)"
    },
    madhhabs: {
      hanafi: {
        hukum: "Tidak Disunnahkan (Mansukh)",
        opinion:
          "Tidak disunnahkan membaca qunut pada shalat Subuh secara rutin. Qunut hanya disyariatkan dalam shalat Witir dan pada kondisi nazilah (musibah besar). Riwayat qunut Subuh dipandang telah mansukh atau khusus pada qunut nazilah.",
        arabicIbarah: "لَا يَقْنُتُ فِي صَلَاةِ الْفَجْرِ عِنْدَنَا، وَإِنَّمَا الْقُنُوتُ فِي الْوِتْرِ خَاصَّةً أَوْ عِنْدَ النَّوَازِلِ",
        turatsTranslation: "\"Tidak membaca qunut dalam shalat Subuh menurut kami; qunut hanyalah pada shalat Witir secara khusus atau ketika terjadi musibah besar (nazilah).\"",
        book: "Al-Mabsuth",
        author: "Al-Sarakhsi",
        juzPage: "Juz 1, Hal. 164",
        shamelaBookId: "23676",
        shamelaPage: "164"
      },
      maliki: {
        hukum: "Mustahab (Dianjurkan, Dibaca Sirr)",
        opinion:
          "Qunut pada shalat Subuh hukumnya mustahab (fadhilah/dianjurkan) dan dilakukan secara sirr (pelan) sebelum rukuk pada rakaat kedua.",
        arabicIbarah: "وَيُسْتَحَبُّ الْقُنُوتُ فِي الصُّبْحِ سِرًّا قَبْلَ الرُّكُوعِ فِي الرَّكْعَةِ الثَّانِيَةِ",
        turatsTranslation: "\"Dan dianjurkan membaca qunut pada shalat Subuh secara pelan sebelum rukuk pada rakaat kedua.\"",
        book: "Bidayatul Mujtahid",
        author: "Ibnu Rusyd",
        juzPage: "Juz 1, Hal. 139",
        shamelaBookId: "21699",
        shamelaPage: "139"
      },
      syafii: {
        hukum: "Sunnah Ab'adh",
        opinion:
          "Membaca qunut pada i'tidal rakaat kedua shalat Subuh hukumnya Sunnah Ab'adh. Apabila tertinggal secara sengaja atau lupa, shalat tetap sah namun disunnahkan melakukan sujud sahwi.",
        arabicIbarah: "الْقُنُوتُ فِي اعْتِدَالِ الرَّكْعَةِ الثَّانِيَةِ مِنَ الصُّبْحِ سُنَّةٌ مُؤَكَّدَةٌ، فَإِنْ تَرَكَهُ سَجَدَ لِلسَّهْوِ",
        turatsTranslation: "\"Qunut pada i'tidal rakaat kedua shalat Subuh adalah sunnah mu'akkadah (ab'adh); jika meninggalkannya maka hendaknya sujud sahwi.\"",
        book: "Al-Majmu' Syarh al-Muhadzdzab",
        author: "Imam al-Nawawi",
        juzPage: "Juz 3, Hal. 494",
        shamelaBookId: "2186",
        shamelaPage: "494"
      },
      hanbali: {
        hukum: "Tidak Disunnahkan (Kecuali Nazilah)",
        opinion:
          "Tidak disunnahkan qunut Subuh secara rutin; qunut hanya disyariatkan pada shalat Witir dan ketika kaum muslimin tertimpa bencana (qunut nazilah) oleh imam/pemimpin.",
        arabicIbarah: "لَا يُسَنُّ الْقُنُوتُ فِي الْفَجْرِ إِلَّا فِي النَّوَازِلِ، وَإِنْ قَنَتَ الْإِمَامُ تَابَعَهُ الْمَأْمُومُ",
        turatsTranslation: "\"Tidak disunnahkan qunut dalam shalat Subuh kecuali saat nazilah; namun jika imam membaca qunut, makmum mengikutinya.\"",
        book: "Al-Mughni",
        author: "Ibnu Qudamah",
        juzPage: "Juz 2, Hal. 114",
        shamelaBookId: "8463",
        shamelaPage: "114"
      }
    }
  },
  {
    id: "basmalah-fatihah",
    category: "shalat",
    categoryLabel: "Shalat",
    question: "Apakah membaca Basmalah (Bismillahirrahmanirrahim) wajib dalam Al-Fatihah saat shalat dan dibaca jahr?",
    keywords: ["basmalah", "bismillah", "fatihah", "jahr", "sirr", "keras", "pelan", "shalat"],
    shamelaQuery: "البسملة في الفاتحة الجهر والسر",
    summary:
      "Mayoritas ulama membahas dua hal: apakah Basmalah bagian dari Al-Fatihah, serta apakah dibaca keras (jahr) atau pelan (sirr) pada shalat jahriyah.",
    dalilUmum: {
      label: "Hadits Riwayat Abu Hurairah RA",
      arabic: "إِذَا قَرَأْتُمُ الْحَمْدُ لِلَّهِ فَاقْرَءُوا بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ، إِنَّهَا أُمُّ الْقُرْآنِ وَأُمُّ الْكِتَابِ وَالسَّبْعُ الْمَثَانِي، وَبِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ إِحْدَى آيَاتِهَا",
      translation: "\"Apabila kalian membaca Al-Fatihah, maka bacalah Bismillahirrahmanirrahim. Sesungguhnya ia adalah Ummul Qur'an dan tujuh ayat yang diulang-ulang, dan Bismillahirrahmanirrahim adalah salah satu ayatnya.\"",
      source: "HR. Al-Daraquthni"
    },
    madhhabs: {
      hanafi: {
        hukum: "Sunnah Dibaca Sirr (Pelan)",
        opinion:
          "Basmalah bukan merupakan bagian ayat dari Al-Fatihah, melainkan ayat tersendiri yang diturunkan sebagai pemisah antar surat. Oleh karena itu, dalam shalat disunnahkan membacanya secara sirr (pelan) sebelum Al-Fatihah.",
        arabicIbarah: "تُسَنُّ التَّسْمِيَةُ قَبْلَ الْفَاتِحَةِ سِرًّا فِي كُلِّ رَكْعَةٍ وَلَا يُجْهَرُ بِهَا",
        turatsTranslation: "\"Disunnahkan membaca basmalah sebelum Al-Fatihah secara pelan di setiap rakaat dan tidak dikeraskan.\"",
        book: "Bada'i al-Shana'i",
        author: "Al-Kasani",
        juzPage: "Juz 1, Hal. 203",
        shamelaBookId: "8183",
        shamelaPage: "203"
      },
      maliki: {
        hukum: "Makruh Dibaca di Shalat Fardhu",
        opinion:
          "Menurut pendapat masyhur madzhab Maliki, Basmalah bukan bagian dari Al-Fatihah, sehingga tidak dibaca (makruh) sebelum Al-Fatihah maupun surat dalam shalat fardhu, baik secara jahr maupun sirr, kecuali jika bermaksud keluar dari khilaf ulama.",
        arabicIbarah: "لَا تُقْرَأُ الْبَسْمَلَةُ فِي الْفَرْضِ قَبْلَ الْفَاتِحَةِ وَلَا السُّورَةِ سِرًّا وَلَا جَهْرًا فِي الْمَشْهُورِ",
        turatsTranslation: "\"Basmalah tidak dibaca dalam shalat fardhu sebelum Al-Fatihah maupun surat, baik pelan maupun keras menurut pendapat yang masyhur.\"",
        book: "Al-Mudawwanah",
        author: "Imam Malik",
        juzPage: "Juz 1, Hal. 163",
        shamelaBookId: "587",
        shamelaPage: "163"
      },
      syafii: {
        hukum: "Wajib & Dibaca Jahr pada Shalat Jahriyah",
        opinion:
          "Basmalah adalah salah satu ayat dari surat Al-Fatihah. Maka wajib membacanya di setiap rakaat shalat, dan disunnahkan membacanya secara jahr (keras) pada shalat jahriyah seperti Subuh, Maghrib, dan Isya.",
        arabicIbarah: "الْبَسْمَلَةُ آيَةٌ مِنَ الْفَاتِحَةِ تَجِبُ قِرَاءَتُهَا فِي الصَّلَاةِ وَيُجْهَرُ بِهَا فِي الْجَهْرِيَّةِ",
        turatsTranslation: "\"Basmalah adalah satu ayat dari Al-Fatihah yang wajib dibaca dalam shalat dan dikeraskan pada shalat jahriyah.\"",
        book: "Al-Umm",
        author: "Imam al-Syafi'i",
        juzPage: "Juz 1, Hal. 129",
        shamelaBookId: "1655",
        shamelaPage: "129"
      },
      hanbali: {
        hukum: "Wajib Dibaca Sirr",
        opinion:
          "Basmalah termasuk ayat dari Al-Fatihah sehingga wajib dibaca pada setiap rakaat, namun membacanya disunnahkan dengan suara sirr (pelan) termasuk pada shalat jahriyah.",
        arabicIbarah: "الْبَسْمَلَةُ آيَةٌ مِنَ الْفَاتِحَةِ فَتَجِبُ قِرَاءَتُهَا وَلَا يُجْهَرُ بِهَا فِي الصَّلَاةِ",
        turatsTranslation: "\"Basmalah adalah bagian ayat dari Al-Fatihah sehingga wajib dibaca, namun tidak dikeraskan dalam shalat.\"",
        book: "Kasyful Qina'",
        author: "Al-Buhuti",
        juzPage: "Juz 1, Hal. 336",
        shamelaBookId: "21642",
        shamelaPage: "336"
      }
    }
  },
  {
    id: "usap-kaus-kaki",
    category: "thaharah",
    categoryLabel: "Thaharah",
    question: "Bolehkah mengusap kaus kaki (al-mas-hu 'alal jaurabain) saat berwudhu sebagai ganti membasuh kaki?",
    keywords: ["kaus kaki", "kaos kaki", "khuf", "usap", "wudhu", "jaurabain", "sepatu"],
    shamelaQuery: "المسح على الجوربين",
    summary:
      "Seluruh ulama sepakat bolehnya mengusap khuf (sepatu kulit penutup mata kaki). Namun untuk kaus kaki kain (jaurabain), terdapat rincian syarat ketebalan dan kemampuan dipakai berjalan.",
    dalilUmum: {
      label: "Hadits Riwayat Al-Mughirah bin Syu'bah RA",
      arabic: "تَوَضَّأَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَمَسَحَ عَلَى الْجَوْرَبَيْنِ وَالنَّعْلَيْنِ",
      translation: "\"Nabi SAW berwudhu dan mengusap kedua kaus kaki serta kedua sandal beliau.\"",
      source: "HR. Abu Dawud, Tirmidzi, dan Ibnu Majah"
    },
    madhhabs: {
      hanafi: {
        hukum: "Boleh Jika Tebal (Tsakhinain)",
        opinion:
          "Boleh mengusap kaus kaki apabila kaus kaki tersebut tebal (tsakhin), tidak tembus air, dapat berdiri tegak tanpa diikat, dan memungkinkan dipakai berjalan jarak jauh (sekitar satu farsakh) tanpa sobek.",
        arabicIbarah: "لَا يَجُوزُ الْمَسْحُ عَلَى الْجَوْرَبَيْنِ إِلَّا إِذَا كَانَا ثَخِينَيْنِ يُمْكِنُ الْمَشْيُ فِيهِمَا",
        turatsTranslation: "\"Tidak boleh mengusap kedua kaus kaki kecuali apabila keduanya tebal dan memungkinkan untuk dipakai berjalan.\"",
        book: "Bada'i al-Shana'i",
        author: "Al-Kasani",
        juzPage: "Juz 1, Hal. 10",
        shamelaBookId: "8183",
        shamelaPage: "10"
      },
      maliki: {
        hukum: "Tidak Boleh Kecuali Dilapisi Kulit",
        opinion:
          "Tidak sah mengusap kaus kaki kain biasa kecuali jika bagian luar dan bawahnya dilapisi kulit (sehingga menyerupai khuf). Jika hanya kain atau wol tanpa lapisan kulit, wajib dilepas dan dibasuh kakinya.",
        arabicIbarah: "لَا يُمْسَحُ عَلَى الْجَوْرَبِ إِلَّا إِذَا كَانَ مُجَلَّدَ الظَّاهِرِ وَالْبَاطِنِ",
        turatsTranslation: "\"Tidak boleh mengusap kaus kaki kecuali apabila dilapisi kulit pada bagian luar dan bawahnya.\"",
        book: "Al-Mudawwanah",
        author: "Imam Malik",
        juzPage: "Juz 1, Hal. 142",
        shamelaBookId: "587",
        shamelaPage: "142"
      },
      syafii: {
        hukum: "Boleh Jika Tebal & Kedap Air",
        opinion:
          "Boleh mengusap kaus kaki dengan dua syarat: cukup tebal/kuat sehingga bisa dipakai berjalan terus-menerus selama masa safar, serta tidak tembus air (menghalangi air sampai ke kulit saat diusap). Kaus kaki tipis modern umumnya tidak memenuhi syarat ini.",
        arabicIbarah: "يَجُوزُ الْمَسْحُ عَلَى الْجَوْرَبِ بِشَرْطِ أَنْ يَكُونَ صَفِيقًا يُمْكِنُ مُتَابَعَةُ الْمَشْيِ فِيهِ وَيَمْنَعُ نُفُوذَ الْمَاءِ",
        turatsTranslation: "\"Boleh mengusap kaus kaki dengan syarat tebal sehingga memungkinkan dipakai berjalan terus-menerus dan mencegah tembusnya air.\"",
        book: "Al-Majmu' Syarh al-Muhadzdzab",
        author: "Imam al-Nawawi",
        juzPage: "Juz 1, Hal. 483",
        shamelaBookId: "2186",
        shamelaPage: "483"
      },
      hanbali: {
        hukum: "Boleh Selama Tebal & Menutup Mata Kaki",
        opinion:
          "Madzhab Hanbali lebih longgar: boleh mengusap kaus kaki apabila tebal (tidak menerawang memperlihatkan warna kulit), menutup mata kaki, dan dapat tetap menempel di kaki saat dipakai berjalan.",
        arabicIbarah: "يَجُوزُ الْمَسْحُ عَلَى الْجَوْرَبِ الصَّفِيقِ الَّذِي يَسْتُرُ مَحَلَّ الْفَرْضِ وَيَثْبُتُ بِنَفْسِهِ",
        turatsTranslation: "\"Boleh mengusap kaus kaki yang tebal yang menutupi area wajib basuh dan dapat melekat dengan sendirinya.\"",
        book: "Al-Mughni",
        author: "Ibnu Qudamah",
        juzPage: "Juz 1, Hal. 332",
        shamelaBookId: "8463",
        shamelaPage: "332"
      }
    }
  },
  {
    id: "zakat-perhiasan",
    category: "zakat-puasa",
    categoryLabel: "Zakat & Puasa",
    question: "Apakah perhiasan emas yang dipakai wanita wajib dizakati?",
    keywords: ["zakat", "emas", "perhiasan", "wanita", "dipakai", "nishab", "haul"],
    shamelaQuery: "زكاة الحلي المباح",
    summary:
      "Ulama sepakat bahwa emas batangan atau perhiasan yang disimpan untuk investasi wajib dizakati jika mencapai nishab (85 gram) dan haul (1 tahun). Perbedaan terjadi pada perhiasan mubah yang rutin dipakai wanita.",
    dalilUmum: {
      label: "Hadits Riwayat 'Amr bin Syu'aib",
      arabic: "أَتَتْ امْرَأَةٌ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ وَمَعَهَا ابْنَةٌ لَهَا وَفِي يَدِ ابْنَتِهَا مَسَكَتَانِ غَلِيظَتَانِ مِنْ ذَهَبٍ، فَقَالَ لَهَا: أَتُؤَدِّينَ زَكَاةَ هَذَا؟",
      translation: "\"Seorang wanita datang menemui Rasulullah SAW bersama putrinya yang memakai dua gelang emas tebal. Beliau bersabda: Apakah engkau menunaikan zakat perhiasan ini?\"",
      source: "HR. Abu Dawud & Al-Nasa'i"
    },
    madhhabs: {
      hanafi: {
        hukum: "Wajib Dizakati",
        opinion:
          "Seluruh perhiasan emas dan perak, baik dipakai sehari-hari maupun disimpan, tetap wajib dizakati sebesar 2,5% apabila telah mencapai nishab dan berlalu satu tahun (haul), berdasarkan keumuman nash Al-Qur'an dan hadits.",
        arabicIbarah: "تَجِبُ الزَّكَاةُ فِي حُلِيِّ النِّسَاءِ مِنَ الذَّهَبِ وَالْفِضَّةِ إِذَا بَلَغَ نِصَابًا وَحَالَ عَلَيْهِ الْحَوْلُ",
        turatsTranslation: "\"Wajib zakat pada perhiasan wanita dari emas dan perak apabila telah mencapai nishab dan berlalu satu haul.\"",
        book: "Bada'i al-Shana'i",
        author: "Al-Kasani",
        juzPage: "Juz 2, Hal. 17",
        shamelaBookId: "8183",
        shamelaPage: "17"
      },
      maliki: {
        hukum: "Tidak Wajib Jika Dipakai Mubah",
        opinion:
          "Perhiasan emas atau perak yang dimiliki wanita untuk dipakai berhias secara mubah dan wajar tidak wajib dizakati, kecuali jika diniatkan untuk disimpan sebagai harta/investasi atau untuk disewakan.",
        arabicIbarah: "لَا زَكَاةَ فِي الْحُلِيِّ الْمُبَاحِ الْمُتَّخَذِ لِلِاسْتِعْمَالِ",
        turatsTranslation: "\"Tidak ada kewajiban zakat pada perhiasan mubah yang dijadikan untuk pemakaian (berhias).\"",
        book: "Bidayatul Mujtahid",
        author: "Ibnu Rusyd",
        juzPage: "Juz 2, Hal. 26",
        shamelaBookId: "21699",
        shamelaPage: "26"
      },
      syafii: {
        hukum: "Tidak Wajib (Kecuali Berlebihan/Israf)",
        opinion:
          "Menurut qaul jadid yang mu'tamad dalam madzhab Syafi'i, perhiasan mubah yang dipakai wanita tidak wajib dizakati selama tidak melampaui batas kewajaran (israf) dan tidak diniatkan semata-mata untuk menimbun harta.",
        arabicIbarah: "الْحُلِيُّ الْمُبَاحُ لَا زَكَاةَ فِيهِ فِي الْأَظْهَرِ إِذَا لَمْ يَبْلُغْ حَدَّ السَّرَفِ",
        turatsTranslation: "\"Perhiasan yang mubah tidak wajib dizakati menurut pendapat yang lebih kuat, selama tidak mencapai batas berlebih-lebihan (israf).\"",
        book: "Al-Majmu' Syarh al-Muhadzdzab",
        author: "Imam al-Nawawi",
        juzPage: "Juz 6, Hal. 35",
        shamelaBookId: "2186",
        shamelaPage: "35"
      },
      hanbali: {
        hukum: "Tidak Wajib Jika Untuk Dipakai",
        opinion:
          "Perhiasan emas yang dipersiapkan untuk dipakai secara mubah (atau dipinjamkan secara halal) tidak wajib dizakati, mengikuti pendapat sejumlah sahabat seperti Aisyah, Ibnu Umar, dan Jabir RA.",
        arabicIbarah: "لَا زَكَاةَ فِي حُلِيِّ الْمَرْأَةِ الْمُبَاحِ إِذَا أُعِدَّ لِلُبْسٍ أَوْ إِعَارَةٍ",
        turatsTranslation: "\"Tidak ada zakat pada perhiasan wanita yang mubah apabila disiapkan untuk dipakai atau dipinjamkan.\"",
        book: "Al-Mughni",
        author: "Ibnu Qudamah",
        juzPage: "Juz 3, Hal. 41",
        shamelaBookId: "8463",
        shamelaPage: "41"
      }
    }
  },
  {
    id: "jual-beli-dropship",
    category: "muamalah",
    categoryLabel: "Muamalah",
    question: "Bagaimana hukum jual beli dropship atau menjual barang yang belum dimiliki penjual?",
    keywords: ["dropship", "jual beli", "online", "belum dimiliki", "salam", "wakalah", "muamalah"],
    shamelaQuery: "بيع ما ليس عنده السلم",
    summary:
      "Dalam fiqh muamalah, menjual barang tertentu yang belum dimiliki penjual dilarang karena berpotensi gharar. Namun praktik dropship dapat menjadi sah jika menggunakan akad Salam (pesanan) atau Wakalah/Samsarah (perantara).",
    dalilUmum: {
      label: "Hadits Riwayat Hakim bin Hizam RA",
      arabic: "لَا تَبِعْ مَا لَيْسَ عِنْدَكَ",
      translation: "\"Janganlah engkau menjual sesuatu yang tidak ada padamu (belum menjadi milikmu).\"",
      source: "HR. Abu Dawud, Tirmidzi, dan Al-Nasa'i"
    },
    madhhabs: {
      hanafi: {
        hukum: "Tidak Sah Jika Barang Mu'ayyan, Sah dengan Salam",
        opinion:
          "Menjual barang tertentu (mu'ayyan) yang belum dimiliki hukumnya fasid/tidak sah. Solusinya adalah menggunakan akad Salam (menjual barang dengan spesifikasi jelas dan pembayaran di muka) atau bertindak sebagai wakil/makelar atas izin pemilik barang.",
        arabicIbarah: "لَا يَجُوزُ بَيْعُ مَا لَيْسَ فِي مِلْكِهِ إِلَّا فِي السَّلَمِ بِشُرُوطِهِ",
        turatsTranslation: "\"Tidak boleh menjual apa yang belum berada dalam kepemilikannya kecuali pada akad salam dengan syarat-syaratnya.\"",
        book: "Bada'i al-Shana'i",
        author: "Al-Kasani",
        juzPage: "Juz 5, Hal. 146",
        shamelaBookId: "8183",
        shamelaPage: "146"
      },
      maliki: {
        hukum: "Boleh dengan Akad Salam / Wakalah",
        opinion:
          "Larangan menjual barang yang belum dimiliki berlaku untuk barang tertentu (mu'ayyan) yang belum dikuasai. Adapun jika barang bersifat tanggungan dengan spesifikasi jelas (maushuf fi dzimmah) dan diserahkan pada waktu yang disepakati, maka sah melalui akad Salam atau Wakalah.",
        arabicIbarah: "النَّهْيُ عَنْ بَيْعِ مَا لَيْسَ عِنْدَهُ مَحْمُولٌ عَلَى الْمُعَيَّنِ، وَأَمَّا الْمَوْصُوفُ فِي الذِّمَّةِ فَيَجُوزُ سَلَمًا",
        turatsTranslation: "\"Larangan menjual barang yang tidak ada padanya diarahkan pada barang tertentu; adapun barang berspesifikasi dalam tanggungan, maka boleh secara akad salam.\"",
        book: "Bidayatul Mujtahid",
        author: "Ibnu Rusyd",
        juzPage: "Juz 3, Hal. 166",
        shamelaBookId: "21699",
        shamelaPage: "166"
      },
      syafii: {
        hukum: "Sah Jika dengan Akad Salam atau Wakalah",
        opinion:
          "Penjual tidak boleh menjual barang milik supplier secara langsung seolah miliknya. Dropshipper harus memposisikan diri sebagai: (1) wakil/perantara resmi dari supplier dengan fee (ju'alah/wakalah), atau (2) pembeli menggunakan akad Salam dengan spesifikasi jelas.",
        arabicIbarah: "مَنْ بَاعَ عَيْنًا لَمْ يَمْلِكْهَا لَمْ يَصِحَّ، وَلَهُ أَنْ يَعْقِدَ سَلَمًا مَوْصُوفًا فِي الذِّمَّةِ",
        turatsTranslation: "\"Siapa yang menjual barang tertentu yang belum ia miliki maka tidak sah; namun ia boleh melakukan akad salam terhadap barang berspesifikasi dalam tanggungan.\"",
        book: "Al-Majmu' Syarh al-Muhadzdzab",
        author: "Imam al-Nawawi",
        juzPage: "Juz 9, Hal. 255",
        shamelaBookId: "2186",
        shamelaPage: "255"
      },
      hanbali: {
        hukum: "Sah dengan Akad Salam / Istishna'",
        opinion:
          "Sama seperti jumhur, menjual barang milik orang lain tanpa izin atau sebelum dimiliki tidak sah. Namun jika dropshipper menerima pesanan berdasarkan deskripsi barang (maushuf fi dzimmah) melalui akad Salam, hukumnya sah selama bebas dari gharar.",
        arabicIbarah: "لَا يَصِحُّ بَيْعُ مَا لَا يَمْلِكُهُ إِلَّا مَوْصُوفًا فِي الذِّمَّةِ بِشُرُوطِ السَّلَمِ",
        turatsTranslation: "\"Tidak sah menjual sesuatu yang tidak dimilikinya kecuali barang berspesifikasi dalam tanggungan dengan syarat-syarat akad salam.\"",
        book: "Al-Mughni",
        author: "Ibnu Qudamah",
        juzPage: "Juz 6, Hal. 296",
        shamelaBookId: "8463",
        shamelaPage: "296"
      }
    }
  }
];
