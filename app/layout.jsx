import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import CustomCursor from '@/components/CustomCursor';
import Chatbot from '@/components/Chatbot';
import FloatingSocials from '@/components/FloatingSocials';
import FloatingPhone from '@/components/FloatingPhone';

const manrope = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

const inter = DM_Sans({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata = {
  title: 'Ankoder — AI Development Agency',
  description:
    'Ankoder builds AI agents, workflow automations and AI-powered products for founders and business owners worldwide.',
  keywords: [
    'Ankoder',
    'AI development agency',
    'AI agents',
    'AI chatbots',
    'Workflow automation',
    'AI product MVP',
    'Generative AI',
    'LLM applications',
    'RAG',
    'AI integration',
    'Web and mobile app development',
    'Ankit Singh',
  ],
  authors: [{ name: 'Ankit Singh', url: 'https://ankoder.com' }],
  creator: 'Ankoder',
  metadataBase: new URL('https://ankoder.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ankoder.com',
    title: 'Ankoder — AI Development Agency',
    description:
      'AI agents, workflow automation and AI-powered products for founders and business owners worldwide.',
    siteName: 'Ankoder',
    images: [
      {
        url: '/images/ankit-profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Ankoder — AI Development Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankoder — AI Development Agency',
    description:
      'AI agents, workflow automation and AI-powered products for founders and business owners worldwide.',
    creator: '@AnkitSingh711_',
    images: ['/images/ankit-profile.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  alternates: {
    canonical: 'https://ankoder.com',
  },
  verification: {
    google: '846d3ee06a003fce',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-inter antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Ankoder',
              url: 'https://ankoder.com',
              description:
                'AI development agency building AI agents, workflow automations and AI-powered products for founders and business owners worldwide.',
              founder: {
                '@type': 'Person',
                name: 'Ankit Singh',
                jobTitle: 'Founder',
                sameAs: ['https://linkedin.com/in/ankit-singh2127', 'https://github.com/ankitsingh711'],
              },
              address: { '@type': 'PostalAddress', addressLocality: 'Lucknow', addressCountry: 'IN' },
              sameAs: [
                'https://www.linkedin.com/company/ankoder',
                'https://www.youtube.com/@ankkoder',
              ],
              knowsAbout: ['AI agents', 'AI chatbots', 'Workflow automation', 'Generative AI', 'RAG', 'LLM applications', 'Web development', 'Mobile app development'],
            }),
          }}
        />
        <ThemeProvider>
          <CustomCursor />
<FloatingSocials />
          <FloatingPhone />
          <Chatbot />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
