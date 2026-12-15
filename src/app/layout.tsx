import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import CustomCursor from '../components/CustomCursor';
import FuturisticBackground from '../components/FuturisticBackground';

export const viewport: Viewport = {
  themeColor: '#070D17',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Rudra Murthy | UI/UX Designer & Product Designer',
  description:
    'Portfolio of Rudra Murthy, a UI/UX Designer focused on digital product design, user research, visual storytelling and AI-assisted design.',
  keywords: [
    'Rudra Murthy',
    'UI/UX Designer',
    'Product Designer',
    'DocuFindr',
    'Trippo',
    'Healytics',
    'Design Systems',
    'Figma',
    'User Research',
    'Visual Storytelling',
    'Healthcare SaaS',
    'Tamil Nadu'
  ],
  authors: [{ name: 'Rudra Murthy' }],
  creator: 'Rudra Murthy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://rudramurthy.design',
    title: 'Rudra Murthy | UI/UX Designer & Product Designer',
    description:
      'Portfolio of Rudra Murthy, a UI/UX Designer focused on digital product design, user research, visual storytelling and AI-assisted design.',
    siteName: 'Rudra Murthy Portfolio'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rudra Murthy | UI/UX Designer & Product Designer',
    description:
      'Portfolio of Rudra Murthy, a UI/UX Designer focused on digital product design, user research, visual storytelling and AI-assisted design.'
  },
  icons: {
    icon: '/favicon.ico',
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark bg-[#070D17]">
      <body className="bg-transparent text-[#F1F6FA] selection:bg-[#19B5C8] selection:text-[#070D17] antialiased">
        <FuturisticBackground />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
