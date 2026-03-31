"use client";

import { useEffect, useRef, useState } from "react";

interface StatsProps {
  initialStats?: {
    online_reach?: number;
    socmed_followers?: number;
    schools_reached?: number;
    youth_empowered?: number;
    programs_conducted?: number;
    communities_reached?: number;
    partners?: number;
  } | null;
  content?: {
    description?: string;
  };
}

export default function Stats({ initialStats, content }: StatsProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { label: "Online Reach Through Digital Awareness Campaigns", value: initialStats?.online_reach || 0, suffix: "+" },
    { label: "Social Media Followers", value: initialStats?.socmed_followers || 0, suffix: "+" },
    { label: "Youth Empowered Through Face-to-Face Learning", value: initialStats?.youth_empowered || 0, suffix: "+" },
    { label: "Workshops and Community Engagements Conducted", value: initialStats?.programs_conducted || 0, suffix: "+" },
    { label: "Schools Reached Across Iligan City", value: initialStats?.schools_reached || 0, suffix: "+" },
  ];

  return (
    <div ref={sectionRef} className="bg-gray-50/50 py-12 md:py-20 lg:py-24 overflow-hidden relative ">
      <div className={`max-w-7xl mx-auto space-x-10 px-4 sm:px-6 lg:px-8 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Header Section */}
          <div className="lg:col-span-4 space-y-4 md:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-color3 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-color3"></span>
              </span>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Our Impact</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.1]">
              Building <span className="text-color3">Sakses</span> Across Communities
            </h2>
            {content?.description && (
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
                {content.description}
              </p>
            )}
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-8">
            <div className="bg-gradient-to-tr from-white via-white to-[#00A5FF]/5 rounded-[1.5rem] md:rounded-[2.5rem] p-6 border-4 border-dashed sm:p-8 md:p-12 border-slate-400">
              {/* Primary Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12 relative">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="space-y-2 text-center sm:text-left">
                    <div className="text-4xl md:text-5xl lg:text-6xl font-black text-color3 tracking-tight">
                      <CountUp end={stat.value} suffix={stat.suffix} startOn={isVisible} />
                    </div>
                    <div className="text-[10px] md:text-xs lg:text-sm font-bold text-slate-400 uppercase tracking-widest leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
                {/* Vertical Divider */}
                <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200"></div>
              </div>

              {/* Secondary Stats */}
              <div className="pt-8 md:pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                {stats.slice(2).map((stat, index) => (
                  <div key={index} className="space-y-1 text-center sm:text-left">
                    <div className="text-2xl md:text-3xl font-black text-color3">
                      <CountUp end={stat.value} suffix={stat.suffix} startOn={isVisible} />
                    </div>
                    <div className="text-[9px] md:text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// for stat animation
function CountUp({ end, suffix, startOn }: { end: number; suffix?: string; startOn?: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (startOn === false) return; // Wait until explicitly told to start

    const duration = 1500; // 1.5s for smoother feel
    const fps = 60;
    const totalFrames = Math.round((duration / 1000) * fps);
    let frame = 0;

    const interval = setInterval(() => {
      frame += 1;
      const linearProgress = Math.min(frame / totalFrames, 1);
      const easedProgress = 1 - Math.pow(1 - linearProgress, 5); // smoother ease-out
      const value = Math.round(end * easedProgress);
      setCount(value);

      if (linearProgress === 1) {
        clearInterval(interval);
      }
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [end, startOn]);

  return <span>{count.toLocaleString()}{suffix ?? ""}</span>;
}
