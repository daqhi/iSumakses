"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";

export default function EyeAnimation() {
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    const loadAnimation = async () => {
      try {
        const res = await fetch("/json/Eye.json");
        if (!res.ok) return;
        const data = await res.json();
        setAnimationData(data);
      } catch (err) {
        console.error("Failed to load Eye animation", err);
      }
    };

    loadAnimation();
  }, []);

  if (!animationData) return null;

  return <Lottie animationData={animationData} loop className="w-35 h-60" />;
}
