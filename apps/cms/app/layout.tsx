import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const axiforma = localFont({
  src: [
    { path: "../src/fonts/Axiforma/Axiforma-Light.ttf", weight: "300", style: "normal" },
    { path: "../src/fonts/Axiforma/Axiforma-Regular.ttf", weight: "400", style: "normal" },
    { path: "../src/fonts/Axiforma/Axiforma-Medium.ttf", weight: "500", style: "normal" },
    { path: "../src/fonts/Axiforma/Axiforma-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../src/fonts/Axiforma/Axiforma-Bold.ttf", weight: "700", style: "normal" },
    { path: "../src/fonts/Axiforma/Axiforma-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-axiforma",
});

export const metadata: Metadata = {
  title: {
    default: "iSumakses CMS",
    template: "%s | iSumakses CMS",
  },
  description: "Content management system for iSumakses",
  robots: {
    index: false,
    follow: false,
  },
};

import { PostHogProvider } from "./components/PostHogProvider";
import { PostHogPageView } from "./components/PostHogPageView";
import { Suspense } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${axiforma.className} ${axiforma.variable} antialiased`}
      >
        <PostHogProvider>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
