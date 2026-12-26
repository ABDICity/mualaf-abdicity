import { Language } from '../types';

export type QuizCategoryId =
  | 'akidah'
  | 'rukun_islam'
  | 'thaharah'
  | 'sholat'
  | 'puasa_zakat'
  | 'adab_mualaf';

export type QuizDifficulty = 'pemula' | 'menengah';

export interface LocalizedStr {
  id: string;
  en: string;
  ar: string;
}

export interface QuizCategory {
  id: QuizCategoryId;
  title: LocalizedStr;
  description: LocalizedStr;
  accent: 'emerald' | 'teal' | 'sky' | 'indigo' | 'amber' | 'rose';
}

export interface QuizQuestion {
  id: string;
  category: QuizCategoryId;
  difficulty: QuizDifficulty;
  question: LocalizedStr;
  options: { id: string[]; en: string[]; ar: string[] };
  correctIndex: number;
  explanation: LocalizedStr;
  source: string;
}

export interface QuizBadge {
  id: string;
  title: LocalizedStr;
  description: LocalizedStr;
  color: 'emerald' | 'amber' | 'sky' | 'teal' | 'indigo' | 'rose';
  icon: 'trophy' | 'star' | 'droplets' | 'book' | 'shield' | 'flame' | 'target' | 'crown';
}

export interface QuizSessionRecord {
  id: string;
  categoryId: QuizCategoryId | 'all';
  difficulty: QuizDifficulty | 'all';
  score: number;
  total: number;
  accuracy: number;
  pointsEarned: number;
  bestStreak: number;
  completedAt: string;
}

export interface QuizPersistedState {
  totalSessions: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreakEver: number;
  bestCategoryAccuracy: Partial<Record<QuizCategoryId, number>>;
  unlockedBadges: Record<string, string>; // badgeId -> ISO date
  history: QuizSessionRecord[];
}

export const DEFAULT_QUIZ_STATE: QuizPersistedState = {
  totalSessions: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  bestStreakEver: 0,
  bestCategoryAccuracy: {},
  unlockedBadges: {},
  history: [],
};

export const quizCategories: QuizCategory[] = [
  {
    id: 'akidah',
    title: {
      id: 'Akidah & Rukun Iman',
      en: 'Belief & Pillars of Faith',
      ar: 'العقيدة وأركان الإيمان',
    },
    description: {
      id: 'Konsep Tauhid, sifat Allah, dan 6 Rukun Iman dasar.',
      en: 'Pure monotheism (Tawheed), Allah\'s attributes, and the 6 Articles of Faith.',
      ar: 'مفهوم التوحيد وأركان الإيمان الستة.',
    },
    accent: 'emerald',
  },
  {
    id: 'rukun_islam',
    title: {
      id: 'Rukun Islam & Syahadat',
      en: 'Pillars of Islam & Shahadah',
      ar: 'أركان الإسلام والشهادتان',
    },
    description: {
      id: 'Makna dua kalimat syahadat dan 5 pondasi utama ibadah.',
      en: 'Meaning of the testimony of faith and the 5 foundational pillars.',
      ar: 'معنى الشهادتين وأركان الإسلام الخمسة.',
    },
    accent: 'teal',
  },
  {
    id: 'thaharah',
    title: {
      id: 'Thaharah & Wudhu',
      en: 'Purification & Wudhu',
      ar: 'الطهارة والوضوء',
    },
    description: {
      id: 'Tata cara bersuci, fardhu wudhu, mandi wajib, dan pembatalnya.',
      en: 'Rules of cleanliness, obligatory steps of wudhu, ghusl, and nullifiers.',
      ar: 'أحكام الطهارة وفروض الوضوء ونواقضه.',
    },
    accent: 'sky',
  },
  {
    id: 'sholat',
    title: {
      id: 'Sholat & Bacaannya',
      en: 'Prayer & Its Rules',
      ar: 'الصلاة وأحكامها',
    },
    description: {
      id: 'Jumlah rakaat, rukun sholat, syarat sah, dan tuma\'ninah.',
      en: 'Prayer units, pillars, conditions of validity, and calmness in prayer.',
      ar: 'عدد الركعات وشروط وأركان الصلاة والطمأنينة.',
    },
    accent: 'indigo',
  },
  {
    id: 'puasa_zakat',
    title: {
      id: 'Puasa, Zakat & Halal',
      en: 'Fasting, Charity & Halal',
      ar: 'الصيام والزكاة والحلال',
    },
    description: {
      id: 'Dasar puasa Ramadhan, zakat fitrah, serta makanan halal.',
      en: 'Basics of Ramadan fasting, charity, and halal dietary guidance.',
      ar: 'أساسيات صيام رمضان والزكاة والأطعمة الحلال.',
    },
    accent: 'amber',
  },
  {
    id: 'adab_mualaf',
    title: {
      id: 'Adab & Kehidupan Mualaf',
      en: 'Manners & New Muslim Life',
      ar: 'الآداب وحياة المسلم الجديد',
    },
    description: {
      id: 'Berbakti kepada orang tua non-Muslim, prinsip taisir, dan akhlak harian.',
      en: 'Honoring non-Muslim parents, ease (taisir), and everyday Islamic etiquette.',
      ar: 'بر الوالدين غير المسلمين ومنهج التيسير والأخلاق.',
    },
    accent: 'rose',
  },
];

export const quizBadges: QuizBadge[] = [
  {
    id: 'langkah_pertama',
    title: { id: 'Langkah Pertama', en: 'First Step', ar: 'الخطوة الأولى' },
    description: {
      id: 'Selesaikan 1 sesi kuis dasar Islam.',
      en: 'Complete your first Islam quiz session.',
      ar: 'أتمم جلسة اختبار واحدة.',
    },
    color: 'emerald',
    icon: 'star',
  },
  {
    id: 'skor_sempurna',
    title: { id: 'Mumtaz Sempurna', en: 'Perfect Score', ar: 'درجة كاملة' },
    description: {
      id: 'Raih akurasi 100% dalam satu sesi kuis (minimal 5 soal).',
      en: 'Achieve 100% accuracy in a quiz session (min 5 questions).',
      ar: 'حقق نسبة 100% في جلسة من 5 أسئلة على الأقل.',
    },
    color: 'amber',
    icon: 'trophy',
  },
  {
    id: 'pondasi_tauhid',
    title: { id: 'Pondasi Tauhid', en: 'Pillar of Tawheed', ar: 'أساس التوحيد' },
    description: {
      id: 'Raih skor ≥80% pada kategori Akidah & Rukun Iman.',
      en: 'Score ≥80% in Belief & Pillars of Faith.',
      ar: 'حقق 80% أو أكثر في العقيدة وأركان الإيمان.',
    },
    color: 'teal',
    icon: 'shield',
  },
  {
    id: 'ahli_thaharah',
    title: { id: 'Bintang Thaharah', en: 'Purification Star', ar: 'نجم الطهارة' },
    description: {
      id: 'Raih skor ≥80% pada kategori Thaharah & Wudhu.',
      en: 'Score ≥80% in Purification & Wudhu.',
      ar: 'حقق 80% أو أكثر في الطهارة والوضوء.',
    },
    color: 'sky',
    icon: 'droplets',
  },
  {
    id: 'penjaga_sholat',
    title: { id: 'Penjaga Sholat', en: 'Guardian of Prayer', ar: 'حافظ الصلاة' },
    description: {
      id: 'Raih skor ≥80% pada kategori Sholat & Bacaannya.',
      en: 'Score ≥80% in Prayer & Its Rules.',
      ar: 'حقق 80% أو أكثر في الصلاة وأحكامها.',
    },
    color: 'indigo',
    icon: 'book',
  },
  {
    id: 'streak_cerdas',
    title: { id: 'Hafalan Tajam', en: 'Sharp Streak', ar: 'سلسلة متميزة' },
    description: {
      id: 'Jawab benar 8 pertanyaan berturut-turut.',
      en: 'Answer 8 questions correctly in a row.',
      ar: 'أجب بشكل صحيح على 8 أسئلة متتالية.',
    },
    color: 'rose',
    icon: 'flame',
  },
  {
    id: 'penuntut_gigih',
    title: { id: 'Penuntut Ilmu Gigih', en: 'Dedicated Learner', ar: 'طالب علم مجتهد' },
    description: {
      id: 'Selesaikan total 5 sesi kuis.',
      en: 'Complete 5 quiz sessions in total.',
      ar: 'أتمم 5 جلسات اختبار إجمالاً.',
    },
    color: 'teal',
    icon: 'target',
  },
  {
    id: 'sarjana_mualaf',
    title: { id: 'Duta Ilmu MualafCity', en: 'Knowledge Ambassador', ar: 'سفير العلم' },
    description: {
      id: 'Raih skor ≥75% di seluruh 6 kategori.',
      en: 'Score ≥75% across all 6 categories.',
      ar: 'حقق 75% أو أكثر في جميع الفئات الست.',
    },
    color: 'amber',
    icon: 'crown',
  },
];

export const quizQuestions: QuizQuestion[] = [
  // ================= AKIDAH & RUKUN IMAN =================
  {
    id: 'ak-1',
    category: 'akidah',
    difficulty: 'pemula',
    question: {
      id: 'Berapa jumlah Rukun Iman yang wajib diyakini setiap Muslim?',
      en: 'How many Articles of Faith (Rukun Iman) must a Muslim believe in?',
      ar: 'كم عدد أركان الإيمان التي يجب على المسلم الإيمان بها؟',
    },
    options: {
      id: ['4 perkara', '5 perkara', '6 perkara', '7 perkara'],
      en: ['4 articles', '5 articles', '6 articles', '7 articles'],
      ar: ['4 أركان', '5 أركان', '6 أركان', '7 أركان'],
    },
    correctIndex: 2,
    explanation: {
      id: 'Rukun Iman berjumlah 6: iman kepada Allah, malaikat, kitab-kitab, rasul-rasul, hari akhir, serta qada dan qadar.',
      en: 'There are 6 Articles of Faith: belief in Allah, His angels, His books, His messengers, the Last Day, and Divine Decree.',
      ar: 'أركان الإيمان ستة: الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره.',
    },
    source: 'HR. Muslim (Hadits Jibril)',
  },
  {
    id: 'ak-2',
    category: 'akidah',
    difficulty: 'pemula',
    question: {
      id: 'Apa makna utama dari konsep Tauhid dalam Islam?',
      en: 'What is the core meaning of Tawheed in Islam?',
      ar: 'ما هو المعنى الأساسي للتوحيد في الإسلام؟',
    },
    options: {
      id: [
        'Mengesakan Allah dalam penciptaan dan ibadah tanpa sekutu',
        'Melakukan sholat berjamaah di masjid setiap waktu',
        'Menghafal seluruh juz Al-Qur\'an dalam setahun',
        'Bersedekah kepada kerabat di bulan Ramadhan',
      ],
      en: [
        'Affirming the absolute Oneness of Allah in creation and worship without partners',
        'Praying in congregation at the mosque five times daily',
        'Memorizing the entire Qur\'an within a year',
        'Giving charity to relatives during Ramadan',
      ],
      ar: [
        'إفراد الله تعالى بالخلق والعبادة دون شريك',
        'أداء الصلاة جماعة في المسجد',
        'حفظ القرآن كاملاً في سنة',
        'التصدق على الأقارب في رمضان',
      ],
    },
    correctIndex: 0,
    explanation: {
      id: 'Tauhid adalah pondasi tertinggi Islam: meyakini hanya Allah yang menciptakan alam semesta dan hanya Dia yang berhak disembah.',
      en: 'Tawheed is the foundation of Islam: believing Allah alone created the universe and alone deserves worship.',
      ar: 'التوحيد هو أساس الإسلام الأعظم، وهو إفراد الله بالربوبية والألوهية والأسماء والصفات.',
    },
    source: 'QS. Al-Ikhlas: 1–4',
  },
  {
    id: 'ak-3',
    category: 'akidah',
    difficulty: 'pemula',
    question: {
      id: 'Malaikat yang bertugas menyampaikan wahyu Allah kepada para Nabi dan Rasul adalah...',
      en: 'Which angel was entrusted with delivering Allah\'s revelation to the prophets?',
      ar: 'من هو الملك الموكل بتبليغ الوحي إلى الأنبياء والرسل؟',
    },
    options: {
      id: ['Malaikat Mikail', 'Malaikat Jibril', 'Malaikat Israfil', 'Malaikat Malik'],
      en: ['Angel Mikael', 'Angel Jibril (Gabriel)', 'Angel Israfil', 'Angel Malik'],
      ar: ['ميكائيل', 'جبريل', 'إسرافيل', 'مالك'],
    },
    correctIndex: 1,
    explanation: {
      id: 'Malaikat Jibril (Ruhul Amin) bertugas menyampaikan wahyu Al-Qur\'an kepada Nabi Muhammad shallallahu \'alaihi wa sallam.',
      en: 'Angel Jibril delivered the Qur\'an to Prophet Muhammad (peace be upon him).',
      ar: 'الملك جبريل عليه السلام هو الأمين الموكل بالوحي إلى الرسل.',
    },
    source: 'QS. Al-Baqarah: 97',
  },
  {
    id: 'ak-4',
    category: 'akidah',
    difficulty: 'pemula',
    question: {
      id: 'Kitab suci terakhir yang diturunkan Allah sebagai penyempurna kitab-kitab sebelumnya adalah...',
      en: 'Which is the final revealed scripture sent by Allah as a confirmation and completion of earlier books?',
      ar: 'ما هو آخر الكتب السماوية التي أنزلها الله تعالى؟',
    },
    options: {
      id: ['Zabur', 'Taurat', 'Injil', 'Al-Qur\'an'],
      en: ['Zabur (Psalms)', 'Tawrah (Torah)', 'Injil (Gospel)', 'Al-Qur\'an'],
      ar: ['الزبور', 'التوراة', 'الإنجيل', 'القرآن الكريم'],
    },
    correctIndex: 3,
    explanation: {
      id: 'Muslim mengimani seluruh kitab suci asli sebelumnya (Taurat, Zabur, Injil) dan meyakini Al-Qur\'an adalah wahyu terakhir yang terjaga keasliannya.',
      en: 'Muslims believe in the original prior revelations and hold that the Qur\'an is the final, preserved scripture.',
      ar: 'نؤمن بجميع الكتب السماوية الأصلية وبأن القرآن هو الكتاب الخاتم المحفوظ من التحريف.',
    },
    source: 'QS. Al-Ma\'idah: 48 & Al-Hijr: 9',
  },
  {
    id: 'ak-5',
    category: 'akidah',
    difficulty: 'menengah',
    question: {
      id: 'Berapa jumlah Rasul yang wajib diketahui namanya secara khusus di dalam Al-Qur\'an?',
      en: 'How many prophets and messengers are explicitly mentioned by name in the Qur\'an and commonly learned?',
      ar: 'كم عدد الأنبياء والرسل المذكورين بأسمائهم في القرآن الكريم؟',
    },
    options: {
      id: ['10 Rasul', '18 Rasul', '25 Rasul', '33 Rasul'],
      en: ['10', '18', '25', '33'],
      ar: ['10', '18', '25', '33'],
    },
    correctIndex: 2,
    explanation: {
      id: 'Ada 25 Nabi dan Rasul yang disebutkan namanya di dalam Al-Qur\'an, mulai dari Nabi Adam hingga Nabi Muhammad sebagai penutup para Nabi.',
      en: 'There are 25 prophets mentioned by name in the Qur\'an, beginning with Adam and concluding with Muhammad (peace be upon them all).',
      ar: 'ذُكر في القرآن الكريم 25 نبياً ورسولاً أولهم آدم وآخرهم محمد ﷺ.',
    },
    source: 'QS. Al-An\'am: 83–86 & Al-Ahzab: 40',
  },
  {
    id: 'ak-6',
    category: 'akidah',
    difficulty: 'menengah',
    question: {
      id: 'Sikap terbaik seorang Muslim ketika menghadapi musibah sebagai wujud iman kepada qada dan qadar adalah...',
      en: 'What is the best response to hardship as part of belief in Divine Decree (Qadar)?',
      ar: 'ما هو أفضل موقف تجاه المصائب إيماناً بالقضاء والقدر؟',
    },
    options: {
      id: [
        'Menyalahkan diri sendiri terus-menerus tanpa harapan',
        'Bersabar, mengucapkan Inna lillahi, lalu tetap berikhtiar dan berdoa',
        'Menyerah total dari usaha hidup',
        'Mempercayai ramalan bintang untuk mencari jawaban',
      ],
      en: [
        'Blaming oneself endlessly without hope',
        'Being patient, saying Inna lillahi, then continuing effort and prayer',
        'Giving up all personal effort',
        'Checking horoscopes for answers',
      ],
      ar: [
        'لوم النفس باستمرار دون أمل',
        'الصبر والاسترجاع مع الاستمرار في السعي والدعاء',
        'الاستسلام التام وترك العمل',
        'الاعتماد على الأبراج والتنجيم',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Iman kepada takdir justru menguatkan hati: menerima ketetapan Allah dengan sabar sambil terus berusaha secara optimal dan berdoa.',
      en: 'Belief in decree brings peace: accepting Allah\'s wisdom with patience while continuing healthy effort and supplication.',
      ar: 'الإيمان بالقدر يمنح القلب طمأنينة ويجمع بين الصبر والرضا والأخذ بالأسباب.',
    },
    source: 'QS. Al-Baqarah: 155–156',
  },

  // ================= RUKUN ISLAM & SYAHADAT =================
  {
    id: 'ri-1',
    category: 'rukun_islam',
    difficulty: 'pemula',
    question: {
      id: 'Manakah urutan yang benar dari 5 Rukun Islam?',
      en: 'Which is the correct order of the 5 Pillars of Islam?',
      ar: 'ما هو الترتيب الصحيح لأركان الإسلام الخمسة؟',
    },
    options: {
      id: [
        'Syahadat, Sholat, Zakat, Puasa Ramadhan, Haji (bila mampu)',
        'Sholat, Syahadat, Haji, Puasa, Zakat',
        'Puasa, Zakat, Syahadat, Sholat, Haji',
        'Syahadat, Haji, Puasa, Zakat, Sholat',
      ],
      en: [
        'Shahadah, Salah, Zakah, Fasting Ramadan, Hajj (if able)',
        'Salah, Shahadah, Hajj, Fasting, Zakah',
        'Fasting, Zakah, Shahadah, Salah, Hajj',
        'Shahadah, Hajj, Fasting, Zakah, Salah',
      ],
      ar: [
        'الشهادتان، الصلاة، الزكاة، الصوم، الحج لمن استطاع',
        'الصلاة، الشهادتان، الحج، الصوم، الزكاة',
        'الصوم، الزكاة، الشهادتان، الصلاة، الحج',
        'الشهادتان، الحج، الصوم، الزكاة، الصلاة',
      ],
    },
    correctIndex: 0,
    explanation: {
      id: 'Nabi Muhammad ﷺ menyebutkan 5 pondasi Islam secara berurutan: bersyahadat, mendirikan sholat, menunaikan zakat, berpuasa Ramadhan, dan berhaji bagi yang mampu.',
      en: 'The Prophet (peace be upon him) established the 5 pillars as Shahadah, Salah, Zakah, Ramadan fasting, and Hajj for those able.',
      ar: 'بُني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمداً رسول الله، وإقام الصلاة، وإيتاء الزكاة، وصوم رمضان، وحج البيت.',
    },
    source: 'HR. Bukhari no. 8 & Muslim no. 16',
  },
  {
    id: 'ri-2',
    category: 'rukun_islam',
    difficulty: 'pemula',
    question: {
      id: 'Arti dari kalimat "Asyhadu allaa ilaaha illallaah" adalah...',
      en: 'What is the meaning of "Ashhadu alla ilaha illallah"?',
      ar: 'ما معنى قول "أشهد أن لا إله إلا الله"؟',
    },
    options: {
      id: [
        'Segala puji bagi Allah Tuhan semesta alam',
        'Aku bersaksi bahwa tidak ada Tuhan yang berhak disembah selain Allah',
        'Allah Mahabesar lagi Maha Pengasih',
        'Aku memohon ampun kepada Allah',
      ],
      en: [
        'All praise is due to Allah, Lord of the worlds',
        'I testify that there is no deity worthy of worship except Allah',
        'Allah is the Greatest and Most Merciful',
        'I seek forgiveness from Allah',
      ],
      ar: [
        'الحمد لله رب العالمين',
        'أشهد أن لا معبود بحق إلا الله',
        'الله أكبر الرحمن الرحيم',
        'أستغفر الله العظيم',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Kalimat pertama syahadat adalah persaksian tulus bahwa tidak ada sesembahan yang haq selain Allah Yang Maha Esa.',
      en: 'The first half of the Shahadah is a sincere testimony that none deserves worship except Allah alone.',
      ar: 'الشهادة الأولى هي الإقرار الجازم بأنه لا معبود بحق سوى الله وحده لا شريك له.',
    },
    source: 'QS. Muhammad: 19',
  },
  {
    id: 'ri-3',
    category: 'rukun_islam',
    difficulty: 'pemula',
    question: {
      id: 'Bagi seorang mualaf yang baru masuk Islam, bagaimana kedudukan dosa-dosa masa lalunya?',
      en: 'What happens to a person\'s past sins when they sincerely embrace Islam?',
      ar: 'ما حكم ذنوب الماضي لمن أسلم إسلاماً صادقاً؟',
    },
    options: {
      id: [
        'Tetap dicatat penuh sampai ia berhaji',
        'Allah mengampuni dan menghapus seluruh dosa masa lalunya',
        'Harus ditebus dengan membayar fidyah tertentu',
        'Hanya diampuni sebagian kecil saja',
      ],
      en: [
        'They remain until performing Hajj',
        'Allah completely forgives and wipes away all past sins',
        'They must be paid off with a monetary fine',
        'Only minor ones are forgiven',
      ],
      ar: [
        'تبقى حتى يؤدي فريضة الحج',
        'يغفر الله ويهدم ما كان قبل الإسلام من الذنوب',
        'يجب التكفير عنها بالمال',
        'يُغفر القليل منها فقط',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Kabar gembira bagi mualaf: masuk Islam menghapus dosa-dosa sebelumnya seperti lembar putih baru.',
      en: 'A comforting mercy for new Muslims: entering Islam wipes away previous sins, giving a fresh pure start.',
      ar: 'الإسلام يهدم ما كان قبله، فيبدأ المسلم الجديد صفحة بيضاء نقية.',
    },
    source: 'HR. Muslim no. 121',
  },
  {
    id: 'ri-4',
    category: 'rukun_islam',
    difficulty: 'pemula',
    question: {
      id: 'Kapan ibadah Haji ke Makkah menjadi wajib bagi seorang Muslim?',
      en: 'When does performing Hajj to Makkah become obligatory on a Muslim?',
      ar: 'متى يصبح الحج واجباً على المسلم؟',
    },
    options: {
      id: [
        'Setiap tahun tanpa kecuali',
        'Sekali seumur hidup bagi yang mampu secara fisik, finansial, dan keamanan',
        'Hanya bagi yang berusia di atas 50 tahun',
        'Wajib bagi seluruh warga negara tertentu saja',
      ],
      en: [
        'Every single year without exception',
        'Once in a lifetime for those physically, financially, and safely able',
        'Only for those over 50 years old',
        'Only for residents near Makkah',
      ],
      ar: [
        'كل عام دون استثناء',
        'مرة واحدة في العمر لمن استطاع إليه سبيلاً',
        'فقط لمن تجاوز الخمسين عاماً',
        'لسكان مكة فقط',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Haji hanya diwajibkan sekali seumur hidup dan khusus bagi yang memiliki kemampuan biaya, kesehatan, dan keamanan perjalanan.',
      en: 'Hajj is required only once in a lifetime for those who have the health, finances, and safe means to travel.',
      ar: 'الحج فرض مرة واحدة في العمر على المستطيع بدنياً ومالياً وأمنياً.',
    },
    source: 'QS. Ali \'Imran: 97',
  },
  {
    id: 'ri-5',
    category: 'rukun_islam',
    difficulty: 'menengah',
    question: {
      id: 'Apa makna syahadat kedua: "Wa asyhadu anna Muhammadar rasulullah"?',
      en: 'What does the second testimony of faith affirm about Prophet Muhammad (peace be upon him)?',
      ar: 'ما مقتضى الشهادة الثانية "وأن محمداً رسول الله"؟',
    },
    options: {
      id: [
        'Nabi Muhammad adalah Tuhan yang disembah',
        'Nabi Muhammad adalah hamba & utusan Allah yang ajarannya ditaati dan diteladani',
        'Nabi Muhammad hanya diutus untuk bangsa Arab saja',
        'Umat Islam bebas memilih tidak mengikuti contoh Nabi',
      ],
      en: [
        'That he is divine and worshipped',
        'That he is Allah\'s servant and final messenger whose guidance we follow',
        'That he was sent only to Arabs',
        'That Muslims may ignore his teachings',
      ],
      ar: [
        'أنه معبود يُدعى مع الله',
        'أنه عبد الله ورسوله يُطاع ويُتبع هديه',
        'أنه أُرسل للعرب فقط',
        'أن اتباع سنته غير مطلوب',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Syahadat kedua menegaskan bahwa Nabi Muhammad adalah hamba Allah dan utusan terakhir untuk seluruh alam yang cara ibadahnya kita teladani.',
      en: 'It confirms he is a human servant and Allah\'s final messenger for all humanity, serving as our model in worship and character.',
      ar: 'تؤكد أنه عبد لا يُعبد ورسول لا يُكذب بل يُطاع ويُقتدى به في العبادة والأخلاق.',
    },
    source: 'QS. Al-Anbiya: 107',
  },
  {
    id: 'ri-6',
    category: 'rukun_islam',
    difficulty: 'menengah',
    question: {
      id: 'Manakah yang termasuk syarat diterimanya suatu amal ibadah?',
      en: 'Which two conditions are essential for an act of worship to be accepted?',
      ar: 'ما هما شرطا قبول العمل الصالح في الإسلام؟',
    },
    options: {
      id: [
        'Harus direkam dan diumumkan kepada orang lain',
        'Ikhlas karena Allah dan sesuai tuntunan (ittiba\') Rasulullah ﷺ',
        'Dilakukan dengan biaya sebesar mungkin',
        'Dikerjakan hanya pada malam hari',
      ],
      en: [
        'Announced publicly on social media',
        'Sincerity for Allah alone and following the Prophet\'s guidance',
        'Spending as much money as possible',
        'Performed only at night',
      ],
      ar: [
        'إعلانه أمام الناس',
        'الإخلاص لله ومتابعة هدي النبي ﷺ',
        'بذل أكبر قدر من المال',
        'أداؤه في الليل فقط',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Ulama sepakat dua syarat amal diterima adalah ikhlas hanya mengharap ridha Allah dan benar sesuai tuntunan syariat.',
      en: 'Scholars summarize acceptance in two pillars: sincere intention for Allah alone and alignment with prophetic guidance.',
      ar: 'شرطا قبول العمل: الإخلاص لله تعالى، والمتابعة للسنة النبوية.',
    },
    source: 'QS. Al-Kahfi: 110',
  },

  // ================= THAHARAH & WUDHU =================
  {
    id: 'th-1',
    category: 'thaharah',
    difficulty: 'pemula',
    question: {
      id: 'Manakah di bawah ini yang termasuk bagian wajib (fardhu) dalam wudhu?',
      en: 'Which of the following is an obligatory (fard) step of wudhu?',
      ar: 'أي مما يلي يعد من فروض الوضوء الأساسية؟',
    },
    options: {
      id: [
        'Berkumur-kumur',
        'Membasuh wajah',
        'Menghirup air ke hidung',
        'Membasuh sela telinga',
      ],
      en: ['Rinsing the mouth', 'Washing the face', 'Rinsing the nose', 'Wiping the ears'],
      ar: ['المضمضة', 'غسل الوجه', 'الاستنشاق', 'مسح الأذنين'],
    },
    correctIndex: 1,
    explanation: {
      id: 'Dalam QS. Al-Ma\'idah: 6 disebutkan 4 anggota wajib wudhu: membasuh wajah, kedua tangan hingga siku, mengusap kepala, dan membasuh kaki hingga mata kaki (ditambah niat dan tertib).',
      en: 'Surah Al-Ma\'idah 6 defines the core obligatory parts: face, arms to elbows, wiping the head, and feet to ankles.',
      ar: 'نصت سورة المائدة على أربعة فروض أساسية: غسل الوجه، واليدين للمرفقين، ومسح الرأس، وغسل الرجلين للكعبين.',
    },
    source: 'QS. Al-Ma\'idah: 6',
  },
  {
    id: 'th-2',
    category: 'thaharah',
    difficulty: 'pemula',
    question: {
      id: 'Manakah di bawah ini yang MEMBATALKAN wudhu?',
      en: 'Which of the following nullifies wudhu?',
      ar: 'أي مما يلي ينقض الوضوء؟',
    },
    options: {
      id: [
        'Makan nasi dan minum air putih',
        'Keluar angin (kentut) atau buang air',
        'Tertawa pelan saat berbicara',
        'Menyentuh pakaian yang bersih',
      ],
      en: [
        'Eating rice and drinking water',
        'Passing gas or using the restroom',
        'Smiling softly while talking',
        'Touching clean clothing',
      ],
      ar: [
        'الأكل وشرب الماء',
        'خروج الريح أو قضاء الحاجة',
        'الابتسام أثناء الحديث',
        'لمس الثوب الطاهر',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Segala sesuatu yang keluar dari qubul atau dubur (seperti buang air kecil, besar, dan angin) membatalkan wudhu sehingga perlu berwudhu kembali sebelum sholat.',
      en: 'Anything exiting from the front or back passages nullifies wudhu, requiring a fresh wudhu before prayer.',
      ar: 'كل ما خرج من السبيلين (كالريح والبول والغائط) ينقض الوضوء.',
    },
    source: 'QS. An-Nisa: 43 & HR. Bukhari',
  },
  {
    id: 'th-3',
    category: 'thaharah',
    difficulty: 'pemula',
    question: {
      id: 'Sampai batas manakah tangan wajib dibasuh saat berwudhu?',
      en: 'Up to which point must the arms be washed during wudhu?',
      ar: 'إلى أين يجب غسل اليدين في الوضوء؟',
    },
    options: {
      id: [
        'Hanya telapak tangan',
        'Pergelangan tangan',
        'Hingga dan melewati kedua siku',
        'Sampai bahu',
      ],
      en: ['Palms only', 'Wrists only', 'Up to and including both elbows', 'Up to the shoulders'],
      ar: ['الكفان فقط', 'الرسغان فقط', 'إلى المرفقين مع إدخالهما', 'إلى المنكبين'],
    },
    correctIndex: 2,
    explanation: {
      id: 'Kedua tangan wajib dibasuh dari ujung jari hingga mencakup siku dengan air yang merata.',
      en: 'Arms must be washed from the fingertips all the way up to and including the elbows.',
      ar: 'يجب غسل اليدين من أطراف الأصابع مع شمول المرفقين بالماء.',
    },
    source: 'QS. Al-Ma\'idah: 6',
  },
  {
    id: 'th-4',
    category: 'thaharah',
    difficulty: 'pemula',
    question: {
      id: 'Ketika seorang Muslim tidak menemukan air atau sedang sakit berat yang berbahaya jika kena air, pengganti wudhu adalah...',
      en: 'If no water is available or illness prevents using water, what replaces wudhu?',
      ar: 'ما هو البديل الشرعي للوضوء عند فقد الماء أو العذر الطبي؟',
    },
    options: {
      id: ['Tayamum dengan debu/tanah suci', 'Tidak usah sholat sama sekali', 'Cukup memakai parfum', 'Mandi dengan air panas saja'],
      en: ['Tayammum using clean earth/dust', 'Skip prayer completely', 'Use perfume instead', 'Only drink water'],
      ar: ['التيمم بالتراب الطاهر', 'ترك الصلاة', 'استعمال العطر', 'شرب الماء فقط'],
    },
    correctIndex: 0,
    explanation: {
      id: 'Tayamum adalah bentuk kemudahan (rukhsah) dari Allah: cukup menepukkan telapak tangan ke debu suci lalu mengusap wajah dan tangan.',
      en: 'Tayammum is a mercy in Islam: lightly striking clean earth and wiping the face and hands.',
      ar: 'التيمم رخصة وتيسير من الله عند فقد الماء أو العجز عن استعماله.',
    },
    source: 'QS. Al-Ma\'idah: 6',
  },
  {
    id: 'th-5',
    category: 'thaharah',
    difficulty: 'menengah',
    question: {
      id: 'Bagaimana cara menyucikan hadats besar (seperti setelah junub atau selesai haid)?',
      en: 'How is major ritual impurity (e.g., janabah or end of menstruation) purified?',
      ar: 'كيف تتم الطهارة من الحدث الأكبر (كالجنابة أو انتهاء الحيض)؟',
    },
    options: {
      id: [
        'Cukup berwudhu biasa',
        'Mandi wajib (ghusl) dengan niat dan meratakan air ke seluruh tubuh termasuk rambut',
        'Hanya membasuh kaki',
        'Membaca istighfar 100 kali saja',
      ],
      en: [
        'Regular wudhu only',
        'Ritual bath (ghusl) with intention and pouring water over the entire body and hair',
        'Washing feet only',
        'Saying istighfar 100 times',
      ],
      ar: [
        'يكفي الوضوء العادي',
        'الغسل بالنية وتعميم الماء على كامل البدن والشعر',
        'غسل القدمين فقط',
        'الاستغفار فقط',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Mandi wajib (ghusl) mengharuskan niat dan memastikan air mengalir merata ke seluruh permukaan kulit dan akar rambut.',
      en: 'Ghusl requires sincere intention and washing the entire body cleanly including hair roots.',
      ar: 'الغسل الواجب يتطلب النية وتعميم جميع البدن بالماء الطاهر.',
    },
    source: 'QS. Al-Ma\'idah: 6',
  },
  {
    id: 'th-6',
    category: 'thaharah',
    difficulty: 'menengah',
    question: {
      id: 'Berapa kali jumlah sunnah membasuh tiap anggota wudhu (seperti wajah, tangan, kaki)?',
      en: 'What is the recommended Sunnah repetition for washing limbs in wudhu?',
      ar: 'كم عدد المرات المسنونة لغسل أعضاء الوضوء؟',
    },
    options: {
      id: ['1 kali (tidak boleh lebih)', '3 kali', '5 kali', '7 kali'],
      en: ['Once only', '3 times', '5 times', '7 times'],
      ar: ['مرة واحدة فقط', 'ثلاث مرات', 'خمس مرات', 'سبع مرات'],
    },
    correctIndex: 1,
    explanation: {
      id: 'Membasuh 1 kali merata sudah sah (wajib), 2 kali boleh, dan 3 kali adalah yang paling utama mengikuti sunnah Nabi ﷺ tanpa boros air.',
      en: 'Washing once thoroughly is valid; 3 times is the ideal Sunnah while avoiding wasting water.',
      ar: 'الغسلة الواحدة المُسبغة تجزئ، والتثليث (3 مرات) هو السنة دون إسراف في الماء.',
    },
    source: 'HR. Bukhari no. 159',
  },

  // ================= SHOLAT & BACAANNYA =================
  {
    id: 'sh-1',
    category: 'sholat',
    difficulty: 'pemula',
    question: {
      id: 'Berapakah total jumlah rakaat sholat wajib 5 waktu dalam sehari semalam?',
      en: 'What is the total number of obligatory (fard) prayer units (rakaat) across the 5 daily prayers?',
      ar: 'كم مجموع ركعات الصلوات الخمس المفروضة في اليوم والليلة؟',
    },
    options: {
      id: ['12 rakaat', '15 rakaat', '17 rakaat', '20 rakaat'],
      en: ['12 rakaat', '15 rakaat', '17 rakaat', '20 rakaat'],
      ar: ['12 ركعة', '15 ركعة', '17 ركعة', '20 ركعة'],
    },
    correctIndex: 2,
    explanation: {
      id: 'Subuh (2) + Dzuhur (4) + Ashar (4) + Maghrib (3) + Isya (4) = 17 rakaat setiap hari.',
      en: 'Fajr (2) + Dhuhr (4) + Asr (4) + Maghrib (3) + Isha (4) = 17 obligatory rakaat daily.',
      ar: 'الفجر 2 + الظهر 4 + العصر 4 + المغرب 3 + العشاء 4 = 17 ركعة يومياً.',
    },
    source: 'Ijma\' Ulama',
  },
  {
    id: 'sh-2',
    category: 'sholat',
    difficulty: 'pemula',
    question: {
      id: 'Surat manakah yang WAJIB dibaca di setiap rakaat sholat?',
      en: 'Which Surah is obligatory to recite in every single unit (rakaat) of prayer?',
      ar: 'ما هي السورة التي يجب قراءتها في كل ركعة من الصلاة؟',
    },
    options: {
      id: ['Surat Al-Ikhlas', 'Surat Al-Fatihah', 'Surat An-Nas', 'Surat Al-Kautsar'],
      en: ['Surah Al-Ikhlas', 'Surah Al-Fatihah', 'Surah An-Nas', 'Surah Al-Kawthar'],
      ar: ['سورة الإخلاص', 'سورة الفاتحة', 'سورة الناس', 'سورة الكوثر'],
    },
    correctIndex: 1,
    explanation: {
      id: 'Al-Fatihah adalah rukun sholat yang wajib dibaca di setiap rakaat. Bagi mualaf yang masih belajar, boleh membacanya dari catatan atau berdzikir sampai hafal.',
      en: 'Surah Al-Fatihah is a pillar of every rakaat. New Muslims still learning may read from a sheet or say remembrance until memorized.',
      ar: 'الفاتحة ركن في كل ركعة، ويجوز للمبتدئ القراءة من المصحف أو الذكر حتى يحفظها.',
    },
    source: 'HR. Bukhari no. 756',
  },
  {
    id: 'sh-3',
    category: 'sholat',
    difficulty: 'pemula',
    question: {
      id: 'Bacaan yang diucapkan saat posisi Ruku\' adalah...',
      en: 'What phrase is recited during the bowing position (Ruku\')?',
      ar: 'ماذا يُقال في الركوع؟',
    },
    options: {
      id: [
        'Subhaana rabbiyal a\'laa wa bihamdih',
        'Subhaana rabbiyal \'azhiimi wa bihamdih',
        'Rabbighfirlii warhamnii',
        'Assalamu\'alaikum wa rahmatullah',
      ],
      en: [
        'Subhana rabbiyal a\'la (Most High)',
        'Subhana rabbiyal \'azheem (The Supreme)',
        'Rabbighfirli warhamni',
        'Assalamu\'alaikum wa rahmatullah',
      ],
      ar: [
        'سبحان ربي الأعلى وبحمده',
        'سبحان ربي العظيم وبحمده',
        'رب اغفر لي وارحمني',
        'السلام عليكم ورحمة الله',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Saat ruku\' kita memuji keagungan Allah dengan "Subhaana rabbiyal \'azhiim". Sedangkan "Al-a\'laa" dibaca saat sujud.',
      en: 'During bowing (ruku\') we say "Subhana rabbiyal \'azheem". "Al-a\'la" is recited during prostration (sujud).',
      ar: 'في الركوع نقول "سبحان ربي العظيم"، وفي السجود نقول "سبحان ربي الأعلى".',
    },
    source: 'HR. Muslim & Abu Dawud',
  },
  {
    id: 'sh-4',
    category: 'sholat',
    difficulty: 'pemula',
    question: {
      id: 'Apa yang dimaksud dengan "tuma\'ninah" dalam gerakan sholat?',
      en: 'What does "tuma\'ninah" mean in prayer movements?',
      ar: 'ما معنى الطمأنينة في الصلاة؟',
    },
    options: {
      id: [
        'Mengeraskan suara di semua rakaat',
        'Berhenti tenang sejenak di tiap gerakan hingga persendian mantap',
        'Mempercepat sholat agar segera selesai',
        'Mengangkat tangan tinggi-tinggi saat salam',
      ],
      en: [
        'Reciting aloud in every unit',
        'Pausing calmly in each posture until the body settles',
        'Rushing prayer to finish quickly',
        'Raising hands high during Salam',
      ],
      ar: [
        'الجهر بالقراءة دائماً',
        'السكون لحظة في كل ركن حتى يستقر كل عضو',
        'الإسراع الشديد في الصلاة',
        'رفع اليدين عند التسليم',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Tuma\'ninah adalah rukun penting agar sholat sah dan khusyu: tidak tergesa-gesa saat ruku\', i\'tidal, sujud, maupun duduk.',
      en: 'Calm stillness (tuma\'ninah) is a pillar of valid prayer: never rush bowing, rising, prostrating, or sitting.',
      ar: 'الطمأنينة ركن أساسي لا تصح الصلاة بدونها، وتمنح القلب خشوعاً وسكينة.',
    },
    source: 'HR. Bukhari no. 757',
  },
  {
    id: 'sh-5',
    category: 'sholat',
    difficulty: 'menengah',
    question: {
      id: 'Sholat manakah yang dibaca jahr (suara jelas) pada 2 rakaat pertamanya dan sirr (pelan) pada rakaat terakhirnya?',
      en: 'Which prayers are recited aloud (jahr) in the first 2 units and quietly (sirr) in the remaining unit(s)?',
      ar: 'أي صلاة يُجهر فيها بأول ركعتين ويُسرّ بالباقي؟',
    },
    options: {
      id: ['Dzuhur dan Ashar', 'Maghrib dan Isya', 'Subuh saja', 'Semua sholat 4 rakaat'],
      en: ['Dhuhr and Asr', 'Maghrib and Isha', 'Fajr only', 'All 4-rakaat prayers'],
      ar: ['الظهر والعصر', 'المغرب والعشاء', 'الفجر فقط', 'جميع الصلوات الرباعية'],
    },
    correctIndex: 1,
    explanation: {
      id: 'Maghrib (2 jahr + 1 sirr) dan Isya (2 jahr + 2 sirr). Subuh jahr keduanya, sedangkan Dzuhur dan Ashar sirr seluruhnya.',
      en: 'Maghrib (2 aloud + 1 quiet) and Isha (2 aloud + 2 quiet). Fajr is aloud in both; Dhuhr and Asr are quiet throughout.',
      ar: 'المغرب والعشاء جهرية في الأوليين وسرية في الباقي، والفجر جهرية، والظهر والعصر سريتان.',
    },
    source: 'Sunnah Mutawatirah',
  },
  {
    id: 'sh-6',
    category: 'sholat',
    difficulty: 'menengah',
    question: {
      id: 'Jika seorang Muslim sedang sakit parah hingga tidak sanggup berdiri saat sholat, maka ia...',
      en: 'If a Muslim is unwell and unable to stand for prayer, what should they do?',
      ar: 'إذا عجز المسلم عن القيام في الصلاة بسبب المرض فماذا يفعل؟',
    },
    options: {
      id: [
        'Boleh meninggalkan sholat selama sakit',
        'Tetap sholat sambil duduk; jika tidak mampu boleh berbaring miring',
        'Harus memaksa berdiri meski membahayakan diri',
        'Menunggu sembuh baru membayar semua sholat sekaligus',
      ],
      en: [
        'Skip prayer completely while sick',
        'Pray while seated, or lying down on their side if unable to sit',
        'Force themselves to stand despite harm',
        'Wait until recovery to pay back prayers',
      ],
      ar: [
        'يترك الصلاة حتى يشفى',
        'يصلي جالساً، فإن لم يستطع فعلى جنب',
        'يجبر نفسه على القيام',
        'يؤجلها لوقت لاحق',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Islam agama kemudahan. Rasulullah ﷺ bersabda: "Sholatlah sambil berdiri; jika tidak mampu maka duduk; jika tidak mampu maka berbaring."',
      en: 'Islam embraces ease: pray standing, and if unable then seated, and if unable then lying down.',
      ar: 'قال النبي ﷺ: صلِّ قائماً، فإن لم تستطع فقاعداً، فإن لم تستطع فعلى جنب.',
    },
    source: 'HR. Bukhari no. 1117',
  },

  // ================= PUASA, ZAKAT & HALAL =================
  {
    id: 'pz-1',
    category: 'puasa_zakat',
    difficulty: 'pemula',
    question: {
      id: 'Kapan waktu menahan diri (puasa Ramadhan) dimulai dan diakhiri setiap harinya?',
      en: 'When does the daily Ramadan fast begin and end?',
      ar: 'متى يبدأ وقت الصيام اليومي ومتى ينتهي؟',
    },
    options: {
      id: [
        'Mulai jam 00.00 sampai jam 12.00 siang',
        'Mulai terbit fajar (waktu Subuh) hingga terbenam matahari (waktu Maghrib)',
        'Mulai matahari terbit hingga tengah malam',
        'Mulai waktu Dzuhur hingga Isya',
      ],
      en: [
        'From midnight until noon',
        'From true dawn (Fajr) until sunset (Maghrib)',
        'From sunrise until midnight',
        'From Dhuhr until Isha',
      ],
      ar: [
        'من منتصف الليل إلى الظهر',
        'من طلوع الفجر الصادق حتى غروب الشمس (المغرب)',
        'من الشروق حتى منتصف الليل',
        'من الظهر حتى العشاء',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Puasa menahan makan, minum, dan pembatalnya mulai terbit fajar shadiq (azan Subuh) sampai matahari terbenam (azan Maghrib).',
      en: 'Fasting abstains from food and drink from true dawn (Fajr) until sunset (Maghrib).',
      ar: 'الصيام من طلوع الفجر الصادق إلى غروب الشمس.',
    },
    source: 'QS. Al-Baqarah: 187',
  },
  {
    id: 'pz-2',
    category: 'puasa_zakat',
    difficulty: 'pemula',
    question: {
      id: 'Bagaimana hukum puasa seseorang jika ia TIDAK SENGAJA makan atau minum karena lupa?',
      en: 'What happens to a person\'s fast if they accidentally eat or drink out of forgetfulness?',
      ar: 'ما حكم من أكل أو شرب ناسياً وهو صائم؟',
    },
    options: {
      id: [
        'Puasanya batal seketika dan harus berhenti',
        'Puasanya tetap sah; segera berhenti begitu ingat dan lanjutkan puasa',
        'Wajib membayar denda dua bulan puasa',
        'Harus mandi wajib terlebih dahulu',
      ],
      en: [
        'The fast is immediately broken',
        'The fast remains valid; stop as soon as you remember and continue',
        'Must fast two consecutive months as penalty',
        'Must perform ghusl right away',
      ],
      ar: [
        'يبطل صومه فوراً',
        'صومه صحيح؛ يمسك فور تذكره ويكمل صومه',
        'يجب عليه صيام شهرين متتابعين',
        'يجب عليه الغسل فوراً',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Makan/minum karena lupa adalah rezeki dari Allah — puasanya tetap sah dan wajib dilanjutkan tanpa batal.',
      en: 'Eating out of forgetfulness does not break the fast; simply stop when reminded and carry on.',
      ar: 'من أكل أو شرب ناسياً فليتم صومه، فإنما أطعمه الله وسقاه.',
    },
    source: 'HR. Bukhari no. 1933',
  },
  {
    id: 'pz-3',
    category: 'puasa_zakat',
    difficulty: 'pemula',
    question: {
      id: 'Manakah di bawah ini yang termasuk makanan atau minuman HARAM dalam Islam?',
      en: 'Which of the following is strictly prohibited (haram) to consume in Islam?',
      ar: 'أي مما يلي محرم تناوله في الإسلام؟',
    },
    options: {
      id: [
        'Daging ayam yang disembelih dengan menyebut nama Allah',
        'Ikan laut segar',
        'Daging babi dan minuman beralkohol (khamr)',
        'Buah-buahan dan sayuran segar',
      ],
      en: [
        'Chicken slaughtered in Allah\'s name',
        'Fresh ocean fish',
        'Pork and intoxicating alcohol',
        'Fresh fruits and vegetables',
      ],
      ar: [
        'لحم الدجاج المذبوح على الطريقة الإسلامية',
        'السمك البحري الطازج',
        'لحم الخنزير والخمر المسكر',
        'الفواكه والخضروات الطازجة',
      ],
    },
    correctIndex: 2,
    explanation: {
      id: 'Dalam Islam semua makanan baik pada dasarnya halal, kecuali yang tegas diharamkan seperti babi, bangkai, darah, dan khamr (minuman memabukkan).',
      en: 'All wholesome food is permissible except what is explicitly prohibited such as pork, carrion, blood, and intoxicants.',
      ar: 'الأصل في الأطعمة الحل إلا ما ورد تحريمه كالخنزير والميتة والدم والخمر.',
    },
    source: 'QS. Al-Ma\'idah: 3 & 90',
  },
  {
    id: 'pz-4',
    category: 'puasa_zakat',
    difficulty: 'pemula',
    question: {
      id: 'Zakat yang wajib ditunaikan setiap Muslim di penghujung Ramadhan sebelum sholat Idul Fitri disebut...',
      en: 'What is the charity due at the end of Ramadan before the Eid prayer called?',
      ar: 'ما اسم الزكاة الواجبة قبل صلاة عيد الفطر في نهاية رمضان؟',
    },
    options: {
      id: ['Zakat Fitrah', 'Sedekah Jariyah', 'Wakaf Tunai', 'Infak Masjid'],
      en: ['Zakat al-Fitr', 'Sadaqah Jariyah', 'Cash Waqf', 'Voluntary Donation'],
      ar: ['زكاة الفطر', 'الصدقة الجارية', 'الوقف', 'التبرع العام'],
    },
    correctIndex: 0,
    explanation: {
      id: 'Zakat Fitrah menyucikan jiwa orang yang berpuasa sekaligus membantu fakir miskin merayakan hari raya Idul Fitri dengan bahagia.',
      en: 'Zakat al-Fitr purifies the fast and helps those in need celebrate Eid with joy.',
      ar: 'زكاة الفطر طهرة للصائم وطعمة للمساكين لإدخال السرور يوم العيد.',
    },
    source: 'HR. Bukhari no. 1503',
  },
  {
    id: 'pz-5',
    category: 'puasa_zakat',
    difficulty: 'menengah',
    question: {
      id: 'Berapa kadar umum Zakat Mal (harta simpanan/emas) yang telah mencapai nisab dan haul 1 tahun?',
      en: 'What is the standard rate for annual wealth zakah (Zakat al-Mal) once above the threshold for a lunar year?',
      ar: 'كم تبلغ نسبة زكاة المال إذا بلغ النصاب وحال عليه الحول؟',
    },
    options: {
      id: ['1%', '2,5%', '10%', '20%'],
      en: ['1%', '2.5%', '10%', '20%'],
      ar: ['1%', '2.5%', '10%', '20%'],
    },
    correctIndex: 1,
    explanation: {
      id: 'Zakat harta (uang simpanan, emas, perdagangan) wajib dikeluarkan sebesar 2,5% jika sudah mencapai batas minimum (nisab) dan dimiliki selama 1 tahun hijriah.',
      en: 'The standard rate is 2.5% of qualifying wealth held above the minimum threshold (nisab) for one lunar year.',
      ar: 'تجب زكاة المال بنسبة 2.5% عند بلوغ النصاب ومرور حول هجري كامل.',
    },
    source: 'HR. Abu Dawud & Tirmidzi',
  },
  {
    id: 'pz-6',
    category: 'puasa_zakat',
    difficulty: 'menengah',
    question: {
      id: 'Siapa yang diutamakan menerima zakat (asnaf) menurut QS. At-Taubah: 60?',
      en: 'Which of the following is explicitly included among the 8 rightful recipients of zakah?',
      ar: 'من هم من ضمن مصارف الزكاة الثمانية المذكورة في سورة التوبة؟',
    },
    options: {
      id: [
        'Hanya untuk membangun gedung mewah',
        'Fakir, miskin, amil zakat, dan muallaf yang perlu dikuatkan hatinya',
        'Hanya boleh diberikan kepada keluarga kaya',
        'Untuk modal pesta pernikahan mewah',
      ],
      en: [
        'Only luxury construction',
        'The poor, needy, zakah collectors, and new Muslims (muallaf) needing support',
        'Wealthy relatives',
        'Lavish celebration expenses',
      ],
      ar: [
        'البناء الفاخر فقط',
        'الفقراء والمساكين والعاملين عليها والمؤلفة قلوبهم',
        'الأقارب الأغنياء',
        'الحفلات الفاخرة',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Al-Qur\'an secara khusus memuliakan mualaf sebagai salah satu dari 8 golongan penerima zakat untuk menguatkan iman dan kemandirian mereka.',
      en: 'The Qur\'an specifically includes new Muslims (muallaf) among the 8 groups deserving zakah support and solidarity.',
      ar: 'أكرم القرآن المؤلفة قلوبهم بجعلهم من مصارف الزكاة الثمانية دعماً وتثبيتاً لهم.',
    },
    source: 'QS. At-Taubah: 60',
  },

  // ================= ADAB & KEHIDUPAN MUALAF =================
  {
    id: 'am-1',
    category: 'adab_mualaf',
    difficulty: 'pemula',
    question: {
      id: 'Bagaimana Islam memerintahkan seorang mualaf memperlakukan orang tua yang masih berbeda keyakinan?',
      en: 'How does Islam command a new Muslim to treat parents who do not share the same faith?',
      ar: 'كيف أمر الإسلام المسلم الجديد بالتعامل مع والديه غير المسلمين؟',
    },
    options: {
      id: [
        'Memutuskan silaturahmi sepenuhnya',
        'Tetap berbuat baik, santun, dan berbakti selama tidak diperintah melakukan syirik',
        'Berbicara kasar untuk menunjukkan ketegasan',
        'Menghindari mereka selamanya',
      ],
      en: [
        'Cut off all contact permanently',
        'Continue treating them with kindness, respect, and goodness while keeping firm in faith',
        'Speak harshly to show firmness',
        'Avoid visiting them forever',
      ],
      ar: [
        'قطع صلة الرحم نهائياً',
        'مصاحبتهما بالمعروف والإحسان والبر مع الثبات على الإيمان',
        'الغلظة في الكلام',
        'هجرهما للأبد',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Dalam QS. Luqman: 15, Allah berpesan agar tetap menemani kedua orang tua dengan akhlak mulia ("ma\'rufa") di dunia, bahkan ketika berbeda keyakinan.',
      en: 'In Surah Luqman 15, Allah commands honoring and accompanying parents kindly in worldly matters regardless of differing beliefs.',
      ar: 'أوصى الله في سورة لقمان بمصاحبة الوالدين في الدنيا معروفاً حتى لو اختلف الدين.',
    },
    source: 'QS. Luqman: 15',
  },
  {
    id: 'am-2',
    category: 'adab_mualaf',
    difficulty: 'pemula',
    question: {
      id: 'Ucapan doa yang dianjurkan saat seorang Muslim hendak memulai kebaikan (makan, belajar, bekerja) adalah...',
      en: 'What brief phrase is encouraged before starting good daily actions like eating or studying?',
      ar: 'ماذا يُستحب للمسلم أن يقول عند البدء بأي عمل خير كالأكل أو التعلم؟',
    },
    options: {
      id: ['Bismillah', 'Inna lillahi', 'Astaghfirullah', 'Na\'udzubillah'],
      en: ['Bismillah (In the name of Allah)', 'Inna lillahi', 'Astaghfirullah', 'Na\'udzubillah'],
      ar: ['بسم الله', 'إنا لله وإنا إليه راجعون', 'أستغفر الله', 'نعوذ بالله'],
    },
    correctIndex: 0,
    explanation: {
      id: 'Mengucapkan "Bismillah" memohon keberkahan dan perlindungan Allah agar aktivitas harian bernilai ibadah.',
      en: 'Saying "Bismillah" invites Allah\'s blessing so ordinary habits become rewarded acts of remembrance.',
      ar: 'التسمية "بسم الله" تجلب البركة وتحول العادات اليومية إلى عبادة.',
    },
    source: 'HR. Bukhari & Abu Dawud',
  },
  {
    id: 'am-3',
    category: 'adab_mualaf',
    difficulty: 'pemula',
    question: {
      id: 'Ucapan syukur yang dianjurkan setelah selesai makan atau menerima kabar gembira adalah...',
      en: 'What phrase of gratitude is recommended after finishing a meal or receiving good news?',
      ar: 'ما هي عبارة الشكر المستحبة بعد الأكل أو تلقي خبر سار؟',
    },
    options: {
      id: ['Alhamdulillah', 'Allahu Akbar', 'Subhanallah', 'InsyaAllah'],
      en: ['Alhamdulillah (All praise is for Allah)', 'Allahu Akbar', 'Subhanallah', 'InshaAllah'],
      ar: ['الحمد لله', 'الله أكبر', 'سبحان الله', 'إن شاء الله'],
    },
    correctIndex: 0,
    explanation: {
      id: '"Alhamdulillah" adalah ungkapan terima kasih dan syukur yang menghadirkan ketenangan hati serta menambah keberkahan nikmat.',
      en: '"Alhamdulillah" expresses heartfelt gratitude and brings contentment and increase in blessings.',
      ar: '"الحمد لله" تعبير عن الشكر والامتنان وسبب لزيادة النعم.',
    },
    source: 'QS. Ibrahim: 7',
  },
  {
    id: 'am-4',
    category: 'adab_mualaf',
    difficulty: 'pemula',
    question: {
      id: 'Saat menghadapi kesulitan belajar ibadah sebagai mualaf baru, sikap paling bijak sesuai prinsip taisir adalah...',
      en: 'When finding worship routines challenging at first, what is the wisest approach?',
      ar: 'ما هو الموقف الحكيم عندما يجد المسلم الجديد صعوبة في بداية تعلّم العبادات؟',
    },
    options: {
      id: [
        'Menyerah karena merasa terlalu banyak aturan',
        'Belajar bertahap, konsisten walau sedikit, dan meminta bimbingan guru/komunitas',
        'Memaksakan hafal semuanya dalam satu malam hingga stres',
        'Menyembunyikan kebingungan dan tidak pernah bertanya',
      ],
      en: [
        'Give up because it feels overwhelming',
        'Learn step by step, stay consistent with small habits, and seek mentors/community support',
        'Force yourself to memorize everything in one stressful night',
        'Hide confusion and never ask questions',
      ],
      ar: [
        'اليأس والاستسلام',
        'التدرج والمداومة على القليل والاستعانة بمعلم أو مجتمع داعم',
        'محاولة حفظ كل شيء في ليلة واحدة',
        'كتمان الحيرة وعدم السؤال',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Rasulullah ﷺ mengingatkan bahwa agama ini mudah dan amalan yang paling dicintai Allah adalah yang konsisten meski sedikit.',
      en: 'The Prophet (peace be upon him) taught that religion is ease, and the most beloved deeds to Allah are consistent even if small.',
      ar: 'أحب الأعمال إلى الله أدومها وإن قلّ، فالتدرج سبيل الثبات.',
    },
    source: 'HR. Bukhari no. 39 & 6464',
  },
  {
    id: 'am-5',
    category: 'adab_mualaf',
    difficulty: 'menengah',
    question: {
      id: 'Apa hukum memelihara kebersihan hati dari iri, dengki, dan ghibah (membicarakan keburukan orang lain)?',
      en: 'How does Islam view guarding the heart from envy and backbiting (ghibah)?',
      ar: 'ما حكم التحلي بسلامة الصدر واجتناب الحسد والغيبة في الإسلام؟',
    },
    options: {
      id: [
        'Boleh saja jika orang yang dibicarakan memang salah',
        'Sangat dilarang karena merusak ukhuwah dan menghapus keberkahan amal',
        'Hanya berlaku bagi para ulama',
        'Tidak berpengaruh pada kualitas iman',
      ],
      en: [
        'Allowed if the flaw is true',
        'Strongly discouraged/prohibited as it harms brotherhood and spirituality',
        'Applies only to scholars',
        'Has no effect on faith',
      ],
      ar: [
        'جائز إذا كان الكلام صحيحاً',
        'منهي عنه بشدة لأنه يفسد الأخوة ويُذهب بركة العمل',
        'يخص العلماء فقط',
        'لا يؤثر على الإيمان',
      ],
    },
    correctIndex: 1,
    explanation: {
      id: 'Menjaga lisan dan hati adalah inti akhlak seorang Mukmin. Menyebut keburukan saudara meski benar tetap termasuk ghibah yang dilarang.',
      en: 'Guarding one\'s tongue and heart is core Islamic character; mentioning a sibling\'s faults behind their back is forbidden even if true.',
      ar: 'حفظ اللسان وسلامة القلب من أعظم أخلاق المؤمن، والغيبة محرمة ولو كان ما يُقال صحيحاً.',
    },
    source: 'QS. Al-Hujurat: 12',
  },
  {
    id: 'am-6',
    category: 'adab_mualaf',
    difficulty: 'menengah',
    question: {
      id: 'Apa ucapan doa yang dianjurkan saat berjanji atau merencanakan sesuatu di masa depan?',
      en: 'What phrase is recommended when making plans for the future?',
      ar: 'ماذا يُستحب قوله عند التخطيط لأمر مستقبلي؟',
    },
    options: {
      id: ['InsyaAllah (jika Allah menghendaki)', 'Barakallah', 'MasyaAllah', 'Laa haula'],
      en: ['InshaAllah (if Allah wills)', 'Barakallah', 'MashaAllah', 'La hawla'],
      ar: ['إن شاء الله', 'بارك الله فيك', 'ما شاء الله', 'لا حول ولا قوة إلا بالله'],
    },
    correctIndex: 0,
    explanation: {
      id: 'Mengucapkan "InsyaAllah" menumbuhkan kerendahan hati bahwa segala rencana terwujud hanya atas izin Allah.',
      en: 'Saying "InshaAllah" cultivates humility, reminding us all plans succeed by Allah\'s will.',
      ar: 'قول "إن شاء الله" أدب قرآني يربط الخطط المستقبلية بمشيئة الله.',
    },
    source: 'QS. Al-Kahfi: 23–24',
  },
];

export function getQuizCategoryMeta(id: QuizCategoryId) {
  return quizCategories.find((c) => c.id === id);
}
