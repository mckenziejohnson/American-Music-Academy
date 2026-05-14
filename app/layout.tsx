import type { Metadata } from 'next';
import { Fraunces, Roboto } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RevealScript from '@/components/RevealScript';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
  weight: ['300', '400', '500', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://americanmusicacademy.com'),
  title: {
    default: 'American Music Academy — Voice, Instrument & Acting Lessons in San Diego',
    template: '%s · American Music Academy',
  },
  description:
    'Private voice, instrument, and acting lessons across San Diego County and online. Two career musicians, fifty years of teaching, students of every age. Book a free trial lesson.',
  openGraph: {
    title: 'American Music Academy',
    description:
      'Private voice, instrument, and acting lessons across San Diego County and online. Fifty years of teaching, students of every age.',
    url: 'https://americanmusicacademy.com',
    siteName: 'American Music Academy',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'American Music Academy',
    description:
      'Private voice, instrument, and acting lessons across San Diego County and online.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${roboto.variable}`}>
      <body className="font-body bg-ivory text-ink antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <RevealScript />
      </body>
    </html>
  );
}
