import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SafarSeva | Indian Railway Companion',
  description: 'A unified Indian railway passenger companion demo for train status, ticket booking, food ordering and passenger complaints.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
