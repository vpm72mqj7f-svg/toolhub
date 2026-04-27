import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdBanner } from "@/components/ads/AdBanner";
import { AdAnchor } from "@/components/ads/AdAnchor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://toolhub.dev'),
  title: {
    default: 'ToolHub - Free Online Tools for Developers, SEOs & Designers',
    template: '%s | ToolHub',
  },
  description: 'Free online tools for developers, SEOs, and designers. JSON formatter, Base64 encoder, color picker, meta tag generator, and 25+ more tools. No signup required.',
  keywords: ['online tools', 'developer tools', 'seo tools', 'json formatter', 'base64 encoder', 'color picker', 'free tools'],
  openGraph: {
    type: 'website',
    siteName: 'ToolHub',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <Header />
        <AdBanner />
        <main className="flex-1 container mx-auto px-4 py-6">{children}</main>
        <Footer />
        <AdAnchor />
      </body>
    </html>
  );
}
