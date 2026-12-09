import { Geist, Geist_Mono } from 'next/font/google';
import { ABOUT_EXHIBIT } from '@/data/projects';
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

export const metadata = {
  title: `The Gallery — ${ABOUT_EXHIBIT.title} | 3D Architectural Portfolio`,
  description:
    'Walkable first-person 3D architectural art gallery showcasing full-stack web engineering, interactive WebGL systems, and developer tooling.',
  keywords: [
    '3D Portfolio',
    'Full-Stack Developer',
    'Next.js',
    'React Three Fiber',
    'Three.js',
    'WebGL',
    ABOUT_EXHIBIT.title,
  ],
  authors: [{ name: ABOUT_EXHIBIT.title }],
  openGraph: {
    title: `The Gallery — ${ABOUT_EXHIBIT.title}`,
    description:
      'Step inside a daylight architectural gallery where full-stack engineering projects hang as interactive framed works.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `The Gallery — ${ABOUT_EXHIBIT.title}`,
    description:
      'Explorable first-person 3D portfolio built with Next.js App Router and React Three Fiber.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f4f1ea',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
