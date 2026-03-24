"use client";

import { createClient } from "@repo/supabase/client";
import { useEffect, useRef, useState } from "react";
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

    updateCardSize();
    window.addEventListener("resize", updateCardSize);

    return () => window.removeEventListener("resize", updateCardSize);
  }, []);

  return (
    <div id="hero-banner" className="relative flex min-h-[670px] flex-col overflow-hidden px-4 py-20 sm:px-8 lg:flex-row lg:px-16 xl:px-20">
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
      <div className="z-10 flex w-full flex-col justify-center pt-6 lg:w-1/2 lg:pt-10 xl:w-[44%]">
        <h1 className="mb-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl xl:text-[70px] xl:leading-none">
          Step by Step to Digital and Financial Sakses
        </h1>
        <p className="max-w-xl py-5 text-base text-white sm:text-lg">
          i-SUMAKSES empowers youth and communities with practical skills in digital
          safety and financial literacy for today’s connected world.
        </p>

        <div className="flex flex-wrap pt-5 gap-3 sm:gap-4">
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

      <div className="z-10 mt-10 flex w-full items-center justify-center lg:mt-0 lg:w-1/2 lg:justify-end lg:pr-8 xl:w-[56%] xl:pr-20">
        <div className="relative h-[220px] w-full max-w-md sm:h-[280px] sm:max-w-lg md:h-[340px] md:max-w-[520px] lg:h-[380px] lg:max-w-[560px] xl:h-[420px] xl:max-w-[620px]">
          <div className="md:hidden h-full w-full overflow-hidden rounded-2xl shadow-xl relative">
            <NextImage src="/images/herobannerpic.jpg" alt="Youth workshop session" fill className="object-cover object-center" />
          </div>

          <div className="hidden h-full w-full md:block">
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
              {/* @ts-expect-error type-mismatch */}
              <Card style={{ backgroundColor: "#FEE28E", color: "black" }} className="overflow-hidden relative">
                {/* <h3>Card 1</h3>
              <p>Your content here</p> */}
                <NextImage src="/images/herobannerpic.jpg" alt="Hero Image" fill className="object-cover object-center" />
              </Card>

              {/* @ts-expect-error type-mismatch */}
              <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden relative">
                {/* <h3>Card 2</h3>
              <p>Your content here</p> */}
                <NextImage src="/images/financial-literacy.jpg" alt="Hero Image" fill className="object-cover object-center" />
              </Card>

              {/* @ts-expect-error type-mismatch */}
              <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden relative">
                {/* <h3>Card 3</h3>
              <p>Your content here</p> */}
                <NextImage src="/images/whatwedo1.avif" alt="Hero Image" fill className="object-cover object-center" />
              </Card>
            </CardSwap>
          </div>
        </div >
      </div >
    </div >
  )
}


function Stats() {
  const defaultStats = [
    { label: "Youth Empowered", value: 2400, suffix: "+" },
    { label: "Programs Conducted", value: 25, suffix: "+" },
    { label: "Communities Reached", value: 10, suffix: "+" },
    { label: "Partner Organizations", value: 10, suffix: "+" },
  ];

  const [stats, setStats] = useState(defaultStats);

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient();
      const { data } = await supabase.from('site_settings').select('value').eq('key', 'stats').single();
      const value = data?.value as { youth_empowered?: number; programs_conducted?: number; communities_reached?: number; partners?: number } | null;
      if (value) {
        setStats([
          { label: "Youth Empowered", value: value.youth_empowered || 2400, suffix: "+" },
          { label: "Programs Conducted", value: value.programs_conducted || 25, suffix: "+" },
          { label: "Communities Reached", value: value.communities_reached || 10, suffix: "+" },
          { label: "Partner Organizations", value: value.partners || 10, suffix: "+" },
        ]);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="bg-white shadow-lg">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-6 px-4 py-6 sm:px-8 md:grid-cols-4 md:gap-8 md:py-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="mx-auto w-full text-3xl font-bold leading-none text-color3 sm:text-4xl md:text-5xl">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-2 text-xs text-gray-600 sm:text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}


// TO FIXX: ui and content
function WhatWeDo() {
  const [cardSize, setCardSize] = useState({ height: "280px", width: "200px" });
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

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
    <div className="relative overflow-hidden bg-gray-100 pb-12">
      <NextImage src='/images/bg-img-2.jpg' alt="Background Pattern" fill className="pointer-events-none absolute right-0 top-0 object-cover opacity-20 sm:h-190 sm:w-screen md:h-140" />
      <div className="relative z-10 mx-auto h-28 w-auto sm:h-40 md:h-50 mt-10">
        <NextImage src='/branding/LOGO.png' alt="iSumakses Logo" fill className="object-contain" />
      </div>
      <h2 className="relative z-10 px-4 text-center text-2xl font-extrabold sm:text-4xl mt-6">WHAT WE DO</h2>
      <p className="relative z-10 mx-auto mt-2 max-w-2xl text-sm px-4 text-center text-gray-500 sm:text-xl"> With i-SUMAKSES, Learning happens offline and face-to-face.</p>

      {/* Mobile Carousel */}
      {
        isMobile ? (
          <div className="z-10 mx-auto mt-10 px-4 relative">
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
          <div className="z-10 mx-auto mt-10 flex flex-wrap justify-center items-center gap-6 px-4 sm:px-8 max-w-5xl">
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
        )
      }
    </div >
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
            Contact Us
          </button>
        </div>
      </div>
    </div>
  )
}

// for stat animation
function CountUp({ end, suffix }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1000; // ms
    const fps = 150;
    const totalFrames = Math.round((duration / 1000) * fps);
    let frame = 0;

    const interval = setInterval(() => {
      frame += 1;
      const linearProgress = Math.min(frame / totalFrames, 1);
      const easedProgress = 1 - Math.pow(1 - linearProgress, 12); // stronger ease-out
      const value = Math.round(end * easedProgress);
      setCount(value);

      if (linearProgress === 1) {
        clearInterval(interval);
      }
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, [end]);

  return <span>{count.toLocaleString()}{suffix ?? ""}</span>;
}

