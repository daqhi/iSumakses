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
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/branding/LOGO.png" },
    ],
    apple: "/branding/LOGO.png",
  },

  description: "Content management system for iSumakses",
  robots: {
    index: false,
    follow: false,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${axiforma.className} ${axiforma.variable} antialiased min-h-screen relative`}
      >
        <div 
          className="absolute inset-0 pointer-events-none -z-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.92)), url('/logo.svg')`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center top',
            backgroundSize: 'auto 500vmin',
          }}
        />
        {children}
      </body>
    </html>
  );
}
