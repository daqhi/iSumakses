import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/nav";
import Footer from "./components/footer";
import { PostHogProvider } from "./components/PostHogProvider";
import { Suspense } from "react";
import { LogoBackground } from "./components/LogoBackground";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.isumakses.com').replace(/^http:\/\//i, 'https://');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "i-SUMAKSES | Empowering Youth Digitally & Financially",
    template: "%s | i-SUMAKSES"
  },
  description: "Empowering Filipino youth to be digitally smart and financially equipped. Learn safe online habits and financial literacy to spark change in your community.",
  keywords: [
    "i-SUMAKSES",
    "i-Sumakses",
    "isumakses",
    "i sumakses",
    "Sakses",
    "ITU Generation Connect",
    "digital literacy Philippines",
    "financial literacy for youth",
    "online safety Philippines",
    "youth empowerment",
    "community-based learning",
    "digital citizenship",
    "Filipino youth pioneers",
  ],
  authors: [{ name: "i-SUMAKSES" }],
  creator: "i-SUMAKSES",
  publisher: "i-SUMAKSES",
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/branding/LOGO.png",
    apple: "/branding/LOGO.png",
  },
  openGraph: {
    title: "i-Sumakses | Empowering Youth Digitally & Financially",
    description: "Empowering Filipino youth to be digitally smart and financially equipped. Learn safe online habits and financial literacy to spark change in your community.",
    url: "/",
    siteName: "i-SUMAKSES",
    images: [
      {
        url: "https://www.isumakses.com/og-image.png",
        alt: "i-SUMAKSES — Empowering Youth Digitally & Financially",
      },
    ],
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "i-SUMAKSES | Empowering Youth Digitally & Financially",
    description: "Empowering Filipino youth to be digitally smart and financially equipped. Learn safe online habits and financial literacy to spark change in your community.",
    images: ["https://www.isumakses.com/og-image.png"],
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

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "i-SUMAKSES",
    "alternateName": ["isumakses", "i sumakses", "i-Sumakses"],
    "url": siteUrl,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "i-SUMAKSES",
    "alternateName": ["isumakses", "i sumakses", "i-Sumakses", "Sakses"],
    "description": "Empowering Filipino youth to be digitally smart and financially equipped.",
    "url": siteUrl,
    "logo": `${siteUrl}/branding/LOGO.png`,
    "sameAs": [
      "https://www.facebook.com/isumakses",
      "https://www.instagram.com/isumakses",
      "https://www.tiktok.com/@isumakses"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl
      }
    ]
  }
];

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
      <body className={`${geistMono.variable} antialiased min-h-screen relative`}>
        <LogoBackground />

        <PostHogProvider>
          <Suspense fallback={null}>
          </Suspense>
          <Navbar />
          {children}
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  );
}
