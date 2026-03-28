"use client";

import { createClient } from "@repo/supabase/client";
import { Program } from "@repo/supabase/types";
import { useEffect, useRef, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { usePostHog } from 'posthog-js/react'
import NextImage from "next/image";
import CardSwap, { Card } from "./components/other-animations/CardSwap.jsx";
import LogoLoop from "./components/other-animations/LogoLoop.jsx";
import TiltedCard from "./components/other-animations/TiltedCard.jsx";
import "./globals.css";
import Upcoming from "./programs/upcoming/page.js";


export default function Home() {
  return (
    <div>
      <HeroBanner />
      <Stats />
      <WhatWeDo />
      <UpcomingPrograms />
      <Question />
    </div>
  );
}


function HeroBanner() {
  const router = useRouter();
  const posthog = usePostHog();
  const [cardSize, setCardSize] = useState({ width: 600, height: 380 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      setIsDesktop(window.innerWidth >= 1024);

      if (window.innerWidth >= 1536) {
        setCardSize({ width: 680, height: 440 });
        return;
      }
      if (window.innerWidth >= 1280) {
        setCardSize({ width: 620, height: 400 });
        return;
      }
      if (window.innerWidth >= 1024) {
        setCardSize({ width: 560, height: 360 });
        return;
      }
      setCardSize({ width: 500, height: 320 });
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div id="hero-banner" className="relative flex min-h-[800px] flex-col overflow-hidden px-4 pt-20 lg:py-20 sm:px-8 lg:flex-row lg:px-16 xl:px-20">
      <div className="absolute inset-0 z-0">
        <img 
          src='/images/herobanner.jpg' 
          alt="Hero Background" 
          className="h-full w-full object-cover pointer-events-none" 
        />
        <div className="absolute inset-0 bg-white/10"></div>
      </div>
      <div className="z-10 flex w-full flex-col justify-center pt-6 lg:w-1/2 lg:pt-10 xl:w-[44%] animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out fill-mode-forwards">
        <h1 className="mb-1 mt-5 lg:mb-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl xl:text-[70px] xl:leading-none">
          Step by Step to Digital and Financial Sakses
        </h1>
        <p className="max-w-xl py-5 text-base text-white sm:text-lg">
          i-SUMAKSES empowers youth and communities with practical skills in digital
          safety and financial literacy for today’s connected world.
        </p>

        <div className="flex flex-wrap text-sm lg:text-base pt-5 gap-3 sm:gap-4 delay-300 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-forwards">
          <button
            className="bg-white text-color3 font-bold py-3 px-6 rounded-xl hover:shadow-lg hover:bg-gray-100 transition duration-300"
            onClick={() => {
              posthog.capture('hero_join_movement_clicked')
              router.push('/get-involved/join-us')
            }}
          >
            Join the Movement
            <ArrowRight className="ml-2 inline h-5" strokeWidth={"2.5px"} />
          </button>
          <button
            className="bg-[#ffffff00] border-2 text-white border-white font-bold py-3 px-6 rounded-xl backdrop-blur-md hover:bg-[#ffffff33] hover:shadow-md transition duration-300"
            onClick={() => {
              posthog.capture('hero_explore_programs_clicked')
              router.push('/programs/upcoming')
            }}
          >
            Explore Programs
          </button>
        </div>
      </div>

      <div className="z-10 mt-10 flex w-full flex-1 items-center justify-center lg:mt-0 lg:w-1/2 lg:justify-end lg:pr-8 xl:w-[56%] xl:pr-20 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500 ease-out fill-mode-forwards">
        <div className="relative flex h-0 w-full max-w-[520px] items-center justify-center md:min-h-[280px] md:max-w-[560px] lg:min-h-[360px] lg:max-w-[620px] xl:min-h-[420px] xl:max-w-[700px]">
          {!isDesktop ? (
            <></>
          ) : (
            <CardSwap
              cardDistance={60}
              verticalDistance={70}
              delay={5000}
              pauseOnHover={false}
              width={cardSize.width}
              height={cardSize.height}
              onCardClick
              skewAmount={6}
              easing="elastic"
            >
              {/* @ts-ignore */}
              <Card style={{ backgroundColor: "#FEE28E", color: "black" }} className="overflow-hidden">
                <img src="/images/1.jpg" alt="Hero Image" className="h-full w-full object-cover object-center" />
              </Card>

              {/* @ts-ignore */}
              <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden">
                <img src="/images/3.jpg" alt="Hero Image" className="h-full w-full object-cover object-center" />
              </Card>

              {/* @ts-ignore */}
              <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden">
                <img src="/images/community.jpg" alt="Hero Image" className="h-full w-full object-cover object-center" />
              </Card>
            </CardSwap>
          )}
        </div>
      </div>
    </div>
  )
}


function Stats() {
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

  const defaultStats = [
    { label: "Online Reach Through Digital Awareness Campaigns", value: 0, suffix: "+" },
    { label: "Social Media Followers", value: 0, suffix: "+" },
    { label: "Youth Empowered Through Face-to-Face Learning", value: 0, suffix: "+" },
    { label: "Workshops and Community Engagements Conducted", value: 0, suffix: "+" },
    { label: "Schools Reached Across Iligan City", value: 0, suffix: "+" },
  ];

  const [stats, setStats] = useState(defaultStats);

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient();
      const { data } = await supabase.from('site_settings').select('value').eq('key', 'stats').single();
      const value = data?.value as { online_reach?: number; socmed_followers?: number; schools_reached?: number; youth_empowered?: number; programs_conducted?: number; communities_reached?: number; partners?: number } | null;
      if (value) {
        setStats([
          { label: "Online Reach Through Digital Awareness Campaigns", value: value.online_reach || 0, suffix: "+" },
          { label: "Social Media Followers", value: value.socmed_followers || 0, suffix: "+" },
          { label: "Youth Empowered Through Face-to-Face Learning", value: value.youth_empowered || 0, suffix: "+" },
          { label: "Workshops and Community Engagements Conducted", value: value.programs_conducted || 0, suffix: "+" },
          { label: "Schools Reached Across Iligan City", value: value.schools_reached || 0, suffix: "+" },
        ]);
      }
    };
    fetchStats();
  }, []);

    return (
    <div ref={sectionRef} className="bg-gray-50/50 py-12 md:py-20 lg:py-24 overflow-hidden relative border-y border-slate-100">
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
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-8">
            <div className="bg-gradient-to-tr from-white via-white to-[#00A5FF]/5 rounded-[1.5rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-12 border border-slate-100">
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


function CardImageCarousel({ images, alt, height, width, tiltRotate = 6 }: { images: string[], alt: string, height: string, width: string, tiltRotate?: number }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative h-full w-full">
      <TiltedCard
        imageSrc={images[currentIndex]}
        altText={`${alt} - Image ${currentIndex + 1}`}
        containerHeight={height}
        containerWidth={width}
        imageHeight={height}
        imageWidth={width}
        rotateAmplitude={tiltRotate}
        scaleOnHover={1.02}
        showMobileWarning={false}
        showTooltip={false}
        displayOverlayContent={false}
      />
      {/* Indicator dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all duration-300 ${i === currentIndex ? "w-4 bg-white" : "w-1 bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}

function WhatWeDo() {
  const router = useRouter();
  const posthog = usePostHog();
  const [cardSize, setCardSize] = useState({ height: "420px", width: "320px" });
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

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

  const cards = [
    {
      images: [
        "images/1.jpg",
        "https://picsum.photos/seed/is1/800/600",
        "https://picsum.photos/seed/is2/800/600",
      ],
      alt: "Social Media and Campaigns",
      title: "Social Media and Campaigns",
      desc: "Educating through engaging social media campaigns.",
      link: "https://www.facebook.com/isumakses"
    },
    {
      images: [
        "images/2.jpg",
        "https://picsum.photos/seed/is3/800/600",
        "https://picsum.photos/seed/is4/800/600",
      ],
      alt: "Community Workshops and Learning Sessions",
      title: "Community Workshops and Learning Sessions",
      desc: "Direct face-to-face empowerment workshops.",
      link: "/programs/past"
    },
    {
      images: [
        "images/3.jpg",
        "https://picsum.photos/seed/is5/800/600",
        "https://picsum.photos/seed/is6/800/600",
      ],
      alt: "School and Community Partnerships",
      title: "School and Community Partnerships",
      desc: "Partnering with schools and communities for broader impact.",
      link: "/about/partners"
    },
  ];

  useEffect(() => {
    const updateCardSize = () => {
      const isMobileView = window.innerWidth < 1024;
      setIsMobile(isMobileView);

      if (window.innerWidth >= 1280) {
        setCardSize({ height: "200px", width: "320px" });
        return;
      }
      if (window.innerWidth >= 1024) {
        setCardSize({ height: "200px", width: "280px" });
        return;
      }
      if (window.innerWidth >= 640) {
        setCardSize({ height: "200px", width: "300px" });
        return;
      }
      setCardSize({ height: "200px", width: "260px" });
    };

    updateCardSize();
    window.addEventListener("resize", updateCardSize);
    return () => window.removeEventListener("resize", updateCardSize);
  }, []);

  const goToPrevious = () => {
    if (isAnimating) return;
    const newSlide = activeSlide === 0 ? cards.length - 1 : activeSlide - 1;
    posthog.capture('wwd_carousel_navigated', { direction: 'prev', slide_index: newSlide });
    
    setDirection(-1);
    setIsAnimating(true);
    setTimeout(() => {
      setActiveSlide(newSlide);
      setIsAnimating(false);
    }, 300);
  };

  const goToNext = () => {
    if (isAnimating) return;
    const newSlide = activeSlide === cards.length - 1 ? 0 : activeSlide + 1;
    posthog.capture('wwd_carousel_navigated', { direction: 'next', slide_index: newSlide });
    
    setDirection(1);
    setIsAnimating(true);
    setTimeout(() => {
      setActiveSlide(newSlide);
      setIsAnimating(false);
    }, 300);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = event.changedTouches[0].clientX;
    if (touchStartX.current === null || touchEndX.current === null) return;
    const swipeDistance = touchStartX.current - touchEndX.current;
    if (Math.abs(swipeDistance) < 40) return;
    swipeDistance > 0 ? goToNext() : goToPrevious();
  };

  return (
    <div ref={sectionRef} className="relative overflow-hidden  py-7 md:py-14 lg:py-20">
      {/* Background Subtle Accents */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-slate-80 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-color4/5 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      
      <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 md:mb-16 gap-8 text-center md:text-left">
          <div className="">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
              <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 transition-transform duration-500 hover:scale-110">
                <NextImage 
                  src="/branding/LOGO.png" 
                  alt="i-SUMAKSES Logo" 
                  fill 
                  className="object-contain"
                />
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex flex-col items-start px-4 py-1.5">
                <span className="text-color3 font-black tracking-widest text-[10px] sm:text-base uppercase">The 3 Pillars</span>
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Empowering the Next <br className="hidden sm:block" /> <span className="text-color3">Digital Natives</span>
            </h2>
          </div>
        </div>
      </div>

      {isMobile ? (
        <div className={`relative z-10 mt-6 px-4 transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div 
            className={`flex justify-center items-center transition-all duration-300 ease-out transform ${
              isAnimating 
                ? (direction === 1 ? '-translate-x-8 opacity-0' : 'translate-x-8 opacity-0') 
                : 'translate-x-0 opacity-100'
            }`} 
            onTouchStart={handleTouchStart} 
            onTouchEnd={handleTouchEnd}
          >
            <div className="group bg-white rounded-xl p-5 shadow-xl shadow-slate-100/50 border border-slate-50 relative overflow-hidden">
              {/* Pillar Number Background Element */}
              <div className="absolute -top-4 -right-4 text-7xl font-black text-slate-100/50 group-hover:text-color3/10 transition-colors duration-500 select-none pointer-events-none">
                0{activeSlide + 1}
              </div>
              
              <div className="relative overflow-hidden rounded-xl mb-6 relative z-10">
                <div className="relative grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                  <div className="absolute top-2 left-2 z-20">
                    <span className="bg-color3 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg">
                      Pillar 0{activeSlide + 1}
                    </span>
                  </div>
                  <CardImageCarousel 
                    images={cards[activeSlide].images} 
                    alt={cards[activeSlide].alt}
                    height={cardSize.height}
                    width={cardSize.width}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-color3/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>
              </div>
              <div className="px-1 relative z-10">
                <h3 className="text-xl font-black text-slate-900 mb-2">{cards[activeSlide].title}</h3>
                <p className="text-slate-600 text-base leading-relaxed">{cards[activeSlide].desc}</p>
                <div className="mt-1 flex items-center text-color3 font-bold">
                  <button 
                    onClick={() => {
                      if (cards[activeSlide].link.startsWith('http')) {
                        window.open(cards[activeSlide].link, '_blank');
                      } else {
                        router.push(cards[activeSlide].link);
                      }
                    }} 
                    className="flex flex-row mt-4 text-color3 font-bold group/btn cursor-pointer"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 sm:gap-6 mt-10">
            <button onClick={goToPrevious} className="h-12 w-12 sm:h-14 sm:w-14 flex items-center justify-center bg-white border border-slate-200 text-slate-900 rounded-full hover:border-color3 hover:text-color3 transition-all shadow-sm">
              <span className="sr-only">Previous</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <div className="flex gap-2 sm:gap-2.5">
              {cards.map((_, index) => (
                <button key={index} onClick={() => setActiveSlide(index)} className={`h-1.5 rounded-full transition-all duration-500 ${index === activeSlide ? "bg-color3 w-8 sm:w-10" : "bg-slate-200 w-3 sm:w-4"}`} />
              ))}
            </div>
            <button onClick={goToNext} className="h-12 w-12 sm:h-14 sm:w-14 flex items-center justify-center bg-color3 text-white rounded-full hover:bg-green-700 transition-all shadow-md shadow-green-100">
              <span className="sr-only">Next</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      ) : (
        <div className={`relative z-10 mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          {cards.map((card, index) => (
            <div key={index} className="group relative bg-white rounded-xl lg:rounded-4xl p-5 lg:p-6 shadow-xl shadow-slate-100/50 border-4 border-maingray hover:border-color3 border-dashed hover:shadow-2xl hover:shadow-slate-200/60 hover:scale-[1.03] transition-all duration-500 overflow-hidden">
              {/* Pillar Number Background Element */}
              <div className="absolute -top-6 -right-6 text-9xl font-black text-slate-100/50 group-hover:text-color3/10 transition-colors duration-500 select-none pointer-events-none">
                0{index + 1}
              </div>
              
              <div className="relative overflow-hidden rounded-xl lg:rounded-2xl mb-6 lg:mb-8">
                <div className="relative group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                  <div className="absolute top-3 left-3 z-20">
                    <span className="bg-color3 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                      Pillar 0{index + 1}
                    </span>
                  </div>
                  <CardImageCarousel 
                    images={card.images} 
                    alt={card.alt}
                    height={cardSize.height}
                    width="100%"
                    tiltRotate={8}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-color3/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>
              </div>
              <div className="px-1 lg:px-2 relative z-10">
                <h3 className="text-xl lg:text-2xl font-black text-slate-900 mb-2 lg:mb-3 group-hover:text-color3 transition-colors">{card.title}</h3>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed">{card.desc}</p>
                <div className="mt-1 lg:mt-2 flex items-center text-color3 font-bold group/btn cursor-pointer">
                  <button 
                    onClick={() => {
                      if (card.link.startsWith('http')) {
                        window.open(card.link, '_blank');
                      } else {
                        router.push(card.link);
                      }
                    }} 
                    className=" flex flex-row mt-4 text-color3 font-bold group/btn cursor-pointer"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


const partnerLogosLayer1 = [
  { src: "/logos/huawei.png", alt: "Huawei", href: "https://huawei.com" },
  { src: "/logos/itu.png", alt: "International Telecommunication Union", href: "https://www.itu.int" },
];

const partnerLogosLayer2 = [
  { src: "/logos/gogolook.png", alt: "Gogolook", href: "https://gogolook.com" },
  { src: "/logos/msu-iit.png", alt: "MSU-IIT", href: "https://msuiit.edu.ph" },
  { src: "/logos/dict.png", alt: "DICT", href: "https://dict.gov.ph" },
];

function Question() {
  const router = useRouter();
  const posthog = usePostHog();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div className="relative py-16 md:py-20 lg:py-24 border-t border-gray-100 overflow-hidden">
      <img src="/images/pillar-bg.jpg" alt="Partners Background" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-2 md:mb-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-color3"></div>
            <span className="text-color3 font-bold tracking-widest text-xs sm:text-sm uppercase">Our Partners</span>
            <div className="h-px w-8 bg-color3"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            Backed by Global Leaders in <br className="hidden md:block" /> Digital Transformation
          </h2>
        </div>

        <div className="mb-16 md:mb-20">
          {/* Layer 1: Strategic Partners (Bigger) */}
          <div className="relative overflow-hidden opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <LogoLoop
              logos={partnerLogosLayer1}
              speed={40}
              direction="left"
              logoHeight={isMobile ? 80 : 130}
              gap={isMobile ? 40 : 60}
              hoverSpeed={0}
              scaleOnHover
              fadeOut={true}
              fadeOutColor="#ffffff"
              ariaLabel="Strategic Partners"
              onItemClick={(item) => posthog.capture('partner_logo_clicked', { partner_name: item.alt, target_url: item.href })}
            />
          </div>

          {/* Layer 2: Ecosystem Partners */}
          <div className="relative h-16 md:h-20 overflow-hidden opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <LogoLoop
              logos={partnerLogosLayer2}
              speed={60}
              direction="right"
              logoHeight={isMobile ? 40 : 60}
              gap={isMobile ? 50 : 80}
              hoverSpeed={0}
              scaleOnHover
              fadeOut={true}
              fadeOutColor="#ffffff"
              ariaLabel="Ecosystem Partners"
              onItemClick={(item) => posthog.capture('partner_logo_clicked', { partner_name: item.alt, target_url: item.href })}
            />
          </div>
        </div>

        <div className="relative group overflow-hidden rounded-[1.5rem] md:rounded-[2rem] p-8 sm:p-12 md:p-16 lg:p-24 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center min-h-[400px] md:min-h-[500px] justify-center">
          {/* Background Image Similar to Hero */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-color3/40 sm:bg-color3/30 z-10" />
            <img 
              src='/images/herobanner.jpg' 
              alt="Section Background" 
              className="h-full w-full object-cover pointer-events-none opacity-80 sm:opacity-90 group-hover:scale-110 transition-transform duration-[2000ms]" 
            />
          </div>

          <div className="relative z-20 flex flex-col items-center w-full max-w-4xl">
            {/* <div className="h-1 sm:h-1.5 w-10 sm:w-12 bg-white/30 rounded-full mb-6 sm:mb-8 md:mb-10"></div> */}
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6 md:mb-8 leading-tight">
              Ready to make a difference?
            </h3>
            <p className="w-full text-white/95 text-xs sm:text-base md:text-xl lg:text-2xl leading-relaxed mb-8 sm:mb-10 md:mb-12 px-2 sm:px-4">
              Join us in empowering youth and transforming communities across the Philippines. 
              We build a generation that is <br className="hidden sm:block" />
              <span className="text-color4 font-bold underline decoration-white/40 decoration-2 sm:decoration-4 underline-offset-4">digitally aware</span>, 
              <span className="text-color4 font-bold underline decoration-white/40 decoration-2 sm:decoration-4 underline-offset-4"> scam proof</span>, and 
              <span className="text-color4 font-bold underline decoration-white/40 decoration-2 sm:decoration-4 underline-offset-4"> smart with money</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
              <button
                className="w-full sm:w-auto text-sm md:text-base bg-white text-color3 font-bold py-2 sm:py-4 md:py-5 px-8 md:px-12 rounded-xl md:rounded-2xl hover:bg-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-base md:text-lg lg:text-xl"
                onClick={() => {
                  posthog.capture('section_join_us_clicked')
                  router.push('/get-involved/partner-with-us')
                }}
              >
                Join the Movement
              </button>
              <button
                className="w-full sm:w-auto bg-white/5 text-sm md:text-base backdrop-blur-md py-2 sm:py-4 text-white border-2 border-white/80 font-bold py-4 md:py-5 px-8 md:px-12 rounded-xl md:rounded-2xl hover:bg-white/20 hover:border-white transition-all duration-300 text-base md:text-lg lg:text-xl"
                onClick={() => {
                  posthog.capture('section_contact_us_clicked')
                  router.push('/get-involved/contact-us')
                }}
              >
                Let's Collaborate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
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



function UpcomingPrograms() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [realPrograms, setRealPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 6; // Set to 6 per page (3x2 grid)
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('programs')
          .select('*')
          .eq('status_override', 'upcoming')
          .order('start_date', { ascending: true }); // Sort by closest date

        if (error) {
          console.error('Error fetching programs:', error);
        } else {
          setRealPrograms(data || []);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const displayPrograms = realPrograms.length > 0 ? realPrograms.map(p => ({
    date: p.start_date ? new Date(p.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'TBA',
    title: p.title,
    description: p.description,
    location: p.location || 'Iligan City',
    tag: p.status_override === 'upcoming' ? 'Upcoming' : 'Event',
    image: p.image || "https://picsum.photos/seed/event1/800/600", //fallback photo
    isRegistrationOpen: p.is_registration_open,
    registrationLink: p.registration_link,
    id: p.id
  })) : [];

  const totalPages = Math.ceil(displayPrograms.length / cardsPerPage);
  const currentPrograms = displayPrograms.slice((currentPage - 1) * cardsPerPage, currentPage * cardsPerPage);

  if (!loading && realPrograms.length === 0) {
    return null; // Don't show the section if no upcoming events
  }

  return (
    <section ref={sectionRef} className="relative py-0 overflow-hidden bg-slate-50">
      <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Left Side: Header Info (1/4 - 1/3 width) */}
          <div className="lg:w-1/3 xl:w-1/3 pt-12 pb-12 px-8 lg:px-12 bg-color3 flex flex-col justify-center">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-1 w-8 bg-white rounded-full"></span>
                <span className="text-white font-bold tracking-wider text-xs uppercase">Mark Your Calendars</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
                Upcoming Programs & Engagements
              </h2>
              <p className="text-white mb-8 text-base lg:text-lg leading-relaxed max-w-sm">
                Join our mission to empower the next generation. Explore our scheduled workshops and community events.
              </p>
              <button 
                onClick={() => router.push('/programs/upcoming')}
                className="inline-flex px-4 border-2 border-white rounded-lg p-3 items-center gap-2 text-white bg-white/30 font-bold hover:text-color3 hover:bg-white transition-colors group text-base"
              >
                View All Events
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Side: Grid & Pagination */}
          <div className="lg:w-2/3 xl:w-2/3 py-12 px-6 sm:px-10 lg:px-12 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {currentPrograms.map((event, index) => (
                <div 
                  key={index} 
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 border border-slate-100 transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg shadow-sm z-10 text-center">
                      <span className="block text-base font-black text-slate-900 leading-none">{event.date.split(' ')[1]}</span>
                      <span className="block text-[9px] font-bold text-slate-500 uppercase">{event.date.split(' ')[0]}</span>
                    </div>
                  </div>
                  
                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex flex-row justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-color3 transition-colors line-clamp-1 mb-1.5">
                        {event.title}
                      </h3>
                      <div className="mb-2">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          event.isRegistrationOpen
                            ? 'bg-green-50/80 text-green-700'
                            : 'bg-red-50/80 text-red-700'
                        }`}>
                          <span className={`w-1 h-1 rounded-full mr-1 ${
                            event.isRegistrationOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                          }`}></span>
                          {event.isRegistrationOpen ? 'Registration Open' : 'Registration Closed'}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-4 flex-grow">
                      {event.description}
                    </p>
                    
                    <button 
                      onClick={() => event.registrationLink && window.open(event.registrationLink, '_blank')}
                      disabled={!event.isRegistrationOpen || !event.registrationLink}
                      className={`w-full py-2 border rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 text-xs ${
                        event.isRegistrationOpen && event.registrationLink
                          ? 'bg-slate-900 border-slate-900 text-white hover:bg-color3 hover:border-color3' 
                          : 'bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {!event.registrationLink ? 'Coming Soon' : (event.isRegistrationOpen ? 'Register Now' : 'Closed')}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-8">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-full border border-slate-200 text-slate-400 hover:border-color3 hover:text-color3 disabled:opacity-20 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div className="flex gap-1.5">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${currentPage === i + 1 ? "w-6 bg-color3" : "w-1.5 bg-slate-200"}`}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-full border border-slate-200 text-slate-400 hover:border-color3 hover:text-color3 disabled:opacity-20 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}