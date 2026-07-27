import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from 'next/font/google'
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
  title: "Raj Kisan Sawant — AI Engineer & Full Stack Developer",
  description: "Portfolio of Raj Kisan Sawant - 2x Hackathon Winner, AI Engineer, and Full Stack Developer",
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
      <body className="min-h-screen bg-black text-white font-sans">{children}</body>
    </html>
  );
}
