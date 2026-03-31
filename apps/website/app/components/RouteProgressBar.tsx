"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function RouteProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isAnimating, setIsAnimating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Start animation on path/param change
    setIsAnimating(true);
    setProgress(30);

    const timer = setTimeout(() => {
        setProgress(60);
    }, 100);

    const timer2 = setTimeout(() => {
        setProgress(100);
        setTimeout(() => {
            setIsAnimating(false);
            setProgress(0);
        }, 300);
    }, 400);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, [pathname, searchParams]);

  if (!isAnimating) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] pointer-events-none">
      <div 
        className="h-[3px] bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
