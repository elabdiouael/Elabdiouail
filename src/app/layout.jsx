import { Bodoni_Moda, El_Messiri, Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { OG_CONFIG } from '@/config/og.config';
import { SITE_URL, publicUrl } from '@/config/site.config';
import { shareCardAlt } from '@/lib/shareCard';
import { PROFILE } from '@/data/cv';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

/** The headlines of the 2D portfolio: Latin letters drawn with the curves of Arabic ones. */
const messiri = El_Messiri({
  variable: '--font-messiri',
  subsets: ['latin'],
  display: 'swap',
});

/** Zelli's words: the hairlines and swelling strokes of engraved jewellery. */
const bodoni = Bodoni_Moda({
  variable: '--font-bodoni',
  subsets: ['latin'],
  axes: ['opsz'],
  display: 'swap',
});

/** Share card from the /og.png route; publicUrl keeps it right under a sub-path (GitHub Pages). */
const shareImages = [{ url: publicUrl('/og.png'), ...OG_CONFIG.size, alt: shareCardAlt }];

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROFILE.name} — Interactive Engineering Museum | 3D Portfolio`,
  description:
    'Walk through a photoreal contemporary museum: career timeline, CV and video exhibits of full-stack and real-time 3D engineering projects.',
  keywords: [
    '3D Portfolio',
    'Full-Stack Developer',
    'Next.js',
    'React Three Fiber',
    'Three.js',
    'WebGL',
    PROFILE.name,
  ],
  authors: [{ name: PROFILE.name }],
  appleWebApp: { capable: true, title: 'Museum', statusBarStyle: 'default' },
  openGraph: {
    title: `${PROFILE.name} — Interactive Engineering Museum`,
    description:
      'Step inside a sunlit travertine-and-concrete museum where engineering projects play on museum-grade video walls.',
    type: 'website',
    locale: 'en_US',
    images: shareImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.name} — Interactive Engineering Museum`,
    description:
      'Explorable first-person 3D portfolio built with Next.js App Router and React Three Fiber.',
    images: shareImages,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover', // the museum fills phones with a notch; the HUD keeps to the safe area
  themeColor: '#f4f1ea',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${messiri.variable} ${bodoni.variable}`}>
      <body>{children}</body>
    </html>
  );
}
