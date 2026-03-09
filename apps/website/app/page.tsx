"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import Grainient from "./components/other-animations/Grainient.jsx";
import CardSwap, { Card } from "./components/other-animations/CardSwap.jsx";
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
  return (
    <div className="flex flex-row p-20 h-[620px] -mt-10 relative overflow-hidden">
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
      <div className="w-4/9 z-10 flex flex-col justify-center pt-10">
        <h1 className="text-[70px] font-bold mb-4 text-white leading-none">
          Empowering Filipino Youth for a Digital Future
        </h1>
        <p className="text-white w-120  text-lg py-5">
          Building digitally smart and financially equipped youth
          who practice safe online habits, save their first peso,
          and spark change in their communities.
        </p>

        <div className="flex space-x-4">
          <button className="bg-white text-color3 font-bold py-3 px-6 rounded-xl mt-6 hover:shadow-lg hover:bg-gray-100 transition duration-300">
            Get Involved
            <ArrowRight className="ml-2 inline h-5" strokeWidth={"2.5px"} />
          </button>
          <button className="bg-[#ffffff00] border-2 text-white border-white font-bold py-3 px-6 rounded-xl backdrop-blur-md mt-6 hover:bg-[#ffffff33] hover:shadow-md transition duration-300">
            View Programs
          </button>
        </div>
      </div>

      <div className="w-5/9 flex items-center justify-end pr-20 z-10 pt-10">
        <div style={{ height: '330px', position: 'relative' }} >
          <CardSwap
            cardDistance={60}
            verticalDistance={70}
            delay={5000}
            pauseOnHover={false}
            width={600}
            height={400}
            onCardClick
            skewAmount={6}
            easing="elastic"
          >
              {/* @ts-ignore */}
            <Card style={{ backgroundColor: "#FEE28E", color: "black" }} className="overflow-hidden">
              {/* <h3>Card 1</h3>
              <p>Your content here</p> */}
              <img src="/images/herobannerpic.jpg" alt="Hero Image" className="w-full h-full" />
            </Card>

            {/* @ts-ignore */}
            <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden">
              {/* <h3>Card 2</h3>
              <p>Your content here</p> */}
              <img src="/images/financial-literacy.jpg" alt="Hero Image" className="w-full h-full" />
            </Card>

            {/* @ts-ignore */}
            <Card style={{ backgroundColor: "black", color: "white" }} className="overflow-hidden">
              {/* <h3>Card 3</h3>
              <p>Your content here</p> */}
              <img src="/images/whatwedo1.avif" alt="Hero Image" className="w-auto h-auto" />
            </Card>
          </CardSwap>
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
    <div className="flex flex-col justify-center bg-white h-40 shadow-lg "> 
      <div className="flex justify-center space-x-30 py-5">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-[50px] font-bold text-color3 leading-none w-40"><CountUp end={stat.value} suffix={stat.suffix} /></div>
            <div className="text-sm text-gray-600 mt-3">{stat.label}</div>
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
      title: "Digital Literacy Workshops",
      description: "Interactive sessions that teach youth how to navigate the digital world safely and effectively.",
      image: "/images/whatwedo1.avif",
    },
    {
      title: "Financial Literacy Programs",
      description: "Educational programs that equip youth with essential financial skills for a secure future.",
      image: "/images/whatwedo1.avif",
    },
    {
      title: "Community Engagement",
      description: "Initiatives that encourage youth to apply their digital and financial skills to create positive change in their communities.",
      image: "/images/whatwedo1.avif",
    }
  ]


  // add animation for the logo and bg 

  return (
    <div className="bg-gray-100 pb-10 relative overflow-hidden">
      <img src='/images/bg-pattern.avif' alt="Background Pattern" className="absolute top-0 right-0 h-90 object-cover opacity-20 -scale-y-100 -scale-x-100 pointer-events-none" />
      <img src='/images/bg-pattern.avif' alt="Background Pattern" className="absolute top-0 left-0 h-90 object-cover opacity-20 -scale-y-100 pointer-events-none" />
      <img src='/branding/LOGO.png' alt="iSumakses Logo" className="h-50 w-auto mx-auto relative z-10" />
      <h2 className="text-4xl font-bold text-center relative z-10">What We Do</h2>
      <p className="text-center max-w-2xl mx-auto w-120 text-gray-500 relative z-10"> With i-SUMAKSES, Learning happens offline and face-to-face.</p>

      <div className="flex justify-center space-x-10 px-20 mt-10 relative z-10">
        {whatWeDoItems.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-md w-100 items-center flex flex-col">
            <img src={item.image} alt={item.title} className="w-60 h-80 object-cover rounded-2xl hover:shadow-lg " />
            <div className="">
              <h3 className="text-2xl font-bold mt-4">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


function Question() {
  return (
    <div className="py-10 bg-gradient-to-r from-color1 to-color2 text-white">
      <h1 className="text-4xl font-bold text-center">Ready to make a difference?</h1>
      <p className="text-center max-w-2xl mx-auto leading-tight mt-4 text-lg">
        Join us in empowering youth and transforming communities across the Philippines.
        Step by step, we build a generation that is{' '}
        <span className="font-bold">digitally aware</span>,{' '}
        <span className="font-bold">scam proof</span>, and{' '}
        <span className="font-bold">smart with money</span>.
      </p>

      <div className="flex justify-center mt-8 space-x-6">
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
