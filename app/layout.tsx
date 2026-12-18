import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from 'next/font/google'
import LenisProvider from '@/components/LenisProvider'
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Raj Sawant",
  description: "Portfolio of Raj Sawant - AI Engineer, Full Stack Developer, and Hackathon Winner",
  icons: {
    icon: [{ url: "/site-icon.png", type: "image/png" }],
    shortcut: [{ url: "/site-icon.png", type: "image/png" }],
    apple: [{ url: "/site-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${spaceMono.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-screen bg-black text-white font-sans">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
