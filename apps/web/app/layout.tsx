import './globals.css';
import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Inter } from 'next/font/google';
import { StickyCTA } from '@/components/StickyCTA';
import { CookieConsent } from '@/components/CookieConsent';
import { SeoSchema } from '@/components/SeoSchema';
import { Analytics } from '@/components/Analytics';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'EUA Conecta',
  description: 'Assessoria completa para brasileiros nos EUA',
  openGraph: {
    title: 'EUA Conecta',
    description: 'Assessoria completa para brasileiros nos EUA',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EUA Conecta',
    description: 'Assessoria completa para brasileiros nos EUA'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <SeoSchema />
      </head>
      <body className={inter.className}>
        <Analytics />
        <Header />
        {children}
        <Footer />
        <CookieConsent />
        <StickyCTA />
      </body>
    </html>
  );
}
