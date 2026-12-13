import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'For chinnuoo — a little apology',
  description: 'A tiny animated apology made with a lot of heart.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
