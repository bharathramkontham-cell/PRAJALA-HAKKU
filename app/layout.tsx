import type { Metadata, Viewport } from 'next';
import { Inter, Noto_Sans_Telugu } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansTelugu = Noto_Sans_Telugu({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['telugu'],
  variable: '--font-telugu',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Prajala Hakku (ప్రజల హక్కు) | AI Welfare Scheme Navigator',
  description:
    'A bilingual guide to potential government welfare schemes for citizens of Telangana and Andhra Pradesh. Check possible matches and confirm current eligibility with official authorities.',
  keywords: [
    'Prajala Hakku',
    'Telangana schemes',
    'Andhra Pradesh schemes',
    'Rythu Bandhu',
    'Aasara Pension',
    'YSR Cheyutha',
    'Aarogyasri',
    'Govt welfare navigator',
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSansTelugu.variable}`}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
