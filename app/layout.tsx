import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta'
});

export const metadata: Metadata = {
  title: 'Agentic Digital Marketing | Growth-Focused Campaigns',
  description:
    'Agentic Digital Marketing delivers ROI-focused strategies across Meta Ads, Google Ads, SEO, and funnel optimization for ambitious brands.',
  metadataBase: new URL('https://agentic-3207139c.vercel.app'),
  openGraph: {
    title: 'Agentic Digital Marketing | ROI-Focused Growth',
    description:
      'Full-funnel digital marketing partner specializing in paid media, SEO, and performance reporting.',
    url: 'https://agentic-3207139c.vercel.app',
    siteName: 'Agentic Digital Marketing',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4',
        width: 1200,
        height: 630,
        alt: 'Digital marketing strategy session'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agentic Digital Marketing',
    description:
      'ROI-driven digital marketing partner delivering Meta Ads, Google Ads, SEO, and conversion strategy.',
    creator: '@agentic_marketing'
  },
  keywords: [
    'digital marketing agency',
    'meta ads',
    'google ads',
    'seo services',
    'lead generation',
    'performance marketing'
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950">
        {children}
      </body>
    </html>
  );
}
