'use client';
import React, { useState } from 'react';
import {
  Sparkles,
  Download,
  Globe,
  Smartphone,
  BookOpen,
  Gamepad2,
  Rocket,
  Palette,
  Trophy,
  WifiOff,
  Search,
  ChevronLeft,
  CheckCircle2,
  Flame,
  Layers,
  BookmarkCheck,
  Zap,
  Maximize2,
  X,
  HelpCircle,
  Star,
} from 'lucide-react';

const BASE_PATH = '/ayahland';
const BAZAAR_URL = 'https://cafebazaar.ir/app/com.example.AyahLand';
const MYKET_URL = 'https://myket.ir/app/com.example.AyahLand';
const WEB_APP_URL = `${BASE_PATH}/app/`;

const MARQUEE_ITEMS = [
  '✨ تفسیر ۱۱۴ آیه کاربردی قرآن',
  '🔬 واژه‌شناسی لمسی و ظرافت‌های ادبی',
  '📚 مقایسه هم‌زمان تفسیر نمونه، نور و المیزان',
  '🎮 کوئیز آرکید و لیستی + کمک‌یار ۵۰/۵۰',
  '🚀 ۱۲ چالش تدبر قدم‌به‌قدم',
  '🎨 استوری‌ساز گرافیکی با ۶ تم نئونی',
  '🏆 سیستم XP واقعی، استریک روزانه و ۸ نشان',
  '📴 اجرای ۱۰۰٪ آفلاین روی اندروید و iOS',
];

const SCREENSHOTS = [
  {
    id: 'explore',
    title: 'اکسپلور و سرچِ دغدغه',
    badge: '🌈 حال‌وهوای امروز',
    image: `${BASE_PATH}/images/main-image-AyahLand1.png`,
    description:
      'فیلتر هوشمند آیات بر اساس حال‌وهوای الانِ تو (ضد استرس، روابط، امید، کاریزما و پول) همراه با جستجو و نمایش لحظه‌ای Level و XP.',
    highlights: ['تم روز و شب پویا', 'جستجوی دغدغه‌محور', 'عصاره یک‌خطی خودمونی'],
  },
  {
    id: 'details',
    title: 'کالبدشکافی واژگان و ۳ مرجع',
    badge: '🔬 عمیق ولی ساده',
    image: `${BASE_PATH}/images/details-image-AyahLand1.png`,
    description:
      'روی کلمات کلیدی هر آیه بزن تا ظرافت ادبی‌اش رو ببینی! مقایسه هم‌زمان تفسیر نمونه، نور و المیزان در ۳ لایه به همراه داستان نزول آیه.',
    highlights: ['واژه‌شناسی لمسی', '۳ لایه تفسیر', 'شبکه ارتباطی آیات'],
  },
  {
    id: 'quiz',
    title: 'کوئیزِ ۱۱۴ آیه',
    badge: '🎮 گیمینگ و رقابتی',
    image: `${BASE_PATH}/images/quiz-image-AyahLand1.png`,
    description:
      'بانک سؤالات قرآن در دو حالت آرکید (تک‌کارت) و لیستی! با راهنمای حذف ۲ گزینه (۵۰/۵۰)، سؤال شانسی، کومبو استریک و پاداش +20 XP.',
    highlights: ['حالت آرکید و لیستی', 'کمک‌یار ۵۰/۵۰', 'اصلاح پاسخ‌های غلط'],
  },
  {
    id: 'story',
    title: 'استوری‌ساز و وایب‌بوک',
    badge: '🎨 اشتراک‌گذاری نئونی',
    image: `${BASE_PATH}/images/story-note-vibebook-image-AyahLand1.png`,
    description:
      'برداشت‌های شخصی‌ات رو با هایلایت‌های نئونی توی فولدرهای اختصاصی وایب‌بوک ذخیره کن و با یک کلیک کارت استوری گرافیکی بساز (+15 XP).',
    highlights: ['۶ تم گرادینت استوری', 'فولدرهای شخصی', 'هایلایت نئونی'],
  },
  {
    id: 'profile',
    title: 'کارنامه XP، تم و نشان‌ها',
    badge: '🏆 سیستم لِول‌آپ',
    image: `${BASE_PATH}/images/palet-profile-text-image-AyahLand1.png`,
    description:
      'کارنامه شفاف از تمام فعالیت‌های واقعی، استریک حضور روزانه، ۸ نشان قابل بازگشایی (Badges) و پالت رنگی روز و شب از پاستل‌پاپ تا OLED.',
    highlights: ['۸ نشان افتخار', '۷ تم روز و شب', 'تنظیم سایز و فاصله خط'],
  },
];

const DEMO_VIBES = [
  {
    mood: '😮‍💨 استرس و کمال‌گرایی',
    surah: 'سوره بقره • آیه ۲۸۶',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    witty:
      'سیستم خدا مثل بعضی مدیرها نیست که کار ده نفر رو بندازه گردن یه نفر و آخرش بگه «همینه که هست»؛ دقیقاً به سایز خودت برات تکلیف دوخته!',
    sources: {
      نور: 'تکالیف الهی مثل لباس فری‌سایز نیست؛ برای هر کسی طبق قد و قواره و توان خودش شخصی‌سازی شده!',
      نمونه: 'خداوند هیچ‌کس را جز به اندازه وسع و توان واقعی‌اش مکلف نمی‌کند تا دین مایه آرامش باشد نه فشار.',
      المیزان: 'تکلیف الهی همواره در دایره قدرت طبیعی انسان قرار دارد و خارج از طاقت او نیست.',
    },
    keywords: [
      {
        word: 'وُسْعَهَا',
        meaning: 'گنجایش و توان راحت (نه لب مرز ترکیدن!)',
        nuance:
          'عرب به طاقت نهایی می‌گه «جهد» یا «طاقه»، اما «وُسع» یعنی توانی که هنوز توش جا برای نفس کشیدن هست! یعنی خدا حتی تا لب مرز بریدن هم بهت فشار نمیاره.',
      },
      {
        word: 'لَا يُكَلِّفُ',
        meaning: 'مکلف نمی‌کند و بار سنگین نمی‌گذارد',
        nuance:
          'ریشه «کُلفت» به معنی زحمت و مشقته؛ نفیِ اون یعنی قوانین خدا برای رشد توئه، نه اذیت کردن و به بن‌بست رسوندن!',
      },
    ],
    gradient: 'from-violet-600 via-indigo-600 to-cyan-500',
  },
  {
    mood: '🌱 امید در بحران',
    surah: 'سوره فاتحه • آیه ۵',
    arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    witty:
      'این آیه واکسن ضد چاپلوسیه! کسی که فقط بنده خداست، جلوی هیچ مدیر و مسئولی دولا و راست نمی‌شه!',
    sources: {
      نور: 'وقتی تکیه‌گاهت قدرت بی‌نهایت خدا باشه، از هیچ قدرت پوشالی نمی‌ترسی و ناامید نمی‌شی.',
      نمونه: 'توحید در عبادت و استعانت یعنی انسان از بندگی غیرخدا آزاد است و فقط از سرچشمه هستی یاری می‌جوید.',
      المیزان: 'مقدم داشتن «إِیّاکَ» نشانه انحصار است؛ یعنی سرنوشت و مدد واقعی منحصراً به دست اوست.',
    },
    keywords: [
      {
        word: 'إِيَّاكَ',
        meaning: 'فقط و فقط تو (انحصار مطلق)',
        nuance:
          'در ادبیات عرب وقتی مفعول جلوتر از فعل بیاد، یعنی «فقط تو و هیچ‌کس دیگه!». یه خط قرمز پررنگ دور وابستگی به بقیه.',
      },
      {
        word: 'نَسْتَعِينُ',
        meaning: 'در لحظه کمک می‌گیریم (فعل مضارع)',
        nuance:
          'فعل مضارع نشونه استمراره؛ یعنی کمک گرفتن از خدا یه بار و دو بار نیست، یه اتصال وای‌فایِ دائمی و لحظه‌به‌لحظه‌ست!',
      },
    ],
    gradient: 'from-emerald-500 via-teal-500 to-lime-500',
  },
  {
    mood: '🦚 اخلاق و کاریزما',
    surah: 'سوره آل‌عمران • آیه ۱۵۹',
    arabic: 'وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ',
    witty:
      'حتی اگه پیغمبر خدا باشی و معجزه هم داشته باشی، ولی اخلاقت تند و تلخ باشه، مردم آنفالوت می‌کنن!',
    sources: {
      نور: 'رمز جذب قلب‌ها در خانواده، دانشگاه و محل کار، نرم‌خویی و پرهیز از برخوردهای خشک و تحقیرآمیزه.',
      نمونه: 'جاذبه معنوی و اخلاق خوش، مهم‌ترین عامل ماندگاری افراد در کنار یک رهبر و دوست است.',
      المیزان: 'خشونت در گفتار و سخت‌دلی باعث پراکندگی دل‌ها می‌شود، حتی اگر حق با گوینده باشد.',
    },
    keywords: [
      {
        word: 'فَظًّا',
        meaning: 'تندخو و خشک در برخورد ظاهری',
        nuance:
          '«فَظّ» به کسی می‌گن که لحن و رفتارش مثل سنگ سرده؛ قرآن هم ظاهرِ رفتار رو نقد می‌کنه و هم سنگدلیِ باطن رو.',
      },
      {
        word: 'لَانفَضُّوا',
        meaning: 'از دورت پراکنده می‌شدند (آنفالو!)',
        nuance:
          '«انفضاض» به معنی پاشیدن و متفرق شدن سریع یک جمعِ صمیمیه؛ یعنی بداخلاقی فوری حلقه ارتباطاتت رو خالی می‌کنه.',
      },
    ],
    gradient: 'from-amber-500 via-orange-500 to-pink-500',
  },
];

const MINI_QUIZ = {
  question: 'چرا در آیه ۲۸۶ بقره برای کار خوب واژه «كَسَبَتْ» ولی برای کار بد واژه «اِكْتَسَبَتْ» به کار رفته؟',
  options: [
    { id: 'a', text: 'صرفاً برای قافیه شدن آخر آیه بوده!', isCorrect: false, eliminatedBy5050: true },
    {
      id: 'b',
      text: 'چون کار نیک با فطرت جوره و راحته، اما گناه با تقلا و زور زدن انجام می‌شه.',
      isCorrect: true,
      eliminatedBy5050: false,
    },
    { id: 'c', text: 'هر دو دقیقاً یک معنی دارن و فرقی ندارن.', isCorrect: false, eliminatedBy5050: true },
    { id: 'd', text: 'چون کار خوب فقط در شب انجام می‌شه.', isCorrect: false, eliminatedBy5050: false },
  ],
  explanation:
    'باب «اِفتِعال» (اکتسبت) نشانه زحمت و تقلاست؛ یعنی انسان برای گناه کردن باید وجدان و فطرتش رو دور بزنه، ولی کار خوب با ذاتش هماهنگه!',
};

export default function HomePage() {
  const [activeShot, setActiveShot] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);

  // وضعیت‌های شبیه‌ساز زنده
  const [activeVibe, setActiveVibe] = useState(0);
  const [selectedKeywordIdx, setSelectedKeywordIdx] = useState(0);
  const [selectedSource, setSelectedSource] = useState<'نور' | 'نمونه' | 'المیزان'>('نور');

  // وضعیت‌های مینی‌کوئیز تعاملی
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [usedFiftyFifty, setUsedFiftyFifty] = useState(false);

  // پیام کپی شدن لینک

  const handleVibeChange = (idx: number) => {
    setActiveVibe(idx);
    setSelectedKeywordIdx(0);
  };



  const currentVibe = DEMO_VIBES[activeVibe];
  const currentKeyword = currentVibe.keywords[selectedKeywordIdx] || currentVibe.keywords[0];

  return (
    <div className="min-h-screen bg-[#070812] bg-grid-pattern relative pb-20 md:pb-0">
      {/* هاله‌های نوری متحرک پس‌زمینه */}
      <div className="pointer-events-none fixed -top-40 -right-40 w-[28rem] h-[28rem] rounded-full bg-purple-600/25 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none fixed top-1/3 -left-40 w-[26rem] h-[26rem] rounded-full bg-cyan-500/20 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none fixed -bottom-40 right-1/4 w-[28rem] h-[28rem] rounded-full bg-fuchsia-600/20 blur-[130px]" />

      {/* ۱. نوار ناوبری شیشه‌ای (Navbar) */}
      <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#070812]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-violet-600 to-cyan-400 opacity-60 blur group-hover:opacity-100 transition" />
              <img
                src={`${BASE_PATH}/images/app_icon.png`}
                alt="لوگوی آیه‌لند"
                className="relative w-11 h-11 rounded-2xl border border-white/25 object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight bg-gradient-to-l from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                  آیه‌لند
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  منتشر شد
                </span>
              </div>
              <p className="text-xs text-slate-400">تفسیر ساده و خودمونی قرآن</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-slate-300">
            <a href="#demo" className="hover:text-amber-300 transition">
              تست زنده آیات
            </a>
            <a href="#screenshots" className="hover:text-fuchsia-400 transition">
              تور تصویری
            </a>
            <a href="#quiz-teaser" className="hover:text-cyan-400 transition">
              چالش کوئیز
            </a>
            <a href="#features" className="hover:text-violet-400 transition">
              امکانات
            </a>
            <a href="#ios-pwa" className="hover:text-emerald-400 transition">
              نسخه آیفون
            </a>
          </nav>

          <div className="flex items-center gap-2">
            

            <a
              href={WEB_APP_URL}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black bg-gradient-to-l from-violet-600 via-fuchsia-600 to-cyan-500 hover:brightness-110 transition shadow-lg shadow-fuchsia-600/30"
            >
              <Globe className="w-4 h-4" />
              <span>اجرای آنلاین</span>
            </a>
          </div>
        </div>
      </header>

     

      {/* ۲. بخش Hero (معرفی اصلی + موکاپ شناور و بج‌های گیمینگ) */}
      <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          {/* ستون متن و دکمه‌ها */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border-amber-400/30 text-xs sm:text-sm font-extrabold text-amber-300 shadow-lg shadow-amber-500/10">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>تفسیر ۱۱۴ آیه قرآن • ویژه نسل زد (۱۰۰٪ آفلاین)</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black leading-[1.2] tracking-tight">
              قرآن رو با{' '}
              <span className="bg-gradient-to-l from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                وایبِ امروزی
              </span>{' '}
              و بدونِ حوصله‌سربری کشف کن!
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              دیگه خبری از متن‌های خشک و کتاب‌های چندجلدیِ خسته‌کننده نیست! در{' '}
              <strong className="text-white">آیه‌لند</strong>، عمیق‌ترین مفاهیم{' '}
              <span className="text-cyan-300 font-bold">تفسیر نمونه، نور و المیزان</span>{' '}
              رو به زبان خودمونی، همراه با داستان نزول، واژه‌های لمسی، کوئیز آرکید و چالش‌های روزانه تجربه کن.
            </p>

            {/* دکمه‌های دانلود و اجرا */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href={BAZAAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-l from-emerald-400 to-emerald-500 hover:brightness-110 text-slate-950 font-black text-sm transition shadow-xl shadow-emerald-500/25"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                <span>دانلود از کافه‌بازار</span>
              </a>

              <a
                href={MYKET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-l from-sky-400 to-blue-500 hover:brightness-110 text-slate-950 font-black text-sm transition shadow-xl shadow-sky-500/25"
              >
                <Smartphone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>دانلود از مایکت</span>
              </a>

              <a
                href={WEB_APP_URL}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl glass-card hover:bg-white/10 border-white/25 text-white font-black text-sm transition"
              >
                <Globe className="w-5 h-5 text-fuchsia-400" />
                <span>ورود به نسخه وب (آیفون / PC)</span>
              </a>
            </div>

            {/* کارت‌های آمار سریع */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 max-w-lg mx-auto lg:mx-0">
              <div className="p-3.5 rounded-2xl glass-card text-center lg:text-right">
                <div className="text-xl sm:text-2xl font-black text-cyan-300">۱۱۴ آیه</div>
                <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">گزیده کاربردی قرآن</div>
              </div>
              <div className="p-3.5 rounded-2xl glass-card text-center lg:text-right">
                <div className="text-xl sm:text-2xl font-black text-fuchsia-400">۳ مرجع</div>
                <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">نمونه، نور و المیزان</div>
              </div>
              <div className="p-3.5 rounded-2xl glass-card text-center lg:text-right">
                <div className="text-xl sm:text-2xl font-black text-amber-300">۱۰۰٪ آفلاین</div>
                <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">بدون نیاز به اینترنت</div>
              </div>
            </div>
          </div>

          {/* ستون تصویر اصلی اپ با بج‌های شناور */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md animate-float">
              <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 opacity-55 blur-2xl" />

              {/* بج شناور بالا راست */}
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#111328]/90 backdrop-blur-xl border border-amber-400/40 shadow-xl absolute -top-5 -right-5 z-20 animate-float-delayed">
                <Flame className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-black text-amber-200">۴ روز استریک فعال</span>
              </div>

              {/* بج شناور پایین چپ */}
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#111328]/90 backdrop-blur-xl border border-cyan-400/40 shadow-xl absolute -bottom-4 -left-4 z-20 animate-float-delayed">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-black text-cyan-200">+20 XP پاداش کوئیز</span>
              </div>

              <div
                onClick={() =>
                  setLightboxImage({
                    src: `${BASE_PATH}/images/main-image-AyahLand1.png`,
                    title: 'نمای کلی محیط روز و شب اپلیکیشن آیه‌لند',
                  })
                }
                className="relative rounded-[30px] overflow-hidden border-2 border-white/25 shadow-2xl bg-slate-900 cursor-zoom-in group"
              >
                <img
                  src={`${BASE_PATH}/images/main-image-AyahLand1.png`}
                  alt="محیط کاربری روز و شب اپلیکیشن آیه‌لند"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md text-[11px] font-bold text-white/90 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition">
                  <Maximize2 className="w-3.5 h-3.5 text-cyan-300" />
                  <span>بزرگ‌نمایی تصویر</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* نوار متحرک ویژگی‌ها (Neon Marquee) */}
      <div className="relative py-3.5 bg-gradient-to-l from-violet-950/60 via-fuchsia-950/60 to-cyan-950/60 border-y border-white/10 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span
              key={index}
              className="text-xs sm:text-sm font-extrabold text-slate-200 whitespace-nowrap flex items-center gap-2"
            >
              <span>{item}</span>
              <span className="text-fuchsia-500">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ۳. شبیه‌ساز تعاملی آیات + واژه‌شناسی لمسی زنده */}
      <section id="demo" className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-500/30 text-xs font-black text-fuchsia-300">
              ⚡ شبیه‌ساز تعاملی داخل اپ
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mt-3">
              همین‌جا قابلیت‌های آیه‌لند رو لمس کن!
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              حال‌وهوات رو انتخاب کن، روی کلمات کلیدی بزن و تفسیر ۳ مرجع رو مقایسه کن:
            </p>
          </div>

          {/* انتخاب حال‌وهوا */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-6">
            {DEMO_VIBES.map((item, idx) => (
              <button
                key={item.mood}
                onClick={() => handleVibeChange(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  activeVibe === idx
                    ? `bg-gradient-to-l ${item.gradient} text-white shadow-lg scale-[1.03]`
                    : 'glass-card text-slate-300 hover:bg-white/10'
                }`}
              >
                {item.mood}
              </button>
            ))}
          </div>

          {/* کارت شبیه‌ساز */}
          <div className="p-[2px] rounded-[28px] neon-card-border shadow-2xl shadow-purple-900/30">
            <div className="bg-[#0D0F21] rounded-[26px] p-5 sm:p-8 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black bg-gradient-to-l ${currentVibe.gradient} text-white shadow-md`}
                >
                  {currentVibe.surah}
                </span>
                <span className="text-xs text-slate-400 font-bold">
                  👆 روی واژه‌های زیر بزن تا ظرافتش باز بشه
                </span>
              </div>

              {/* متن عربی آیه */}
              <p className="text-2xl sm:text-3xl font-bold text-center py-2 text-white leading-loose">
                {currentVibe.arabic}
              </p>

              {/* واژه‌شناسی لمسی تعاملی */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {currentVibe.keywords.map((kw, kIdx) => (
                    <button
                      key={kw.word}
                      onClick={() => setSelectedKeywordIdx(kIdx)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer flex items-center gap-2 ${
                        selectedKeywordIdx === kIdx
                          ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/30'
                          : 'bg-white/5 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-400/10'
                      }`}
                    >
                      <span>🔬 {kw.word}</span>
                    </button>
                  ))}
                </div>

                {/* باکس توضیح ظرافت ادبی واژه انتخاب‌شده */}
                <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-400/30 space-y-1.5">
                  <div className="text-xs font-black text-cyan-300">
                    معنی دقیق «{currentKeyword.word}»: {currentKeyword.meaning}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    ✨ <strong>ظرافت ادبی:</strong> {currentKeyword.nuance}
                  </p>
                </div>
              </div>

              {/* عصاره خودمونی */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                <div className="text-xs font-black text-amber-300 mb-1.5">
                  ⚡ عصاره یک‌خطی و خودمونی:
                </div>
                <p className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed">
                  {currentVibe.witty}
                </p>
              </div>

              {/* سوئیچر مقایسه ۳ مرجع تفسیر */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold text-slate-400">
                    📚 مقایسه تفسیر روان از ۳ مرجع معتبر:
                  </span>
                  <div className="flex gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
                    {(['نور', 'نمونه', 'المیزان'] as const).map((src) => (
                      <button
                        key={src}
                        onClick={() => setSelectedSource(src)}
                        className={`px-3 py-1 rounded-lg text-xs font-black transition cursor-pointer ${
                          selectedSource === src
                            ? 'bg-fuchsia-600 text-white shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        تفسیر {src}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 bg-white/[0.03] p-3.5 rounded-xl border border-white/5 leading-relaxed">
                  {currentVibe.sources[selectedSource]}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                <span className="text-slate-400">باقی ۱۱۱ آیه رو مستقیم تو وب‌اپ ببین</span>
                <a
                  href={WEB_APP_URL}
                  className="inline-flex items-center gap-1 text-fuchsia-400 font-black hover:text-fuchsia-300 transition"
                >
                  <span>ورود به نسخه وب</span>
                  <ChevronLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۴. گالری تعاملی ۵ اسکرین‌شات واقعی اپلیکیشن */}
      <section id="screenshots" className="py-20 bg-white/[0.015] border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-black text-cyan-400">
              📱 تورِ تصویری داخل برنامه
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">
              نگاهی به تمام بخش‌های آیه‌لند
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              هر بخش رو انتخاب کن و برای دیدن جزئیات بیشتر روی عکس کلیک کن
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* لیست تب‌های سمت راست */}
            <div className="lg:col-span-5 space-y-3">
              {SCREENSHOTS.map((shot, idx) => {
                const isSelected = activeShot === idx;
                return (
                  <button
                    key={shot.id}
                    onClick={() => setActiveShot(idx)}
                    className={`w-full text-right p-4 rounded-2xl transition cursor-pointer border ${
                      isSelected
                        ? 'bg-gradient-to-l from-violet-600/30 to-fuchsia-600/20 border-fuchsia-500/70 shadow-lg shadow-fuchsia-900/20'
                        : 'glass-card hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-black text-base text-white">
                        {shot.title}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-cyan-300">
                        {shot.badge}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="mt-2.5 space-y-3">
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {shot.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {shot.highlights.map((h) => (
                            <span
                              key={h}
                              className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* نمایش تصویر بزرگ اسکرین‌شات انتخاب‌شده */}
            <div className="lg:col-span-7">
              <div
                onClick={() =>
                  setLightboxImage({
                    src: SCREENSHOTS[activeShot].image,
                    title: SCREENSHOTS[activeShot].title,
                  })
                }
                className="relative rounded-3xl overflow-hidden border-2 border-white/15 bg-slate-900 shadow-2xl cursor-zoom-in group"
              >
                <img
                  src={SCREENSHOTS[activeShot].image}
                  alt={SCREENSHOTS[activeShot].title}
                  className="w-full h-auto object-cover group-hover:scale-[1.015] transition-transform duration-300"
                />
                <div className="absolute bottom-4 left-4 px-3.5 py-2 rounded-xl bg-black/70 backdrop-blur-md text-xs font-bold text-white flex items-center gap-2 border border-white/15">
                  <Maximize2 className="w-4 h-4 text-cyan-300" />
                  <span>کلیک برای بزرگ‌نمایی</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۵. مینی‌کوئیز تعاملی آیه‌لند */}
      <section id="quiz-teaser" className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-[28px] p-6 sm:p-8 bg-gradient-to-br from-[#14162E] to-[#0B0D1D] border border-violet-500/30 shadow-2xl space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2.5 rounded-2xl bg-violet-500/20 text-violet-300 border border-violet-400/30">
                  <Gamepad2 className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-black text-lg text-white">یه دست کوئیز آزمایشی بزن!</h3>
                  <p className="text-xs text-slate-400">نمونه سؤالات واقعی از بخش کوئیز آیه‌لند</p>
                </div>
              </div>

              <button
                onClick={() => setUsedFiftyFifty(true)}
                disabled={usedFiftyFifty || selectedOption !== null}
                className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition cursor-pointer ${
                  usedFiftyFifty
                    ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                    : 'bg-amber-400/20 text-amber-300 border border-amber-400/40 hover:bg-amber-400/30'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>{usedFiftyFifty ? 'راهنما استفاده شد' : 'حذف ۲ گزینه (۵۰/۵۰)'}</span>
              </button>
            </div>

            <p className="text-base sm:text-lg font-extrabold text-white leading-relaxed">
              {MINI_QUIZ.question}
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {MINI_QUIZ.options.map((opt) => {
                const isEliminated = usedFiftyFifty && opt.eliminatedBy5050;
                const isPicked = selectedOption === opt.id;
                const showResult = selectedOption !== null;

                let btnStyle = 'glass-card hover:bg-white/10 text-slate-200';
                if (isEliminated) {
                  btnStyle = 'opacity-30 pointer-events-none bg-white/[0.02] border-white/5 text-slate-500 line-through';
                } else if (showResult) {
                  if (opt.isCorrect) {
                    btnStyle = 'bg-emerald-500/25 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-900/30';
                  } else if (isPicked && !opt.isCorrect) {
                    btnStyle = 'bg-rose-500/25 border-rose-400 text-rose-200';
                  } else {
                    btnStyle = 'opacity-50 glass-card text-slate-400';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => !isEliminated && setSelectedOption(opt.id)}
                    className={`p-4 rounded-2xl border text-right text-xs sm:text-sm font-bold transition cursor-pointer leading-relaxed ${btnStyle}`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-emerald-300 flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                    <span>+20 XP علمی! نکته ظریف این سؤال:</span>
                  </span>
                  <button
                    onClick={() => {
                      setSelectedOption(null);
                      setUsedFiftyFifty(false);
                    }}
                    className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                  >
                    تکرار سؤال
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {MINI_QUIZ.explanation}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ۶. چیدمان نامتقارن امکانات (Bento Grid) */}
      <section id="features" className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-black text-amber-400">
              🚀 همه‌چیز در یک اپ
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">
              چرا نسل زد عاشقِ آیه‌لند می‌شه؟
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {/* کارت پهن ۱ */}
            <div className="md:col-span-3 p-6 rounded-3xl glass-card glass-card-hover space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
                <Search className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-black text-lg text-white">فیلتر حال‌وهوا و سرچ دغدغه</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                انتخاب آیه بر اساس استرس، روابط، امید، کاریزما و چالش‌های روزمره همراه با جستجوی هوشمند بین ۱۱۴ آیه کاربردی.
              </p>
            </div>

            {/* کارت پهن ۲ */}
            <div className="md:col-span-3 p-6 rounded-3xl glass-card glass-card-hover space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/15 border border-fuchsia-400/30 flex items-center justify-center">
                <Layers className="w-6 h-6 text-fuchsia-400" />
              </div>
              <h3 className="font-black text-lg text-white">تفسیر ۳ لایه + ۳ مرجع معتبر</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                مقایسه در لحظه تفسیر نمونه، نور و المیزان در ۳ سطح: عصاره یک‌خطی خودمونی، تفسیر روان و تحلیل عمیق.
              </p>
            </div>

            {/* ۴ کارت استاندارد پایین */}
            <div className="md:col-span-2 p-6 rounded-3xl glass-card glass-card-hover space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="font-black text-base text-white">واژه‌های لمسی و شأن نزول</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                لمس کلمات کلیدی برای کشف ظرافت‌های ادبی + داستان واقعی پشت‌صحنه نزول هر آیه.
              </p>
            </div>

            <div className="md:col-span-2 p-6 rounded-3xl glass-card glass-card-hover space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                <Rocket className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-black text-base text-white">۱۲ چالش تدبر قدم‌به‌قدم</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                از پروتکل ضد اورتینکینگ تا ماراتن ۱۱۴ آیه؛ ایستگاه‌ها رو فتح کن و +100 XP بونوس بگیر.
              </p>
            </div>

            <div className="md:col-span-2 p-6 rounded-3xl glass-card glass-card-hover space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/15 border border-yellow-400/30 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="font-black text-base text-white">سیستم XP، استریک و ۸ نشان</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                محاسبه امتیاز واقعی از فعالیت‌ها، حفظ استریک روزانه و باز کردن ۸ نشان افتخار در پروفایل.
              </p>
            </div>

            {/* ۲ کارت پهن انتهایی */}
            <div className="md:col-span-3 p-6 rounded-3xl glass-card glass-card-hover space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/15 border border-pink-400/30 flex items-center justify-center">
                <BookmarkCheck className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="font-black text-lg text-white">وایب‌بوک و استوری‌ساز گرافیکی</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                دفترچه یادداشت با هایلایت نئونی و فولدرهای شخصی + ساخت کارت استوری رنگی.
              </p>
            </div>

            <div className="md:col-span-3 p-6 rounded-3xl glass-card glass-card-hover space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center">
                <Palette className="w-6 h-6 text-sky-400" />
              </div>
              <h3 className="font-black text-lg text-white">۷ تم روز و شب + ۱۰۰٪ آفلاین</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                پالت‌های پاستل‌پاپ، غروب، نئون سایبری و OLED با ذخیره دائمی تنظیمات و فونت قابل تنظیم بدون نیاز به اینترنت.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ۷. بخش ویژه کاربران آیفون (iOS) و دسکتاپ با راهنمای ۳ مرحله‌ای */}
      <section id="ios-pwa" className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-[32px] p-7 sm:p-10 bg-gradient-to-br from-violet-900/50 via-fuchsia-900/35 to-cyan-900/40 border border-white/15 shadow-2xl space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-black text-cyan-300">
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>قابل نصب روی آیفون (iOS)، مک و ویندوز (PWA)</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black">
                  آیفون داری؟ بدون نیاز به اپ‌استور، آیه‌لند رو نصب کن! 
                </h2>
              </div>

              <a
                href={WEB_APP_URL}
                className="shrink-0 py-4 px-7 rounded-2xl bg-white text-slate-950 font-black text-sm hover:bg-slate-100 transition shadow-xl flex items-center justify-center gap-2"
              >
                <Globe className="w-5 h-5 text-fuchsia-600" />
                <span>اجرای نسخه وب آیه‌لند</span>
              </a>
            </div>

            {/* ۳ قدم تصویری نصب روی iOS */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-1.5">
                <span className="text-xs font-black text-amber-300">قدم اول</span>
                <div className="font-bold text-sm text-white">باز کردن در Safari</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  روی دکمه «اجرای نسخه وب آیه‌لند» بزن تا اپ در مرورگر سافاری باز بشه.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-1.5">
                <span className="text-xs font-black text-cyan-300">قدم دوم</span>
                <div className="font-bold text-sm text-white">لمس دکمه Share</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  آیکون اشتراک‌گذاری (مربع و فلش رو به بالا) در نوار پایین سافاری رو بزن.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-1.5">
                <span className="text-xs font-black text-emerald-300">قدم سوم</span>
                <div className="font-bold text-sm text-white">Add to Home Screen</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  گزینه Add to Home Screen رو انتخاب کن تا آیکون آیه‌لند بیاد روی صفحه گوشیت!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۸. فوتر */}
      <footer className="py-10 border-t border-white/10 text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src={`${BASE_PATH}/images/app_icon.png`}
              alt="آیه‌لند"
              className="w-8 h-8 rounded-xl border border-white/15"
            />
            <span className="font-bold text-slate-200">
              آیه‌لند | تفسیر ساده و خودمونی ۱۱۴ آیه قرآن
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={BAZAAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition font-bold"
            >
              کافه‌بازار
            </a>
            <a
              href={MYKET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition font-bold"
            >
              مایکت
            </a>
            <a href={WEB_APP_URL} className="hover:text-fuchsia-400 transition font-bold">
              نسخه وب (PWA)
            </a>
          </div>
        </div>
      </footer>

      {/* نوار دسترسی سریع پایین صفحه مخصوص موبایل */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-[#070812]/90 backdrop-blur-xl border-t border-white/15 flex items-center gap-2">
        <a
          href={BAZAAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs text-center"
        >
          کافه‌بازار
        </a>
        <a
          href={MYKET_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-black text-xs text-center"
        >
          مایکت
        </a>
        <a
          href={WEB_APP_URL}
          className="flex-1 py-2.5 rounded-xl bg-gradient-to-l from-violet-600 to-fuchsia-600 text-white font-black text-xs text-center"
        >
          نسخه وب
        </a>
      </div>

      {/* مودال بزرگ‌نمایی تمام‌صفحه اسکرین‌شات‌ها */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#0F1123] rounded-3xl border border-white/20 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span className="font-black text-sm text-white">{lightboxImage.title}</span>
              <button
                onClick={() => setLightboxImage(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 sm:p-5 flex justify-center bg-black/40">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[78vh] w-auto rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}