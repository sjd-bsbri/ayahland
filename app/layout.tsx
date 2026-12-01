import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const vazirmatn = localFont({
  src: [
    {
      path: './fonts/Vazirmatn-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/Vazirmatn-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-vazirmatn',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'آیه‌لند | تفسیر ساده، خودمونی و امروزی ۱۱۴ آیه قرآن',
  description:
    'عمیق‌ترین مفاهیم قرآن کریم با لحن نسل زد، مقایسه تفسیر نمونه، نور و المیزان، واژه‌شناسی لمسی، ۱۲ چالش تدبر، کوئیز آرکید و استوری‌ساز گرافیکی.',
  icons: {
    icon: '/ayahland/images/app_icon.png',
    apple: '/ayahland/images/app_icon.png',
  },
  appleWebApp: {
    capable: true,
    title: 'آیه‌لند',
    statusBarStyle: 'black-translucent',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} scroll-smooth`}>
      <body
        className={`${vazirmatn.className} bg-[#070812] text-white antialiased selection:bg-fuchsia-500 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}