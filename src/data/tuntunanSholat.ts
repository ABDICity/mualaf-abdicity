import { Language } from '../types';

export type SholatPostureKey =
  | 'qiyam'
  | 'takbir'
  | 'ruku'
  | 'itidal'
  | 'sujud'
  | 'duduk'
  | 'tasyahhud'
  | 'salam';

export interface LocalizedText {
  id: string;
  en: string;
  ar: string;
}

export interface WudhuStep {
  id: string;
  order: number;
  title: LocalizedText;
  category: 'wajib' | 'sunnah';
  instruction: LocalizedText;
  arabic?: string;
  latin?: string;
  translation?: LocalizedText;
  source?: string;
  repeatCount?: string;
  tip: LocalizedText;
}

export interface SholatStep {
  id: string;
  order: number;
  title: LocalizedText;
  shortLabel: string;
  postureKey: SholatPostureKey;
  category: 'wajib' | 'sunnah';
  repeatNote?: LocalizedText;
  instruction: LocalizedText;
  arabic: string;
  latin: string;
  translation: LocalizedText;
  beginnerNote: LocalizedText;
  source: string;
  /** Optional concise Arabic text for TTS when full reading is long */
  audioArabic?: string;
}

export interface RakaatStage {
  rakaat: number;
  recitationType: 'jahr' | 'sirr';
  parts: string[];
}

export interface SholatWajib {
  id: 'subuh' | 'dzuhur' | 'ashar' | 'maghrib' | 'isya';
  name: string;
  arabicName: string;
  rakaat: number;
  recitationSummary: LocalizedText;
  timeWindow: LocalizedText;
  niatArabic: string;
  niatLatin: string;
  niatTranslation: LocalizedText;
  structure: RakaatStage[];
}

export interface DzikirItem {
  id: string;
  title: LocalizedText;
  targetCount: number;
  arabic: string;
  latin: string;
  translation: LocalizedText;
  source: string;
}

export const wudhuSteps: WudhuStep[] = [
  {
    id: 'wudhu-1',
    order: 1,
    title: {
      id: 'Niat & Membaca Bismillah',
      en: 'Intention & Saying Bismillah',
      ar: 'النية والتسمية',
    },
    category: 'wajib',
    instruction: {
      id: 'Hadirkan niat di dalam hati untuk berwudhu menghilangkan hadats kecil karena Allah Ta\'ala, lalu ucapkan Bismillah sebelum membasuh tangan.',
      en: 'Set the sincere intention in your heart to perform wudhu for Allah, then say Bismillah before washing your hands.',
      ar: 'استحضر النية في القلب لرفع الحدث الأصغر، ثم قل بسم الله قبل غسل اليدين.',
    },
    arabic: 'نَوَيْتُ الْوُضُوْءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلّٰهِ تَعَالٰى',
    latin: 'Nawaitul wudhuu-a li raf\'il hadatsil ashghari fardhan lillaahi ta\'aalaa.',
    translation: {
      id: 'Aku berniat wudhu untuk menghilangkan hadats kecil, fardhu karena Allah Ta\'ala.',
      en: 'I intend to perform ablution to remove minor impurity, obligatory for Allah the Almighty.',
      ar: 'نويت الوضوء لرفع الحدث الأصغر فرضاً لله تعالى.',
    },
    source: 'HR. Bukhari & Muslim (tentang niat)',
    tip: {
      id: 'Cukup niat di dalam hati; melafalkannya boleh untuk membantu pemula memusatkan fokus.',
      en: 'Intention belongs in the heart; saying it softly is allowed as a helper for beginners.',
      ar: 'النية محلها القلب، والتلفظ بها للتذكير أمر يسير على المبتدئ.',
    },
  },
  {
    id: 'wudhu-2',
    order: 2,
    title: {
      id: 'Mencuci Kedua Telapak Tangan',
      en: 'Wash Both Hands',
      ar: 'غسل الكفين',
    },
    category: 'sunnah',
    repeatCount: '3x',
    instruction: {
      id: 'Basuh kedua telapak tangan hingga pergelangan tangan sebanyak 3 kali, sambil menyela jari-jari agar air merata.',
      en: 'Wash both hands up to the wrists 3 times, interlocking fingers so water reaches between them.',
      ar: 'اغسل الكفين إلى الرسغين ثلاث مرات مع تخليل الأصابع.',
    },
    tip: {
      id: 'Mulai dari tangan kanan terlebih dahulu mengikuti sunnah Nabi.',
      en: 'Start with the right hand following the Sunnah.',
      ar: 'ابدأ باليد اليمنى اتباعاً للسنة.',
    },
  },
  {
    id: 'wudhu-3',
    order: 3,
    title: {
      id: 'Berkumur & Membersihkan Hidung (Istinsyaq)',
      en: 'Rinse Mouth & Nose',
      ar: 'المضمضة والاستنشاق',
    },
    category: 'sunnah',
    repeatCount: '3x',
    instruction: {
      id: 'Ambil air dengan tangan kanan, berkumur lalu buang. Kemudian hirup sedikit air ke dalam hidung dan hembuskan keluar dengan tangan kiri. Lakukan 3 kali.',
      en: 'Take water with your right hand, rinse your mouth and spit it out. Sniff a little water gently into your nose and blow it out using your left hand. Repeat 3 times.',
      ar: 'تمضمض واستنشق ثلاث مرات واستنثر باليد اليسرى برفق.',
    },
    tip: {
      id: 'Jika sedang berpuasa, jangan menghirup air terlalu dalam ke hidung.',
      en: 'When fasting, avoid inhaling water deeply into the nose.',
      ar: 'لا تبالغ في الاستنشاق إذا كنت صائماً.',
    },
  },
  {
    id: 'wudhu-4',
    order: 4,
    title: {
      id: 'Membasuh Seluruh Wajah',
      en: 'Wash the Entire Face',
      ar: 'غسل الوجه',
    },
    category: 'wajib',
    repeatCount: '3x',
    instruction: {
      id: 'Basuh seluruh wajah dari batas tumbuh rambut di dahi hingga bawah dagu, dan dari daun telinga kanan ke daun telinga kiri. Pastikan tidak ada bagian wajah yang kering.',
      en: 'Wash the entire face from the hairline down to the chin, and from ear to ear, making sure no spot stays dry.',
      ar: 'اغسل الوجه كاملاً من منبت الشعر إلى الذقن، ومن الأذن إلى الأذن ثلاث مرات.',
    },
    source: 'QS. Al-Ma\'idah: 6',
    tip: {
      id: 'Bagi yang memakai riasan tahan air (waterproof), bersihkan dahulu agar air wudhu menyentuh kulit.',
      en: 'Remove waterproof makeup or barriers beforehand so water reaches the skin.',
      ar: 'أزل أي حائل يمنع وصول الماء إلى البشرة قبل الوضوء.',
    },
  },
  {
    id: 'wudhu-5',
    order: 5,
    title: {
      id: 'Membasuh Kedua Tangan hingga Siku',
      en: 'Wash Both Arms to the Elbows',
      ar: 'غسل اليدين إلى المرفقين',
    },
    category: 'wajib',
    repeatCount: '3x',
    instruction: {
      id: 'Basuh lengan kanan mulai dari ujung jari hingga siku (siku wajib ikut terbasuh) sebanyak 3 kali, lalu lanjutkan lengan kiri 3 kali.',
      en: 'Wash the right arm from fingertips up to and including the elbow 3 times, then repeat on the left arm 3 times.',
      ar: 'اغسل اليد اليمنى من أطراف الأصابع إلى المرفقين ثلاث مرات، ثم اليسرى كذلك.',
    },
    source: 'QS. Al-Ma\'idah: 6',
    tip: {
      id: 'Gulung lengan baju melewati siku atau lepas jam tangan sementara agar air merata.',
      en: 'Roll sleeves past the elbows and loosen watches so water covers every area.',
      ar: 'ارفع الأكمام فوق المرفقين لضمان وصول الماء.',
    },
  },
  {
    id: 'wudhu-6',
    order: 6,
    title: {
      id: 'Mengusap Kepala & Telinga',
      en: 'Wipe Head & Ears',
      ar: 'مسح الرأس والأذنين',
    },
    category: 'wajib',
    repeatCount: '1x',
    instruction: {
      id: 'Basahi telapak tangan, lalu usap kepala (minimal sebagian kepala, lebih utama seluruh kepala dari depan ke belakang dan kembali). Setelah itu, usap bagian dalam telinga dengan jari telunjuk dan luar telinga dengan ibu jari.',
      en: 'Wet your hands and wipe your head once (ideally front to back and back to front). Then wipe the inside of both ears with index fingers and outside with thumbs.',
      ar: 'امسح الرأس مرة واحدة، ثم امسح داخل الأذنين بالسبابتين وخارجهما بالإبهامين.',
    },
    source: 'QS. Al-Ma\'idah: 6',
    tip: {
      id: 'Tidak perlu mengguyur kepala sampai basah kuyup; cukup usapan air yang merata.',
      en: 'You do not need to soak your hair; a gentle wet wipe suffices.',
      ar: 'يكفي المسح بيد مبللة دون الحاجة لصب ماء كثير على الرأس.',
    },
  },
  {
    id: 'wudhu-7',
    order: 7,
    title: {
      id: 'Membasuh Kedua Kaki hingga Mata Kaki',
      en: 'Wash Both Feet to the Ankles',
      ar: 'غسل الرجلين إلى الكعبين',
    },
    category: 'wajib',
    repeatCount: '3x',
    instruction: {
      id: 'Basuh kaki kanan mulai dari jari hingga melewati kedua mata kaki (tumit dan sela jari ikut dibersihkan) sebanyak 3 kali, lalu kaki kiri 3 kali.',
      en: 'Wash the right foot including the toes, heels, and ankles 3 times, then repeat with the left foot 3 times.',
      ar: 'اغسل الرجل اليمنى إلى الكعبين مع تخليل الأصابع ثلاث مرات، ثم اليسرى كذلك.',
    },
    source: 'QS. Al-Ma\'idah: 6',
    tip: {
      id: 'Perhatikan bagian belakang tumit karena sering terlewat saat terburu-buru.',
      en: 'Pay special attention to the back of the heels, which are easily missed.',
      ar: 'احرص على إيصال الماء إلى العقبين وما بين الأصابع.',
    },
  },
  {
    id: 'wudhu-8',
    order: 8,
    title: {
      id: 'Membaca Doa Sesudah Wudhu',
      en: 'Recite Dua After Wudhu',
      ar: 'الدعاء بعد الوضوء',
    },
    category: 'sunnah',
    instruction: {
      id: 'Setelah selesai berwudhu dengan tertib (berurutan), disunnahkan menghadap kiblat dan membaca dua kalimat syahadat serta doa sesudah wudhu.',
      en: 'After completing wudhu in order, it is Sunnah to face the Qibla and recite the testimony of faith and the post-wudhu dua.',
      ar: 'بعد إتمام الوضوء بالترتيب، يُستحب استقبال القبلة وقراءة دعاء ما بعد الوضوء.',
    },
    arabic:
      'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ، اللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ',
    latin:
      'Asyhadu allaa ilaaha illallaahu wahdahu laa syariika lah, wa asyhadu anna Muhammadan \'abduhu wa rasuuluh. Allaahummaj\'alnii minat-tawwaabiina waj\'alnii minal mutathahhiriin.',
    translation: {
      id: 'Aku bersaksi tiada Tuhan selain Allah Yang Maha Esa tiada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya. Ya Allah, jadikanlah aku termasuk orang-orang yang bertaubat dan bersuci.',
      en: 'I testify there is no deity worthy of worship except Allah alone without partner, and Muhammad is His servant and Messenger. O Allah, make me among those who repent and purify themselves.',
      ar: 'أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله. اللهم اجعلني من التوابين واجعلني من المتطهرين.',
    },
    source: 'HR. Muslim & Tirmidzi',
    tip: {
      id: 'Jika belum hafal doa tambahan, cukup membaca syahadat saja terlebih dahulu.',
      en: 'If you have not memorized the extra supplication yet, reading the Shahadah alone is fine.',
      ar: 'إذا لم تحفظ الدعاء كاملاً، ابدأ بالشهادتين فقط.',
    },
  },
];

export const pembatalWudhu: LocalizedText[] = [
  {
    id: 'Keluar sesuatu dari qubul atau dubur (buang air kecil, besar, atau kentut).',
    en: 'Anything exiting from the front or back passages (urine, stool, or passing gas).',
    ar: 'خروج شيء من السبيلين (البول أو الغائط أو الريح).',
  },
  {
    id: 'Hilang akal karena tidur nyenyak, pingsan, atau mabuk.',
    en: 'Loss of consciousness due to deep sleep, fainting, or intoxication.',
    ar: 'زوال العقل بسبب نوم عميق أو إغماء أو سكر.',
  },
  {
    id: 'Menyentuh kemaluan secara langsung dengan telapak tangan tanpa penghalang.',
    en: 'Touching the private parts directly with the bare palm without a barrier.',
    ar: 'مس الفرج بباطن الكف مباشرة من غير حائل.',
  },
  {
    id: 'Bersentuhan kulit antara laki-laki dan perempuan bukan mahram tanpa penghalang (menurut pendapat mayoritas madzhab Syafi\'i).',
    en: 'Direct skin contact between non-mahram man and woman (in the Shafi\'i school; scholars differ).',
    ar: 'التقاء البشرة بين الرجل والمرأة الأجنبية بدون حائل (عند الشافعية مع وجود خلاف فقهي).',
  },
];

export const sholatSteps: SholatStep[] = [
  {
    id: 'sholat-1',
    order: 1,
    title: {
      id: 'Berdiri Tegak & Niat Sholat',
      en: 'Stand Facing Qibla & Intention',
      ar: 'القيام واستحضار النية',
    },
    shortLabel: 'Niat',
    postureKey: 'qiyam',
    category: 'wajib',
    instruction: {
      id: 'Berdiri tegak menghadap arah kiblat (Ka\'bah), pandangan diarahkan ke tempat sujud. Hadirkan niat di dalam hati sesuai sholat yang akan dikerjakan (contoh di bawah: sholat Subuh).',
      en: 'Stand upright facing the Qibla with your gaze toward the place of prostration. Set the intention in your heart for the specific prayer (example below: Fajr).',
      ar: 'قف معتدلاً مستقبلاً القبلة، ناظراً إلى موضع السجود، واستحضر النية في قلبك (مثال: صلاة الفجر).',
    },
    arabic: 'أُصَلِّيْ فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالٰى',
    latin: 'Ushallii fardhash-shubhi rak\'ataini mustaqbilal qiblati adaa-an lillaahi ta\'aalaa.',
    translation: {
      id: 'Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta\'ala.',
      en: 'I intend to perform the obligatory Fajr prayer of two units facing the Qibla for Allah the Almighty.',
      ar: 'أصلي فرض الصبح ركعتين مستقبلاً القبلة أداءً لله تعالى.',
    },
    beginnerNote: {
      id: 'Jika sakit atau belum mampu berdiri, Islam membolehkan sholat sambil duduk atau berbaring sesuai kemampuan. Lihat tab "Niat & Rakaat 5 Waktu" untuk niat Dzuhur, Ashar, Maghrib, dan Isya.',
      en: 'If unable to stand due to illness or hardship, you may pray seated or lying down. See the "5 Daily Prayers" tab for each prayer\'s intention.',
      ar: 'إذا عجزت عن القيام فلك أن تصلي جالساً أو مضطجعاً. تجد نية كل صلاة في تبويب الصلوات الخمس.',
    },
    source: 'HR. Bukhari & Muslim',
  },
  {
    id: 'sholat-2',
    order: 2,
    title: {
      id: 'Takbiratul Ihram',
      en: 'Opening Takbir',
      ar: 'تكبيرة الإحرام',
    },
    shortLabel: 'Takbir',
    postureKey: 'takbir',
    category: 'wajib',
    instruction: {
      id: 'Angkat kedua tangan sejajar bahu atau telinga (telapak menghadap kiblat) sambil mengucapkan "Allahu Akbar". Setelah itu, bersedekap di dada/atas pusar dengan tangan kanan menggenggam atau meletakkan di atas punggung tangan kiri.',
      en: 'Raise both hands to shoulder or ear level with palms facing Qibla while saying "Allahu Akbar". Then place your right hand over your left hand on the chest or above the navel.',
      ar: 'ارفع يديك حذو المنكبين أو الأذنين قائلاً "الله أكبر"، ثم ضع اليمنى على اليسرى على الصدر أو فوق السرة.',
    },
    arabic: 'اللّٰهُ أَكْبَرُ',
    latin: 'Allaahu Akbar.',
    translation: {
      id: 'Allah Mahabesar.',
      en: 'Allah is the Greatest.',
      ar: 'الله أكبر.',
    },
    beginnerNote: {
      id: 'Ini adalah rukun pembuka sholat. Jangan menoleh ke kiri atau kanan setelah Takbiratul Ihram.',
      en: 'This marks the formal entry into prayer. Keep your focus calm and avoid looking around.',
      ar: 'هذا ركن افتتاح الصلاة، حافظ على هدوئك وخشوعك.',
    },
    source: 'HR. Bukhari & Muslim',
  },
  {
    id: 'sholat-3',
    order: 3,
    title: {
      id: 'Doa Iftitah (Pembuka)',
      en: 'Opening Supplication (Iftitah)',
      ar: 'دعاء الاستفتاح',
    },
    shortLabel: 'Iftitah',
    postureKey: 'qiyam',
    category: 'sunnah',
    instruction: {
      id: 'Dalam posisi bersedekap di rakaat pertama, disunnahkan membaca doa iftitah secara pelan sebelum membaca surat Al-Fatihah.',
      en: 'While standing with hands folded on the first rakaat, recite the opening supplication quietly before Al-Fatihah.',
      ar: 'في الركعة الأولى أثناء القيام، يُستحب قراءة دعاء الاستفتاح سراً قبل الفاتحة.',
    },
    arabic:
      'اللّٰهُ أَكْبَرُ كَبِيْرًا، وَالْحَمْدُ لِلّٰهِ كَثِيْرًا، وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيْلًا',
    latin: 'Allaahu akbaru kabiiraa, walhamdu lillaahi katsiiraa, wa subhaanallaahi bukrataw-wa ashiilaa.',
    translation: {
      id: 'Allah Mahabesar dengan sebesar-besarnya, segala puji bagi Allah dengan sebanyak-banyaknya, dan Mahasuci Allah di waktu pagi dan petang.',
      en: 'Allah is Truly Great, all praise belongs abundantly to Allah, and Glory be to Allah morning and evening.',
      ar: 'الله أكبر كبيراً، والحمد لله كثيراً، وسبحان الله بكرةً وأصيلاً.',
    },
    beginnerNote: {
      id: 'Doa iftitah hukumnya sunnah. Bagi mualaf yang masih belajar, tidak apa-apa melewatinya sementara agar lebih fokus menghafal Al-Fatihah terlebih dahulu.',
      en: 'Iftitah is Sunnah. Beginners may skip it temporarily to focus on memorizing Al-Fatihah first.',
      ar: 'دعاء الاستفتاح سنة؛ يمكن للمبتدئ البدء بالفاتحة مباشرة حتى يحفظه.',
    },
    source: 'HR. Muslim no. 601 (versi ringkas shahih)',
  },
  {
    id: 'sholat-4',
    order: 4,
    title: {
      id: 'Membaca Surat Al-Fatihah',
      en: 'Reciting Surah Al-Fatihah',
      ar: 'قراءة سورة الفاتحة',
    },
    shortLabel: 'Al-Fatihah',
    postureKey: 'qiyam',
    category: 'wajib',
    repeatNote: {
      id: 'Wajib di setiap rakaat',
      en: 'Obligatory every rakaat',
      ar: 'واجبة في كل ركعة',
    },
    instruction: {
      id: 'Awali dengan ta\'awwudz (pelan), lalu baca Surat Al-Fatihah 7 ayat dengan tenang dan tartil. Tutup dengan mengucapkan "Aamiin".',
      en: 'Start quietly with seeking refuge in Allah, then recite all 7 verses of Surah Al-Fatihah calmly. Conclude with "Ameen".',
      ar: 'استعذ بالله سراً ثم اقرأ سورة الفاتحة بآياتها السبع بتأنٍ، واختم بقول "آمين".',
    },
    arabic:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝١ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۝٢ الرَّحْمٰنِ الرَّحِيْمِ ۝٣ مَالِكِ يَوْمِ الدِّيْنِ ۝٤ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ ۝٥ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝٦ صِرَاطَ الَّذِيْنَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ ۝٧',
    audioArabic:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ. الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ. الرَّحْمٰنِ الرَّحِيْمِ. مَالِكِ يَوْمِ الدِّيْنِ. إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ. اهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ. صِرَاطَ الَّذِيْنَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ',
    latin:
      '1. Bismillaahir-rahmaanir-rahiim. 2. Alhamdu lillaahi rabbil-\'aalamiin. 3. Ar-rahmaanir-rahiim. 4. Maaliki yaumid-diin. 5. Iyyaaka na\'budu wa iyyaaka nasta\'iin. 6. Ihdinash-shiraathal-mustaqiim. 7. Shiraathal-ladziina an\'amta \'alaihim ghairil-maghdhuubi \'alaihim wa ladh-dhaalliin.',
    translation: {
      id: '1. Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. 2. Segala puji bagi Allah, Tuhan seluruh alam. 3. Yang Maha Pengasih, Maha Penyayang. 4. Pemilik hari pembalasan. 5. Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan. 6. Tunjukilah kami jalan yang lurus. 7. (Yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat.',
      en: '1. In the name of Allah, the Most Compassionate, Most Merciful. 2. All praise is for Allah—Lord of all worlds. 3. The Most Compassionate, Most Merciful. 4. Master of the Day of Judgment. 5. You alone we worship and You alone we ask for help. 6. Guide us along the Straight Path. 7. The Path of those You have blessed—not those You are displeased with, or those who are astray.',
      ar: 'سورة الفاتحة السبع المثاني وهي أم الكتاب وركن الصلاة الأعظم.',
    },
    beginnerNote: {
      id: 'Bagi mualaf yang sama sekali belum hafal Al-Fatihah, selama proses belajar boleh menggantinya dengan dzikir (Subhanallah, Alhamdulillah, Laa ilaaha illallah, Allahu Akbar) atau membaca dari lembar mushaf/catatan sampai hafal.',
      en: 'While still learning Al-Fatihah, a new Muslim may recite short remembrance phrases (Subhanallah, Alhamdulillah, Laa ilaaha illallah, Allahu Akbar) or read from a printed sheet.',
      ar: 'لمن لم يحفظ الفاتحة بعد أثناء التعلم: يقرأ من المصحف أو يقول سبحان الله والحمد لله ولا إله إلا الله والله أكبر حتى يحفظها.',
    },
    source: 'QS. Al-Fatihah: 1–7 & HR. Bukhari',
  },
  {
    id: 'sholat-5',
    order: 5,
    title: {
      id: 'Surat Pendek (Contoh: Al-Ikhlas)',
      en: 'Short Surah (Example: Al-Ikhlas)',
      ar: 'قراءة سورة قصيرة (الإخلاص)',
    },
    shortLabel: 'Surat',
    postureKey: 'qiyam',
    category: 'sunnah',
    repeatNote: {
      id: 'Pada rakaat ke-1 dan ke-2',
      en: 'In rakaat 1 and 2',
      ar: 'في الركعتين الأولى والثانية',
    },
    instruction: {
      id: 'Setelah Al-Fatihah pada rakaat ke-1 dan ke-2, disunnahkan membaca surat atau ayat Al-Qur\'an lain. Surat Al-Ikhlas sangat dianjurkan sebagai hafalan awal karena pendek dan merangkum inti Tauhid.',
      en: 'After Al-Fatihah in the first two units, recite a short Surah. Surah Al-Ikhlas is ideal for beginners as it summarizes pure monotheism (Tawheed).',
      ar: 'بعد الفاتحة في الركعتين الأولى والثانية، يُستحب قراءة سورة قصيرة مثل سورة الإخلاص.',
    },
    arabic:
      'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝١ اللّٰهُ الصَّمَدُ ۝٢ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝٣ وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ ۝٤',
    audioArabic:
      'قُلْ هُوَ اللّٰهُ أَحَدٌ. اللّٰهُ الصَّمَدُ. لَمْ يَلِدْ وَلَمْ يُوْلَدْ. وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ',
    latin:
      '1. Qul huwallaahu ahad. 2. Allaahush-shamad. 3. Lam yalid wa lam yuulad. 4. Wa lam yakul-lahu kufuwan ahad.',
    translation: {
      id: '1. Katakanlah (Muhammad), "Dialah Allah, Yang Maha Esa. 2. Allah tempat meminta segala sesuatu. 3. (Allah) tidak beranak dan tidak pula diperanakkan. 4. Dan tidak ada sesuatu yang setara dengan Dia."',
      en: '1. Say, "He is Allah—One and Indivisible. 2. Allah—the Sustainer needed by all. 3. He has never had offspring, nor was He born. 4. And there is none comparable to Him."',
      ar: 'قل هو الله أحد، الله الصمد، لم يلد ولم يولد، ولم يكن له كفواً أحد.',
    },
    beginnerNote: {
      id: 'Boleh membaca Surat Al-Ikhlas yang sama di rakaat pertama maupun kedua bila belum menghafal surat lain.',
      en: 'It is completely fine to repeat Surah Al-Ikhlas in both units until you memorize more Surahs.',
      ar: 'يجوز تكرار سورة الإخلاص في الركعتين لمن لم يحفظ سواها بعد.',
    },
    source: 'QS. Al-Ikhlas: 1–4',
  },
  {
    id: 'sholat-6',
    order: 6,
    title: {
      id: 'Ruku\' dengan Tuma\'ninah',
      en: 'Bowing (Ruku\') Calmly',
      ar: 'الركوع بطمأنينة',
    },
    shortLabel: 'Ruku\'',
    postureKey: 'ruku',
    category: 'wajib',
    repeatNote: {
      id: 'Bacaan diulang 3x',
      en: 'Repeat 3 times',
      ar: 'تُقال 3 مرات',
    },
    instruction: {
      id: 'Ucapkan "Allahu Akbar" sambil mengangkat tangan, lalu bungkukkan badan membentuk sudut lurus (punggung dan kepala rata). Kedua telapak tangan menggenggam lutut dengan jari terbuka, diam sejenak (tuma\'ninah), lalu baca tasbih ruku\' 3 kali.',
      en: 'Say "Allahu Akbar" and bow until your back and head are level and straight. Grip your knees with fingers spread, pause calmly (tuma\'ninah), and recite the bowing glorification 3 times.',
      ar: 'قل "الله أكبر" واركع مع استواء الظهر والرأس، وضع كفيك على ركبتيك واطمئن، ثم سبّح ثلاث مرات.',
    },
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ',
    latin: 'Subhaana rabbiyal \'azhiimi wa bihamdih. (3x)',
    translation: {
      id: 'Mahasuci Tuhanku Yang Maha Agung dan dengan memuji-Nya.',
      en: 'Glory be to my Lord the Supreme, and praise be to Him.',
      ar: 'سبحان ربي العظيم وبحمده.',
    },
    beginnerNote: {
      id: 'Tuma\'ninah artinya berhenti tenang sejenak minimal seukuran membaca satu kali tasbih. Jangan terburu-buru.',
      en: 'Tuma\'ninah means pausing calmly for at least the length of one Subhanallah. Never rush.',
      ar: 'الطمأنينة هي السكون لحظة في الركوع، فلا تتعجل.',
    },
    source: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'sholat-7',
    order: 7,
    title: {
      id: 'I\'tidal (Bangkit dari Ruku\')',
      en: 'Rising from Bowing (I\'tidal)',
      ar: 'الاعتدال من الركوع',
    },
    shortLabel: 'I\'tidal',
    postureKey: 'itidal',
    category: 'wajib',
    instruction: {
      id: 'Bangkit berdiri tegak kembali sambil mengangkat kedua tangan dan mengucapkan "Sami\'allahu liman hamidah". Saat sudah berdiri lurus dan tenang, baca pujian "Rabbana lakal hamdu".',
      en: 'Rise back to an upright standing posture while raising your hands and saying "Sami\'allahu liman hamidah". Once fully straight, say "Rabbana lakal hamdu".',
      ar: 'ارفع رأسك حتى تعتدل قائماً قائلاً "سمع الله لمن حمده"، ثم قل بعد الاستقامة "ربنا ولك الحمد".',
    },
    arabic: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ، رَبَّنَا لَكَ الْحَمْدُ',
    latin: 'Sami\'allaahu liman hamidah. Rabbanaa lakal hamdu.',
    translation: {
      id: 'Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, segala puji hanya bagi-Mu.',
      en: 'Allah hears the one who praises Him. Our Lord, to You belongs all praise.',
      ar: 'سمع الله لمن حمده، ربنا ولك الحمد.',
    },
    beginnerNote: {
      id: 'Pastikan punggung benar-benar lurus kembali sebelum turun ke posisi sujud.',
      en: 'Ensure your spine is completely upright again before going down into prostration.',
      ar: 'تأكد من استقامة الظهر تماماً قبل النزول للسجود.',
    },
    source: 'HR. Bukhari & Muslim',
  },
  {
    id: 'sholat-8',
    order: 8,
    title: {
      id: 'Sujud Pertama & Kedua',
      en: 'Prostration (Sujud)',
      ar: 'السجود',
    },
    shortLabel: 'Sujud',
    postureKey: 'sujud',
    category: 'wajib',
    repeatNote: {
      id: '2x per rakaat · tasbih 3x',
      en: '2x per rakaat · repeat 3x',
      ar: 'مرتين في كل ركعة · 3 مرات',
    },
    instruction: {
      id: 'Ucapkan "Allahu Akbar" lalu turun sujud. Tempelkan 7 anggota tubuh ke lantai: dahi (dan hidung), kedua telapak tangan, kedua lutut, dan ujung jari kedua kaki (menghadap kiblat). Renggangkan siku dari rusuk, baca tasbih sujud 3 kali.',
      en: 'Say "Allahu Akbar" and descend into prostration touching 7 points to the floor: forehead (with nose), both palms, both knees, and toes of both feet. Keep elbows lifted off the ground and repeat the phrase 3 times.',
      ar: 'قل "الله أكبر" واسجد على الأعضاء السبعة: الجبهة والأنف، والكفين، والركبتين، وأطراف القدمين. وسبّح ثلاث مرات.',
    },
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلٰى وَبِحَمْدِهِ',
    latin: 'Subhaana rabbiyal a\'laa wa bihamdih. (3x)',
    translation: {
      id: 'Mahasuci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.',
      en: 'Glory be to my Lord the Most High, and praise be to Him.',
      ar: 'سبحان ربي الأعلى وبحمده.',
    },
    beginnerNote: {
      id: 'Sujud adalah posisi terdekat seorang hamba dengan Allah. Setelah tasbih, perbanyak berdoa di dalam hati memohon kemudahan dan keteguhan iman.',
      en: 'Prostration is the closest a servant is to Allah. Feel free to make silent personal prayers in your heart afterward.',
      ar: 'أقرب ما يكون العبد من ربه وهو ساجد، فاكثر فيه من الدعاء.',
    },
    source: 'HR. Muslim & Abu Dawud',
  },
  {
    id: 'sholat-9',
    order: 9,
    title: {
      id: 'Duduk di Antara Dua Sujud',
      en: 'Sitting Between Two Prostrations',
      ar: 'الجلوس بين السجدتين',
    },
    shortLabel: 'Duduk',
    postureKey: 'duduk',
    category: 'wajib',
    instruction: {
      id: 'Bangkit dari sujud pertama sambil mengucapkan "Allahu Akbar", duduk iftirasy (duduk di atas telapak kaki kiri, kaki kanan ditegakkan). Kedua tangan di atas paha, diam tenang, lalu baca doa berikut sebelum sujud kedua.',
      en: 'Rise saying "Allahu Akbar" and sit calmly (on your left foot with the right foot upright, hands resting on thighs). Recite the supplication below before the second prostration.',
      ar: 'ارفع قائلاً "الله أكبر" واجلس مطمئناً مفترشاً، ويداك على فخذيك، ثم اقرأ الدعاء التالي قبل السجدة الثانية.',
    },
    arabic:
      'رَبِّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاجْبُرْنِيْ وَارْفَعْنِيْ وَارْزُقْنِيْ وَاهْدِنِيْ وَعَافِنِيْ وَاعْفُ عَنِّيْ',
    latin:
      'Rabbighfirlii warhamnii wajburnii warfa\'nii warzuqnii wahdinii wa \'aafinii wa\'fu \'annii.',
    translation: {
      id: 'Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, angkatlah derajatku, berilah aku rezeki, tunjukilah aku, sehatkanlah aku, dan maafkanlah aku.',
      en: 'My Lord, forgive me, have mercy on me, mend me, elevate me, provide for me, guide me, grant me well-being, and pardon me.',
      ar: 'رب اغفر لي وارحمني واجبرني وارفعني وارزقني واهدني وعافني واعف عني.',
    },
    beginnerNote: {
      id: 'Bila belum hafal doa panjangnya, mulailah dengan membaca "Rabbighfirlii" (Ya Tuhanku ampunilah aku) sebanyak 2–3 kali.',
      en: 'If the full prayer feels long at first, start simply by saying "Rabbighfirlii" (My Lord, forgive me) 2–3 times.',
      ar: 'إن صعب عليك الدعاء كاملاً في البداية، فقل "رب اغفر لي" مرتين أو ثلاثاً.',
    },
    source: 'HR. Tirmidzi & Abu Dawud',
  },
  {
    id: 'sholat-10',
    order: 10,
    title: {
      id: 'Tasyahhud Akhir & Shalawat Ibrahimiyah',
      en: 'Final Tashahhud & Salawat',
      ar: 'التشهد الأخير والصلاة الإبراهيمية',
    },
    shortLabel: 'Tasyahhud',
    postureKey: 'tasyahhud',
    category: 'wajib',
    instruction: {
      id: 'Pada rakaat terakhir sebelum salam, duduk tawarruk (pantat menyentuh lantai, kaki kiri diselipkan ke bawah kaki kanan). Angkat jari telunjuk kanan saat kalimat "illallaah". Baca Tasyahhud lalu lanjutkan Shalawat Nabi.',
      en: 'On the final unit before Salam, sit firmly (tawarruk or comfortably as able), point your right index finger gently during "illallah", and recite the Tashahhud followed by Salawat upon the Prophet.',
      ar: 'في الركعة الأخيرة قبل السلام، اجلس متوركاً، وارفع السبابة عند الشهادة، واقرأ التشهد ثم الصلاة الإبراهيمية.',
    },
    arabic:
      'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّٰهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِيْنَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللّٰهِ. اللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ إِنَّكَ حَمِيْدٌ مَجِيْدٌ',
    latin:
      'At-tahiyyaatul mubaarakaatush-shalawaatuth-thayyibaatu lillaah. Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh. Assalaamu \'alainaa wa \'alaa \'ibaadillaahish-shaalihiin. Asyhadu allaa ilaaha illallaah, wa asyhadu anna Muhammadar rasuulullaah. Allaahumma shalli \'alaa Muhammad wa \'alaa aali Muhammad, kamaa shallaita \'alaa Ibraahiim wa \'alaa aali Ibraahiim, innaka hamiidum majiid.',
    translation: {
      id: 'Segala penghormatan, keberkahan, shalawat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat, dan keberkahan Allah tercurah kepadamu wahai Nabi. Semoga keselamatan tercurah kepada kami dan hamba-hamba Allah yang shalih. Aku bersaksi tiada Tuhan selain Allah, dan Muhammad utusan Allah. Ya Allah, limpahkan shalawat atas Nabi Muhammad dan keluarganya sebagaimana Engkau melimpahkannya atas Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.',
      en: 'All greetings, blessings, prayers, and pure words belong to Allah. Peace, mercy, and blessings be upon you, O Prophet. Peace be upon us and all righteous servants of Allah. I testify none deserves worship except Allah, and Muhammad is the Messenger of Allah. O Allah, send blessings upon Muhammad and his family as You sent upon Abraham and his family; indeed You are Praiseworthy, Glorious.',
      ar: 'التحيات المباركات الصلوات الطيبات لله... ثم الصلاة على النبي وآله كما صليت على إبراهيم وآل إبراهيم.',
    },
    beginnerNote: {
      id: 'Untuk Tasyahhud Awal (di rakaat ke-2 sholat Dzuhur, Ashar, Maghrib, Isya), cukup baca sampai "Allaahumma shalli \'alaa Muhammad" (duduk iftirasy), lalu berdiri melanjutkan rakaat berikutnya.',
      en: 'For the first sitting (middle of 3- or 4-rakaat prayers), stop after the testimony of faith and short blessing, then stand for the next unit.',
      ar: 'في التشهد الأول (في الصلوات الثلاثية والرباعية) يُكتفى بقراءة التشهد فقط ثم القيام.',
    },
    source: 'HR. Muslim no. 403 & Bukhari',
  },
  {
    id: 'sholat-11',
    order: 11,
    title: {
      id: 'Salam (Penutup Sholat)',
      en: 'Closing Greeting (Salam)',
      ar: 'التسليم',
    },
    shortLabel: 'Salam',
    postureKey: 'salam',
    category: 'wajib',
    instruction: {
      id: 'Menoleh ke arah kanan hingga pipi terlihat dari belakang sambil mengucapkan "Assalamu\'alaikum wa rahmatullah", kemudian menoleh ke arah kiri dengan ucapan yang sama. Dengan ini sholat telah selesai.',
      en: 'Turn your head gently to the right saying "Assalamu\'alaikum wa rahmatullah", then turn to the left repeating the same greeting. Your prayer is now complete.',
      ar: 'التفت إلى اليمين قائلاً "السلام عليكم ورحمة الله"، ثم إلى اليسار بالمثل. وبذلك تنتهي الصلاة.',
    },
    arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ',
    latin: 'Assalaamu \'alaikum wa rahmatullaah.',
    translation: {
      id: 'Semoga keselamatan dan rahmat Allah terlimpah kepada kalian.',
      en: 'May peace and the mercy of Allah be upon you.',
      ar: 'السلام عليكم ورحمة الله.',
    },
    beginnerNote: {
      id: 'Setelah salam, luangkan 1–2 menit untuk berdzikir dan berdoa (lihat tab "Syarat, Rukun & Dzikir").',
      en: 'After completing Salam, take 1–2 quiet minutes for remembrance (dhikr) and personal prayer.',
      ar: 'بعد السلام، خصص دقيقة أو دقيقتين للذكر والدعاء (راجع تبويب الشروط والأذكار).',
    },
    source: 'HR. Muslim no. 582',
  },
];

export const sholatWajibList: SholatWajib[] = [
  {
    id: 'subuh',
    name: 'Subuh',
    arabicName: 'الفَجْر',
    rakaat: 2,
    recitationSummary: {
      id: 'Jahr (suara jelas) di rakaat 1 & 2',
      en: 'Recited aloud in rakaat 1 & 2',
      ar: 'جهرية في الركعتين',
    },
    timeWindow: {
      id: 'Terbit fajar shadiq hingga menjelang terbit matahari',
      en: 'True dawn until just before sunrise',
      ar: 'من طلوع الفجر الصادق حتى قبيل الشروق',
    },
    niatArabic: 'أُصَلِّيْ فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالٰى',
    niatLatin: 'Ushallii fardhash-shubhi rak\'ataini mustaqbilal qiblati adaa-an lillaahi ta\'aalaa.',
    niatTranslation: {
      id: 'Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta\'ala.',
      en: 'I intend to pray the obligatory 2-unit Fajr prayer facing the Qibla for Allah.',
      ar: 'أصلي فرض الصبح ركعتين مستقبلاً القبلة أداءً لله تعالى.',
    },
    structure: [
      { rakaat: 1, recitationType: 'jahr', parts: ['Niat & Takbir', 'Iftitah', 'Al-Fatihah', 'Surat Pendek', 'Ruku\' & I\'tidal', '2x Sujud'] },
      { rakaat: 2, recitationType: 'jahr', parts: ['Al-Fatihah', 'Surat Pendek', 'Ruku\' & I\'tidal', '2x Sujud', 'Tasyahhud Akhir', 'Salam'] },
    ],
  },
  {
    id: 'dzuhur',
    name: 'Dzuhur',
    arabicName: 'الظُّهْر',
    rakaat: 4,
    recitationSummary: {
      id: 'Sirr (suara pelan) di semua rakaat',
      en: 'Recited quietly in all 4 rakaat',
      ar: 'سرية في جميع الركعات',
    },
    timeWindow: {
      id: 'Tergelincir matahari (tengah hari) hingga bayangan sama panjang',
      en: 'After solar noon until mid-afternoon',
      ar: 'من زوال الشمس حتى يصير ظل الشيء مثله',
    },
    niatArabic: 'أُصَلِّيْ فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالٰى',
    niatLatin: 'Ushallii fardhazh-zhuhri arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aalaa.',
    niatTranslation: {
      id: 'Aku berniat sholat fardhu Dzuhur empat rakaat menghadap kiblat karena Allah Ta\'ala.',
      en: 'I intend to pray the obligatory 4-unit Dhuhr prayer facing the Qibla for Allah.',
      ar: 'أصلي فرض الظهر أربع ركعات مستقبلاً القبلة أداءً لله تعالى.',
    },
    structure: [
      { rakaat: 1, recitationType: 'sirr', parts: ['Niat & Takbir', 'Iftitah', 'Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud'] },
      { rakaat: 2, recitationType: 'sirr', parts: ['Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud', 'Tasyahhud Awal'] },
      { rakaat: 3, recitationType: 'sirr', parts: ['Al-Fatihah saja', 'Ruku\' & I\'tidal', '2x Sujud'] },
      { rakaat: 4, recitationType: 'sirr', parts: ['Al-Fatihah saja', 'Ruku\' & I\'tidal', '2x Sujud', 'Tasyahhud Akhir', 'Salam'] },
    ],
  },
  {
    id: 'ashar',
    name: 'Ashar',
    arabicName: 'العَصْر',
    rakaat: 4,
    recitationSummary: {
      id: 'Sirr (suara pelan) di semua rakaat',
      en: 'Recited quietly in all 4 rakaat',
      ar: 'سرية في جميع الركعات',
    },
    timeWindow: {
      id: 'Siang menjelang sore hingga menjelang matahari terbenam',
      en: 'Mid-afternoon until just before sunset',
      ar: 'من منتصف النهار حتى قبيل غروب الشمس',
    },
    niatArabic: 'أُصَلِّيْ فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالٰى',
    niatLatin: 'Ushallii fardhal \'ashri arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aalaa.',
    niatTranslation: {
      id: 'Aku berniat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta\'ala.',
      en: 'I intend to pray the obligatory 4-unit Asr prayer facing the Qibla for Allah.',
      ar: 'أصلي فرض العصر أربع ركعات مستقبلاً القبلة أداءً لله تعالى.',
    },
    structure: [
      { rakaat: 1, recitationType: 'sirr', parts: ['Niat & Takbir', 'Iftitah', 'Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud'] },
      { rakaat: 2, recitationType: 'sirr', parts: ['Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud', 'Tasyahhud Awal'] },
      { rakaat: 3, recitationType: 'sirr', parts: ['Al-Fatihah saja', 'Ruku\' & I\'tidal', '2x Sujud'] },
      { rakaat: 4, recitationType: 'sirr', parts: ['Al-Fatihah saja', 'Ruku\' & I\'tidal', '2x Sujud', 'Tasyahhud Akhir', 'Salam'] },
    ],
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    arabicName: 'المَغْرِب',
    rakaat: 3,
    recitationSummary: {
      id: 'Jahr di rakaat 1–2 · Sirr di rakaat 3',
      en: 'Aloud in 1–2 · Quiet in 3',
      ar: 'جهرية في 1–2 · سرية في 3',
    },
    timeWindow: {
      id: 'Matahari terbenam hingga hilangnya cahaya merah di ufuk barat',
      en: 'Sunset until twilight disappears',
      ar: 'من غروب الشمس حتى مغيب الشفق الأحمر',
    },
    niatArabic: 'أُصَلِّيْ فَرْضَ الْمَغْرِبِ ثَلَاثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالٰى',
    niatLatin: 'Ushallii fardhal maghribi tsalaatsa raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aalaa.',
    niatTranslation: {
      id: 'Aku berniat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta\'ala.',
      en: 'I intend to pray the obligatory 3-unit Maghrib prayer facing the Qibla for Allah.',
      ar: 'أصلي فرض المغرب ثلاث ركعات مستقبلاً القبلة أداءً لله تعالى.',
    },
    structure: [
      { rakaat: 1, recitationType: 'jahr', parts: ['Niat & Takbir', 'Iftitah', 'Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud'] },
      { rakaat: 2, recitationType: 'jahr', parts: ['Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud', 'Tasyahhud Awal'] },
      { rakaat: 3, recitationType: 'sirr', parts: ['Al-Fatihah saja', 'Ruku\' & I\'tidal', '2x Sujud', 'Tasyahhud Akhir', 'Salam'] },
    ],
  },
  {
    id: 'isya',
    name: 'Isya',
    arabicName: 'العِشَاء',
    rakaat: 4,
    recitationSummary: {
      id: 'Jahr di rakaat 1–2 · Sirr di rakaat 3–4',
      en: 'Aloud in 1–2 · Quiet in 3–4',
      ar: 'جهرية في 1–2 · سرية في 3–4',
    },
    timeWindow: {
      id: 'Hilangnya cahaya merah senja hingga menjelang fajar Subuh',
      en: 'After twilight fades until Fajr',
      ar: 'من مغيب الشفق الأحمر حتى قبيل الفجر',
    },
    niatArabic: 'أُصَلِّيْ فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلّٰهِ تَعَالٰى',
    niatLatin: 'Ushallii fardhal \'isyaa-i arba\'a raka\'aatin mustaqbilal qiblati adaa-an lillaahi ta\'aalaa.',
    niatTranslation: {
      id: 'Aku berniat sholat fardhu Isya empat rakaat menghadap kiblat karena Allah Ta\'ala.',
      en: 'I intend to pray the obligatory 4-unit Isha prayer facing the Qibla for Allah.',
      ar: 'أصلي فرض العشاء أربع ركعات مستقبلاً القبلة أداءً لله تعالى.',
    },
    structure: [
      { rakaat: 1, recitationType: 'jahr', parts: ['Niat & Takbir', 'Iftitah', 'Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud'] },
      { rakaat: 2, recitationType: 'jahr', parts: ['Al-Fatihah', 'Surat Pendek', 'Ruku\' & Sujud', 'Tasyahhud Awal'] },
      { rakaat: 3, recitationType: 'sirr', parts: ['Al-Fatihah saja', 'Ruku\' & I\'tidal', '2x Sujud'] },
      { rakaat: 4, recitationType: 'sirr', parts: ['Al-Fatihah saja', 'Ruku\' & I\'tidal', '2x Sujud', 'Tasyahhud Akhir', 'Salam'] },
    ],
  },
];

export const syaratSahSholat: LocalizedText[] = [
  { id: 'Suci dari hadats kecil (berwudhu) dan hadats besar (mandi wajib).', en: 'Free from minor (wudhu) and major (ghusl) ritual impurity.', ar: 'الطهارة من الحدثين الأصغر والأكبر.' },
  { id: 'Suci badan, pakaian, dan tempat sholat dari najis.', en: 'Body, clothing, and prayer place are clean from impurities.', ar: 'طهارة البدن والثوب والمكان من النجاسة.' },
  { id: 'Menutup aurat (Laki-laki: pusar hingga lutut; Perempuan: seluruh tubuh kecuali wajah dan telapak tangan).', en: 'Covering awrah (Men: navel to knees; Women: entire body except face and hands).', ar: 'ستر العورة.' },
  { id: 'Sudah masuk waktu sholat yang dimaksud.', en: 'The designated prayer time has entered.', ar: 'دخول وقت الصلاة.' },
  { id: 'Menghadap ke arah Kiblat (Ka\'bah di Makkah).', en: 'Facing the direction of the Qibla (Ka\'bah).', ar: 'استقبال القبلة.' },
];

export const rukunSholat: LocalizedText[] = [
  { id: 'Niat di dalam hati', en: 'Intention in the heart', ar: 'النية بالقلب' },
  { id: 'Berdiri tegak bagi yang mampu', en: 'Standing upright if able', ar: 'القيام مع القدرة' },
  { id: 'Takbiratul Ihram (Allahu Akbar)', en: 'Opening Takbir (Allahu Akbar)', ar: 'تكبيرة الإحرام' },
  { id: 'Membaca Surat Al-Fatihah', en: 'Reciting Surah Al-Fatihah', ar: 'قراءة الفاتحة' },
  { id: 'Ruku\' dengan tuma\'ninah', en: 'Bowing (Ruku\') calmly', ar: 'الركوع مع الطمأنينة' },
  { id: 'I\'tidal dengan tuma\'ninah', en: 'Rising straight (I\'tidal) calmly', ar: 'الاعتدال مع الطمأنينة' },
  { id: 'Sujud dua kali dengan tuma\'ninah', en: 'Prostrating twice calmly', ar: 'السجود مرتين مع الطمأنينة' },
  { id: 'Duduk di antara dua sujud dengan tuma\'ninah', en: 'Sitting between prostrations calmly', ar: 'الجلوس بين السجدتين بطمأنينة' },
  { id: 'Duduk untuk Tasyahhud Akhir', en: 'Final sitting posture', ar: 'الجلوس للتشهد الأخير' },
  { id: 'Membaca Tasyahhud Akhir', en: 'Reciting Final Tashahhud', ar: 'قراءة التشهد الأخير' },
  { id: 'Membaca Shalawat Nabi pada Tasyahhud Akhir', en: 'Sending Salawat upon the Prophet', ar: 'الصلاة على النبي ﷺ' },
  { id: 'Mengucapkan Salam pertama', en: 'First Salam greeting', ar: 'التسليمة الأولى' },
  { id: 'Tertib (berurutan dari awal sampai akhir)', en: 'Performing steps in proper order', ar: 'الترتيب بين الأركان' },
];

export const pembatalSholat: LocalizedText[] = [
  { id: 'Berbicara dengan sengaja selain bacaan sholat.', en: 'Speaking intentionally words outside of prayer.', ar: 'الكلام عمداً بغير أذكار الصلاة.' },
  { id: 'Batal wudhu (keluar angin, buang air, dsb.).', en: 'Losing wudhu during prayer.', ar: 'انتقاض الوضوء.' },
  { id: 'Terkena najis yang tidak segera dihilangkan.', en: 'Impurity falling on body/clothes if not removed immediately.', ar: 'وقوع نجاسة لم تُزل فوراً.' },
  { id: 'Terbuka aurat dengan sengaja.', en: 'Uncovering awrah deliberately.', ar: 'انكشاف العورة عمداً.' },
  { id: 'Banyak bergerak berturut-turut di luar gerakan sholat.', en: 'Excessive consecutive unrelated movements.', ar: 'الحركة الكثيرة المتوالية لغير حاجة.' },
  { id: 'Makan, minum, atau tertawa terbahak-bahak.', en: 'Eating, drinking, or laughing out loud.', ar: 'الأكل أو الشرب أو القهقهة.' },
  { id: 'Berpaling dada dari arah kiblat secara sengaja.', en: 'Deliberately turning the chest away from Qibla.', ar: 'الانصراف عن القبلة بالصدر عمداً.' },
];

export const taisirTips: LocalizedText[] = [
  {
    id: 'Belajarlah bertahap: fokuskan pekan pertama pada gerakan, Al-Fatihah, dan takbir. Allah menilai kesungguhan hati Anda.',
    en: 'Take it step by step: focus first on movements, Al-Fatihah, and takbir. Allah values your sincerity.',
    ar: 'تعلم بالتدرج؛ ركز أولاً على الحركات والفاتحة والتكبير، فالله يرى صدقك.',
  },
  {
    id: 'Selama belum hafal, Anda diperbolehkan meletakkan catatan panduan atau layar HP di depan untuk membaca bacaan sholat.',
    en: 'While memorizing, you may place a guide sheet or phone in front of you to read the prayer words.',
    ar: 'يجوز أثناء التعلم وضع ورقة أو هاتف أمامك لقراءة أذكار الصلاة حتى تحفظها.',
  },
  {
    id: 'Sholat berjamaah (di masjid atau bersama pembimbing) sangat memudahkan karena Anda cukup mengikuti gerakan imam.',
    en: 'Praying in congregation makes learning much easier because you simply follow the imam\'s movements.',
    ar: 'صلاة الجماعة تسهل التعلم لأنك تقتدي بحركات الإمام.',
  },
  {
    id: 'Jika salah ucap atau lupa jumlah rakaat, tetap tenang dan lanjutkan; jangan langsung membatalkan sholat karena rasa takut.',
    en: 'If you mispronounce or lose count of a unit, stay calm and continue rather than quitting out of fear.',
    ar: 'إن أخطأت في النطق أو نسيت، ابق هادئاً وأكمل صلاتك دون خوف.',
  },
];

export const dzikirSetelahSholat: DzikirItem[] = [
  {
    id: 'dzikir-istighfar',
    title: { id: 'Istighfar', en: 'Seeking Forgiveness', ar: 'الاستغفار' },
    targetCount: 3,
    arabic: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ',
    latin: 'Astaghfirullaahal \'azhiim',
    translation: {
      id: 'Aku memohon ampun kepada Allah Yang Maha Agung.',
      en: 'I seek forgiveness from Allah the Almighty.',
      ar: 'أستغفر الله العظيم.',
    },
    source: 'HR. Muslim no. 591',
  },
  {
    id: 'dzikir-salam',
    title: { id: 'Doa Keselamatan', en: 'Praise of Peace', ar: 'اللهم أنت السلام' },
    targetCount: 1,
    arabic: 'اللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    latin: 'Allaahumma antas-salaam wa minkas-salaam, tabaarakta yaa dzal jalaali wal ikraam.',
    translation: {
      id: 'Ya Allah, Engkaulah sumber keselamatan dan dari-Mu keselamatan, Mahasuci Engkau wahai Pemilik keagungan dan kemuliaan.',
      en: 'O Allah, You are Peace and from You comes peace; Blessed are You, O Owner of majesty and honor.',
      ar: 'اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام.',
    },
    source: 'HR. Muslim no. 591',
  },
  {
    id: 'dzikir-subhanallah',
    title: { id: 'Tasbih (33x)', en: 'Tasbih (33x)', ar: 'التسبيح (33)' },
    targetCount: 33,
    arabic: 'سُبْحَانَ اللّٰهِ',
    latin: 'Subhaanallaah',
    translation: {
      id: 'Mahasuci Allah.',
      en: 'Glory be to Allah.',
      ar: 'سبحان الله.',
    },
    source: 'HR. Muslim no. 597',
  },
  {
    id: 'dzikir-alhamdulillah',
    title: { id: 'Tahmid (33x)', en: 'Tahmid (33x)', ar: 'التحميد (33)' },
    targetCount: 33,
    arabic: 'الْحَمْدُ لِلّٰهِ',
    latin: 'Alhamdulillaah',
    translation: {
      id: 'Segala puji bagi Allah.',
      en: 'All praise is due to Allah.',
      ar: 'الحمد لله.',
    },
    source: 'HR. Muslim no. 597',
  },
  {
    id: 'dzikir-allahuakbar',
    title: { id: 'Takbir (33x)', en: 'Takbir (33x)', ar: 'التكبير (33)' },
    targetCount: 33,
    arabic: 'اللّٰهُ أَكْبَرُ',
    latin: 'Allaahu Akbar',
    translation: {
      id: 'Allah Mahabesar.',
      en: 'Allah is the Greatest.',
      ar: 'الله أكبر.',
    },
    source: 'HR. Muslim no. 597',
  },
  {
    id: 'dzikir-tahlil',
    title: { id: 'Tahlil Penutup (1x)', en: 'Closing Tahlil (1x)', ar: 'التهليل الختامي' },
    targetCount: 1,
    arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ',
    latin: 'Laa ilaaha illallaahu wahdahu laa syariika lah, lahul mulku wa lahul hamdu wa huwa \'alaa kulli syai-in qadiir.',
    translation: {
      id: 'Tiada Tuhan selain Allah Yang Maha Esa tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan segala puji, dan Dia Mahakuasa atas segala sesuatu.',
      en: 'There is no deity worthy of worship except Allah alone without partner; to Him belongs dominion and praise, and He is over all things capable.',
      ar: 'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.',
    },
    source: 'HR. Muslim no. 597',
  },
];
