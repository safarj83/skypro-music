import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';

import StoreProvider from '@/store/StoreProvider';

import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Skypro.Music',
  description: 'Музыкальный сервис Skypro.Music',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru" className={montserrat.variable}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
