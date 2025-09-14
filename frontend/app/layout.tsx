import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'ONE LINE ENGINEERING LTD — Electrical Engineering & Manufacturing | Lagos',
  description: 'CAC-certified provider of electrical engineering, component fabrication and automotive parts in Lagos, Nigeria. RC 8586598.',
  keywords: 'electrical engineering Lagos, manufacturing Nigeria, automotive parts Lagos, component fabrication, ONE LINE ENGINEERING',
  authors: [{ name: 'ONE LINE ENGINEERING LTD' }],
  creator: 'ONE LINE ENGINEERING LTD',
  openGraph: {
    title: 'ONE LINE ENGINEERING LTD — Professional Electrical Engineering',
    description: 'CAC-certified provider of electrical engineering, component fabrication and automotive parts in Lagos, Nigeria.',
    url: 'https://onelineengineering.com',
    siteName: 'ONE LINE ENGINEERING LTD',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/placeholders/logo-og.png',
        width: 1200,
        height: 630,
        alt: 'ONE LINE ENGINEERING LTD - Electrical Engineering & Manufacturing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ONE LINE ENGINEERING LTD — Electrical Engineering & Manufacturing',
    description: 'CAC-certified provider of electrical engineering and manufacturing services in Lagos, Nigeria.',
    images: ['/placeholders/logo-og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}