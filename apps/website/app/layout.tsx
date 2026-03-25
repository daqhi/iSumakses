import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/nav";
import Footer from "./components/footer";
import { PostHogProvider } from "./components/PostHogProvider";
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
  description: "Empowering Filipino youth to be digitally smart and financially equipped. Learn safe online habits and financial literacy to spark change in your community.",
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
    description: "Empowering Filipino youth to be digitally smart and financially equipped. Learn safe online habits and financial literacy to spark change in your community.",
    url: "/",
    siteName: "iSumakses",
    images: [
      {
        url: "/branding/LOGO.png",
        alt: "iSumakses — Empowering Youth Digitally & Financially",
      },
    ],
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "iSumakses | Empowering Youth Digitally & Financially",
    description: "Empowering Filipino youth to be digitally smart and financially equipped. Learn safe online habits and financial literacy to spark change in your community.",
    images: ["/branding/LOGO.png"],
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
    "@type": "Organization",
    name: "iSumakses",
    description: "Empowering Filipino youth to be digitally smart and financially equipped.",
    url: siteUrl,
    logo: `${siteUrl}/branding/LOGO.png`,
    sameAs: [],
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
      <body className={`${geistMono.variable} antialiased`}>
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
