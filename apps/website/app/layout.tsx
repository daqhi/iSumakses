import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/nav";
import Footer from "./components/footer";
import { PostHogProvider } from "./components/PostHogProvider";
import { PostHogPageView } from "./components/PostHogPageView";
import { Suspense } from "react";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3010';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "iSumakses | Empowering Youth Digitally & Financially",
    template: "%s | iSumakses"
  },
  description: "Empowering youth to become digitally smart and financially equipped — from practicing safe online habits to saving their first peso and sparking change in their communities.",
  keywords: [
    "iSumakses",
    "youth empowerment",
    "digital literacy",
    "financial literacy",
    "online safety",
    "youth organization",
    "Philippines",
    "community development",
    "youth programs",
  ],
  authors: [{ name: "iSumakses" }],
  creator: "iSumakses",
  publisher: "iSumakses",
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/branding/LOGO.png",
    apple: "/branding/LOGO.png",
  },
  openGraph: {
    title: "iSumakses | Empowering Youth Digitally & Financially",
    description: "Empowering youth to become digitally smart and financially equipped — from practicing safe online habits to saving their first peso and sparking change in their communities.",
    url: "/",
    siteName: "iSumakses",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "iSumakses — Empowering Youth Digitally & Financially",
      },
    ],
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "iSumakses | Empowering Youth Digitally & Financially",
    description: "Empowering youth to become digitally smart and financially equipped — from practicing safe online habits to saving their first peso and sparking change in their communities.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "iSumakses",
  description: "Empowering youth to become digitally smart and financially equipped — from practicing safe online habits to saving their first peso and sparking change in their communities.",
  url: siteUrl,
  logo: `${siteUrl}/branding/LOGO.png`,
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistMono.variable} antialiased`}>
        <PostHogProvider>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          <Navbar />
          {children}
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  );
}
