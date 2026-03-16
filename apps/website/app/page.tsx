"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Smartphone, Handshake, Brain } from "lucide-react";
import Grainient from "./components/other-animations/Grainient.jsx";
import CardSwap, { Card } from "./components/other-animations/CardSwap.jsx";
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
  const [cardSize, setCardSize] = useState({ width: 600, height: 380 });

  useEffect(() => {
    const updateCardSize = () => {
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
    <div className="relative flex min-h-[670px] flex-col overflow-hidden px-4 py-20 sm:px-8 lg:flex-row lg:px-16 xl:px-20">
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
        <h1 className="mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl xl:text-[70px] xl:leading-none">
          Empowering Filipino Youth for a Digital Future
        </h1>
        <p className="max-w-xl py-5 text-base text-white sm:text-lg">
          Building digitally smart and financially equipped youth
          who practice safe online habits, save their first peso,
          and spark change in their communities.
        </p>

        <div className="flex flex-wrap pt-5 gap-3 sm:gap-4">
          <button className="bg-white text-color3 font-bold py-3 px-6 rounded-xl hover:shadow-lg hover:bg-gray-100 transition duration-300">
            Get Involved
            <ArrowRight className="ml-2 inline h-5" strokeWidth={"2.5px"} />
          </button>
          <button className="bg-[#ffffff00] border-2 text-white border-white font-bold py-3 px-6 rounded-xl backdrop-blur-md hover:bg-[#ffffff33] hover:shadow-md transition duration-300">
            View Programs
          </button>
        </div>
      </div>

      <div className="z-10 mt-10 flex w-full items-center justify-center lg:mt-0 lg:w-1/2 lg:justify-end lg:pr-8 xl:w-[56%] xl:pr-20">
        <div className="relative h-[220px] w-full max-w-md sm:h-[280px] sm:max-w-lg md:h-[340px] md:max-w-[520px] lg:h-[380px] lg:max-w-[560px] xl:h-[420px] xl:max-w-[620px]">
          <div className="md:hidden h-full w-full overflow-hidden rounded-2xl shadow-xl">
            <img src="/images/herobannerpic.jpg" alt="Youth workshop session" className="h-full w-full object-cover object-center" />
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
              {/* @ts-ignore */}
            <Card style={{ backgroundColor: "#FEE28E", color: "black" }} className="overflow-hidden">
              {/* <h3>Card 1</h3>
              <p>Your content here</p> */}
              <img src="/images/herobannerpic.jpg" alt="Hero Image" className="h-full w-full object-cover object-center" />
            </Card>

            {/* @ts-ignore */}
            <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden">
              {/* <h3>Card 2</h3>
              <p>Your content here</p> */}
              <img src="/images/financial-literacy.jpg" alt="Hero Image" className="h-full w-full object-cover object-center" />
            </Card>

            {/* @ts-ignore */}
            <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden">
              {/* <h3>Card 3</h3>
              <p>Your content here</p> */}
              <img src="/images/whatwedo1.avif" alt="Hero Image" className="h-full w-full object-cover object-center" />
            </Card>
          </CardSwap>
          </div>
        </div>
      </div>
    </div>
  )
}

function Stats() {
  const stats = [
    { label: "Youth Empowered", value: 2400, suffix: "+" },
    { label: "Programs Conducted", value: 25 },
    { label: "Communities Reached", value: 10, suffix: "+" },
    { label: "Partner Organizations", value: 10 },
  ];
  
  return (
    // to fix shadow  
    <div className="bg-white shadow-lg">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-4 py-6 sm:px-8 md:grid-cols-4 md:gap-8 md:py-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="mx-auto w-full text-3xl font-bold leading-none text-color3 sm:text-4xl md:text-5xl"><CountUp end={stat.value} suffix={stat.suffix} /></div>
            <div className="mt-2 text-xs text-gray-600 sm:text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// TO FIXX: ui and content
function WhatWeDo() {
  const whatWeDoItems = [
    {
      logo: "Smartphone",
      title: "Social Media and Campaigns",
      description: "Interactive sessions that teach youth how to navigate the digital world safely and effectively.",
      image: "/images/whatwedo1.avif",
    },
    {
      logo: "Brain",
      title: "Workshops and Learning Sessions",
      description: "Educational programs that equip youth with essential financial skills for a secure future.",
      image: "/images/herobannerpic.jpg",
    },
    {
      logo: "Handshake",
      title: "School and Community Partnerships",
      description: "Initiatives that encourage youth to apply their digital and financial skills to create positive change in their communities.",
      image: "/images/whatwedo1.avif",
    }
  ]


  // add animation for the logo and bg 

  return (
    <div className="relative overflow-hidden bg-gray-100 pb-12">
      <img src='/images/bg-img-2.jpg' alt="Background Pattern" className="pointer-events-none absolute right-0 top-0 object-cover opacity-20 sm:h-190 sm:w-screen md:h-140" />
      {/* <img src='/images/b' alt="Background Pattern" className="pointer-events-none absolute left-0 top-0 h-48 object-cover opacity-20 -scale-y-100 sm:h-72 md:h-90" /> */}
      <img src='/branding/LOGO.png' alt="iSumakses Logo" className="relative z-10 mx-auto h-28 w-auto sm:h-40 md:h-50" />
      <h2 className="relative z-10 px-4 text-center text-6xl font-extrabold sm:text-4xl">WHAT WE DO</h2>
      <p className="relative z-10 mx-auto mt-2 max-w-2xl px-4 text-center text-gray-500"> With i-SUMAKSES, Learning happens offline and face-to-face.</p>

      <div className="relative z-10 mx-auto mt-20 grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-8 lg:grid-cols-3 lg:gap-8">
        
        <div>
          <div className="group flex flex-col items-center rounded-2xl">
            <div className="-mt-20 border-20 border-white mb-4 h-30 w-30 rounded-full bg-color1 text-white p-3">
              {/* {item.logo === "Smartphone" && <Smartphone className="text-white h-full w-full" />}
              {item.logo === "Brain" && <Brain className="text-white h-full w-full" />}
              {item.logo === "Handshake" && <Handshake className="text-white h-full w-full" />} */}
            </div>
            <div>
              <h3 className="-mt-4 mb-8 text-lg font-bold text-color3 leading-none text-center sm:text-2xl">wehh </h3>
              <p className="text-gray-600"> HELLO </p> 
            </div>

            <TiltedCard
              imageSrc="images/whatwedo1.avif"
              altText="What We Do 1"
              containerHeight="400px"
              containerWidth="300px"
              imageHeight="400px"
              imageWidth="300px"
              rotateAmplitude={7}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip={false}
              displayOverlayContent={false}
              overlayContent={
                <p className="tilted-card-demo-text">
                  Social Media and Campaigns
                </p>
              }
            />
          </div>
        </div>
      </div>
    </div>
  )
}


function Question() {
  return (
    <div className="bg-gradient-to-r from-color1 to-color2 px-4 py-10 text-white sm:px-8">
      <h1 className="text-center text-3xl font-bold sm:text-4xl">Ready to make a difference?</h1>
      <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-tight sm:text-lg">
        Join us in empowering youth and transforming communities across the Philippines.
        Step by step, we build a generation that is{' '}
        <span className="font-bold">digitally aware</span>,{' '}
        <span className="font-bold">scam proof</span>, and{' '}
        <span className="font-bold">smart with money</span>.
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
        <button className="bg-white/90 text-color1 font-bold py-3 px-6 rounded-xl hover:bg-gray-100 transition duration-300">
          Join Us
        </button>
        <button className="bg-white/90 text-color3 font-bold py-3 px-6 rounded-xl hover:bg-gray-100 transition duration-300">
          Contact Us
        </button>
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

