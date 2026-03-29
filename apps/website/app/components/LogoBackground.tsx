"use client";

import { usePathname } from "next/navigation";

export function LogoBackground() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  if (isHomePage) {
    return (
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.93), rgba(255, 255, 255, 0.93)), url('/branding/LOGO.svg')`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center top',
          backgroundSize: 'auto 500vmin',
        }}
      />
    );
  }

  // Settings for sub-pages (e.g. About, Programs, etc.)
  return (
    <div
      className="absolute top-[-100vmin] inset-0 pointer-events-none -z-10 opacity-50 transition-all duration-1000"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.96)), url('/branding/LOGO.svg')`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center top',
        backgroundSize: 'auto 300vmin',
      }}
    />
  );
}
