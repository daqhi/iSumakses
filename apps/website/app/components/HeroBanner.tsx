"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { usePostHog } from 'posthog-js/react';
import { useState, useEffect } from "react";
import Image from "next/image";
import CardSwap, { Card } from "./other-animations/CardSwap.jsx";

interface HeroBannerProps {
  content?: {
    heading: string;
    subheading: string;
    cta_text: string;
    cta_link: string;
    image1: string;
    image2: string;
    image3: string;
  };
}

export default function HeroBanner({ content }: HeroBannerProps) {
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
        <Image
          src='/images/herobanner.jpg'
          alt="Hero Background"
          fill
          priority
          className="object-cover pointer-events-none"
        />
        <div className="absolute inset-0 bg-white/10"></div>
      </div>
      <div className="z-10 flex w-full flex-col justify-center pt-6 lg:w-1/2 lg:pt-10 xl:w-[44%] animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out fill-mode-forwards">
        <h1 className="mb-1 mt-5 lg:mb-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl xl:text-[70px] xl:leading-none">
          {content?.heading}
        </h1>
        <p className="max-w-xl py-5 text-base text-white sm:text-lg">
          {content?.subheading}
        </p>

        <div className="flex flex-wrap justify-center sm:justify-start lg:justify-start text-sm lg:text-base pt-5 gap-3 sm:gap-4 delay-300 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-forwards">
          <button
            className="bg-white text-color3 font-bold py-3 px-6 rounded-xl w-full md:w-auto hover:shadow-lg hover:bg-gray-100 transition duration-300"
            onClick={() => {
              posthog.capture('hero_join_movement_clicked')
              router.push(content?.cta_link || '/#')
            }}
          >
            {content?.cta_text}
            <ArrowRight className="ml-2 inline h-5" strokeWidth={"2.5px"} />
          </button>
          <button
            className="bg-[#ffffff00] border-2 text-white border-white font-bold py-3 px-6 rounded-xl w-full md:w-auto backdrop-blur-md hover:bg-[#ffffff33] hover:shadow-md transition duration-300"
            onClick={() => {
              posthog.capture('hero_explore_programs_clicked')
              router.push('/our-impact')
            }}
          >
            Explore Programs
          </button>
        </div>
      </div>

      <div className="z-10 mt-10 flex w-full flex-1 items-center justify-center lg:mt-0 lg:w-1/2 lg:justify-end lg:pr-8 xl:w-[56%] xl:pr-20 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500 ease-out fill-mode-forwards">
        <div className="relative flex h-[220px] w-full max-w-[520px] items-center justify-center md:min-h-[280px] md:max-w-[560px] lg:min-h-[360px] lg:max-w-[620px] xl:min-h-[420px] xl:max-w-[700px]">
          <div className="scale-[0.8] ml-25 sm:ml-100 sm:mt-70 lg:ml-180 lg:mt-100 sm:scale-100 origin-center">
            <CardSwap
              cardDistance={isDesktop ? 60 : 30}
              verticalDistance={isDesktop ? 70 : 30}
              delay={5000}
              pauseOnHover={false}
              width={isDesktop ? cardSize.width : 500}
              height={isDesktop ? cardSize.height : 300}
              onCardClick
              skewAmount={isDesktop ? 6 : 4}
              easing="elastic"
            >
            {/* @ts-ignore */}
            <Card style={{ backgroundColor: "#FEE28E", color: "black" }} className="overflow-hidden relative">
              {content?.image1 && <Image src={content.image1} alt="Hero Image" fill priority className="object-cover object-center" sizes="(max-width: 1024px) 500px, 700px" />}
            </Card>

            {/* @ts-ignore */}
            <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden relative">
              {content?.image2 && <Image src={content.image2} alt="Hero Image" fill priority className="object-cover object-center" sizes="(max-width: 1024px) 500px, 700px" />}
            </Card>

            {/* @ts-ignore */}
            <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden relative">
              {content?.image3 && <Image src={content.image3} alt="Hero Image" fill priority className="object-cover object-center" sizes="(max-width: 1024px) 500px, 700px" />}
            </Card>
          </CardSwap>
          </div>
        </div>
      </div>
    </div>
  )
}
