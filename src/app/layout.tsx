import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import { Bangers, Permanent_Marker, Courier_Prime, Caveat } from 'next/font/google';
import './globals.css';

const bangers = Bangers({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bangers',
});

const permanentMarker = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-marker',
});

const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-courier',
});

const caveat = Caveat({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-caveat',
});

export const metadata: Metadata = {
  title: 'DEADLINE! - Academic Conference Tracker',
  description: 'Track academic conference deadlines with style. HCI, CG, AI, CV, NLP conferences all in one place.',
  keywords: ['academic conference', 'deadline', 'CFP', 'HCI', 'computer graphics', 'machine learning', 'computer vision', 'NLP'],
  authors: [{ name: 'DEADLINE! Team' }],
  generator: 'Coze Code',
  openGraph: {
    title: 'DEADLINE! - Academic Conference Tracker',
    description: 'Track academic conference deadlines with pop art style.',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="en">
      <body className={`${bangers.variable} ${permanentMarker.variable} ${courierPrime.variable} ${caveat.variable} antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
