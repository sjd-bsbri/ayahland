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
  Share2,
  WifiOff,
  Search,
  ChevronLeft,
  CheckCircle2,
  Flame,
  Layers,
  BookmarkCheck,
} from 'lucide-react';

const BASE_PATH = '/ayahland';
const BAZAAR_URL = 'https://cafebazaar.ir/app/com.example.AyahLand';
const MYKET_URL = 'https://myket.ir/app/com.example.AyahLand';
const WEB_APP_URL = `${BASE_PATH}/app/`;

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
    word: 'وُسْعَهَا: گنجایش و توان راحت (نه لب مرز ترکیدن!)',
    gradient: 'from-violet-600 to-cyan-500',
  },
  {
    mood: '🌱 امید در بحران',
    surah: 'سوره فاتحه • آیه ۵',
    arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    witty:
      'این آیه واکسن ضد چاپلوسیه! کسی که فقط بنده خداست، جلوی هیچ مدیر و مسئولی دولا و راست نمی‌شه!',
    word: 'إِيَّاكَ: فقط و فقط تو (انحصار مطلق قدرت)',
    gradient: 'from-emerald-500 to-lime-500',
  },
  {
    mood: '🦚 اخلاق و کاریزما',
    surah: 'سوره آل‌عمران • آیه ۱۵۹',
    arabic: 'وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ',
    witty:
      'حتی اگه پیغمبر خدا باشی و معجزه هم داشته باشی، ولی اخلاقت تند و تلخ باشه، مردم آنفالوت می‌کنن!',
    word: 'فَظًّا: تندخو و کسی که مثل سنگ برخورد می‌کنه',
    gradient: 'from-amber-500 to-pink-500',
  },
];

export default function HomePage() {
  const [activeShot, setActiveShot] = useState(0);
  const [activeVibe, setActiveVibe] = useState(0);

  return (
    <div className="min-h-screen bg-[#070812] bg-grid-pattern relative overflow-x-hidden">
      {/* هاله‌های نوری پس‌زمینه */}
      <div className="pointer-events-none fixed -top-40 -right-40 w-96 h-96 rounded-full bg-purple-600/25 blur-[120px]" />
      <div className="pointer-events-none fixed top-1/3 -left-40 w-96 h-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none fixed -bottom-40 right-1/4 w-96 h-96 rounded-full bg-fuchsia-600/20 blur-[120px]" />

      {/* ۱. نوار ناوبری شیشه‌ای (Navbar) */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#070812]/75 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <img
              src={`${BASE_PATH}/images/app_icon.png`}
              alt="لوگوی آیه‌لند"
              className="w-11 h-11 rounded-2xl shadow-lg shadow-purple-500/30 border border-white/20"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight bg-gradient-to-l from-cyan-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                  آیه‌لند
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  منتشر شد ✨
                </span>
              </div>
              <p className="text-xs text-slate-400">تفسیر ساده و خودمونی قرآن</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-slate-300">
            <a href="#features" className="hover:text-cyan-400 transition">
              امکانات خفن
            </a>
            <a href="#screenshots" className="hover:text-fuchsia-400 transition">
              اسکرین‌شات‌ها
            </a>
            <a href="#demo" className="hover:text-amber-300 transition">
              تست زنده
            </a>
            <a href="#ios-pwa" className="hover:text-emerald-400 transition">
              نسخه آیفون و وب
            </a>
          </nav>

          <a
            href={WEB_APP_URL}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black bg-gradient-to-l from-violet-600 via-fuchsia-600 to-cyan-500 hover:opacity-95 transition shadow-lg shadow-fuchsia-600/30"
          >
            <Globe className="w-4 h-4" />
            <span>اجرای آنلاین (وب)</span>
          </a>
        </div>
      </header>

      {/* ۲. بخش Hero (معرفی اصلی + دکمه‌های دانلود کافه‌بازار، مایکت و وب) */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          {/* ستون متن و دکمه‌ها */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs sm:text-sm font-extrabold text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>تفسیر ۱۱۴ آیه قرآن • ویژه نسل زد (کاملاً آفلاین)</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
              قرآن رو با{' '}
              <span className="bg-gradient-to-l from-cyan-400 via-fuchsia-500 to-amber-400 bg-clip-text text-transparent">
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition shadow-xl shadow-emerald-500/25"
              >
                <Download className="w-5 h-5" />
                <span>دانلود از کافه‌بازار</span>
              </a>

              <a
                href={MYKET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm transition shadow-xl shadow-sky-500/25"
              >
                <Smartphone className="w-5 h-5" />
                <span>دانلود از مایکت</span>
              </a>

              <a
                href={WEB_APP_URL}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-black text-sm transition backdrop-blur-md"
              >
                <Globe className="w-5 h-5 text-fuchsia-400" />
                <span>ورود به نسخه وب (آیفون / PC)</span>
              </a>
            </div>

            {/* آمار سریع زیر دکمه‌ها */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg mx-auto lg:mx-0">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xl sm:text-2xl font-black text-cyan-400">۱۱۴ آیه</div>
                <div className="text-xs text-slate-400 mt-0.5">پوشش کامل قرآن</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xl sm:text-2xl font-black text-fuchsia-400">۳ مرجع</div>
                <div className="text-xs text-slate-400 mt-0.5">نمونه، نور و المیزان</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xl sm:text-2xl font-black text-amber-400">۱۰۰٪ آفلاین</div>
                <div className="text-xs text-slate-400 mt-0.5">بدون نیاز به اینترنت</div>
              </div>
            </div>
          </div>

          {/* ستون تصویر اصلی اپ */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-2 rounded-[32px] bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 opacity-60 blur-xl" />
              <div className="relative rounded-[28px] overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
                <img
                  src={`${BASE_PATH}/images/main-image-AyahLand1.png`}
                  alt="محیط کاربری روز و شب اپلیکیشن آیه‌لند"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۳. تست زنده وایبِ آیات (Interactive Mini-Preview) */}
      <section id="demo" className="py-16 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <span className="text-xs font-black text-fuchsia-400 tracking-wider">
              ⚡ پیش‌نمایش زنده
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mt-2">
              یه طعم کوچیک از لحنِ خودمونی آیه‌لند!
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              روی یکی از حال‌وهواهای زیر بزن تا ببینی آیه‌لند چطوری آیات رو برات باز می‌کنه:
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 mb-6">
            {DEMO_VIBES.map((item, idx) => (
              <button
                key={item.mood}
                onClick={() => setActiveVibe(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  activeVibe === idx
                    ? `bg-gradient-to-l ${item.gradient} text-white shadow-lg`
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {item.mood}
              </button>
            ))}
          </div>

          <div className="p-[2px] rounded-3xl neon-card-border shadow-2xl">
            <div className="bg-[#0F1123] rounded-[22px] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span
                  className={`px-3.5 py-1 rounded-xl text-xs font-black bg-gradient-to-l ${DEMO_VIBES[activeVibe].gradient} text-white`}
                >
                  {DEMO_VIBES[activeVibe].surah}
                </span>
                <span className="text-xs text-slate-400 font-bold">
                  {DEMO_VIBES[activeVibe].mood}
                </span>
              </div>

              <p className="text-xl sm:text-2xl font-bold text-center py-2 text-white leading-loose">
                {DEMO_VIBES[activeVibe].arabic}
              </p>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xs font-black text-amber-300 mb-1.5">
                  ⚡ عصاره خودمونی تفسیر:
                </div>
                <p className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed">
                  {DEMO_VIBES[activeVibe].witty}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
                <span className="text-cyan-300 font-bold">
                  🔬 کالبدشکافی واژه: {DEMO_VIBES[activeVibe].word}
                </span>
                <a
                  href={WEB_APP_URL}
                  className="inline-flex items-center gap-1 text-fuchsia-400 font-black hover:underline"
                >
                  <span>مشاهده ۱۱۴ آیه در وب‌اپ</span>
                  <ChevronLeft className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۴. گالری تعاملی ۵ اسکرین‌شات واقعی اپلیکیشن */}
      <section id="screenshots" className="py-20 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-black text-cyan-400">
              📱 تورِ تصویری داخل برنامه
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">
              نگاهی به تمام بخش‌های آیه‌لند
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              هر بخش رو انتخاب کن تا تصاویر واقعی محیط برنامه و قابلیت‌هاش رو ببینی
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
                        ? 'bg-gradient-to-l from-violet-600/25 to-fuchsia-600/20 border-fuchsia-500/60 shadow-lg'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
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
                      <div className="mt-2 space-y-3">
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {shot.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {shot.highlights.map((h) => (
                            <span
                              key={h}
                              className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300"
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
              <div className="relative rounded-3xl overflow-hidden border-2 border-white/15 bg-slate-900 shadow-2xl">
                <img
                  src={SCREENSHOTS[activeShot].image}
                  alt={SCREENSHOTS[activeShot].title}
                  className="w-full h-auto object-cover transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۵. جدول امکانات کامل (Bento Grid) */}
      <section id="features" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-black text-amber-400">
              🚀 همه‌چیز در یک اپ
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">
              چرا نسل زد عاشقِ آیه‌لند می‌شه؟
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <FeatureCard
              icon={<Search className="w-6 h-6 text-cyan-400" />}
              title="فیلتر حال‌وهوا و سرچ دغدغه"
              desc="انتخاب آیه بر اساس استرس، روابط، امید، کاریزما و پول + جستجوی هوشمند."
            />
            <FeatureCard
              icon={<Layers className="w-6 h-6 text-fuchsia-400" />}
              title="تفسیر ۳ لایه + ۳ مرجع معتبر"
              desc="مقایسه در لحظه تفسیر نمونه، نور و المیزان در ۳ سطح: عصاره خودمونی، تفسیر روان و تحلیل عمیق."
            />
            <FeatureCard
              icon={<BookOpen className="w-6 h-6 text-amber-400" />}
              title="واژه‌های لمسی و شأن نزول"
              desc="لمس کلمات کلیدی برای کشف ظرافت‌های ادبی + داستان واقعی پشت‌صحنه نزول هر آیه."
            />
            <FeatureCard
              icon={<Rocket className="w-6 h-6 text-emerald-400" />}
              title="۱۲ چالش تدبر قدم‌به‌قدم"
              desc="از پروتکل ضد اورتینکینگ تا ماراتن ۱۱۴ آیه؛ ایستگاه‌ها رو فتح کن و +100 XP بونوس بگیر."
            />
            <FeatureCard
              icon={<Gamepad2 className="w-6 h-6 text-violet-400" />}
              title="کوئیزِ ۱۱۴ آیه"
              desc="مسابقه چهارگزینه‌ای در دو حالت آرکید و لیستی با راهنمای ۵۰/۵۰، سؤال شانسی و بونوس کومبو."
            />
            <FeatureCard
              icon={<Trophy className="w-6 h-6 text-yellow-400" />}
              title="سیستم XP، استریک و ۸ نشان"
              desc="محاسبه امتیاز واقعی از فعالیت‌ها، حفظ استریک روزانه و باز کردن ۸ نشان افتخار در پروفایل."
            />
            <FeatureCard
              icon={<BookmarkCheck className="w-6 h-6 text-pink-400" />}
              title="وایب‌بوک و استوری‌ساز گرافیکی"
              desc="دفترچه یادداشت با هایلایت نئونی و فولدرهای شخصی + ساخت کارت استوری."
            />
            <FeatureCard
              icon={<Palette className="w-6 h-6 text-sky-400" />}
              title="۷ تم روز و شب + ۱۰۰٪ آفلاین"
              desc="پالت‌های پاستل‌پاپ، غروب، نئون سایبری و OLED با ذخیره دائمی تنظیمات بدون نیاز به اینترنت."
            />
          </div>
        </div>
      </section>

      {/* ۶. بخش ویژه کاربران آیفون (iOS) و دسکتاپ */}
      <section id="ios-pwa" className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-violet-900/50 via-fuchsia-900/35 to-cyan-900/40 border border-white/15 shadow-2xl">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-black text-cyan-300">
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>قابل نصب روی آیفون (iOS)، مک و ویندوز (PWA)</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black">
                  آیفون داری؟ بدون نیاز به اپ‌استور، آیه‌لند رو نصب کن! 
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  فقط کافیه روی دکمه{' '}
                  <strong className="text-amber-300">«اجرای نسخه وب آیه‌لند»</strong>{' '}
                  بزنی تا برنامه توی مرورگر Safari باز بشه؛ بعد دکمه{' '}
                  <strong className="text-white">Share</strong> پایین صفحه رو بزن و گزینه{' '}
                  <strong className="text-cyan-300">Add to Home Screen</strong> رو انتخاب کن تا آیکون آیه‌لند مثل یه اپ اصلی بیاد روی صفحه گوشیت!
                </p>
              </div>
              <div className="md:col-span-4 flex flex-col gap-3">
                <a
                  href={WEB_APP_URL}
                  className="w-full py-4 px-6 rounded-2xl bg-white text-slate-950 font-black text-sm text-center hover:bg-slate-100 transition shadow-xl flex items-center justify-center gap-2"
                >
                  <Globe className="w-5 h-5 text-fuchsia-600" />
                  <span>اجرای نسخه وب آیه‌لند</span>
                </a>
                <div className="flex gap-2">
                  <a
                    href={BAZAAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-3 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-bold text-xs text-center hover:bg-emerald-500/30 transition"
                  >
                    کافه‌بازار
                  </a>
                  <a
                    href={MYKET_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-3 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-300 font-bold text-xs text-center hover:bg-sky-500/30 transition"
                  >
                    مایکت
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ۷. فوتر */}
      <footer className="py-10 border-t border-white/10 text-center text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src={`${BASE_PATH}/images/app_icon.png`}
              alt="آیه‌لند"
              className="w-7 h-7 rounded-lg"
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
              className="hover:text-emerald-400 transition"
            >
              صفحه کافه‌بازار
            </a>
            <a
              href={MYKET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition"
            >
              صفحه مایکت
            </a>
            <a href={WEB_APP_URL} className="hover:text-fuchsia-400 transition">
              نسخه وب (PWA)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="p-5 rounded-3xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 transition space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-black text-base text-white">{title}</h3>
      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}