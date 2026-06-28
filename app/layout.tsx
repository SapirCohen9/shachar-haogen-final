import './globals.css';
import type { Metadata } from 'next';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'שחר העוגן | חנות צבעים',
  description: 'אתר חנות צבעים מודרני למוצרי טמבור',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}<Footer /></body>
    </html>
  );
}
