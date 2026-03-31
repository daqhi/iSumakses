"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { usePostHog } from 'posthog-js/react';
import NextImage from "next/image";
import TiltedCard from "./other-animations/TiltedCard.jsx";

interface Pillar {
  title: string;
  desc: string;
  link: string;
  image1?: string;
  image2?: string;
  image3?: string;
  image?: string; // fallback
}

interface WhatWeDoProps {
  content?: Pillar[];
}

export default function WhatWeDo({ content }: WhatWeDoProps) {
  const router = useRouter();
  const posthog = usePostHog();
  const [activeSlide, setActiveSlide] = useState(0);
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

  // Map the CMS content (which uses p1_image1, p1_image2, etc.) to an array for the carousel
  const cmsCards = content?.map((item: any, idx) => {
    const pIdx = idx + 1;
    const images = [
      item[`p${pIdx}_image1`] || item.image1 || item.image || "images/1.jpg",
      item[`p${pIdx}_image2`] || item.image2 || "https://picsum.photos/seed/is1/800/600",
      item[`p${pIdx}_image3`] || item.image3 || "https://picsum.photos/seed/is2/800/600",
    ].filter(Boolean);

    return {
      images,
      alt: item[`p${pIdx}_title`] || item.title,
      title: item[`p${pIdx}_title`] || item.title,
      desc: item[`p${pIdx}_desc`] || item.desc,
      long_desc: item[`p${pIdx}_long_desc`] || item.long_desc,
      link: item[`p${pIdx}_link`] || item.link || "#"
    };
  }) || [];


  const goToPrevious = () => {
    if (isAnimating) return;
    const newSlide = activeSlide === 0 ? cmsCards.length - 1 : activeSlide - 1;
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
    const newSlide = activeSlide === cmsCards.length - 1 ? 0 : activeSlide + 1;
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
    <div ref={sectionRef} className="relative overflow-hidden py-7 md:py-14 lg:py-20">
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

      <>
        {/* Mobile View */}
        <div className={`block lg:hidden relative z-10 mt-6 px-4 transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="relative overflow-hidden min-h-[500px] flex items-center justify-center" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            {cmsCards.map((card, index) => (
              <div 
                key={index} 
                className={`absolute w-full max-w-[400px] transition-all duration-500 ease-in-out transform ${
                  index === activeSlide 
                    ? 'translate-x-0 opacity-100 z-20' 
                    : index < activeSlide 
                      ? '-translate-x-full opacity-0 z-10' 
                      : 'translate-x-full opacity-0 z-10'
                }`}
              >
                <div className="group bg-white rounded-xl p-5 shadow-xl shadow-slate-100/50 border border-slate-50 relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 text-7xl font-black text-slate-100/50 group-hover:text-color3/10 transition-colors duration-500 select-none pointer-events-none">0{index + 1}</div>
                  <div className="relative overflow-hidden rounded-xl mb-6 z-10">
                    <div className="relative grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                      <div className="absolute top-2 left-2 z-20"><span className="bg-color3 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest shadow-lg">Pillar 0{index + 1}</span></div>
                      <CardImageCarousel images={card.images} alt={card.alt} height="200px" width="100%" />
                      <div className="absolute inset-0 bg-gradient-to-t from-color3/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    </div>
                  </div>
                  <div className="px-1 z-10">
                    <h3 className="text-xl font-black text-slate-900 mb-2">{card.title}</h3>
                    <p className="text-slate-600 text-sm font-bold leading-relaxed mb-3">{card.desc}</p>
                    {card.long_desc && card.long_desc !== card.desc && (
                      <p className="text-slate-500 text-xs leading-relaxed border-l-2 border-color3/20 pl-3 py-1 opacity-80">{card.long_desc}</p>
                    )}
                    <div className="mt-1 flex items-center text-color3 font-bold">
                      <button onClick={() => card.link.startsWith('http') ? window.open(card.link, '_blank') : router.push(card.link)} className="flex flex-row mt-4 text-color3 font-bold group/btn cursor-pointer">
                        Learn More <ArrowRight className="ml-2 h-5 w-5 transform group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center gap-4 sm:gap-6 mt-10">
            <button onClick={goToPrevious} className="h-12 w-12 sm:h-14 sm:w-14 flex items-center justify-center bg-white border border-slate-200 text-slate-900 rounded-full hover:border-color3 hover:text-color3 shadow-sm transition-all"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg></button>
            <div className="flex gap-2 sm:gap-2.5">{cmsCards.map((_, index) => (<button key={index} onClick={() => setActiveSlide(index)} className={`h-1.5 rounded-full transition-all duration-500 ${index === activeSlide ? "bg-color3 w-8 sm:w-10" : "bg-slate-200 w-3 sm:w-4"}`} />))}</div>
            <button onClick={goToNext} className="h-12 w-12 sm:h-14 sm:w-14 flex items-center justify-center bg-color3 text-white rounded-full hover:bg-green-700 shadow-md transition-all"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg></button>
          </div>
        </div>

        {/* Desktop View */}
        <div className={`hidden lg:grid relative z-10 mx-auto max-w-7xl px-6 grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          {cmsCards.map((card, index) => (
            <div key={index} className="group relative bg-white rounded-xl lg:rounded-4xl p-5 lg:p-6 shadow-xl shadow-slate-100/50 border-4 border-maingray hover:border-color3 border-dashed hover:shadow-2xl hover:scale-[1.03] transition-all duration-500 overflow-hidden">
              <div className="absolute -top-6 -right-6 text-9xl font-black text-slate-100/50 group-hover:text-color3/10 transition-colors duration-500 select-none pointer-events-none">0{index + 1}</div>
              <div className="relative overflow-hidden rounded-xl lg:rounded-2xl mb-6 lg:mb-8">
                <div className="relative group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                  <div className="absolute top-3 left-3 z-20"><span className="bg-color3 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Pillar 0{index + 1}</span></div>
                  <CardImageCarousel images={card.images} alt={card.alt} height="200px" width="100%" tiltRotate={8} />
                  <div className="absolute inset-0 bg-gradient-to-t from-color3/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                </div>
              </div>
              <div className="px-1 lg:px-2 z-10">
                <h3 className="text-xl lg:text-2xl font-black text-slate-900 mb-2 lg:mb-3 group-hover:text-color3 transition-colors">{card.title}</h3>
                <p className="text-slate-600 text-base lg:text-lg font-bold leading-relaxed mb-4">{card.desc}</p>
                {card.long_desc && card.long_desc !== card.desc && (
                  <p className="text-slate-500 text-xs lg:text-sm leading-relaxed border-l-2 border-color3/20 pl-4 py-1 mb-6 opacity-80">{card.long_desc}</p>
                )}
                <div className="mt-1 lg:mt-2 flex items-center text-color3 font-bold group/btn cursor-pointer">
                  <button onClick={() => card.link.startsWith('http') ? window.open(card.link, '_blank') : router.push(card.link)} className="flex flex-row mt-4 text-color3 font-bold group/btn cursor-pointer">
                    Learn More <ArrowRight className="ml-2 h-5 w-5 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    </div>
  );
}

function CardImageCarousel({ images, alt, height, width, tiltRotate = 6 }: { images: string[], alt: string, height: string, width: string, tiltRotate?: number }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { threshold: 0.1 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (images.length <= 1 || !isInView) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length, isInView]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <TiltedCard
        imageSrc={images[currentIndex] || "images/1.jpg"}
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
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {images.map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentIndex ? "w-4 bg-white" : "w-1 bg-white/40"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
