export interface Mufradat {
  word: string;
  meaning: string;
  pronunciation: string;
}

export interface ThemeTopic {
  id: string;
  titleArabic: string;
  titleIndo: string;
  grade: string;
  imageUrl: string;
  prompt: string;
  mufradat: Mufradat[];
  contohInsya: string;
  kesalahanUmum: string[];
}

export const THEMES: ThemeTopic[] = [
  {
    id: 'madrasah',
    titleArabic: 'الْمَدْرَسَةُ وَأَنْشِطَتُهَا',
    titleIndo: 'Sekolah dan Kegiatannya',
    grade: 'Kelas X',
    imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=600',
    prompt: 'Tuliskan karangan singkat (insya\') tentang kegiatanmu sehari-hari di madrasah, mulai dari masuk kelas hingga pulang.',
    mufradat: [
      { word: 'فَصْلٌ', meaning: 'Kelas', pronunciation: 'Fashlun' },
      { word: 'يَتَعَلَّمُ', meaning: 'Belajar', pronunciation: 'Yata\'allamu' },
      { word: 'مُدَرِّسٌ', meaning: 'Guru', pronunciation: 'Mudarrisun' },
      { word: 'دَرْسٌ', meaning: 'Pelajaran', pronunciation: 'Darsun' },
      { word: 'يَقْرَأُ', meaning: 'Membaca', pronunciation: 'Yaqra\'u' },
      { word: 'يَكْتُبُ', meaning: 'Menulis', pronunciation: 'Yaktubu' },
      { word: 'سَاحَةٌ', meaning: 'Halaman', pronunciation: 'Saahatun' },
      { word: 'مَكْتَبَةٌ', meaning: 'Perpustakaan', pronunciation: 'Maktabatun' }
    ],
    contohInsya: 'أَذْهَبُ إِلَى الْمَدْرَسَةِ مُبَكِّرًا. أَدْخُلُ الْفَصْلَ وَأَجْلِسُ عَلَى الْكُرْسِيِّ. أَسْتَمِعُ إِلَى شَرْحِ الْمُدَرِّسِ. فِي الِاسْتِرَاحَةِ، أَذْهَبُ إِلَى الْمَقْصَفِ.',
    kesalahanUmum: [
      'Lupa memberikan kasrah setelah huruf jar (misal: إِلَى الْمَدْرَسَةُ seharusnya إِلَى الْمَدْرَسَةِ).',
      'Ketidaksesuaian fi\'il (kata kerja) dengan fa\'il (subjek) dalam hal mudzakkar/muannats.'
    ]
  },
  {
    id: 'usrah',
    titleArabic: 'الْأُسْرَةُ وَالْحَيَاةُ الْيَوْمِيَّةُ',
    titleIndo: 'Keluarga dan Kehidupan Sehari-hari',
    grade: 'Kelas X',
    imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=600',
    prompt: 'Ceritakan tentang anggota keluargamu dan aktivitas yang biasanya kalian lakukan bersama di rumah.',
    mufradat: [
      { word: 'أَبٌ', meaning: 'Ayah', pronunciation: 'Abun' },
      { word: 'أُمٌّ', meaning: 'Ibu', pronunciation: 'Ummun' },
      { word: 'أَخٌ', meaning: 'Saudara', pronunciation: 'Akhun' },
      { word: 'يُسَاعِدُ', meaning: 'Membantu', pronunciation: 'Yusaa\'idu' },
      { word: 'يَتَنَاوَلُ', meaning: 'Menyantap', pronunciation: 'Yatanaawalu' },
      { word: 'فُطُورٌ', meaning: 'Sarapan', pronunciation: 'Futhuurun' },
      { word: 'بَيْتٌ', meaning: 'Rumah', pronunciation: 'Baitun' },
      { word: 'يُشَاهِدُ', meaning: 'Menonton', pronunciation: 'Yushaahidu' }
    ],
    contohInsya: 'أُسْرَتِي صَغِيرَةٌ، تَتَكَوَّنُ مِنْ أَبٍ، وَأُمٍّ، وَأَنَا، وَأُخْتٍ صَغِيرَةٍ. نَتَنَاوَلُ الْفُطُورَ مَعًا فِي الصَّبَاحِ. أُسَاعِدُ أُمِّي فِي تَنْظِيفِ الْبَيْتِ.',
    kesalahanUmum: [
      'Salah menggunakan dhomir muttashil (misal: كِتَابُهُ untuk perempuan seharusnya كِتَابُهَا).',
      'Tidak memperhatikan hukum idhafah (kata pertama tidak boleh beralif-lam atau tanwin).'
    ]
  },
  {
    id: 'hiwayah',
    titleArabic: 'الْهِوَايَاتُ وَوَقْتُ الْفَرَاغِ',
    titleIndo: 'Hobi dan Waktu Luang',
    grade: 'Kelas X',
    imageUrl: 'https://images.unsplash.com/photo-1499803270242-467f7011d619?auto=format&fit=crop&q=80&w=600',
    prompt: 'Apa hobimu? Jelaskan kapan kamu melakukannya dan mengapa kamu menyukai hobi tersebut.',
    mufradat: [
      { word: 'هِوَايَةٌ', meaning: 'Hobi', pronunciation: 'Hiwaayatun' },
      { word: 'قِرَاءَةٌ', meaning: 'Membaca', pronunciation: 'Qiraa\'atun' },
      { word: 'رَسْمٌ', meaning: 'Melukis', pronunciation: 'Rasmun' },
      { word: 'رِيَاضَةٌ', meaning: 'Olahraga', pronunciation: 'Riyaadhatun' },
      { word: 'يَلْعَبُ', meaning: 'Bermain', pronunciation: 'Yal\'abu' },
      { word: 'وَقْتُ الْفَرَاغِ', meaning: 'Waktu Luang', pronunciation: 'Waqtul faraagh' },
      { word: 'مُفِيدٌ', meaning: 'Bermanfaat', pronunciation: 'Mufiidun' },
      { word: 'يُحِبُّ', meaning: 'Menyukai', pronunciation: 'Yuhibbu' }
    ],
    contohInsya: 'هِوَايَتِي الْمُفَضَّلَةُ هِيَ الْقِرَاءَةُ. أَقْرَأُ الْكُتُبَ الْمُفِيدَةَ فِي وَقْتِ الْفَرَاغِ. الْقِرَاءَةُ تَزِيدُ مِنْ مَعْلُومَاتِي.',
    kesalahanUmum: [
      'Penggunaan Na\'at dan Man\'ut yang tidak sesuai (misal: الْكُتُبَ الْمُفِيدُ seharusnya الْكُتُبَ الْمُفِيدَةَ karena jamak ghairu aqil dihukumi muannats mufrad).'
    ]
  },
  {
    id: 'tasawwuq',
    titleArabic: 'التَّسَوُّقُ',
    titleIndo: 'Berbelanja',
    grade: 'Kelas X',
    imageUrl: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=600',
    prompt: 'Ceritakan pengalamanmu berbelanja di pasar tradisional atau swalayan. Apa saja yang kamu beli?',
    mufradat: [
      { word: 'سُوقٌ', meaning: 'Pasar', pronunciation: 'Suuqun' },
      { word: 'دُكَّانٌ', meaning: 'Toko', pronunciation: 'Dukkaanun' },
      { word: 'يَشْتَرِي', meaning: 'Membeli', pronunciation: 'Yashtarii' },
      { word: 'يَبِيعُ', meaning: 'Menjual', pronunciation: 'Yabii\'u' },
      { word: 'ثَمَنٌ', meaning: 'Harga', pronunciation: 'Tsamanun' },
      { word: 'مَلَابِسُ', meaning: 'Pakaian', pronunciation: 'Malaabisu' },
      { word: 'فَوَاكِهُ', meaning: 'Buah-buahan', pronunciation: 'Fawaakihu' },
      { word: 'رَخِيصٌ', meaning: 'Murah', pronunciation: 'Rakhiishun' }
    ],
    contohInsya: 'أَذْهَبُ إِلَى السُّوقِ مَعَ أُمِّي فِي يَوْمِ الْأَحَدِ. أَشْتَرِي بَعْضَ الْمَلَابِسِ وَالْفَوَاكِهِ. الثَّمَنُ هُنَاكَ رَخِيصٌ.',
    kesalahanUmum: [
      'Salah menempatkan posisi isim isyarah untuk kata benda jamak tidak berakal.'
    ]
  },
  {
    id: 'sihhah',
    titleArabic: 'الصِّحَّةُ وَالْخَدَمَاتُ الصِّحِّيَّةُ',
    titleIndo: 'Kesehatan dan Layanan Kesehatan',
    grade: 'Kelas X',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
    prompt: 'Tuliskan karangan singkat (insya\') tentang pentingnya menjaga kesehatan serta peran petugas medis.',
    mufradat: [
      { word: 'مُسْتَشْفَى', meaning: 'Rumah Sakit', pronunciation: 'Mustashfa' },
      { word: 'طَبِيبٌ', meaning: 'Dokter', pronunciation: 'Thabiibun' },
      { word: 'دَوَاءٌ', meaning: 'Obat', pronunciation: 'Dawaa\'un' },
      { word: 'صِحَّةٌ', meaning: 'Kesehatan', pronunciation: 'Shihhatun' },
      { word: 'مَرِيضٌ', meaning: 'Pasien', pronunciation: 'Mariidhun' },
      { word: 'وِقَايَةٌ', meaning: 'Pencegahan', pronunciation: 'Wiqaayatun' },
      { word: 'عِلَاجٌ', meaning: 'Pengobatan', pronunciation: '\'Ilaajun' },
      { word: 'صَيْدَلِيَّةٌ', meaning: 'Apotek', pronunciation: 'Shaidaliyyatun' }
    ],
    contohInsya: 'الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ. إِذَا مَرِضْنَا، نَذْهَبُ إِلَى الْمُسْتَشْفَى. الطَّبِيبُ يَفْحَصُ الْمَرِيضَ وَيُعْطِيهِ الدَّوَاءَ.',
    kesalahanUmum: [
      'Salah menulis hamzah washal dan qatha\'.',
      'Tidak membedakan antara ذ (dzal) dan ز (zai) dalam ejaan.'
    ]
  },
  {
    id: 'siyahah',
    titleArabic: 'السِّيَاحَةُ وَالرِّحْلَةُ',
    titleIndo: 'Pariwisata dan Perjalanan',
    grade: 'Kelas X',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=600',
    prompt: 'Ceritakan pengalamanmu berlibur atau perjalanan wisata yang pernah kamu lakukan bersama sekolah atau keluarga.',
    mufradat: [
      { word: 'سِيَاحَةٌ', meaning: 'Pariwisata', pronunciation: 'Siyaahatun' },
      { word: 'رِحْلَةٌ', meaning: 'Perjalanan', pronunciation: 'Rihlatun' },
      { word: 'مَنْظَرٌ', meaning: 'Pemandangan', pronunciation: 'Mandzharun' },
      { word: 'جَمِيلٌ', meaning: 'Indah', pronunciation: 'Jamiilun' },
      { word: 'جَبَلٌ', meaning: 'Gunung', pronunciation: 'Jabalun' },
      { word: 'شَاطِئٌ', meaning: 'Pantai', pronunciation: 'Syaathi\'un' },
      { word: 'يَرْكَبُ', meaning: 'Mengendarai', pronunciation: 'Yarkabu' },
      { word: 'مَسْرُورٌ', meaning: 'Gembira', pronunciation: 'Masruurun' }
    ],
    contohInsya: 'فِي الْعُطْلَةِ الْمَاضِيَةِ، ذَهَبْتُ مَعَ أُسْرَتِي إِلَى شَاطِئِ الْبَحْرِ. رَكِبْنَا السَّيَّارَةَ. كَانَ الْمَنْظَرُ هُنَاكَ جَمِيلًا جِدًّا.',
    kesalahanUmum: [
      'Salah menggunakan bentuk fi\'il madhi untuk menceritakan masa lampau (sering tertukar dengan fi\'il mudhari\').'
    ]
  },
  {
    id: 'tiknulujiya',
    titleArabic: 'التِّكْنُولُوجِيَا وَالِاتِّصَالَاتُ',
    titleIndo: 'Teknologi Informasi & Komunikasi',
    grade: 'Kelas X',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600',
    prompt: 'Bagaimana peran teknologi (seperti handphone dan internet) dalam menunjang belajarmu di Madrasah?',
    mufradat: [
      { word: 'هَاتِفٌ مَحْمُولٌ', meaning: 'HP', pronunciation: 'Haatifun mahmuulun' },
      { word: 'شَبَكَةٌ', meaning: 'Jaringan', pronunciation: 'Syabakatun' },
      { word: 'حَاسُوبٌ', meaning: 'Komputer', pronunciation: 'Haasuubun' },
      { word: 'يَسْتَخْدِمُ', meaning: 'Menggunakan', pronunciation: 'Yastakhdimu' },
      { word: 'سَرِيعٌ', meaning: 'Cepat', pronunciation: 'Sarii\'un' },
      { word: 'مَعْلُومَاتٌ', meaning: 'Informasi', pronunciation: 'Ma\'luumaatun' },
      { word: 'يُرْسِلُ', meaning: 'Mengirim', pronunciation: 'Yursilu' },
      { word: 'رِسَالَةٌ', meaning: 'Pesan', pronunciation: 'Risaalatun' }
    ],
    contohInsya: 'نَحْنُ نَعِيشُ فِي عَصْرِ التِّكْنُولُوجِيَا. أَسْتَخْدِمُ الْحَاسُوبَ وَالْهَاتِفَ لِلْبَحْثِ عَنِ الْمَعْلُومَاتِ. الْإِنْتَرْنِت يُسَهِّلُ الدِّرَاسَةَ.',
    kesalahanUmum: [
      'Salah menggunakan huruf jar yang berpasangan dengan kata kerja (misal: بَحَثَ عَنْ bukan بَحَثَ لِـ).'
    ]
  }
];
