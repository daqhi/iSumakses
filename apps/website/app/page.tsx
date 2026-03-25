"use client";

import { createClient } from "@repo/supabase/client";
import { useEffect, useRef, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import NextImage from "next/image";
import Grainient from "./components/other-animations/Grainient.jsx";
import CardSwap, { Card } from "./components/other-animations/CardSwap.jsx";
import LogoLoop from "./components/other-animations/LogoLoop.jsx";
import TiltedCard from "./components/other-animations/TiltedCard.jsx";
import "./globals.css";


export default function Home() {
  return (
    <div>
      <HeroBanner />
      <Stats />
      <WhatWeDo />
      <Question />
    </div>
  );
}


function HeroBanner() {
  const router = useRouter();
  const [cardSize, setCardSize] = useState({ width: 600, height: 380 });

  useEffect(() => {
    const updateCardSize = () => {
      // const isDesktopView = window.innerWidth >= 768;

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

      if (window.innerWidth >= 768) {
        setCardSize({ width: 500, height: 320 });
        return;
      }

      setCardSize({ width: 500, height: 320 });
    };
    
    updateCardSize();
    window.addEventListener("resize", updateCardSize);

    return () => window.removeEventListener("resize", updateCardSize);
  }, []);

  return (
    <div id="hero-banner" className="relative flex h-auto lg:min-h-[800px] flex-col overflow-hidden px-4 pt-20 lg:py-20 sm:px-8 lg:flex-row lg:px-16 xl:px-20">
      <div className="absolute inset-0 z-0">
        <Grainient
          color1="#03B54C"
          color2="#00A5FF"
          color3="#0061FF"
          timeSpeed={0.45}
          colorBalance={1}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={2}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1}
          gamma={1}
          saturation={1}
          centerX={.2}
          centerY={0.3}
          zoom={0.6}
        />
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
            onClick={() => router.push('/get-involved/join-us')}
          >
            Join the Movement
            <ArrowRight className="ml-2 inline h-5" strokeWidth={"2.5px"} />
          </button>
          <button
            className="bg-[#ffffff00] border-2 text-white border-white font-bold py-3 px-6 rounded-xl backdrop-blur-md hover:bg-[#ffffff33] hover:shadow-md transition duration-300"
            onClick={() => router.push('/programs/upcoming')}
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
          </div>
        </div >
      </div >
    </div >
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
      const value = data?.value as { youth_empowered?: number; programs_conducted?: number; communities_reached?: number; partners?: number } | null;
      if (value) {
        setStats([
          { label: "Online Reach Through Digital Awareness Campaigns", value: data.value.online_reached      || 338000, suffix: "+" },
          { label: "Social Media Followers",  value: data.value.socmed_followers   || 1600,   suffix: "+" },
          { label: "Youth Empowered Through Face-to-Face Learning", value: data.value.youth_empowered  || 400,   suffix: "+" },
          { label: "Workshops and Community Engagements Conducted", value: data.value.programs_conducted || 12, suffix: "+" },
          { label: "Schools Reached Across Iligan City", value: data.value.schools_reached || 12, suffix: "+" },
        ]);
      }
    };
    fetchStats();
  }, []);

  return (
    <div ref={sectionRef} className="bg-white shadow-lg overflow-hidden relative">
      <div className={`flex flex-col lg:flex-row relative z-10 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        <div className="bg-gray-50/50 flex items-center justify-center p-8 lg:w-1/3 ">
          <div className="sm:space-y-4">
            <h1 className="font-bold text-center lg:text-start ">Our IMPACT</h1>
            <h1 className="text-2xl font-black text-[#5CC860] md:text-5xl text-center lg:text-left leading-none">
              Building Sakses <br className="hidden lg:block"/> Across Communities
            </h1>
          </div>
        </div>

        <div className="flex-1 p-8 lg:p-12">
          {/* Top Row: Digital Reach (2 columns) */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 mb-5 sm:mb-10 relative ">
            {stats.slice(0, 2).map((stat, index) => (
              <div key={index} className={`text-center group transition-all duration-700 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                <div className="text-5xl font-black text-color3 sm:text-4xl md:text-5xl mb-2 transition-transform group-hover:scale-105 duration-300">
                  <CountUp end={stat.value} suffix={stat.suffix} startOn={isVisible} />
                </div>
                <div className="mx-auto max-w-[280px] text-sm font-extrabold text-gray-800 uppercase tracking-widest leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
            {/* Visual divider for desktop */}
            <div className={`hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-gray-200 -translate-x-1/2 transition-opacity duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />
          </div>

          {/* Bottom Row: Local Impact (3 columns) */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 pt-8 border-t border-gray-100">
            {stats.slice(2).map((stat, index) => (
              <div key={index} className={`text-center transition-all duration-700 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
                <div className="text-3xl font-bold text-color3 sm:text-4xl mb-1">
                  <CountUp end={stat.value} suffix={stat.suffix} startOn={isVisible} />
                </div>
                <div className="mx-auto max-w-[180px] text-xs font-semibold text-gray-500 uppercase tracking-tighter sm:text-[11px] leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}


// TO FIXX: ui and content
function WhatWeDo() {
  const [cardSize, setCardSize] = useState({ height: "280px", width: "200px" });
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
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
      src: "images/wwd1.png",
      alt: "What We Do 1",
      title: "Social Media and Campaigns",
    },
    {
      src: "images/wwd2.png",
      alt: "What We Do 2",
      title: "Social Media and Campaigns",
    },
    {
      src: "images/wwd3.png",
      alt: "What We Do 3",
      title: "Social Media and Campaigns",
    },
  ];

  useEffect(() => {
    const updateCardSize = () => {
      const isMobileView = window.innerWidth < 1024;
      setIsMobile(isMobileView);

      if (window.innerWidth >= 1024) {
        setCardSize({ height: "400px", width: "300px" });
        return;
      }

      if (window.innerWidth >= 640) {
        setCardSize({ height: "350px", width: "250px" });
        return;
      }

      setCardSize({ height: "280px", width: "200px" });
    };

    updateCardSize();
    window.addEventListener("resize", updateCardSize);

    return () => window.removeEventListener("resize", updateCardSize);
  }, []);

  const goToPrevious = () => {
    setActiveSlide((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveSlide((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = event.changedTouches[0].clientX;

    if (touchStartX.current === null || touchEndX.current === null) return;

    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;

    if (Math.abs(swipeDistance) < minSwipeDistance) return;

    if (swipeDistance > 0) {
      goToNext();
      return;
    }

    goToPrevious();
  };

  return (
    <div ref={sectionRef} className="relative overflow-hidden bg-gray-100 pb-12">
      <img src='/images/bg-img-2.jpg' alt="Background Pattern" className="pointer-events-none absolute right-0 top-0 object-cover opacity-20 sm:h-190 sm:w-screen md:h-140" />
      
      <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
        <img src='/branding/LOGO.png' alt="iSumakses Logo" className="relative z-10 mx-auto h-28 w-auto sm:h-40 md:h-50" />
        <h2 className="relative z-10 px-4 text-color1 text-center text-2xl font-extrabold sm:text-6xl">THE 3 PILLARS</h2>
        <p className="relative z-10 mx-auto mt-2 max-w-2xl text-sm px-4 text-center text-gray-500 sm:text-xl"> With i-SUMAKSES, Learning happens offline and face-to-face.</p>
      </div>

      {/* Mobile Carousel */}
      {isMobile ? (
        <div className={`z-10 mx-auto mt-10 px-4 relative transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div
            className="flex justify-center items-center touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <TiltedCard
              imageSrc={cards[activeSlide].src}
              altText={cards[activeSlide].alt}
              containerHeight={cardSize.height}
              containerWidth={cardSize.width}
              imageHeight={cardSize.height}
              imageWidth={cardSize.width}
              rotateAmplitude={7}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip={false}
              displayOverlayContent={false}
              overlayContent={
                <p className="tilted-card-demo-text">
                  {cards[activeSlide].title}
                </p>
              }
            />
          </div>

          {/* Carousel Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
              aria-label="Previous slide"
            >
              <TiltedCard
                imageSrc={cards[activeSlide].src}
                altText={cards[activeSlide].alt}
                containerHeight={cardSize.height}
                containerWidth={cardSize.width}
                imageHeight={cardSize.height}
                imageWidth={cardSize.width}
                rotateAmplitude={7}
                scaleOnHover={1.05}
                showMobileWarning={false}
                showTooltip={false}
                displayOverlayContent={false}
                overlayContent={
                  <p className="tilted-card-demo-text">
                    {cards[activeSlide].title}
                  </p>
                }
              />
            </div>

            {/* Carousel Controls */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={goToPrevious}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
                aria-label="Previous slide"
              >
                ←
              </button>

              <div className="flex gap-2">
                {cards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${index === activeSlide ? "bg-blue-600 w-8" : "bg-gray-300"
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
                aria-label="Next slide"
              >
                →
              </button>
            </div>

          <p className="text-center text-sm text-gray-500 mt-4">
            {activeSlide + 1} / {cards.length}
          </p>
        </div>
      ) : (
        /* Desktop Flex Layout */
        <div className={`z-10 mx-auto mt-10 flex flex-wrap justify-center items-center gap-6 px-4 sm:px-8 max-w-5xl transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          {cards.map((card, index) => (
            <TiltedCard
              key={index}
              imageSrc={card.src}
              altText={card.alt}
              containerHeight={cardSize.height}
              containerWidth={cardSize.width}
              imageHeight={cardSize.height}
              imageWidth={cardSize.width}
              rotateAmplitude={7}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip={false}
              displayOverlayContent={false}
              overlayContent={
                <p className="tilted-card-demo-text">
                  {card.title}
                </p>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}


const imageLogos = [
  { src: "/logos/dict.png", alt: "Company 1", href: "https://dict.gov.ph" },
  { src: "/logos/gogolook.png", alt: "Company 2", href: "https://gogolook.com" },
  { src: "/logos/huawei.png", alt: "Company 3", href: "https://huawei.com" },
  { src: "/logos/itu.png", alt: "Company 3", href: "https://www.itu.int" },
  { src: "/logos/msu-iit.png", alt: "Company 3", href: "https://msuiit.edu.ph" },
];

function Question() {
  const router = useRouter();
  return (
    <div className="bg-gradient-to-r from-color1 to-color2 py-10">
      <div style={{ height: '140px', position: 'relative', overflow: 'hidden' }}>
        {/* Basic horizontal loop */}
        <LogoLoop
          logos={imageLogos}
          speed={80}
          direction="left"
          logoHeight={80}
          gap={60}
          hoverSpeed={0}
          scaleOnHover
          fadeOut={false}
          fadeOutColor="#ffffff"
          ariaLabel="Technology partners"
        />
      </div>


      <div className="px-4 text-white sm:px-8">
        <h1 className="text-center text-3xl font-bold sm:text-4xl">Ready to make a difference?</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-tight sm:text-lg">
          Join us in empowering youth and transforming communities across the Philippines.
          Step by step, we build a generation that is{' '}
          <span className="font-bold">digitally aware</span>,{' '}
          <span className="font-bold">scam proof</span>, and{' '}
          <span className="font-bold">smart with money</span>.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          <button
            className="bg-white/90 text-color1 font-bold py-3 px-6 rounded-xl hover:bg-gray-100 transition duration-300"
            onClick={() => router.push('/get-involved/join-us')}
          >
            Join Us
          </button>
          <button
            className="bg-white/90 text-color3 font-bold py-3 px-6 rounded-xl hover:bg-gray-100 transition duration-300"
            onClick={() => router.push('/get-involved/contact-us')}
          >
            Let's Collaborate
          </button>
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

