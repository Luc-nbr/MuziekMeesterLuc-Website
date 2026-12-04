import type { Metadata, Viewport } from 'next';
import { Fredoka, Nunito } from 'next/font/google';
import Providers from '@/components/Providers';
import './globals.css';

const display = Fredoka({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--font-body' });

export const metadata: Metadata = {
  metadataBase: new URL('https://muziekmeesterluc.nl'),
  title: 'MuziekMeesterLuc',
  description:
    'Liedjes om mee te spelen, lesplannen en digitaal lesmateriaal voor muziekles op de basisschool. Door MuziekMeesterLuc.',
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'MuziekMeesterLuc',
    description: 'Liedjes, lesplannen en speelse tools voor muziekles op de basisschool.',
    images: [{ url: '/img/og-image.jpg', width: 1200, height: 630 }],
    locale: 'nl_NL',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#dcf0fc', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${display.variable} ${body.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
