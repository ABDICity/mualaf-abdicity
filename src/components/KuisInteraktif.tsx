import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  GraduationCap,
  Trophy,
  Star,
  Droplets,
  BookOpen,
  ShieldCheck,
  Flame,
  Target,
  Crown,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  History,
  Play,
  Award,
  Shuffle,
  Trash2,
  Lock,
  Compass,
  HeartHandshake,
  ChevronLeft,
} from 'lucide-react';
import { Language } from '../types';
import {
  quizCategories,
  quizQuestions,
  quizBadges,
  QuizCategoryId,
  QuizDifficulty,
  QuizQuestion,
  QuizPersistedState,
  QuizBadge,
  QuizSessionRecord,
  DEFAULT_QUIZ_STATE,
  getQuizCategoryMeta,
} from '../data/kuisIslam';
import { loadStoredData, saveStoredData, STORAGE_KEYS } from '../utils/storage';

type SubView = 'browse' | 'badges' | 'history';
type QuizStage = 'lobby' | 'playing' | 'result';

interface AnswerRecord {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

interface KuisInteraktifProps {
  lang: Language;
  onRewardPoints?: (points: number, reason: string) => void;
  onNavigate?: (tab: string) => void;
}

const UI_COPY: Record<
  Language,
  {
    badgeLabel: string;
    title: string;
    subtitle: string;
    statSessions: string;
    statAccuracy: string;
    statStreak: string;
    statBadges: string;
    tabCategories: string;
    tabBadges: string;
    tabHistory: string;
    mixedTitle: string;
    mixedDesc: string;
    difficultyLabel: string;
    diffAll: string;
    diffBeginner: string;
    diffMedium: string;
    lengthLabel: string;
    lengthAll: string;
    startBtn: string;
    questionsUnit: string;
    bestLabel: string;
    notTried: string;
    questionCounter: string;
    scoreLabel: string;
    streakLabel: string;
    nextBtn: string;
    finishBtn: string;
    exitBtn: string;
    confirmExit: string;
    cancel: string;
    correctTag: string;
    wrongTag: string;
    sourceLabel: string;
    resultTitle: string;
    pointsEarned: string;
    bestStreakSession: string;
    newBadgesTitle: string;
    reviewTitle: string;
    reviewAll: string;
    reviewWrong: string;
    retryBtn: string;
    retryWrongBtn: string;
    backToLobby: string;
    unlockedLabel: string;
    lockedLabel: string;
    noHistory: string;
    clearHistory: string;
    confirmClear: string;
    keyboardHint: string;
    gradeMumtaz: string;
    gradeJayyidJiddan: string;
    gradeJayyid: string;
    gradeKeepGoing: string;
    learnMoreSholat: string;
    noQuestionsNotice: string;
  }
> = {
  id: {
    badgeLabel: 'Evaluasi Mandiri · Ramah Mualaf',
    title: 'Kuis Dasar Islam & Fiqih Harian',
    subtitle:
      'Uji pemahaman akidah, rukun Islam, thaharah, sholat, puasa/zakat, dan adab harian dengan penjelasan dalil serta lencana penghargaan.',
    statSessions: 'Sesi Selesai',
    statAccuracy: 'Akurasi Total',
    statStreak: 'Rekor Beruntun',
    statBadges: 'Lencana Terbuka',
    tabCategories: 'Pilih Kategori & Mulai',
    tabBadges: 'Lencana Penghargaan',
    tabHistory: 'Riwayat Skor',
    mixedTitle: 'Campuran Semua Materi',
    mixedDesc: 'Latihan menyeluruh dari seluruh 6 kategori dasar Islam & fiqih harian.',
    difficultyLabel: 'Tingkat Kesulitan',
    diffAll: 'Semua',
    diffBeginner: 'Pemula',
    diffMedium: 'Menengah',
    lengthLabel: 'Jumlah Soal',
    lengthAll: 'Semua',
    startBtn: 'Mulai Kuis',
    questionsUnit: 'Soal',
    bestLabel: 'Skor Terbaik',
    notTried: 'Belum dicoba',
    questionCounter: 'Pertanyaan',
    scoreLabel: 'Skor',
    streakLabel: 'Beruntun',
    nextBtn: 'Pertanyaan Berikutnya',
    finishBtn: 'Lihat Hasil & Lencana',
    exitBtn: 'Keluar',
    confirmExit: 'Keluar dari sesi kuis ini?',
    cancel: 'Batal',
    correctTag: 'Jawaban Benar · MasyaAllah!',
    wrongTag: 'Belum Tepat · Mari Pelajari',
    sourceLabel: 'Rujukan',
    resultTitle: 'Ringkasan Hasil Kuis',
    pointsEarned: 'Poin Berkah Diraih',
    bestStreakSession: 'Beruntun Terbaik',
    newBadgesTitle: 'Lencana Baru Berhasil Dibuka!',
    reviewTitle: 'Pembahasan Jawaban',
    reviewAll: 'Semua',
    reviewWrong: 'Perlu Diulang',
    retryBtn: 'Ulangi Kuis',
    retryWrongBtn: 'Latih Soal yang Salah',
    backToLobby: 'Pilih Kategori Lain',
    unlockedLabel: 'Terbuka',
    lockedLabel: 'Terkunci',
    noHistory: 'Belum ada riwayat kuis. Mulai sesi pertama Anda untuk mencatat progres belajar!',
    clearHistory: 'Hapus Riwayat',
    confirmClear: 'Hapus seluruh riwayat skor?',
    keyboardHint: 'Tips: tekan tombol 1–4 untuk memilih jawaban, Enter untuk lanjut.',
    gradeMumtaz: 'Mumtaz · Istimewa!',
    gradeJayyidJiddan: 'Jayyid Jiddan · Sangat Baik!',
    gradeJayyid: 'Jayyid · Baik!',
    gradeKeepGoing: 'Terus Semangat Belajar!',
    learnMoreSholat: 'Ingin mengulang materi sholat? Buka Tuntunan Sholat Lengkap',
    noQuestionsNotice: 'Tidak ada soal pada kombinasi filter ini. Coba pilih tingkat "Semua".',
  },
  en: {
    badgeLabel: 'Self Assessment · Beginner Friendly',
    title: 'Foundations of Islam & Fiqh Quiz',
    subtitle:
      'Test your knowledge of creed, pillars, purification, prayer, fasting/charity, and daily manners with clear explanations and badges.',
    statSessions: 'Sessions Done',
    statAccuracy: 'Total Accuracy',
    statStreak: 'Best Streak',
    statBadges: 'Badges Unlocked',
    tabCategories: 'Categories & Start',
    tabBadges: 'Achievement Badges',
    tabHistory: 'Score History',
    mixedTitle: 'Mixed All Topics',
    mixedDesc: 'A balanced quiz pulling from all 6 foundational categories.',
    difficultyLabel: 'Difficulty',
    diffAll: 'All',
    diffBeginner: 'Beginner',
    diffMedium: 'Intermediate',
    lengthLabel: 'Questions',
    lengthAll: 'All',
    startBtn: 'Start Quiz',
    questionsUnit: 'Questions',
    bestLabel: 'Best Score',
    notTried: 'Not attempted yet',
    questionCounter: 'Question',
    scoreLabel: 'Score',
    streakLabel: 'Streak',
    nextBtn: 'Next Question',
    finishBtn: 'See Results & Badges',
    exitBtn: 'Exit',
    confirmExit: 'Exit this quiz session?',
    cancel: 'Cancel',
    correctTag: 'Correct Answer · MashaAllah!',
    wrongTag: 'Not Quite · Learn Together',
    sourceLabel: 'Source',
    resultTitle: 'Quiz Results Summary',
    pointsEarned: 'Blessing Points Earned',
    bestStreakSession: 'Best Streak',
    newBadgesTitle: 'New Badges Unlocked!',
    reviewTitle: 'Answer Review',
    reviewAll: 'All',
    reviewWrong: 'To Review',
    retryBtn: 'Retry Quiz',
    retryWrongBtn: 'Practice Missed Questions',
    backToLobby: 'Choose Another Topic',
    unlockedLabel: 'Unlocked',
    lockedLabel: 'Locked',
    noHistory: 'No quiz history yet. Complete your first quiz to start tracking progress!',
    clearHistory: 'Clear History',
    confirmClear: 'Clear all score history?',
    keyboardHint: 'Tip: press keys 1–4 to pick an answer, Enter to continue.',
    gradeMumtaz: 'Mumtaz · Outstanding!',
    gradeJayyidJiddan: 'Jayyid Jiddan · Great Job!',
    gradeJayyid: 'Jayyid · Good Work!',
    gradeKeepGoing: 'Keep Learning Step by Step!',
    learnMoreSholat: 'Want to review prayer steps? Open Complete Prayer Guide',
    noQuestionsNotice: 'No questions match this filter. Try switching difficulty to "All".',
  },
  ar: {
    badgeLabel: 'تقييم ذاتي · مناسب للمهتدين الجدد',
    title: 'اختبار أساسيات الإسلام والفقه اليومي',
    subtitle:
      'اختبر فهمك في العقيدة وأركان الإسلام والطهارة والصلاة والصيام والآداب مع شرح مبسط وشارات تشجيعية.',
    statSessions: 'الجلسات المكتملة',
    statAccuracy: 'الدقة الكلية',
    statStreak: 'أفضل سلسلة',
    statBadges: 'الشارات المفتوحة',
    tabCategories: 'الفئات والبدء',
    tabBadges: 'شارات التقدير',
    tabHistory: 'سجل النتائج',
    mixedTitle: 'اختبار شامل لكل المواد',
    mixedDesc: 'مراجعة متكاملة تشمل جميع الفئات الست الأساسية.',
    difficultyLabel: 'المستوى',
    diffAll: 'الكل',
    diffBeginner: 'مبتدئ',
    diffMedium: 'متوسط',
    lengthLabel: 'عدد الأسئلة',
    lengthAll: 'الكل',
    startBtn: 'ابدأ الاختبار',
    questionsUnit: 'أسئلة',
    bestLabel: 'أعلى نتيجة',
    notTried: 'لم يُجرَّب بعد',
    questionCounter: 'السؤال',
    scoreLabel: 'النقاط',
    streakLabel: 'التتالي',
    nextBtn: 'السؤال التالي',
    finishBtn: 'عرض النتيجة والشارات',
    exitBtn: 'خروج',
    confirmExit: 'هل تريد إنهاء هذه الجلسة؟',
    cancel: 'إلغاء',
    correctTag: 'إجابة صحيحة · ما شاء الله!',
    wrongTag: 'إجابة غير دقيقة · لنتعلم معاً',
    sourceLabel: 'المرجع',
    resultTitle: 'ملخص نتيجة الاختبار',
    pointsEarned: 'نقاط البركة المكتسبة',
    bestStreakSession: 'أفضل تتابع صحيح',
    newBadgesTitle: 'تهانينا! شارات جديدة مفتوحة',
    reviewTitle: 'مراجعة الإجابات',
    reviewAll: 'الكل',
    reviewWrong: 'للمراجعة',
    retryBtn: 'إعادة الاختبار',
    retryWrongBtn: 'تدريب على الأخطاء',
    backToLobby: 'اختيار فئة أخرى',
    unlockedLabel: 'مفتوحة',
    lockedLabel: 'مقفلة',
    noHistory: 'لا يوجد سجل اختبارات بعد. ابدأ أول جلسة لتتبع تقدمك!',
    clearHistory: 'مسح السجل',
    confirmClear: 'مسح كل سجل النتائج؟',
    keyboardHint: 'معلومة: يمكنك استخدام الأزرار 1–4 للاختيار وEnter للمتابعة.',
    gradeMumtaz: 'ممتاز · أداء رائع!',
    gradeJayyidJiddan: 'جيد جداً!',
    gradeJayyid: 'جيد!',
    gradeKeepGoing: 'واصل التعلّم بثبات!',
    learnMoreSholat: 'ترغب بمراجعة خطوات الصلاة؟ افتح صفة الصلاة الكاملة',
    noQuestionsNotice: 'لا توجد أسئلة مطابقة لهذا التصفية، جرّب اختيار "الكل".',
  },
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const ACCENT_CLASSES: Record<
  'emerald' | 'teal' | 'sky' | 'indigo' | 'amber' | 'rose',
  { iconBg: string; borderHover: string; barHex: string }
> = {
  emerald: {
    iconBg: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400',
    borderHover: 'hover:border-emerald-500',
    barHex: '#10b981',
  },
  teal: {
    iconBg: 'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400',
    borderHover: 'hover:border-teal-500',
    barHex: '#14b8a6',
  },
  sky: {
    iconBg: 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-400',
    borderHover: 'hover:border-sky-500',
    barHex: '#0ea5e9',
  },
  indigo: {
    iconBg: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400',
    borderHover: 'hover:border-indigo-500',
    barHex: '#6366f1',
  },
  amber: {
    iconBg: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400',
    borderHover: 'hover:border-amber-500',
    barHex: '#f59e0b',
  },
  rose: {
    iconBg: 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400',
    borderHover: 'hover:border-rose-500',
    barHex: '#f43f5e',
  },
};

const CategoryIcon: React.FC<{ id: QuizCategoryId; className?: string }> = ({ id, className }) => {
  switch (id) {
    case 'akidah':
      return <ShieldCheck className={className} />;
    case 'rukun_islam':
      return <Star className={className} />;
    case 'thaharah':
      return <Droplets className={className} />;
    case 'sholat':
      return <BookOpen className={className} />;
    case 'puasa_zakat':
      return <Sparkles className={className} />;
    case 'adab_mualaf':
      return <HeartHandshake className={className} />;
  }
};

const BadgeIcon: React.FC<{ icon: QuizBadge['icon']; className?: string }> = ({
  icon,
  className,
}) => {
  switch (icon) {
    case 'trophy':
      return <Trophy className={className} />;
    case 'star':
      return <Star className={className} />;
    case 'droplets':
      return <Droplets className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'crown':
      return <Crown className={className} />;
  }
};

const SvgProgressBar: React.FC<{ value: number; color?: string; trackClass?: string }> = ({
  value,
  color = '#10b981',
  trackClass = 'bg-slate-200 dark:bg-slate-800',
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full h-2 rounded-full overflow-hidden ${trackClass}`}>
      <svg
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
        className="w-full h-full block"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <rect x="0" y="0" width={clamped} height="8" rx="4" fill={color} />
      </svg>
    </div>
  );
};

const ScoreRing: React.FC<{ accuracy: number }> = ({ accuracy }) => {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, accuracy)) / 100) * circumference;
  const ringColor = accuracy >= 80 ? '#10b981' : accuracy >= 60 ? '#f59e0b' : '#0ea5e9';

  return (
    <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="10"
          className="stroke-slate-200 dark:stroke-slate-800"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          stroke={ringColor}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-black font-mono text-slate-900 dark:text-white">
          {accuracy}%
        </span>
      </div>
    </div>
  );
};

export const KuisInteraktif: React.FC<KuisInteraktifProps> = ({
  lang,
  onRewardPoints,
  onNavigate,
}) => {
  const c = UI_COPY[lang] || UI_COPY.id;
  const isRtl = lang === 'ar';

  const [quizState, setQuizState] = useState<QuizPersistedState>(() =>
    loadStoredData<QuizPersistedState>(STORAGE_KEYS.QUIZ_STATE, DEFAULT_QUIZ_STATE)
  );

  const [subView, setSubView] = useState<SubView>('browse');
  const [stage, setStage] = useState<QuizStage>('lobby');

  // Lobby config
  const [selectedDifficulty, setSelectedDifficulty] = useState<QuizDifficulty | 'all'>('all');
  const [selectedLength, setSelectedLength] = useState<number>(6); // 0 = all
  const [filterNotice, setFilterNotice] = useState<string | null>(null);

  // Active quiz session state
  const [sessionCategory, setSessionCategory] = useState<QuizCategoryId | 'all'>('all');
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [liveStreak, setLiveStreak] = useState(0);
  const [bestSessionStreak, setBestSessionStreak] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);

  // Result state
  const [lastRecord, setLastRecord] = useState<QuizSessionRecord | null>(null);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<QuizBadge[]>([]);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  // History clear confirm
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  useEffect(() => {
    saveStoredData(STORAGE_KEYS.QUIZ_STATE, quizState);
  }, [quizState]);

  const totalAccuracy = useMemo(() => {
    if (quizState.totalAnswered === 0) return 0;
    return Math.round((quizState.totalCorrect / quizState.totalAnswered) * 100);
  }, [quizState.totalCorrect, quizState.totalAnswered]);

  const unlockedBadgeCount = Object.keys(quizState.unlockedBadges).length;

  const startQuiz = (categoryId: QuizCategoryId | 'all', customPool?: QuizQuestion[]) => {
    setFilterNotice(null);
    let pool = customPool
      ? customPool
      : quizQuestions.filter((q) => {
          const matchCat = categoryId === 'all' || q.category === categoryId;
          const matchDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
          return matchCat && matchDiff;
        });

    if (pool.length === 0) {
      setFilterNotice(c.noQuestionsNotice);
      return;
    }

    const shuffled = shuffleArray(pool);
    const limited =
      customPool || selectedLength === 0
        ? shuffled
        : shuffled.slice(0, Math.min(selectedLength, shuffled.length));

    setSessionCategory(categoryId);
    setSessionQuestions(limited);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setLiveStreak(0);
    setBestSessionStreak(0);
    setConfirmExit(false);
    setNewlyUnlockedBadges([]);
    setReviewFilter('all');
    setStage('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (selectedOption !== null) return;
      const currentQ = sessionQuestions[currentIdx];
      if (!currentQ) return;

      const isCorrect = optionIdx === currentQ.correctIndex;
      setSelectedOption(optionIdx);
      setAnswers((prev) => [...prev, { question: currentQ, selectedIndex: optionIdx, isCorrect }]);

      if (isCorrect) {
        const nextStreak = liveStreak + 1;
        setLiveStreak(nextStreak);
        if (nextStreak > bestSessionStreak) {
          setBestSessionStreak(nextStreak);
        }
      } else {
        setLiveStreak(0);
      }
    },
    [selectedOption, sessionQuestions, currentIdx, liveStreak, bestSessionStreak]
  );

  const finalizeSession = useCallback(
    (finalAnswers: AnswerRecord[]) => {
      const total = finalAnswers.length;
      const score = finalAnswers.filter((a) => a.isCorrect).length;
      const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

      // Recompute best streak cleanly from finalAnswers
      let streakRun = 0;
      let sessionPeakStreak = 0;
      const perCatCorrect: Partial<Record<QuizCategoryId, number>> = {};
      const perCatTotal: Partial<Record<QuizCategoryId, number>> = {};

      for (const a of finalAnswers) {
        const cat = a.question.category;
        perCatTotal[cat] = (perCatTotal[cat] || 0) + 1;
        if (a.isCorrect) {
          streakRun += 1;
          if (streakRun > sessionPeakStreak) sessionPeakStreak = streakRun;
          perCatCorrect[cat] = (perCatCorrect[cat] || 0) + 1;
        } else {
          streakRun = 0;
        }
      }

      const nextBestStreakEver = Math.max(quizState.bestStreakEver, sessionPeakStreak);
      const nextBestCat: Partial<Record<QuizCategoryId, number>> = {
        ...quizState.bestCategoryAccuracy,
      };
      (Object.keys(perCatTotal) as QuizCategoryId[]).forEach((cat) => {
        const catTotal = perCatTotal[cat] || 0;
        const catCorrect = perCatCorrect[cat] || 0;
        // Update best category score when answered at least 3 questions in that category, or single-category session
        if (sessionCategory === cat || catTotal >= 3) {
          const catAcc = Math.round((catCorrect / catTotal) * 100);
          if (catAcc > (nextBestCat[cat] ?? -1)) {
            nextBestCat[cat] = catAcc;
          }
        }
      });

      const nextSessions = quizState.totalSessions + 1;
      const nextTotalCorrect = quizState.totalCorrect + score;
      const nextTotalAnswered = quizState.totalAnswered + total;

      // Evaluate badge unlocks
      const todayIso = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      const nextUnlocked = { ...quizState.unlockedBadges };
      const freshBadges: QuizBadge[] = [];

      const tryUnlock = (badgeId: string, condition: boolean) => {
        if (condition && !nextUnlocked[badgeId]) {
          nextUnlocked[badgeId] = todayIso;
          const badgeObj = quizBadges.find((b) => b.id === badgeId);
          if (badgeObj) freshBadges.push(badgeObj);
        }
      };

      tryUnlock('langkah_pertama', nextSessions >= 1);
      tryUnlock('skor_sempurna', accuracy === 100 && total >= 5);
      tryUnlock('pondasi_tauhid', (nextBestCat.akidah ?? 0) >= 80);
      tryUnlock('ahli_thaharah', (nextBestCat.thaharah ?? 0) >= 80);
      tryUnlock('penjaga_sholat', (nextBestCat.sholat ?? 0) >= 80);
      tryUnlock('streak_cerdas', nextBestStreakEver >= 8);
      tryUnlock('penuntut_gigih', nextSessions >= 5);
      tryUnlock(
        'sarjana_mualaf',
        quizCategories.every((cat) => (nextBestCat[cat.id] ?? 0) >= 75)
      );

      const basePoints = score * 10;
      const perfectBonus = accuracy === 100 && total >= 5 ? 25 : 0;
      const badgeBonus = freshBadges.length * 30;
      const pointsEarned = basePoints + perfectBonus + badgeBonus;

      const record: QuizSessionRecord = {
        id: `quiz-${Date.now()}`,
        categoryId: sessionCategory,
        difficulty: selectedDifficulty,
        score,
        total,
        accuracy,
        pointsEarned,
        bestStreak: sessionPeakStreak,
        completedAt: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setQuizState({
        totalSessions: nextSessions,
        totalCorrect: nextTotalCorrect,
        totalAnswered: nextTotalAnswered,
        bestStreakEver: nextBestStreakEver,
        bestCategoryAccuracy: nextBestCat,
        unlockedBadges: nextUnlocked,
        history: [record, ...quizState.history].slice(0, 30),
      });

      setLastRecord(record);
      setNewlyUnlockedBadges(freshBadges);
      setStage('result');

      if (pointsEarned > 0 && onRewardPoints) {
        const badgeText =
          freshBadges.length > 0 ? ` + ${freshBadges.length} Lencana Baru` : '';
        onRewardPoints(pointsEarned, `Kuis Dasar Islam (${accuracy}%)${badgeText}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [quizState, sessionCategory, selectedDifficulty, onRewardPoints]
  );

  const handleNext = useCallback(() => {
    if (selectedOption === null) return;
    if (currentIdx + 1 >= sessionQuestions.length) {
      finalizeSession(answers);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  }, [selectedOption, currentIdx, sessionQuestions.length, finalizeSession, answers]);

  // Keyboard shortcuts during quiz session
  useEffect(() => {
    if (stage !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4'].includes(e.key) && selectedOption === null) {
        const idx = Number(e.key) - 1;
        handleSelectOption(idx);
      } else if (e.key === 'Enter' && selectedOption !== null) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, selectedOption, handleSelectOption, handleNext]);

  const currentQuestion = sessionQuestions[currentIdx];

  const getGradeText = (acc: number) => {
    if (acc >= 90) return c.gradeMumtaz;
    if (acc >= 75) return c.gradeJayyidJiddan;
    if (acc >= 60) return c.gradeJayyid;
    return c.gradeKeepGoing;
  };

  // ==================== STAGE: ACTIVE QUIZ ====================
  if (stage === 'playing' && currentQuestion) {
    const progressPct = Math.round(
      ((currentIdx + (selectedOption !== null ? 1 : 0)) / sessionQuestions.length) * 100
    );
    const liveScore = answers.filter((a) => a.isCorrect).length;
    const catMeta = getQuizCategoryMeta(currentQuestion.category);
    const opts = currentQuestion.options[lang] || currentQuestion.options.id;
    const optionLetters = ['A', 'B', 'C', 'D'];

    return (
      <div dir={isRtl ? 'rtl' : 'ltr'} className="max-w-3xl mx-auto space-y-5 animate-fadeIn">
        {/* Session Header */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                {catMeta?.title[lang]}
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {currentQuestion.difficulty === 'pemula' ? c.diffBeginner : c.diffMedium}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="text-emerald-700 dark:text-emerald-400">
                {c.scoreLabel}: <span className="font-mono">{liveScore}</span>
              </span>
              {liveStreak >= 2 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 font-mono">
                  <Flame className="w-3.5 h-3.5" />x{liveStreak}
                </span>
              )}
              {!confirmExit ? (
                <button
                  type="button"
                  onClick={() => setConfirmExit(true)}
                  className="text-slate-400 hover:text-rose-600 transition cursor-pointer"
                >
                  {c.exitBtn}
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-800 text-[11px]">
                  <span className="text-rose-700 dark:text-rose-300 font-semibold">
                    {c.confirmExit}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStage('lobby')}
                    className="font-black text-rose-700 dark:text-rose-300 underline cursor-pointer"
                  >
                    Ya
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmExit(false)}
                    className="text-slate-500 cursor-pointer"
                  >
                    {c.cancel}
                  </button>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-slate-500 shrink-0">
              {c.questionCounter} {currentIdx + 1}/{sessionQuestions.length}
            </span>
            <SvgProgressBar value={progressPct} color="#10b981" />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-relaxed">
            {currentQuestion.question[lang]}
          </h2>

          <div className="space-y-3">
            {opts.map((optText, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              const revealed = selectedOption !== null;

              let btnStyle =
                'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30';
              if (revealed) {
                if (isCorrect) {
                  btnStyle =
                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  btnStyle =
                    'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200';
                } else {
                  btnStyle =
                    'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200/70 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={revealed}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                      revealed && isCorrect
                        ? 'bg-emerald-600 text-white'
                        : revealed && isSelected && !isCorrect
                        ? 'bg-rose-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {optionLetters[idx]}
                  </span>
                  <span className="flex-1 text-sm font-semibold leading-relaxed pt-0.5">
                    {optText}
                  </span>
                  {revealed && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {revealed && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {selectedOption !== null && (
            <div
              className={`rounded-2xl p-5 border space-y-2.5 animate-fadeIn ${
                selectedOption === currentQuestion.correctIndex
                  ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-700'
                  : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700'
              }`}
            >
              <p
                className={`text-sm font-black flex items-center gap-2 ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'text-emerald-800 dark:text-emerald-300'
                    : 'text-amber-800 dark:text-amber-300'
                }`}
              >
                {selectedOption === currentQuestion.correctIndex ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>
                  {selectedOption === currentQuestion.correctIndex ? c.correctTag : c.wrongTag}
                </span>
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentQuestion.explanation[lang]}
              </p>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {c.sourceLabel}: {currentQuestion.source}
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
                >
                  <span>
                    {currentIdx + 1 >= sessionQuestions.length ? c.finishBtn : c.nextBtn}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {selectedOption === null && (
            <p className="text-[11px] text-slate-400 text-center">{c.keyboardHint}</p>
          )}
        </div>
      </div>
    );
  }

  // ==================== STAGE: RESULT ====================
  if (stage === 'result' && lastRecord) {
    const wrongAnswers = answers.filter((a) => !a.isCorrect);
    const filteredReview = reviewFilter === 'wrong' ? wrongAnswers : answers;

    return (
      <div dir={isRtl ? 'rtl' : 'ltr'} className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
        {/* Main Result Summary Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-lg text-center space-y-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              <Trophy className="w-3.5 h-3.5" />
              {c.resultTitle}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {getGradeText(lastRecord.accuracy)}
            </h2>
          </div>

          <ScoreRing accuracy={lastRecord.accuracy} />

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <p className="text-lg font-black font-mono text-slate-900 dark:text-white">
                {lastRecord.score}/{lastRecord.total}
              </p>
              <p className="text-[11px] text-slate-500">{c.scoreLabel}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <p className="text-lg font-black font-mono text-emerald-700 dark:text-emerald-400">
                +{lastRecord.pointsEarned}
              </p>
              <p className="text-[11px] text-emerald-700/80 dark:text-emerald-300/80">
                {c.pointsEarned}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
              <p className="text-lg font-black font-mono text-amber-700 dark:text-amber-400">
                {lastRecord.bestStreak}x
              </p>
              <p className="text-[11px] text-amber-700/80 dark:text-amber-300/80">
                {c.bestStreakSession}
              </p>
            </div>
          </div>

          {/* Newly Unlocked Badges Celebration */}
          {newlyUnlockedBadges.length > 0 && (
            <div className="rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 dark:from-amber-950/40 dark:via-slate-800 dark:to-emerald-950/40 border border-amber-300 dark:border-amber-700/70 p-5 space-y-3">
              <p className="text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center justify-center gap-1.5">
                <Award className="w-4 h-4" />
                {c.newBadgesTitle}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {newlyUnlockedBadges.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 shadow-xs"
                  >
                    <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                      <BadgeIcon icon={b.icon} className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-black text-slate-900 dark:text-white">
                        {b.title[lang]}
                      </p>
                      <p className="text-[10px] text-slate-500">+30 Poin Berkah</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startQuiz(sessionCategory)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{c.retryBtn}</span>
            </button>
            {wrongAnswers.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  startQuiz(
                    sessionCategory,
                    wrongAnswers.map((a) => a.question)
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
              >
                <Target className="w-4 h-4" />
                <span>
                  {c.retryWrongBtn} ({wrongAnswers.length})
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setStage('lobby');
                setSubView('browse');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{c.backToLobby}</span>
            </button>
          </div>
        </div>

        {/* Answer Review List */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              {c.reviewTitle}
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition ${
                  reviewFilter === 'all'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {c.reviewAll} ({answers.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition ${
                  reviewFilter === 'wrong'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {c.reviewWrong} ({wrongAnswers.length})
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {filteredReview.map((rec, i) => {
              const opts = rec.question.options[lang] || rec.question.options.id;
              return (
                <div
                  key={`${rec.question.id}-${i}`}
                  className={`p-4 rounded-2xl border space-y-2 ${
                    rec.isCorrect
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60'
                      : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/60'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {rec.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {rec.question.question[lang]}
                    </p>
                  </div>
                  <div className="text-xs pl-6 space-y-1">
                    {!rec.isCorrect && (
                      <p className="text-rose-700 dark:text-rose-300">
                        Jawaban Anda: <span className="font-semibold">{opts[rec.selectedIndex]}</span>
                      </p>
                    )}
                    <p className="text-emerald-800 dark:text-emerald-300">
                      Jawaban Benar:{' '}
                      <span className="font-bold">{opts[rec.question.correctIndex]}</span>
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                      {rec.question.explanation[lang]}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {c.sourceLabel}: {rec.question.source}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==================== STAGE: LOBBY ====================
  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="space-y-6 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950 text-white p-6 sm:p-8 shadow-xl border border-emerald-700/40">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 text-xs font-semibold border border-amber-300/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              {c.badgeLabel}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
              <GraduationCap className="w-7 h-7 text-emerald-300 shrink-0" />
              <span>{c.title}</span>
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {c.subtitle}
            </p>
          </div>

          {/* 4 Compact Stats */}
          <div className="grid grid-cols-2 gap-2.5 shrink-0 min-w-[260px]">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-3">
              <p className="text-lg font-black font-mono text-white">{quizState.totalSessions}</p>
              <p className="text-[11px] text-emerald-200/80">{c.statSessions}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-3">
              <p className="text-lg font-black font-mono text-emerald-300">{totalAccuracy}%</p>
              <p className="text-[11px] text-emerald-200/80">{c.statAccuracy}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-3">
              <p className="text-lg font-black font-mono text-amber-300">
                {quizState.bestStreakEver}x
              </p>
              <p className="text-[11px] text-emerald-200/80">{c.statStreak}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-3">
              <p className="text-lg font-black font-mono text-sky-300">
                {unlockedBadgeCount}/{quizBadges.length}
              </p>
              <p className="text-[11px] text-emerald-200/80">{c.statBadges}</p>
            </div>
          </div>
        </div>
        <div className="absolute right-4 -bottom-8 opacity-10 pointer-events-none">
          <Trophy className="w-56 h-56 text-amber-200" />
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'browse' as SubView, label: c.tabCategories, icon: GraduationCap },
          { id: 'badges' as SubView, label: `${c.tabBadges} (${unlockedBadgeCount}/${quizBadges.length})`, icon: Trophy },
          { id: 'history' as SubView, label: `${c.tabHistory} (${quizState.history.length})`, icon: History },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubView(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition shrink-0 cursor-pointer border ${
                active
                  ? 'bg-emerald-800 text-white border-emerald-700 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUB-VIEW: BROWSE CATEGORIES */}
      {subView === 'browse' && (
        <div className="space-y-6">
          {/* Quiz Configuration Strip */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-1">{c.difficultyLabel}:</span>
              {(
                [
                  { id: 'all', label: c.diffAll },
                  { id: 'pemula', label: c.diffBeginner },
                  { id: 'menengah', label: c.diffMedium },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setFilterNotice(null);
                    setSelectedDifficulty(d.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    selectedDifficulty === d.id
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-1">{c.lengthLabel}:</span>
              {[
                { val: 5, label: '5' },
                { val: 6, label: '6' },
                { val: 10, label: '10' },
                { val: 0, label: c.lengthAll },
              ].map((len) => (
                <button
                  key={len.val}
                  type="button"
                  onClick={() => {
                    setFilterNotice(null);
                    setSelectedLength(len.val);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    selectedLength === len.val
                      ? 'bg-slate-900 dark:bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {len.label}
                </button>
              ))}
            </div>
          </div>

          {filterNotice && (
            <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs font-semibold px-4 py-3">
              {filterNotice}
            </div>
          )}

          {/* Mixed All Topics Featured Banner */}
          <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 text-white rounded-3xl p-6 shadow-md border border-emerald-600/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <Shuffle className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h2 className="text-lg font-black">{c.mixedTitle}</h2>
                <p className="text-xs sm:text-sm text-emerald-100/90 mt-0.5">{c.mixedDesc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startQuiz('all')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black shadow-md transition whitespace-nowrap self-start sm:self-center cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{c.startBtn}</span>
            </button>
          </div>

          {/* 6 Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizCategories.map((cat) => {
              const accent = ACCENT_CLASSES[cat.accent];
              const available = quizQuestions.filter(
                (q) =>
                  q.category === cat.id &&
                  (selectedDifficulty === 'all' || q.difficulty === selectedDifficulty)
              ).length;
              const bestAcc = quizState.bestCategoryAccuracy[cat.id];
              return (
                <div
                  key={cat.id}
                  className={`bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm ${accent.borderHover} transition flex flex-col justify-between gap-4`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${accent.iconBg}`}
                      >
                        <CategoryIcon id={cat.id} className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {available} {c.questionsUnit}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-black text-slate-900 dark:text-white">
                        {cat.title[lang]}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                        {cat.description[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">{c.bestLabel}</span>
                        <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                          {bestAcc !== undefined ? `${bestAcc}%` : c.notTried}
                        </span>
                      </div>
                      <SvgProgressBar value={bestAcc ?? 0} color={accent.barHex} />
                    </div>

                    <button
                      type="button"
                      disabled={available === 0}
                      onClick={() => startQuiz(cat.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-bold transition cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{c.startBtn}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-VIEW: BADGES */}
      {subView === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quizBadges.map((badge) => {
            const unlockedDate = quizState.unlockedBadges[badge.id];
            const isUnlocked = Boolean(unlockedDate);
            const accent = ACCENT_CLASSES[badge.color];

            return (
              <div
                key={badge.id}
                className={`rounded-3xl p-5 border transition space-y-3 flex flex-col justify-between ${
                  isUnlocked
                    ? 'bg-white dark:bg-slate-900 border-amber-300 dark:border-amber-700/70 shadow-md'
                    : 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-75'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isUnlocked
                          ? accent.iconBg
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                      }`}
                    >
                      {isUnlocked ? (
                        <BadgeIcon icon={badge.icon} className="w-6 h-6" />
                      ) : (
                        <Lock className="w-5 h-5" />
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        isUnlocked
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isUnlocked ? c.unlockedLabel : c.lockedLabel}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      {badge.title[lang]}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                      {badge.description[lang]}
                    </p>
                  </div>
                </div>
                {isUnlocked && (
                  <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                    {unlockedDate}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* SUB-VIEW: HISTORY */}
      {subView === 'history' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-5 h-5 text-emerald-600" />
              {c.tabHistory}
            </h2>
            {quizState.history.length > 0 &&
              (!confirmClearHistory ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearHistory(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{c.clearHistory}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-3 py-1.5 rounded-xl">
                  <span className="text-rose-700 dark:text-rose-300 font-semibold">
                    {c.confirmClear}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizState((prev) => ({ ...prev, history: [] }));
                      setConfirmClearHistory(false);
                    }}
                    className="font-black text-rose-700 dark:text-rose-300 underline cursor-pointer"
                  >
                    Ya
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearHistory(false)}
                    className="text-slate-500 cursor-pointer"
                  >
                    {c.cancel}
                  </button>
                </div>
              ))}
          </div>

          {quizState.history.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <GraduationCap className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto" />
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">{c.noHistory}</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {quizState.history.map((item) => {
                const catName =
                  item.categoryId === 'all'
                    ? c.mixedTitle
                    : getQuizCategoryMeta(item.categoryId)?.title[lang] || item.categoryId;
                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{catName}</p>
                      <p className="text-[11px] text-slate-500">{item.completedAt}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono font-bold">
                      <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                        {item.score}/{item.total}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-lg ${
                          item.accuracy >= 80
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : item.accuracy >= 60
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                            : 'bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300'
                        }`}
                      >
                        {item.accuracy}%
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-400">
                        +{item.pointsEarned} pts
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Shortcut to Tuntunan Sholat */}
      {onNavigate && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-emerald-200 dark:border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
              {c.learnMoreSholat}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('sholat')}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition whitespace-nowrap cursor-pointer"
          >
            Tuntunan Sholat
          </button>
        </div>
      )}
    </div>
  );
};
