import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import QueryProvider from '@/components/shared/QueryProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    default: 'WeatherHub – Real-time Weather Forecast',
    template: '%s | WeatherHub',
  },
  description:
    'WeatherHub provides beautiful real-time weather forecasts, hourly & 7-day predictions, air quality data, and UV index – powered by WeatherAPI.',
  keywords: ['weather', 'forecast', 'temperature', 'air quality', 'uv index', 'weatherhub'],
  authors: [{ name: 'WeatherHub' }],
  creator: 'WeatherHub',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://weatherhub.vercel.app',
    siteName: 'WeatherHub',
    title: 'WeatherHub – Real-time Weather Forecast',
    description:
      'Beautiful real-time weather forecasts with hourly & 7-day predictions, air quality, UV index and more.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'WeatherHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WeatherHub – Real-time Weather Forecast',
    description: 'Beautiful real-time weather forecasts with hourly & 7-day predictions.',
    images: ['/og-image.png'],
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
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
