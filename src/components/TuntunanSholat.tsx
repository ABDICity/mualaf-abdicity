import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Clock,
  ShieldCheck,
  Volume2,
  Square,
  Loader2,
  Sparkles,
  RotateCcw,
  HeartHandshake,
  AlertTriangle,
  ListChecks,
  Compass,
  Info,
} from 'lucide-react';
import { Language } from '../types';
import {
  wudhuSteps,
  pembatalWudhu,
  sholatSteps,
  sholatWajibList,
  syaratSahSholat,
  rukunSholat,
  pembatalSholat,
  taisirTips,
  dzikirSetelahSholat,
  SholatPostureKey,
} from '../data/tuntunanSholat';
import { loadStoredData, saveStoredData, STORAGE_KEYS } from '../utils/storage';

type SubTab = 'gerakan' | 'wudhu' | 'waktu' | 'rukun';

interface SholatProgressState {
  learnedSteps: string[];
  checkedWudhu: string[];
  rewardedDzikirDate?: string;
}

interface TuntunanSholatProps {
  lang: Language;
  onRewardPoints?: (points: number, reason: string) => void;
  onNavigate?: (tab: string) => void;
}

const DEFAULT_PROGRESS: SholatProgressState = {
  learnedSteps: [],
  checkedWudhu: [],
};

const UI_COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    subtitle: string;
    progressLabel: string;
    tabGerakan: string;
    tabWudhu: string;
    tabWaktu: string;
    tabRukun: string;
    latinToggle: string;
    artiToggle: string;
    taisirToggle: string;
    playArabic: string;
    playMeaning: string;
    stopAudio: string;
    loadingAudio: string;
    markLearned: string;
    learned: string;
    prev: string;
    next: string;
    sourceLabel: string;
    wajib: string;
    sunnah: string;
    wudhuProgress: string;
    resetWudhu: string;
    pembatalWudhuTitle: string;
    rakaatUnit: string;
    jahr: string;
    sirr: string;
    niatLabel: string;
    rakaatFlow: string;
    syaratTitle: string;
    rukunTitle: string;
    pembatalTitle: string;
    taisirTitle: string;
    dzikirTitle: string;
    dzikirSubtitle: string;
    tapHint: string;
    resetTasbih: string;
    tasbihDone: string;
    bookMentorCta: string;
    fallbackNotice: string;
    audioError: string;
  }
> = {
  id: {
    badge: 'Mode Taisir · Ramah Pemula',
    title: 'Tuntunan Sholat Lengkap',
    subtitle:
      'Panduan bertahap wudhu, 11 gerakan & bacaan sholat, niat 5 waktu, rukun, dan dzikir setelah sholat dengan audio pelafalan.',
    progressLabel: 'Gerakan Dipelajari',
    tabGerakan: 'Gerakan & Bacaan',
    tabWudhu: 'Panduan Wudhu',
    tabWaktu: 'Niat & Rakaat 5 Waktu',
    tabRukun: 'Syarat, Rukun & Dzikir',
    latinToggle: 'Latin',
    artiToggle: 'Arti',
    taisirToggle: 'Mode Pemula',
    playArabic: 'Putar Bacaan',
    playMeaning: 'Dengarkan Arti',
    stopAudio: 'Hentikan',
    loadingAudio: 'Menyiapkan Audio...',
    markLearned: 'Tandai Sudah Dipelajari',
    learned: 'Sudah Dipelajari',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
    sourceLabel: 'Sumber',
    wajib: 'Wajib',
    sunnah: 'Sunnah',
    wudhuProgress: 'Langkah Wudhu',
    resetWudhu: 'Reset Checklist',
    pembatalWudhuTitle: 'Hal-hal yang Membatalkan Wudhu',
    rakaatUnit: 'Rakaat',
    jahr: 'Jahr (Jelas)',
    sirr: 'Sirr (Pelan)',
    niatLabel: 'Lafal & Arti Niat',
    rakaatFlow: 'Susunan Bacaan per Rakaat',
    syaratTitle: 'Syarat Sah Sholat (5)',
    rukunTitle: 'Rukun Sholat (13)',
    pembatalTitle: 'Hal yang Membatalkan Sholat',
    taisirTitle: 'Prinsip Kemudahan (Taisir) untuk Mualaf',
    dzikirTitle: 'Tasbih Digital · Dzikir Sesudah Sholat',
    dzikirSubtitle: 'Ketuk area tasbih setiap selesai membaca dzikir di bawah ini.',
    tapHint: 'Ketuk untuk Menghitung',
    resetTasbih: 'Ulangi',
    tasbihDone: 'Selesai',
    bookMentorCta: 'Butuh praktik langsung? Pesan Pembimbing ke Rumah',
    fallbackNotice: 'Memutar suara pembacaan perangkat (cadangan).',
    audioError: 'Audio bacaan gagal diputar saat ini. Silakan coba lagi.',
  },
  en: {
    badge: 'Taisir Mode · Beginner Friendly',
    title: 'Complete Prayer Guide',
    subtitle:
      'Step-by-step guide covering wudhu, 11 prayer postures & recitations, 5 daily prayer intentions, pillars, and post-prayer dhikr with audio.',
    progressLabel: 'Steps Learned',
    tabGerakan: 'Movements & Readings',
    tabWudhu: 'Wudhu Guide',
    tabWaktu: '5 Daily Prayers',
    tabRukun: 'Pillars & Dhikr',
    latinToggle: 'Latin',
    artiToggle: 'Meaning',
    taisirToggle: 'Beginner Tips',
    playArabic: 'Play Arabic',
    playMeaning: 'Play Meaning',
    stopAudio: 'Stop',
    loadingAudio: 'Loading Audio...',
    markLearned: 'Mark as Learned',
    learned: 'Learned',
    prev: 'Previous',
    next: 'Next',
    sourceLabel: 'Source',
    wajib: 'Obligatory',
    sunnah: 'Sunnah',
    wudhuProgress: 'Wudhu Steps',
    resetWudhu: 'Reset Checklist',
    pembatalWudhuTitle: 'Things That Nullify Wudhu',
    rakaatUnit: 'Rakaat',
    jahr: 'Aloud (Jahr)',
    sirr: 'Quiet (Sirr)',
    niatLabel: 'Intention (Niyyah)',
    rakaatFlow: 'Breakdown per Rakaat',
    syaratTitle: 'Conditions of Valid Prayer (5)',
    rukunTitle: 'Pillars of Prayer (13)',
    pembatalTitle: 'Things That Invalidate Prayer',
    taisirTitle: 'Ease & Encouragement (Taisir) for New Muslims',
    dzikirTitle: 'Digital Tasbih · Post-Prayer Dhikr',
    dzikirSubtitle: 'Tap the counter button after each recitation.',
    tapHint: 'Tap to Count',
    resetTasbih: 'Reset',
    tasbihDone: 'Done',
    bookMentorCta: 'Want hands-on practice? Book a Home Mentor',
    fallbackNotice: 'Playing using device speech fallback.',
    audioError: 'Could not play recitation audio right now. Please try again.',
  },
  ar: {
    badge: 'منهج التيسير · مناسب للمبتدئين',
    title: 'صفة الصلاة الكاملة',
    subtitle:
      'دليل متدرج للوضوء، و11 ركناً وحركة مع الأذكار، ونيات الصلوات الخمس، والشروط والأركان وأذكار بعد الصلاة مع الصوت.',
    progressLabel: 'الخطوات المتقنة',
    tabGerakan: 'الحركات والأذكار',
    tabWudhu: 'صفة الوضوء',
    tabWaktu: 'الصلوات الخمس',
    tabRukun: 'الأركان والأذكار',
    latinToggle: 'النطق',
    artiToggle: 'المعنى',
    taisirToggle: 'نصائح المبتدئ',
    playArabic: 'استمع للنص',
    playMeaning: 'استمع للمعنى',
    stopAudio: 'إيقاف',
    loadingAudio: 'جارٍ التحميل...',
    markLearned: 'تحديد كمُتعلَّم',
    learned: 'تم التعلّم',
    prev: 'السابق',
    next: 'التالي',
    sourceLabel: 'المصدر',
    wajib: 'واجب',
    sunnah: 'سنة',
    wudhuProgress: 'خطوات الوضوء',
    resetWudhu: 'إعادة الضبط',
    pembatalWudhuTitle: 'نواقض الوضوء',
    rakaatUnit: 'ركعات',
    jahr: 'جهرية',
    sirr: 'سرية',
    niatLabel: 'النية',
    rakaatFlow: 'ترتيب القراءة في الركعات',
    syaratTitle: 'شروط صحة الصلاة (5)',
    rukunTitle: 'أركان الصلاة (13)',
    pembatalTitle: 'مبطلات الصلاة',
    taisirTitle: 'منهج التيسير للمسلم الجديد',
    dzikirTitle: 'المسبحة الرقمية · أذكار بعد الصلاة',
    dzikirSubtitle: 'اضغط على الدائرة بعد كل ذكر.',
    tapHint: 'اضغط للعدّ',
    resetTasbih: 'إعادة',
    tasbihDone: 'اكتمل',
    bookMentorCta: 'هل ترغب بتدريب عملي؟ اطلب معلماً للمنزل',
    fallbackNotice: 'تم التشغيل بصوت الجهاز كبديل.',
    audioError: 'تعذر تشغيل الصوت حالياً، يرجى المحاولة مجدداً.',
  },
};

/** Clean, respectful minimal geometric silhouette for each prayer posture (facing left toward Qibla). */
const PostureIllustration: React.FC<{ posture: SholatPostureKey }> = ({ posture }) => {
  const matLine = (
    <g>
      <rect x="20" y="138" width="160" height="6" rx="3" className="fill-emerald-600/30 dark:fill-emerald-400/25" />
      <path d="M24 138 L34 130 L34 138 Z" className="fill-emerald-600/40 dark:fill-emerald-400/35" />
    </g>
  );

  const figureClass = 'fill-emerald-800 dark:fill-emerald-300';
  const accentClass = 'stroke-emerald-800 dark:stroke-emerald-300';

  return (
    <div className="w-full max-w-[230px] aspect-[4/3] mx-auto rounded-2xl bg-gradient-to-b from-emerald-50 to-teal-50/60 dark:from-emerald-950/50 dark:to-slate-900/70 border border-emerald-200/70 dark:border-emerald-800/50 flex flex-col items-center justify-center p-3">
      <svg
        viewBox="0 0 200 155"
        className="w-full h-full"
        role="img"
        aria-label={`Ilustrasi posisi ${posture}`}
      >
        {/* Soft subtle Qibla indicator */}
        <path
          d="M28 24 L20 30 L28 36"
          fill="none"
          className="stroke-emerald-500/60 dark:stroke-emerald-400/50"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="21"
          y1="30"
          x2="44"
          y2="30"
          className="stroke-emerald-500/40 dark:stroke-emerald-400/35"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        {matLine}

        {posture === 'qiyam' && (
          <g>
            {/* Head */}
            <circle cx="102" cy="30" r="11" className={figureClass} />
            {/* Torso */}
            <rect x="95" y="44" width="14" height="48" rx="6" className={figureClass} />
            {/* Arms folded on chest */}
            <path
              d="M99 54 L87 68 L104 66"
              fill="none"
              className={accentClass}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Legs */}
            <line x1="102" y1="90" x2="102" y2="134" className={accentClass} strokeWidth="9" strokeLinecap="round" />
            {/* Feet */}
            <line x1="102" y1="135" x2="88" y2="135" className={accentClass} strokeWidth="6" strokeLinecap="round" />
          </g>
        )}

        {posture === 'takbir' && (
          <g>
            <circle cx="102" cy="32" r="11" className={figureClass} />
            <rect x="95" y="46" width="14" height="46" rx="6" className={figureClass} />
            {/* Raised arms */}
            <path
              d="M97 53 L83 45 L80 28"
              fill="none"
              className={accentClass}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="102" y1="90" x2="102" y2="134" className={accentClass} strokeWidth="9" strokeLinecap="round" />
            <line x1="102" y1="135" x2="88" y2="135" className={accentClass} strokeWidth="6" strokeLinecap="round" />
          </g>
        )}

        {posture === 'itidal' && (
          <g>
            <circle cx="102" cy="30" r="11" className={figureClass} />
            <rect x="95" y="44" width="14" height="48" rx="6" className={figureClass} />
            {/* Arms straight down / gently raised */}
            <path
              d="M100 50 L98 78"
              fill="none"
              className={accentClass}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <line x1="102" y1="90" x2="102" y2="134" className={accentClass} strokeWidth="9" strokeLinecap="round" />
            <line x1="102" y1="135" x2="88" y2="135" className={accentClass} strokeWidth="6" strokeLinecap="round" />
          </g>
        )}

        {posture === 'ruku' && (
          <g>
            {/* Straight horizontal back */}
            <line x1="120" y1="78" x2="72" y2="78" className={accentClass} strokeWidth="14" strokeLinecap="round" />
            {/* Head aligned with back */}
            <circle cx="56" cy="78" r="10.5" className={figureClass} />
            {/* Legs vertical */}
            <line x1="120" y1="80" x2="120" y2="134" className={accentClass} strokeWidth="10" strokeLinecap="round" />
            {/* Arms gripping knees */}
            <line x1="80" y1="82" x2="115" y2="105" className={accentClass} strokeWidth="6.5" strokeLinecap="round" />
            {/* Feet */}
            <line x1="120" y1="135" x2="106" y2="135" className={accentClass} strokeWidth="6" strokeLinecap="round" />
          </g>
        )}

        {posture === 'sujud' && (
          <g>
            {/* Lowered curved torso */}
            <path
              d="M134 108 Q112 86 76 122"
              fill="none"
              className={accentClass}
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Forehead touching mat */}
            <circle cx="64" cy="126" r="10" className={figureClass} />
            {/* Knees & lower legs */}
            <path
              d="M134 108 L138 134 L158 134"
              fill="none"
              className={accentClass}
              strokeWidth="9.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Hands resting flat ahead of knees */}
            <path
              d="M90 112 L84 134 L72 134"
              fill="none"
              className={accentClass}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {(posture === 'duduk' || posture === 'tasyahhud') && (
          <g>
            {/* Head */}
            <circle cx="118" cy="64" r="10.5" className={figureClass} />
            {/* Upright torso */}
            <line x1="118" y1="78" x2="118" y2="118" className={accentClass} strokeWidth="13" strokeLinecap="round" />
            {/* Folded legs seated on mat */}
            <path
              d="M118 118 L82 126 L132 133"
              fill="none"
              className={accentClass}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Arms resting on thigh */}
            <path
              d="M114 86 L98 108 L82 108"
              fill="none"
              className={accentClass}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Raised index finger hint for tasyahhud */}
            {posture === 'tasyahhud' && (
              <line
                x1="80"
                y1="108"
                x2="74"
                y2="99"
                className="stroke-amber-500 dark:stroke-amber-400"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {posture === 'salam' && (
          <g>
            {/* Head turning slightly */}
            <circle cx="116" cy="64" r="10.5" className={figureClass} />
            {/* Subtle directional wave arcs */}
            <path
              d="M96 60 Q92 64 96 68"
              fill="none"
              className="stroke-amber-500 dark:stroke-amber-400"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M136 60 Q140 64 136 68"
              fill="none"
              className="stroke-amber-500 dark:stroke-amber-400"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Upright torso */}
            <line x1="116" y1="78" x2="116" y2="118" className={accentClass} strokeWidth="13" strokeLinecap="round" />
            {/* Folded legs seated */}
            <path
              d="M116 118 L82 126 L132 133"
              fill="none"
              className={accentClass}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Arms resting */}
            <path
              d="M112 86 L97 108 L82 108"
              fill="none"
              className={accentClass}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
};

export const TuntunanSholat: React.FC<TuntunanSholatProps> = ({
  lang,
  onRewardPoints,
  onNavigate,
}) => {
  const c = UI_COPY[lang] || UI_COPY.id;
  const isRtl = lang === 'ar';

  const [activeSubTab, setActiveSubTab] = useState<SubTab>('gerakan');
  const [selectedStepIdx, setSelectedStepIdx] = useState<number>(0);
  const [selectedPrayerId, setSelectedPrayerId] = useState<
    'subuh' | 'dzuhur' | 'ashar' | 'maghrib' | 'isya'
  >('subuh');

  const [showLatin, setShowLatin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [showTaisir, setShowTaisir] = useState(true);

  const [progress, setProgress] = useState<SholatProgressState>(() =>
    loadStoredData<SholatProgressState>(STORAGE_KEYS.SHOLAT_PROGRESS, DEFAULT_PROGRESS)
  );

  // Digital Tasbih state
  const [dzikirIdx, setDzikirIdx] = useState(0);
  const [dzikirCounts, setDzikirCounts] = useState<Record<string, number>>({});

  // Audio playback state
  const [audioLoadingKey, setAudioLoadingKey] = useState<string | null>(null);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    saveStoredData(STORAGE_KEYS.SHOLAT_PROGRESS, progress);
  }, [progress]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingKey(null);
    setAudioLoadingKey(null);
  };

  const playBrowserFallback = (text: string, mode: 'arabic' | 'translation', key: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioError(c.audioError);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang =
      mode === 'arabic'
        ? 'ar-SA'
        : lang === 'en'
        ? 'en-US'
        : lang === 'ar'
        ? 'ar-SA'
        : 'id-ID';
    utter.rate = mode === 'arabic' ? 0.85 : 0.95;
    utter.onend = () => setPlayingKey(null);
    utter.onerror = () => {
      setPlayingKey(null);
      setAudioError(c.audioError);
    };
    setAudioNotice(c.fallbackNotice);
    setPlayingKey(key);
    window.speechSynthesis.speak(utter);
  };

  const handlePlayAudio = async (
    doaId: string,
    text: string,
    mode: 'arabic' | 'translation'
  ) => {
    const key = `${doaId}:${mode}:${mode === 'arabic' ? 'ar' : lang}`;
    setAudioError(null);
    setAudioNotice(null);

    if (playingKey === key) {
      stopAudio();
      return;
    }

    stopAudio();

    const cachedSrc = audioCacheRef.current.get(key);
    if (cachedSrc) {
      const audio = new Audio(cachedSrc);
      audioRef.current = audio;
      audio.onended = () => setPlayingKey(null);
      audio.onerror = () => {
        setPlayingKey(null);
        playBrowserFallback(text, mode, key);
      };
      setPlayingKey(key);
      await audio.play().catch(() => {
        playBrowserFallback(text, mode, key);
      });
      return;
    }

    setAudioLoadingKey(key);
    try {
      const res = await fetch('/api/doa/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doaId,
          text,
          mode,
          language: lang,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.audioBase64) {
        throw new Error(data?.error || 'Audio unavailable');
      }
      const mimeType = data.mimeType || 'audio/wav';
      const src = `data:${mimeType};base64,${data.audioBase64}`;
      audioCacheRef.current.set(key, src);

      const audio = new Audio(src);
      audioRef.current = audio;
      audio.onended = () => setPlayingKey(null);
      audio.onerror = () => {
        setPlayingKey(null);
        playBrowserFallback(text, mode, key);
      };
      setAudioLoadingKey(null);
      setPlayingKey(key);
      await audio.play().catch(() => {
        playBrowserFallback(text, mode, key);
      });
    } catch {
      setAudioLoadingKey(null);
      playBrowserFallback(text, mode, key);
    }
  };

  const toggleLearnedStep = (stepId: string, label: string) => {
    setProgress((prev) => {
      const already = prev.learnedSteps.includes(stepId);
      if (!already && onRewardPoints) {
        onRewardPoints(15, `Mempelajari gerakan sholat: ${label}`);
      }
      return {
        ...prev,
        learnedSteps: already
          ? prev.learnedSteps.filter((id) => id !== stepId)
          : [...prev.learnedSteps, stepId],
      };
    });
  };

  const toggleWudhuStep = (stepId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedWudhu.includes(stepId);
      const nextChecked = exists
        ? prev.checkedWudhu.filter((id) => id !== stepId)
        : [...prev.checkedWudhu, stepId];
      if (!exists && nextChecked.length === wudhuSteps.length && onRewardPoints) {
        onRewardPoints(20, 'Menyelesaikan Checklist Panduan Wudhu');
      }
      return {
        ...prev,
        checkedWudhu: nextChecked,
      };
    });
  };

  const handleResetWudhu = () => {
    setProgress((prev) => ({ ...prev, checkedWudhu: [] }));
  };

  const currentStep = sholatSteps[selectedStepIdx];
  const isCurrentLearned = progress.learnedSteps.includes(currentStep.id);
  const learnedCount = progress.learnedSteps.length;
  const totalSteps = sholatSteps.length;
  const progressPct = Math.round((learnedCount / totalSteps) * 100);

  const selectedPrayer =
    sholatWajibList.find((p) => p.id === selectedPrayerId) || sholatWajibList[0];

  const activeDzikir = dzikirSetelahSholat[dzikirIdx];
  const currentDzikirCount = dzikirCounts[activeDzikir.id] || 0;
  const isDzikirDone = currentDzikirCount >= activeDzikir.targetCount;

  const handleTapTasbih = () => {
    const nextVal = Math.min(activeDzikir.targetCount, currentDzikirCount + 1);
    const updatedCounts = { ...dzikirCounts, [activeDzikir.id]: nextVal };
    setDzikirCounts(updatedCounts);

    if (nextVal === activeDzikir.targetCount) {
      const allDone = dzikirSetelahSholat.every(
        (item) => (updatedCounts[item.id] || 0) >= item.targetCount
      );
      const todayKey = new Date().toISOString().slice(0, 10);
      if (allDone && progress.rewardedDzikirDate !== todayKey) {
        setProgress((prev) => ({ ...prev, rewardedDzikirDate: todayKey }));
        onRewardPoints?.(25, 'Menyelesaikan Dzikir Sesudah Sholat');
      }
    }
  };

  const renderAudioButton = (
    doaId: string,
    text: string,
    mode: 'arabic' | 'translation',
    label: string,
    variant: 'primary' | 'secondary' = 'primary'
  ) => {
    const key = `${doaId}:${mode}:${mode === 'arabic' ? 'ar' : lang}`;
    const isLoading = audioLoadingKey === key;
    const isPlaying = playingKey === key;

    return (
      <button
        type="button"
        onClick={() => handlePlayAudio(doaId, text, mode)}
        disabled={isLoading}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-60 ${
          variant === 'primary'
            ? isPlaying
              ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-sm'
              : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
            : isPlaying
            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
            : 'bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
        }`}
      >
        {isLoading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : isPlaying ? (
          <Square className="w-3.5 h-3.5 fill-current" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
        <span>{isLoading ? c.loadingAudio : isPlaying ? c.stopAudio : label}</span>
      </button>
    );
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="space-y-6 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white p-6 sm:p-8 shadow-xl border border-emerald-700/40">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 text-xs font-semibold border border-amber-300/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              {c.badge}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
              <BookOpenCheck className="w-7 h-7 text-emerald-300 shrink-0" />
              <span>{c.title}</span>
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              {c.subtitle}
            </p>
          </div>

          {/* Learning Progress Card */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 min-w-[230px] space-y-2.5 shrink-0">
            <div className="flex items-center justify-between text-xs">
              <span className="text-emerald-100 font-semibold">{c.progressLabel}</span>
              <span className="font-mono font-bold text-amber-300">
                {learnedCount} / {totalSteps}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-emerald-950/60 overflow-hidden">
              <svg
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                className="w-full h-full block"
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <defs>
                  <linearGradient id="sholatProgressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6ee7b7" />
                    <stop offset="100%" stopColor="#fcd34d" />
                  </linearGradient>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width={Math.max(0, Math.min(100, progressPct))}
                  height="10"
                  rx="5"
                  fill="url(#sholatProgressGrad)"
                />
              </svg>
            </div>
            <div className="flex items-center justify-between text-[11px] text-emerald-200/80">
              <span>{progressPct}%</span>
              <span>
                {c.wudhuProgress}: {progress.checkedWudhu.length}/{wudhuSteps.length}
              </span>
            </div>
          </div>
        </div>

        <div className="absolute right-4 -bottom-8 opacity-10 pointer-events-none">
          <Compass className="w-56 h-56 text-emerald-200" />
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'gerakan' as SubTab, label: c.tabGerakan, icon: BookOpenCheck },
          { id: 'wudhu' as SubTab, label: c.tabWudhu, icon: Droplets },
          { id: 'waktu' as SubTab, label: c.tabWaktu, icon: Clock },
          { id: 'rukun' as SubTab, label: c.tabRukun, icon: ListChecks },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                stopAudio();
                setAudioNotice(null);
                setAudioError(null);
                setActiveSubTab(tab.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition shrink-0 cursor-pointer border ${
                active
                  ? 'bg-emerald-800 text-white border-emerald-700 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Audio status messages */}
      {(audioNotice || audioError) && (
        <div
          className={`rounded-2xl px-4 py-2.5 text-xs flex items-center gap-2 border ${
            audioError
              ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-800'
              : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800'
          }`}
        >
          <Info className="w-4 h-4 shrink-0" />
          <span>{audioError || audioNotice}</span>
        </div>
      )}

      {/* TAB 1: GERAKAN & BACAAN */}
      {activeSubTab === 'gerakan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Step List Sidebar */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 max-h-[680px] overflow-y-auto">
            {sholatSteps.map((step, idx) => {
              const active = idx === selectedStepIdx;
              const done = progress.learnedSteps.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setSelectedStepIdx(idx);
                  }}
                  className={`w-full text-left flex items-center gap-3 p-3 rounded-2xl transition cursor-pointer border ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 dark:border-emerald-600 shadow-xs'
                      : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      done
                        ? 'bg-emerald-600 text-white'
                        : active
                        ? 'bg-emerald-800 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-4 h-4" /> : step.order}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs sm:text-sm font-bold truncate ${
                        active
                          ? 'text-emerald-900 dark:text-emerald-200'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {step.title[lang]}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          step.category === 'wajib'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {step.category === 'wajib' ? c.wajib : c.sunnah}
                      </span>
                      {step.repeatNote && (
                        <span className="text-[10px] text-slate-500 truncate">
                          {step.repeatNote[lang]}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-7 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            {/* Step header & view toggles */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-emerald-700 dark:text-emerald-400">
                    #{currentStep.order} / {totalSteps}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      currentStep.category === 'wajib'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {currentStep.category === 'wajib' ? c.wajib : c.sunnah}
                  </span>
                  {currentStep.repeatNote && (
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {currentStep.repeatNote[lang]}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {currentStep.title[lang]}
                </h2>
              </div>

              {/* View option toggles */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {[
                  { label: c.latinToggle, active: showLatin, toggle: () => setShowLatin((v) => !v) },
                  { label: c.artiToggle, active: showMeaning, toggle: () => setShowMeaning((v) => !v) },
                  { label: c.taisirToggle, active: showTaisir, toggle: () => setShowTaisir((v) => !v) },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={opt.toggle}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition border cursor-pointer ${
                      opt.active
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Posture Illustration + Instructions */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5">
                <PostureIllustration posture={currentStep.postureKey} />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {currentStep.instruction[lang]}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {renderAudioButton(
                    currentStep.id,
                    currentStep.audioArabic || currentStep.arabic,
                    'arabic',
                    c.playArabic,
                    'primary'
                  )}
                  {renderAudioButton(
                    `${currentStep.id}-tr`,
                    currentStep.translation[lang],
                    'translation',
                    c.playMeaning,
                    'secondary'
                  )}
                </div>
              </div>
            </div>

            {/* Arabic Recitation Block */}
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 space-y-4">
              <p
                dir="rtl"
                className="font-arabic text-2xl sm:text-3xl leading-[2.1] text-right text-slate-900 dark:text-white"
              >
                {currentStep.arabic}
              </p>

              {showLatin && (
                <p className="text-xs sm:text-sm italic font-medium text-emerald-800 dark:text-emerald-300 leading-relaxed pt-3 border-t border-slate-200 dark:border-slate-700">
                  {currentStep.latin}
                </p>
              )}

              {showMeaning && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200/70 dark:border-slate-700/60">
                  {currentStep.translation[lang]}
                </p>
              )}

              <p className="text-[11px] font-medium text-slate-400">
                {c.sourceLabel}: {currentStep.source}
              </p>
            </div>

            {/* Beginner Taisir Guidance */}
            {showTaisir && (
              <div className="rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-4 flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs leading-relaxed">
                  <p className="font-bold text-amber-900 dark:text-amber-200">{c.taisirToggle}</p>
                  <p className="text-amber-800/90 dark:text-amber-200/90">
                    {currentStep.beginnerNote[lang]}
                  </p>
                </div>
              </div>
            )}

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => toggleLearnedStep(currentStep.id, currentStep.title.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  isCurrentLearned
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-400 dark:border-emerald-700'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
                }`}
              >
                {isCurrentLearned ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Circle className="w-4 h-4" />
                )}
                <span>{isCurrentLearned ? c.learned : c.markLearned}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={selectedStepIdx === 0}
                  onClick={() => {
                    stopAudio();
                    setSelectedStepIdx((i) => Math.max(0, i - 1));
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{c.prev}</span>
                </button>
                <button
                  type="button"
                  disabled={selectedStepIdx === totalSteps - 1}
                  onClick={() => {
                    stopAudio();
                    setSelectedStepIdx((i) => Math.min(totalSteps - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-emerald-600 text-white hover:opacity-90 disabled:opacity-40 transition cursor-pointer"
                >
                  <span>{c.next}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PANDUAN WUDHU */}
      {activeSubTab === 'wudhu' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                <Droplets className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {c.tabWudhu}
                </h2>
                <p className="text-xs text-slate-500">
                  {c.wudhuProgress}: {progress.checkedWudhu.length} / {wudhuSteps.length}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetWudhu}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{c.resetWudhu}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wudhuSteps.map((step) => {
              const checked = progress.checkedWudhu.includes(step.id);
              return (
                <div
                  key={step.id}
                  className={`rounded-3xl p-5 border transition space-y-3 ${
                    checked
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-700'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleWudhuStep(step.id)}
                      className="flex items-start gap-3 text-left cursor-pointer"
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${
                          checked
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {checked ? <CheckCircle2 className="w-4 h-4" /> : step.order}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {step.title[lang]}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              step.category === 'wajib'
                                ? 'bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {step.category === 'wajib' ? c.wajib : c.sunnah}
                          </span>
                          {step.repeatCount && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                              {step.repeatCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.instruction[lang]}
                  </p>

                  {step.arabic && (
                    <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
                      <p
                        dir="rtl"
                        className="font-arabic text-xl leading-[2] text-right text-slate-900 dark:text-white"
                      >
                        {step.arabic}
                      </p>
                      {step.latin && (
                        <p className="text-[11px] italic text-emerald-800 dark:text-emerald-300">
                          {step.latin}
                        </p>
                      )}
                      {step.translation && (
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">
                          {step.translation[lang]}
                        </p>
                      )}
                      <div className="pt-1">
                        {renderAudioButton(step.id, step.arabic, 'arabic', c.playArabic, 'primary')}
                      </div>
                    </div>
                  )}

                  <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded-xl px-3 py-2 border border-amber-200/60 dark:border-amber-800/50">
                    {step.tip[lang]}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pembatal Wudhu */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              {c.pembatalWudhuTitle}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
              {pembatalWudhu.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
                >
                  <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* TAB 3: NIAT & RAKAAT 5 WAKTU */}
      {activeSubTab === 'waktu' && (
        <div className="space-y-6">
          {/* 5 Prayer Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {sholatWajibList.map((prayer) => {
              const active = prayer.id === selectedPrayerId;
              return (
                <button
                  key={prayer.id}
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setSelectedPrayerId(prayer.id);
                  }}
                  className={`p-4 rounded-2xl border text-center transition cursor-pointer space-y-1 ${
                    active
                      ? 'bg-emerald-800 text-white border-emerald-700 shadow-md'
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-emerald-500'
                  }`}
                >
                  <p className={`font-arabic text-lg ${active ? 'text-emerald-200' : 'text-emerald-700 dark:text-emerald-400'}`}>
                    {prayer.arabicName}
                  </p>
                  <p className="text-sm font-black">{prayer.name}</p>
                  <p className={`text-[11px] font-semibold ${active ? 'text-amber-300' : 'text-slate-500'}`}>
                    {prayer.rakaat} {c.rakaatUnit}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Prayer Detail */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Sholat {selectedPrayer.name}
                  </h2>
                  <span className="font-arabic text-xl text-emerald-700 dark:text-emerald-400">
                    {selectedPrayer.arabicName}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{selectedPrayer.timeWindow[lang]}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
                  {selectedPrayer.rakaat} {c.rakaatUnit}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                  {selectedPrayer.recitationSummary[lang]}
                </span>
              </div>
            </div>

            {/* Niat Section */}
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-5 space-y-3">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                {c.niatLabel}
              </p>
              <p
                dir="rtl"
                className="font-arabic text-2xl sm:text-3xl leading-[2] text-right text-slate-900 dark:text-white"
              >
                {selectedPrayer.niatArabic}
              </p>
              <p className="text-xs sm:text-sm italic font-medium text-emerald-800 dark:text-emerald-300">
                {selectedPrayer.niatLatin}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {selectedPrayer.niatTranslation[lang]}
              </p>
              <div className="pt-1 flex flex-wrap gap-2">
                {renderAudioButton(
                  `niat-${selectedPrayer.id}`,
                  selectedPrayer.niatArabic,
                  'arabic',
                  c.playArabic,
                  'primary'
                )}
                {renderAudioButton(
                  `niat-tr-${selectedPrayer.id}`,
                  selectedPrayer.niatTranslation[lang],
                  'translation',
                  c.playMeaning,
                  'secondary'
                )}
              </div>
            </div>

            {/* Rakaat Breakdown */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{c.rakaatFlow}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedPrayer.structure.map((stage) => (
                  <div
                    key={stage.rakaat}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-slate-900 dark:text-white">
                        {c.rakaatUnit} {stage.rakaat}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          stage.recitationType === 'jahr'
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                            : 'bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300'
                        }`}
                      >
                        {stage.recitationType === 'jahr' ? c.jahr : c.sirr}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {stage.parts.map((part, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                        >
                          {part}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SYARAT, RUKUN & DZIKIR */}
      {activeSubTab === 'rukun' && (
        <div className="space-y-6">
          {/* Interactive Digital Tasbih */}
          <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-700/40 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-black flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  {c.dzikirTitle}
                </h2>
                <p className="text-xs text-emerald-100/80 mt-1">{c.dzikirSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setDzikirCounts({})}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition self-start sm:self-auto cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{c.resetTasbih}</span>
              </button>
            </div>

            {/* Selector pills */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {dzikirSetelahSholat.map((item, idx) => {
                const count = dzikirCounts[item.id] || 0;
                const done = count >= item.targetCount;
                const active = idx === dzikirIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      stopAudio();
                      setDzikirIdx(idx);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer border ${
                      active
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : done
                        ? 'bg-emerald-600/80 text-white border-emerald-400/50'
                        : 'bg-white/10 text-emerald-100 border-white/15 hover:bg-white/20'
                    }`}
                  >
                    {item.title[lang]} ({count}/{item.targetCount})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p
                  dir="rtl"
                  className="font-arabic text-2xl sm:text-3xl leading-[2] text-right text-white"
                >
                  {activeDzikir.arabic}
                </p>
                <p className="text-xs sm:text-sm italic text-amber-200">{activeDzikir.latin}</p>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  {activeDzikir.translation[lang]}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {renderAudioButton(
                    activeDzikir.id,
                    activeDzikir.arabic,
                    'arabic',
                    c.playArabic,
                    'secondary'
                  )}
                  <span className="text-[11px] text-emerald-200/80">{activeDzikir.source}</span>
                </div>
              </div>

              {/* Tap Counter */}
              <div className="lg:col-span-4 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={handleTapTasbih}
                  className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 shadow-2xl transition active:scale-95 cursor-pointer ${
                    isDzikirDone
                      ? 'bg-amber-400 border-amber-200 text-slate-950'
                      : 'bg-emerald-800/80 hover:bg-emerald-700/90 border-emerald-400/60 text-white'
                  }`}
                >
                  <span className="text-3xl font-black font-mono">
                    {currentDzikirCount}
                    <span className="text-base opacity-70">/{activeDzikir.targetCount}</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider mt-1">
                    {isDzikirDone ? c.tasbihDone : c.tapHint}
                  </span>
                </button>

                {isDzikirDone && dzikirIdx < dzikirSetelahSholat.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setDzikirIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 hover:underline cursor-pointer"
                  >
                    <span>{dzikirSetelahSholat[dzikirIdx + 1].title[lang]}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Taisir Tips for Mualaf */}
          <div className="bg-amber-50/70 dark:bg-amber-950/25 rounded-3xl p-6 border border-amber-200 dark:border-amber-800/60 space-y-4">
            <h3 className="text-base font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              {c.taisirTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {taisirTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-amber-200/70 dark:border-amber-800/40 text-xs text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{tip[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Syarat Sah & Rukun & Pembatal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {c.syaratTitle}
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                {syaratSahSholat.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                      {i + 1}.
                    </span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-teal-600" />
                {c.rukunTitle}
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {rukunSholat.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="font-mono font-bold text-teal-700 dark:text-teal-400 shrink-0">
                      {i + 1}.
                    </span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                {c.pembatalTitle}
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                {pembatalSholat.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="font-mono font-bold text-rose-600 dark:text-rose-400 shrink-0">
                      {i + 1}.
                    </span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Optional CTA to Hidayah ke Rumah */}
      {onNavigate && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-emerald-200 dark:border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
              {c.bookMentorCta}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('hidayah-rumah')}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition whitespace-nowrap cursor-pointer"
          >
            Hidayah ke Rumah
          </button>
        </div>
      )}
    </div>
  );
};
